import PocketBase from 'pocketbase';
import { type TypedPocketBase } from './types-pocketbase';

export const pb = new PocketBase(process.env.NEXT_PUBLIC_POCKETBASE_URL) as TypedPocketBase;

// centrally disable auto-cancellation
pb.autoCancellation(false);
