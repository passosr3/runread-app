
/**
* This file was @generated using pocketbase-typegen
*/

import type PocketBase from 'pocketbase'
import type { RecordService } from 'pocketbase'

export enum Collections {
	AppSettings = "app_settings",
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

export type AppSettingsRecord = {
	logo?: string
	favicon?: string
	show_logo_text?: boolean
}

export type BadgesRecord = {
	title: string
    description?: string
	icon?: string
}

export type BooksRecord = {
	title: string
	author: string
	description: string
	cover: string
	audioFiles?: string[]
	durationSec?: number
}

export type ChallengesRecord = {
	title: string
	description: string
	image?: string
	required_books?: RecordIdString[]
	badge?: RecordIdString
}

export type RunsRecord = {
    user: RecordIdString
    book: RecordIdString
    startedAt: IsoDateString
    endedAt: IsoDateString
    distanceKm: number
    durationSec: number
}

export type UserProgressRecord = {
	user: RecordIdString
	book: RecordIdString
	progress_percent?: number
	last_position_seconds?: number
}

export type UsersRecord = {
	name?: string
	avatar?: string
	weight_kg?: number
	height_cm?: number
    adm?: boolean
}

// Response types include system fields and match responses from the PocketBase API
export type AppSettingsResponse<Texpand = unknown> = Required<AppSettingsRecord> & BaseSystemFields<Texpand>
export type BadgesResponse<Texpand = unknown> = Required<BadgesRecord> & BaseSystemFields<Texpand>
export type BooksResponse<Texpand = unknown> = Required<BooksRecord> & BaseSystemFields<Texpand>
export type ChallengesResponse<Texpand = unknown> = Required<ChallengesRecord> & BaseSystemFields<Texpand>
export type RunsResponse<Texpand = unknown> = Required<RunsRecord> & BaseSystemFields<Texpand>
export type UserProgressResponse<Texpand = unknown> = Required<UserProgressRecord> & BaseSystemFields<Texpand>
export type UsersResponse<Texpand = unknown> = Required<UsersRecord> & AuthSystemFields<Texpand>

// Types containing all Records and Responses, useful for creating typing helper functions

export type CollectionRecords = {
	app_settings: AppSettingsRecord
	badges: BadgesRecord
	books: BooksRecord
	challenges: ChallengesRecord
	runs: RunsRecord
	user_progress: UserProgressRecord
	users: UsersRecord
}

export type CollectionResponses = {
	app_settings: AppSettingsResponse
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
	collection(idOrName: 'app_settings'): RecordService<AppSettingsResponse>
	collection(idOrName: 'badges'): RecordService<BadgesResponse>
	collection(idOrName: 'books'): RecordService<BooksResponse>
	collection(idOrName: 'challenges'): RecordService<ChallengesResponse>
	collection(idOrName: 'runs'): RecordService<RunsResponse>
	collection(idOrName: 'user_progress'): RecordService<UserProgressResponse>
	collection(idOrName: 'users'): RecordService<UsersResponse>
}
