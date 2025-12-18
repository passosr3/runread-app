import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { Challenge } from "@/lib/types";
import { userProgress, badges } from "@/lib/data";
import Image from "next/image";
import placeholderImages from '@/lib/placeholder-images.json';
import { Award } from "lucide-react";

type ChallengeCardProps = {
    challenge: Challenge;
}

export default function ChallengeCard({ challenge }: ChallengeCardProps) {
    const image = placeholderImages.placeholderImages.find(p => p.id === challenge.imageId);
    const badge = badges.find(b => b.id === challenge.badgeId);
    
    const booksInProgress = userProgress.filter(p => challenge.requiredBooks.includes(p.bookId));
    const booksCompleted = booksInProgress.filter(p => p.progressPercent === 100).length;
    const progress = (booksCompleted / challenge.requiredBooks.length) * 100;

    return (
        <Card className="overflow-hidden group">
            <div className="relative aspect-video">
                {image && (
                     <Image
                        src={image.imageUrl}
                        alt={challenge.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={image.imageHint}
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                    <h2 className="text-2xl font-bold font-headline text-white">{challenge.title}</h2>
                </div>
            </div>
            <CardContent className="p-6 space-y-4">
                <p className="text-muted-foreground">{challenge.description}</p>
                <div>
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium">Progresso</span>
                        <span className="text-sm font-medium text-muted-foreground">{booksCompleted} / {challenge.requiredBooks.length} livros</span>
                    </div>
                    <Progress value={progress} />
                </div>
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        {badge && <badge.icon className="h-5 w-5 text-accent" />}
                        <span className="font-semibold text-accent">{badge?.name || 'Recompensa de Emblema'}</span>
                    </div>
                    <Button>
                        <Award className="mr-2 h-4 w-4" />
                        Entrar no Desafio
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}
