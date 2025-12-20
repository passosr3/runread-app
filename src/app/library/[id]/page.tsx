'use client'

import { getBook, getBookProgressForUser } from "@/lib/data-service";
import { notFound } from "next/navigation";
import Image from 'next/image';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Star, Zap, CheckCircle2, PlayCircle, Loader2 } from "lucide-react";
import Link from "next/link";
import PaceEstimator from "@/components/library/pace-estimator";
import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { Book as BookType, UserProgress as UserProgressType } from "@/lib/types";

export default function BookDetailPage({ params }: { params: { id: string } }) {
    const { user } = useAuth();
    const [book, setBook] = useState<BookType | null>(null);
    const [progress, setProgress] = useState<UserProgressType | null>(null);
    const [loading, setLoading] = useState(true);
    const bookId = params.id;

    useEffect(() => {
        async function loadBookData() {
            if (!user || !bookId) return;
            setLoading(true);
            try {
                const fetchedBook = await getBook(bookId);
                if (fetchedBook) {
                    setBook(fetchedBook);
                    const bookProgress = await getBookProgressForUser(user.id, fetchedBook.id);
                    setProgress(bookProgress);
                } else {
                     // If the book is not found after trying, trigger notFound
                    setBook(null);
                    notFound();
                }
            } catch (error) {
                console.error("Failed to load book data", error);
                setBook(null);
                notFound();
            }
            setLoading(false);
        }

        loadBookData();
    }, [bookId, user]);

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    if (!book) {
        // This will be caught by the notFound() calls in useEffect, but it's a good safeguard.
        return null;
    }

    const getStatusBadge = () => {
        const percent = progress?.progressPercent || 0;
        
        if (percent >= 100) {
            return (
                <Badge variant="secondary" className="bg-green-500/10 text-green-400 border-green-500/20">
                    <CheckCircle2 className="mr-1.5 h-4 w-4" />
                    Concluído
                </Badge>
            )
        }
        if (percent > 0) {
             return (
                 <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                    {Math.ceil(percent)}% em andamento
                </Badge>
            )
        }
        return (
            <Badge variant="secondary" className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                <PlayCircle className="mr-1.5 h-4 w-4" />
                Não iniciado
            </Badge>
        )
    }

    const totalMinutes = book.durationMinutes;
    const hours = Math.floor(totalMinutes / 60);
    const minutes = Math.round(totalMinutes % 60);


    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                    <Image
                        src={book.coverImageUrl}
                        alt={book.title}
                        width={400}
                        height={600}
                        className="rounded-lg shadow-2xl w-full"
                    />
                     <Link href={`/run/${book.id}`} className="w-full">
                        <Button size="lg" className="w-full mt-6">
                            <Zap className="mr-2 h-5 w-5" />
                            {progress && progress.progressPercent > 0 && progress.progressPercent < 100 ? 'Continuar Corrida' : 'Correr com este Livro'}
                        </Button>
                    </Link>
                </div>
                <div className="md:col-span-2 space-y-6">
                    <div className="space-y-2">
                        <div className="flex items-center gap-4">
                            {getStatusBadge()}
                        </div>
                        <h1 className="text-4xl font-bold font-headline">{book.title}</h1>
                        <p className="text-xl text-muted-foreground mt-1">por {book.author}</p>
                    </div>
                    
                    <div className="flex items-center gap-6 text-sm">
                        <div className="flex items-center gap-2">
                            <Clock className="w-5 h-5 text-primary" />
                            <span className="font-semibold">{hours}h {minutes}m</span>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-2xl font-headline font-semibold mb-2">Sinopse</h2>
                        <p className="text-muted-foreground leading-relaxed">{book.synopsis}</p>
                    </div>
                    
                    <PaceEstimator bookDurationMinutes={book.durationMinutes} />
                </div>
            </div>
        </div>
    )
}
