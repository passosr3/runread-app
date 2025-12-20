import { pb } from './pocketbase';
import type { Book, UserProgress, Challenge, Badge, User, Run } from './types';
import type { BooksResponse, ChallengesResponse, UserProgressResponse, RunsResponse, BadgesResponse, UsersResponse } from './types-pocketbase';

function getFileUrl(record: any, fieldName: string, fallback?: string): string {
    if (record && record[fieldName]) {
        return pb.files.getUrl(record, record[fieldName]);
    }
    return fallback || 'https://placehold.co/400x600';
}

function mapBook(record: BooksResponse): Book {
    return {
        id: record.id,
        title: record.title,
        author: record.author,
        coverImageUrl: getFileUrl(record, 'cover', 'https://placehold.co/300x450'),
        synopsis: record.description, // Mapped from description
        genre: record.genre,
        durationMinutes: (record.durationSec || 0) / 60, // Converted from seconds
        rating: record.rating,
    };
}

function mapChallenge(record: ChallengesResponse): Challenge {
    const badge = record.expand?.badge as BadgesResponse | undefined;
    return {
        id: record.id,
        title: record.title,
        description: record.description,
        imageUrl: getFileUrl(record, 'image', 'https://placehold.co/600x400'),
        requiredBooks: record.required_books,
        badge: badge ? mapBadge(badge) : { id: 'unknown', name: 'Unknown Badge', iconUrl: '' },
    };
}

function mapBadge(record: BadgesResponse): Badge {
    return {
        id: record.id,
        name: record.title, // Mapped from title
        iconUrl: getFileUrl(record, 'icon'),
    };
}

function mapUserProgress(record: UserProgressResponse): UserProgress {
    const book = record.expand?.book as BooksResponse | undefined;
    return {
        id: record.id,
        book: book ? mapBook(book) : undefined,
        progressPercent: record.progress_percent,
        lastPositionSeconds: record.last_position_seconds,
    };
}

function mapRunHistory(record: RunsResponse): Run {
    return {
        date: record.endedAt, // Use endedAt for the date of the run
        distance: record.distanceKm,
    };
}

export async function getBooks(): Promise<Book[]> {
    try {
        const records = await pb.collection('books').getFullList({ sort: '-created' });
        return records.map(mapBook);
    } catch (error) {
        console.error("Could not fetch books from PocketBase:", error);
        return [];
    }
}

export async function getBook(id: string): Promise<Book | null> {
    try {
        const record = await pb.collection('books').getOne(id);
        return mapBook(record);
    } catch (error) {
        console.error(`Error fetching book ${id}:`, error);
        return null;
    }
}

export async function getChallenges(): Promise<Challenge[]> {
    try {
        const records = await pb.collection('challenges').getFullList({ expand: 'badge' });
        return records.map(mapChallenge);
    } catch (error) {
        console.error("Could not fetch challenges from PocketBase:", error);
        return [];
    }
}

export async function getUserProgress(userId: string): Promise<UserProgress[]> {
    if (!userId) return [];
    try {
        const records = await pb.collection('user_progress').getFullList({
            filter: `user.id = "${userId}"`,
            expand: 'book',
        });
        return records.map(mapUserProgress);
    } catch (error) {
        console.warn("Could not fetch user progress from PocketBase. This collection might not exist or the user has no progress yet.", error);
        return [];
    }
}

async function getEarnedBadges(userId: string): Promise<Badge[]> {
    // This logic needs to be based on completed challenges.
    // For now, we'll keep it simple and return an empty array as 'user_earned_badges' does not exist.
    return [];
}

async function getRunHistory(userId: string): Promise<Run[]> {
    if (!userId) return [];
    try {
        const runHistoryRecords = await pb.collection('runs').getFullList({
            filter: `user.id = "${userId}"`,
            sort: '-endedAt',
        });
        return runHistoryRecords.map(mapRunHistory);
    } catch (error) {
        console.warn("Could not fetch run history from PocketBase:", error);
        return [];
    }
}

function getUserStats(runHistory: Run[], allUserProgress: UserProgress[]) {
    try {
        const booksFinished = allUserProgress.filter(p => p.progressPercent === 100).length;
        const totalKilometers = runHistory.reduce((sum, run) => sum + run.distance, 0);
        
        // These are simplified as we don't have duration in the `runs` collection from the screenshot.
        const totalHours = runHistory.reduce((sum, run) => sum + (run.distance / 10), 0); // Assuming avg 10km/h
        const totalDurationSeconds = runHistory.reduce((sum, run) => sum + (run.distance * 6 * 60), 0); // Assuming avg 6min/km
        
        const avgPaceSecondsPerKm = totalKilometers > 0 ? totalDurationSeconds / totalKilometers : 0;
        
        const paceMinutes = Math.floor(avgPaceSecondsPerKm / 60);
        const paceSeconds = Math.floor(avgPaceSecondsPerKm % 60).toString().padStart(2, '0');
        const avgPace = totalKilometers > 0 ? `${paceMinutes}'${paceSeconds}"` : "0'00\"";

        return {
            booksFinished,
            totalKilometers,
            totalHours,
            avgPace,
        };
    } catch (error) {
        console.error("Could not calculate user stats:", error);
        return {
            booksFinished: 0,
            totalKilometers: 0,
            totalHours: 0,
            avgPace: "0'00\"",
        };
    }
}


export async function getBadges(): Promise<Badge[]> {
     try {
        const records = await pb.collection('badges').getFullList();
        return records.map(mapBadge);
    } catch (error) {
        console.error("Could not fetch badges from PocketBase:", error);
        return [];
    }
}

export async function getUser(userId: string): Promise<User | null> {
    if (!userId) {
        return null;
    }
    try {
        // Fetch all data concurrently
        const [userRecord, runHistory, allUserProgress] = await Promise.all([
            pb.collection('users').getOne(userId),
            getRunHistory(userId),
            getUserProgress(userId),
        ]);

        // Get badges after determining which challenges are complete
        const earnedBadges = await getEarnedBadges(userId);
        
        const stats = getUserStats(runHistory, allUserProgress);

        return {
            id: userRecord.id,
            name: userRecord.name || userRecord.username,
            avatarUrl: getFileUrl(userRecord, 'avatar', 'https://placehold.co/100x100'),
            weight_kg: userRecord.weight_kg,
            height_cm: userRecord.height_cm,
            stats,
            badges: earnedBadges,
            runHistory,
        };
    } catch (error) {
         // Show a more descriptive error in the console.
        if (error instanceof Error && (error as any).response?.status === 404) {
             console.error(`Error fetching user ${userId}: Not Found. Please check if the user exists and the API rules allow access.`);
        } else {
            console.error(`Error fetching user ${userId}:`, error);
        }
        return null;
    }
}
