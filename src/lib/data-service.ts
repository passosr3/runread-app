
import { pb } from './pocketbase';
import type { Book, UserProgress, Challenge, Badge, User, Run, AppSettings } from './types';
import type { BooksResponse, ChallengesResponse, UserProgressResponse, RunsResponse, BadgesResponse, UsersResponse, AppSettingsResponse } from './types-pocketbase';

function getFileUrl(record: any, fieldName: string, fileName?: string): string {
    if (record && fieldName) {
        const file = fileName || record[fieldName];
        if (file) {
            return pb.files.getUrl(record, file);
        }
    }
    // Return a default placeholder or an empty string if no file is found
    if (fieldName === 'cover') return 'https://placehold.co/400x600';
    if (fieldName === 'image') return 'https://placehold.co/600x400';
    return '';
}


function mapBook(record: BooksResponse): Book {
    const audioUrls = (record.audioFiles || []).map(file => getFileUrl(record, 'audioFiles', file));
    return {
        id: record.id,
        title: record.title,
        author: record.author,
        coverImageUrl: getFileUrl(record, 'cover'),
        synopsis: record.description,
        durationMinutes: (record.durationSec || 0) / 60,
        audioUrls: audioUrls,
    };
}

function mapChallenge(record: ChallengesResponse): Challenge {
    const badge = record.expand?.badge as BadgesResponse | undefined;
    return {
        id: record.id,
        title: record.title,
        description: record.description,
        imageUrl: getFileUrl(record, 'image'),
        requiredBooks: record.required_books || [],
        badge: badge ? mapBadge(badge) : { id: 'unknown', name: 'Unknown Badge', iconUrl: '' },
    };
}

function mapBadge(record: BadgesResponse): Badge {
    return {
        id: record.id,
        name: record.title,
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
        date: record.endedAt,
        distance: record.distanceKm,
        durationSec: record.durationSec,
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
        // This is not a critical error, as a user might not have any progress yet.
        console.log("Could not fetch user progress from PocketBase (this may be normal for new users):", error);
        return [];
    }
}

async function getEarnedBadges(userId: string, allProgress: UserProgress[]): Promise<Badge[]> {
    try {
        const challenges = await getChallenges();
        const earnedBadges: Badge[] = [];

        for (const challenge of challenges) {
            if (challenge.requiredBooks && challenge.requiredBooks.length > 0) {
                const completedBooks = challenge.requiredBooks.filter(bookId => {
                    const progress = allProgress.find(p => p.book?.id === bookId);
                    return progress && progress.progressPercent >= 100;
                });
                if (completedBooks.length === challenge.requiredBooks.length) {
                    if (challenge.badge) {
                        earnedBadges.push(challenge.badge);
                    }
                }
            }
        }
        return earnedBadges;
    } catch(e) {
        console.error("Could not determine earned badges", e);
        return [];
    }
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
        const booksFinished = allUserProgress.filter(p => p.progressPercent >= 100).length;
        const booksInProgress = allUserProgress.filter(p => p.progressPercent > 0 && p.progressPercent < 100).length;

        const totalKilometers = runHistory.reduce((sum, run) => sum + run.distance, 0);

        const totalDurationSeconds = runHistory.reduce((sum, run) => sum + (run.durationSec || 0), 0);
        const totalHours = totalDurationSeconds / 3600;
        
        const avgPaceSecondsPerKm = totalKilometers > 0 ? totalDurationSeconds / totalKilometers : 0;
        
        const paceMinutes = Math.floor(avgPaceSecondsPerKm / 60);
        const paceSeconds = Math.floor(avgPaceSecondsPerKm % 60).toString().padStart(2, '0');
        const avgPace = totalKilometers > 0 ? `${paceMinutes}'${paceSeconds}"` : "0'00\"";

        return {
            booksFinished,
            booksInProgress,
            totalKilometers,
            totalHours,
            avgPace,
        };
    } catch (error) {
        console.error("Could not calculate user stats:", error);
        return {
            booksFinished: 0,
            booksInProgress: 0,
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
        const [userRecord, runHistory, allUserProgress] = await Promise.all([
            pb.collection('users').getOne(userId),
            getRunHistory(userId),
            getUserProgress(userId),
        ]);

        const earnedBadges = await getEarnedBadges(userId, allUserProgress);
        
        const stats = getUserStats(runHistory, allUserProgress);

        return {
            id: userRecord.id,
            name: userRecord.name || userRecord.username,
            avatarUrl: getFileUrl(userRecord, 'avatar'),
            weight_kg: userRecord.weight_kg,
            height_cm: userRecord.height_cm,
            adm: userRecord.adm,
            stats,
            badges: earnedBadges,
            runHistory,
            progress: allUserProgress,
        };
    } catch (error) {
        console.error(`Error fetching user ${userId}:`, error);
        return null;
    }
}

