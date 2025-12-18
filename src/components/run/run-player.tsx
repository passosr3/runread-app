'use client'

import { useState, useEffect, useMemo } from 'react';
import type { Book } from '@/lib/types';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { Button } from '@/components/ui/button';
import { Pause, Play, Square, SkipBack, SkipForward, X } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { userProgress } from '@/lib/data';
import Link from 'next/link';
import { Card } from '../ui/card';
import { useRouter } from 'next/navigation';

type RunPlayerProps = {
    book: Book;
};

export default function RunPlayer({ book }: RunPlayerProps) {
    const router = useRouter();
    const coverImage = placeholderImages.placeholderImages.find(p => p.id === book.coverImageId);
    
    const initialProgress = useMemo(() => userProgress.find(p => p.bookId === book.id) || { lastPositionSeconds: 0, progressPercent: 0 }, [book.id]);

    const [isPlaying, setIsPlaying] = useState(true);
    const [elapsedTime, setElapsedTime] = useState(0); // in seconds
    const [distance, setDistance] = useState(0); // in km
    const [currentPace, setCurrentPace] = useState(330); // seconds per km (5'30")
    
    const [audioPosition, setAudioPosition] = useState(initialProgress.lastPositionSeconds);
    
    const audioProgressPercent = (audioPosition / (book.durationMinutes * 60)) * 100;

    useEffect(() => {
        let interval: NodeJS.Timeout | null = null;
        if (isPlaying) {
            interval = setInterval(() => {
                setElapsedTime(prev => prev + 1);
                setAudioPosition(prev => prev + 1);
                
                // Simulate pace variation and distance increase
                setCurrentPace(prev => prev + (Math.random() - 0.5) * 2);
                setDistance(prev => prev + 1 / currentPace);

            }, 1000);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isPlaying, currentPace]);
    
    const formatTime = (seconds: number) => {
        const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
        const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
        const s = Math.floor(seconds % 60).toString().padStart(2, '0');
        return `${h}:${m}:${s}`;
    };

    const formatPace = (secondsPerKm: number) => {
        const minutes = Math.floor(secondsPerKm / 60);
        const seconds = Math.floor(secondsPerKm % 60).toString().padStart(2, '0');
        return `${minutes}'${seconds}"`;
    };

    const handleFinishRun = () => {
        // Here you would typically save the run data
        console.log("Run finished!");
        router.push('/dashboard');
    };

    const bookTimeRemaining = (book.durationMinutes * 60) - audioPosition;

    return (
        <div className="relative min-h-screen w-full flex flex-col items-center justify-between text-white p-4 sm:p-6 md:p-8">
            {coverImage && (
                <Image
                    src={coverImage.imageUrl}
                    alt={book.title}
                    fill
                    className="object-cover z-0 opacity-10"
                    data-ai-hint={coverImage.imageHint}
                />
            )}
             <div className="absolute inset-0 bg-background/80 z-0" />
            
            <header className="relative z-10 w-full flex justify-between items-center">
                <div>
                    <h1 className="text-xl font-bold font-headline truncate max-w-[200px] sm:max-w-xs">{book.title}</h1>
                    <p className="text-sm text-muted-foreground">{book.author}</p>
                </div>
                <Link href="/dashboard">
                    <Button variant="ghost" size="icon">
                        <X className="h-6 w-6" />
                    </Button>
                </Link>
            </header>

            <main className="relative z-10 flex flex-col items-center gap-8 my-8">
                <div className="text-center">
                    <p className="text-muted-foreground">Tempo</p>
                    <p className="text-7xl sm:text-8xl font-bold font-mono tracking-tighter">{formatTime(elapsedTime)}</p>
                </div>
                <div className="grid grid-cols-2 gap-8 text-center w-full max-w-sm">
                    <div>
                        <p className="text-muted-foreground">Distância</p>
                        <p className="text-4xl font-bold font-mono">{distance.toFixed(2)} <span className="text-xl">km</span></p>
                    </div>
                    <div>
                        <p className="text-muted-foreground">Ritmo</p>
                        <p className="text-4xl font-bold font-mono">{formatPace(currentPace)} <span className="text-xl">/km</span></p>
                    </div>
                </div>
            </main>

            <footer className="relative z-10 w-full max-w-md space-y-6">
                <Card className="bg-white/5 border-white/10 p-4">
                    <div className="space-y-2">
                        <div className="flex justify-between items-center text-xs text-muted-foreground">
                            <span>Progresso do Livro</span>
                            <span>{formatTime(bookTimeRemaining)} restantes</span>
                        </div>
                        <Progress value={audioProgressPercent} className="h-2"/>
                    </div>
                </Card>

                <div className="flex items-center justify-center gap-4">
                    <Button variant="ghost" size="icon" className="h-16 w-16">
                        <SkipBack className="h-8 w-8"/>
                    </Button>
                    <Button
                        size="icon"
                        className="h-20 w-20 rounded-full"
                        onClick={() => setIsPlaying(p => !p)}
                    >
                        {isPlaying ? <Pause className="h-10 w-10"/> : <Play className="h-10 w-10 ml-1"/>}
                    </Button>
                    <Button variant="ghost" size="icon" className="h-16 w-16">
                        <SkipForward className="h-8 w-8"/>
                    </Button>
                </div>
                <Button variant="destructive" size="lg" className="w-full" onClick={handleFinishRun}>
                    <Square className="mr-2 h-5 w-5"/>
                    Terminar Corrida
                </Button>
            </footer>
        </div>
    )
}
