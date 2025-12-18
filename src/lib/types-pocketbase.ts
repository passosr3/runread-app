/**
* This file was @generated using pocketbase-typegen
*/

import type PocketBase from 'pocketbase'
import type { RecordService } from 'pocketbase'

export enum Collections {
	Badges = "badges",
	Books = "books",
	Challenges = "challenges",
	RunHistory = "run_history",
	UserEarnedBadges = "user_earned_badges",
	UserProgress = "user_progress",
	Users = "users",
}

// Alias types for improved usability
export type IsoDateString = string
export type RecordIdString = string
export type HTMLString = string

// System fields
export type BaseSystemFields<T = never> = {
	id: RecordIdString
	created: IsoDateString
	updated: IsoDateString
	collectionId: string
	collectionName: Collections
	expand?: T
}

export type AuthSystemFields<T = never> = {
	email: string
	emailVisibility: boolean
	username: string
	verified: boolean
} & BaseSystemFields<T>

// Record types for each collection

export type BadgesRecord = {
	icon_name?: string
	name?: string
}

export type BooksRecord = {
	author?: string
	cover_image?: string
	duration_minutes?: number
	genre?: string
	rating?: number
	synopsis?: string
	title?: string
}

export type ChallengesRecord = {
	badge?: RecordIdString
	description?: string
	image?: string
	required_books?: RecordIdString[]
	title?: string
}

export type RunHistoryRecord = {
	date?: IsoDateString
	distance_km?: number
	user?: RecordIdString
}

export type UserEarnedBadgesRecord = {
	badge?: RecordIdString
	user?: RecordIdString
}

export type UserProgressRecord = {
	book?: RecordIdString
	last_position_seconds?: number
	progress_percent?: number
	user?: RecordIdString
}

export type UsersRecord = {
	avatar?: string
	height_cm?: number
	name?: string
	weight_kg?: number
}

// Response types include system fields and match responses from the PocketBase API
export type BadgesResponse<Texpand = unknown> = Required<BadgesRecord> & BaseSystemFields<Texpand>
export type BooksResponse<Texpand = unknown> = Required<BooksRecord> & BaseSystemFields<Texpand>
export type ChallengesResponse<Texpand = unknown> = Required<ChallengesRecord> & BaseSystemFields<Texpand>
export type RunHistoryResponse<Texpand = unknown> = Required<RunHistoryRecord> & BaseSystemFields<Texpand>
export type UserEarnedBadgesResponse<Texpand = unknown> = Required<UserEarnedBadgesRecord> & BaseSystemFields<Texpand>
export type UserProgressResponse<Texpand = unknown> = Required<UserProgressRecord> & BaseSystemFields<Texpand>
export type UsersResponse<Texpand = unknown> = Required<UsersRecord> & AuthSystemFields<Texpand>

// Types containing all Records and Responses, useful for creating typing helper functions

export type CollectionRecords = {
	badges: BadgesRecord
	books: BooksRecord
	challenges: ChallengesRecord
	run_history: RunHistoryRecord
	user_earned_badges: UserEarnedBadgesRecord
	user_progress: UserProgressRecord
	users: UsersRecord
}

export type CollectionResponses = {
	badges: BadgesResponse
	books: BooksResponse
	challenges: ChallengesResponse
	run_history: RunHistoryResponse
	user_earned_badges: UserEarnedBadgesResponse
	user_progress: UserProgressResponse
	users: UsersResponse
}

// Type for usage with type asserted PocketBase instance
// https://github.com/pocketbase/js-sdk#specify-typescript-definitions

export type TypedPocketBase = PocketBase & {
	collection(idOrName: 'badges'): RecordService<BadgesResponse>
	collection(idOrName: 'books'): RecordService<BooksResponse>
	collection(idOrName: 'challenges'): RecordService<ChallengesResponse>
	collection(idOrName: 'run_history'): RecordService<RunHistoryResponse>
	collection(idOrName: 'user_earned_badges'): RecordService<UserEarnedBadgesResponse>
	collection(idOrName: 'user_progress'): RecordService<UserProgressResponse>
	collection(idOrName: 'users'): RecordService<UsersResponse>
}