export async function getBookProgressForUser(userId: string, bookId: string): Promise<UserProgress | null> {
    if (!userId || !bookId) return null;
    try {
        const records = await pb.collection('user_progress').getFullList({
            filter: `user.id = "${userId}" && book.id = "${bookId}"`,
            expand: 'book',
        });
        if (records.length > 0) {
            return mapUserProgress(records[0]);
        }
        return null;
    } catch (error) {
        // This can happen if a user has never read this book, so we don't need to log it as a big error
        console.log(`No progress found for book ${bookId} for user ${userId}. Assuming new book.`);
        return null;
    }
}

export async function updateUserProfile(userId: string, data: { name?: string; weight_kg?: number; height_cm?: number }) {
    if (!userId) throw new Error("User ID is required to update profile.");
    try {
        const updatedRecord = await pb.collection('users').update(userId, data);
        return updatedRecord;
    } catch (error) {
        console.error("Failed to update user profile:", error);
        throw error;
    }
}

export async function createBook(textData: object, fileData?: FormData) {
    try {
        // Step 1: Create the record with text data first
        const record = await pb.collection('books').create(textData);

        // Step 2: If the first step was successful and there are files, update the record with files
        if (fileData) {
             const updatedRecord = await pb.collection('books').update(record.id, fileData);
             return mapBook(updatedRecord);
        }
        
        return mapBook(record);
    } catch (error: any) {
        console.error("----------- DETAILED POCKETBASE ERROR -----------");
        console.error("Failed to create book:", error);
        if (error && typeof error === 'object' && 'response' in error) {
            console.error("PocketBase Response:", JSON.stringify(error.response, null, 2));
        }
        console.error("----------- END DETAILED POCKETBASE ERROR -----------");
        throw error;
    }
}

export async function updateBook(id: string, data: FormData | object) {
    try {
        const record = await pb.collection('books').update(id, data);
        return mapBook(record);
    } catch (error: any) {
        console.error(`----------- DETAILED POCKETBASE ERROR (UPDATE ${id}) -----------`);
        console.error("Failed to update book:", error);
        if (error && typeof error === 'object' && 'response' in error) {
            console.error("PocketBase Response:", JSON.stringify(error.response, null, 2));
        }
        console.error("----------- END DETAILED POCKETBASE ERROR -----------");
        throw error;
    }
}

export async function deleteBook(id: string) {
    try {
        await pb.collection('books').delete(id);
    } catch (error: any) {
        // Log detalhado do erro
        console.error(`----------- DETAILED POCKETBASE ERROR (DELETE ${id}) -----------`);
        console.error("Failed to delete book:", error);
        if (error && typeof error === 'object' && 'response' in error) {
            console.error("PocketBase Response:", JSON.stringify(error.response, null, 2));
        }
        console.error("----------- END DETAILED POCKETBASE ERROR -----------");
        throw error;
    }
}


function mapAppSettings(record: AppSettingsResponse): AppSettings {
    return {
        id: record.id,
        logoUrl: record.logo ? getFileUrl(record, 'logo') : undefined,
        faviconUrl: record.favicon ? getFileUrl(record, 'favicon') : undefined,
        showLogoText: record.show_logo_text,
    };
}

export async function getAppSettings(): Promise<AppSettings | null> {
    try {
        const records = await pb.collection('app_settings').getFullList({ sort: '-created' });
        if (records.length > 0) {
            return mapAppSettings(records[0]);
        }
        return null; // No settings found
    } catch (error) {
        console.error("Could not fetch app settings from PocketBase. Have you created the 'app_settings' collection and at least one record?", error);
        return null;
    }
}

export async function updateAppSettings(id: string, data: FormData) {
    try {
        const record = await pb.collection('app_settings').update(id, data);
        return mapAppSettings(record);
    } catch (error: any) {
        console.error(`----------- DETAILED POCKETBASE ERROR (UPDATE AppSettings ${id}) -----------`);
        console.error("Failed to update app settings:", error);
        if (error && typeof error === 'object' && 'response' in error) {
            console.error("PocketBase Response:", JSON.stringify(error.response, null, 2));
        }
        console.error("----------- END DETAILED POCKETBASE ERROR -----------");
        throw error;
    }
}
