import { books } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Star, Zap } from "lucide-react";
import Link from "next/link";
import PaceEstimator from "@/components/library/pace-estimator";

export default function BookDetailPage({ params }: { params: { id: string } }) {
    const book = books.find(b => b.id === params.id);

    if (!book) {
        notFound();
    }

    const coverImage = placeholderImages.placeholderImages.find(p => p.id === book.coverImageId);

    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                    {coverImage &&
                        <Image
                            src={coverImage.imageUrl}
                            alt={book.title}
                            width={400}
                            height={600}
                            className="rounded-lg shadow-2xl w-full"
                            data-ai-hint={coverImage.imageHint}
                        />
                    }
                     <Link href={`/run/${book.id}`} className="w-full">
                        <Button size="lg" className="w-full mt-6">
                            <Zap className="mr-2 h-5 w-5" />
                            Correr com este Livro
                        </Button>
                    </Link>
                </div>
                <div className="md:col-span-2 space-y-6">
                    <div>
                        <Badge variant="secondary" className="mb-2">{book.genre}</Badge>
                        <h1 className="text-4xl font-bold font-headline">{book.title}</h1>
                        <p className="text-xl text-muted-foreground mt-1">por {book.author}</p>
                    </div>
                    
                    <div className="flex items-center gap-6 text-sm">
                        <div className="flex items-center gap-2">
                            <Star className="w-5 h-5 text-primary" />
                            <span className="font-semibold">{book.rating} / 5.0</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-5 h-5 text-primary" />
                            <span className="font-semibold">{Math.floor(book.durationMinutes / 60)}h {book.durationMinutes % 60}m</span>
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
