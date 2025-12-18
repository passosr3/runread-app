import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-center p-4">
      <AlertTriangle className="h-16 w-16 text-primary" />
      <h1 className="text-4xl font-bold font-headline">Page Not Found</h1>
      <p className="text-muted-foreground max-w-md">
        Oops! The page you are looking for does not exist. It might have been moved or deleted.
      </p>
      <Link href="/dashboard">
        <Button>Go Back to Dashboard</Button>
      </Link>
    </div>
  );
}
