import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { books, userProgress } from "@/lib/data";
import { BookUp } from "lucide-react";
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import Link from 'next/link';
import { Progress } from "@/components/ui/progress";


export default function InProgressBooks() {
    const inProgress = userProgress.map(progress => {
        const book = books.find(b => b.id === progress.bookId);
        return { ...progress, book };
    }).filter(item => item.book);

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <BookUp className="h-5 w-5 text-primary" />
                    Livros em Andamento
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {inProgress.map(item => {
                        if (!item.book) return null;
                        const coverImage = placeholderImages.placeholderImages.find(p => p.id === item.book.coverImageId);
                        return (
                            <div key={item.book.id} className="flex items-center gap-4">
                                {coverImage &&
                                    <Image
                                        src={coverImage.imageUrl}
                                        alt={item.book.title}
                                        width={40}
                                        height={60}
                                        className="rounded-md object-cover"
                                        data-ai-hint={coverImage.imageHint}
                                     />
                                }
                                <div className="flex-1">
                                    <h4 className="font-semibold truncate">{item.book.title}</h4>
                                    <p className="text-xs text-muted-foreground">{item.book.author}</p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <Progress value={item.progressPercent} className="h-2 flex-1" />
                                        <span className="text-xs font-medium text-muted-foreground">{item.progressPercent}%</span>
                                    </div>
                                </div>
                                <Link href={`/run/${item.book.id}`}>
                                    <Button size="sm" variant="outline">Continuar</Button>
                                </Link>
                            </div>
                        )
                    })}
                </div>
            </CardContent>
        </Card>
    )
}
