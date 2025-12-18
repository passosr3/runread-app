import PocketBase from 'pocketbase';
import { type TypedPocketBase } from './types-pocketbase';

export const pb = new PocketBase(process.env.NEXT_PUBLIC_POCKETBASE_URL) as TypedPocketBase;

// centrally disable auto-cancellation
pb.autoCancellation(false);

export function getFileUrl(record: any, fieldName: string, fallback?: string): string {
    const file = record[fieldName];
    if (file) {
      return pb.files.getUrl(record, file);
    }
    const placeholder = placeholderImages.placeholderImages.find(p => p.id === fallback);
    return placeholder?.imageUrl || 'https://placehold.co/400x600';
  }
  
import placeholderImages from './placeholder-images.json';
