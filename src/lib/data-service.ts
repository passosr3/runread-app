import { pb } from './pocketbase';
import type { Book, UserProgress, Challenge, Badge, User, Run } from './types';
import type { BooksResponse, ChallengesResponse, UserProgressResponse, RunHistoryResponse, BadgesResponse, UsersResponse } from './types-pocketbase';
import * as LucideIcons from 'lucide-react';

const MOCK_USER_ID = 'pvl44h0l3f2cb09'; // Replace with a real user ID from your PocketBase instance

const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = LucideIcons;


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
        coverImageUrl: getFileUrl(record, 'cover_image', 'https://placehold.co/300x450'),
        synopsis: record.synopsis,
        genre: record.genre,
        durationMinutes: record.duration_minutes,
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
        badge: badge ? mapBadge(badge) : { id: 'unknown', name: 'Unknown Badge', icon: LucideIcons.HelpCircle },
    };
}

function mapBadge(record: BadgesResponse): Badge {
    const IconComponent = iconMap[record.icon_name] || LucideIcons.Award;
    return {
        id: record.id,
        name: record.name,
        icon: IconComponent,
    };
}

function mapUserProgress(record: UserProgressResponse): UserProgress {
    const book = record.expand?.book as BooksResponse | undefined;
    return {
        book: book ? mapBook(book) : undefined,
        progressPercent: record.progress_percent,
        lastPositionSeconds: record.last_position_seconds,
    };
}

function mapRunHistory(record: RunHistoryResponse): Run {
    return {
        date: record.date,
        distance: record.distance_km,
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
    try {
        const records = await pb.collection('user_progress').getFullList({
            filter: `user.id = "${userId}"`,
            expand: 'book',
        });
        return records.map(mapUserProgress);
    } catch (error) {
        console.error("Could not fetch user progress from PocketBase:", error);
        return [];
    }
}

async function getEarnedBadges(userId: string): Promise<Badge[]> {
    try {
        const earnedBadgesRecords = await pb.collection('user_earned_badges').getFullList({
            filter: `user.id = "${userId}"`,
            expand: 'badge'
        });
        return earnedBadgesRecords.map(ubr => {
            const badgeRecord = ubr.expand?.badge as BadgesResponse | undefined;
            return badgeRecord ? mapBadge(badgeRecord) : null;
        }).filter((b): b is Badge => b !== null);
    } catch (error) {
        console.error("Could not fetch earned badges:", error);
        return [];
    }
}

async function getRunHistory(userId: string): Promise<Run[]> {
    try {
        const runHistoryRecords = await pb.collection('run_history').getFullList({
            filter: `user.id = "${userId}"`,
            sort: '-date',
        });
        return runHistoryRecords.map(mapRunHistory);
    } catch (error) {
        console.error("Could not fetch run history:", error);
        return [];
    }
}

async function getUserStats(userId: string, runHistory: Run[], allUserProgress: UserProgress[]) {
    try {
        // These can be calculated from data we already have.
        const booksFinished = allUserProgress.filter(p => p.progressPercent === 100).length;
        const totalKilometers = runHistory.reduce((sum, run) => sum + run.distance, 0);

        // TODO: Implement more complex calculations if needed.
        const totalHours = 0; 
        const avgPace = "0'00\"";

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
    try {
        const userRecord = await pb.collection('users').getOne(userId);

        // Fetch related data in parallel to be more efficient
        const [earnedBadges, runHistory, allUserProgress] = await Promise.all([
            getEarnedBadges(userId),
            getRunHistory(userId),
            getUserProgress(userId),
        ]);
        
        const stats = await getUserStats(userId, runHistory, allUserProgress);

        return {
            id: userRecord.id,
            name: userRecord.name,
            avatarUrl: getFileUrl(userRecord, 'avatar', 'https://placehold.co/100x100'),
            weight_kg: userRecord.weight_kg,
            height_cm: userRecord.height_cm,
            stats,
            badges: earnedBadges,
            runHistory,
        };
    } catch (error) {
        console.error(`Error fetching user ${userId}:`, error);
        return null;
    }
}

// We will use a mock user for now, as authentication is not yet implemented
export async function getMockUser(): Promise<User | null> {
    try {
      const user = await getUser(MOCK_USER_ID);
      return user;
    } catch (error) {
      console.error("Failed to get mock user:", error);
      return null;
    }
}