'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getUserProgress } from "@/lib/data-service";
import { BookUp } from "lucide-react";
import Image from 'next/image';
import Link from 'next/link';
import { Progress } from "@/components/ui/progress";
import { useEffect, useState } from "react";
import type { UserProgress } from "@/lib/types";


export default function InProgressBooks({ userId }: { userId: string }) {
    const [inProgress, setInProgress] = useState<UserProgress[]>([]);

    useEffect(() => {
        async function loadProgress() {
             if (!userId) return;
            const allProgress = await getUserProgress(userId);
            setInProgress(allProgress.filter(p => p.progressPercent > 0 && p.progressPercent < 100));
        }
        loadProgress();
    }, [userId]);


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
                    {inProgress.length === 0 && (
                        <p className="text-muted-foreground text-sm">Nenhum livro em andamento. Comece um na biblioteca!</p>
                    )}
                    {inProgress.map(item => {
                        if (!item.book) return null;
                        const roundedPercent = Math.ceil(item.progressPercent);
                        return (
                            <div key={item.book.id} className="flex items-center gap-4">
                                <Image
                                    src={item.book.coverImageUrl}
                                    alt={item.book.title}
                                    width={40}
                                    height={60}
                                    className="rounded-md object-cover"
                                 />
                                <div className="flex-1">
                                    <h4 className="font-semibold truncate">{item.book.title}</h4>
                                    <p className="text-xs text-muted-foreground">{item.book.author}</p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <Progress value={item.progressPercent} className="h-2 flex-1" />
                                        <span className="text-xs font-medium text-muted-foreground">{roundedPercent}%</span>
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
