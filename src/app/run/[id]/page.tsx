'use client'

import { getBook } from "@/lib/data-service";
import { notFound } from "next/navigation";
import RunPlayer from "@/components/run/run-player";
import { useEffect, useState } from "react";
import type { Book } from "@/lib/types";
import { Loader2 } from "lucide-react";

export default function RunPage({ params }: { params: { id: string } }) {
    const [book, setBook] = useState<Book | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadBook() {
            const fetchedBook = await getBook(params.id);
            if (fetchedBook) {
                setBook(fetchedBook);
            } else {
                // Handle not found case, maybe redirect or show a message
                notFound();
            }
            setLoading(false);
        }
        loadBook();
    }, [params.id]);


    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }
    
    if (!book) {
        // This case should be handled by the notFound() call inside useEffect,
        // but it's good practice to have a fallback.
        return notFound();
    }

    return (
        <RunPlayer book={book} />
    )
}
