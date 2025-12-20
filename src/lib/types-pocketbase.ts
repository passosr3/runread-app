/**
* This file was @generated using pocketbase-typegen
*/

import type PocketBase from 'pocketbase'
import type { RecordService } from 'pocketbase'

export enum Collections {
	Badges = "badges",
	Books = "books",
	Challenges = "challenges",
	Runs = "runs",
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
	title?: string
    description?: string
	icon?: string
}

export type BooksRecord = {
	title?: string
	author?: string
	description?: string
	cover?: string
	audioUrl?: string
	durationSec?: number
    rating?: number
    genre?: string
}

export type ChallengesRecord = {
	title?: string
	description?: string
	image?: string
	required_books?: RecordIdString[]
	badge?: RecordIdString
}

export type RunsRecord = {
    user?: RecordIdString
    book?: RecordIdString
    startedAt?: IsoDateString
    endedAt?: IsoDateString
    distanceKm?: number
    durationSec?: number
	date?: IsoDateString
	distance_km?: number
}

export type UserProgressRecord = {
	book?: RecordIdString
	last_position_seconds?: number
	progress_percent?: number
	user?: RecordIdString
}

export type UsersRecord = {
	name?: string
	avatar?: string
	weight_kg?: number
	height_cm?: number
}

// Response types include system fields and match responses from the PocketBase API
export type BadgesResponse<Texpand = unknown> = Required<BadgesRecord> & BaseSystemFields<Texpand>
export type BooksResponse<Texpand = unknown> = Required<BooksRecord> & BaseSystemFields<Texpand>
export type ChallengesResponse<Texpand = unknown> = Required<ChallengesRecord> & BaseSystemFields<Texpand>
export type RunsResponse<Texpand = unknown> = Required<RunsRecord> & BaseSystemFields<Texpand>
export type UserProgressResponse<Texpand = unknown> = Required<UserProgressRecord> & BaseSystemFields<Texpand>
export type UsersResponse<Texpand = unknown> = Required<UsersRecord> & AuthSystemFields<Texpand>

// Types containing all Records and Responses, useful for creating typing helper functions

export type CollectionRecords = {
	badges: BadgesRecord
	books: BooksRecord
	challenges: ChallengesRecord
	runs: RunsRecord
	user_progress: UserProgressRecord
	users: UsersRecord
}

export type CollectionResponses = {
	badges: BadgesResponse
	books: BooksResponse
	challenges: ChallengesResponse
	runs: RunsResponse
	user_progress: UserProgressResponse
	users: UsersResponse
}

// Type for usage with type asserted PocketBase instance
// https://github.com/pocketbase/js-sdk#specify-typescript-definitions

export type TypedPocketBase = PocketBase & {
	collection(idOrName: 'badges'): RecordService<BadgesResponse>
	collection(idOrName: 'books'): RecordService<BooksResponse>
	collection(idOrName: 'challenges'): RecordService<ChallengesResponse>
	collection(idOrName: 'runs'): RecordService<RunsResponse>
	collection(idOrName: 'user_progress'): RecordService<UserProgressResponse>
	collection(idOrName: 'users'): RecordService<UsersResponse>
}
