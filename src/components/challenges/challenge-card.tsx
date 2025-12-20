'use client'

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { Challenge } from "@/lib/types";
import { getUserProgress } from "@/lib/data-service";
import Image from "next/image";
import { Award } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";

type ChallengeCardProps = {
    challenge: Challenge;
}

export default function ChallengeCard({ challenge }: ChallengeCardProps) {
    const { user } = useAuth();
    const [progress, setProgress] = useState(0);
    const [booksCompleted, setBooksCompleted] = useState(0);

    useEffect(() => {
        if (!user) return;
        
        const userProgressList = user.progress;

        if (challenge.requiredBooks && challenge.requiredBooks.length > 0) {
            const challengeBookProgress = userProgressList.filter(p => 
                p.book && challenge.requiredBooks.includes(p.book.id)
            );

            const completedCount = challengeBookProgress.filter(p => p.progressPercent >= 100).length;
            setBooksCompleted(completedCount);
            
            const progressPercentage = (completedCount / challenge.requiredBooks.length) * 100;
            setProgress(progressPercentage);
        } else {
            setProgress(0); 
        }

    }, [challenge, user]);


    const badge = challenge.badge;

    return (
        <Card className="overflow-hidden group">
            <div className="relative aspect-video">
                 <Image
                    src={challenge.imageUrl}
                    alt={challenge.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                    <h2 className="text-2xl font-bold font-headline text-white">{challenge.title}</h2>
                </div>
            </div>
            <CardContent className="p-6 space-y-4">
                <p className="text-muted-foreground">{challenge.description}</p>
                
                {challenge.requiredBooks && challenge.requiredBooks.length > 0 && (
                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium">Progresso</span>
                            <span className="text-sm font-medium text-muted-foreground">{booksCompleted} / {challenge.requiredBooks.length} livros</span>
                        </div>
                        <Progress value={progress} />
                    </div>
                )}

                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        {badge && badge.iconUrl && (
                            <Image src={badge.iconUrl} alt={badge.name} width={24} height={24} className="text-accent" />
                        )}
                        <span className="font-semibold text-accent">{badge?.name || 'Recompensa de Emblema'}</span>
                    </div>
                    <Button>
                        <Award className="mr-2 h-4 w-4" />
                        Ver Desafio
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}
