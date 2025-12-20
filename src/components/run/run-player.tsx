'use client'

import { useState, useEffect, useRef } from 'react';
import type { Book } from '@/lib/types';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Pause, Play, Square, SkipBack, SkipForward, X } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import Link from 'next/link';
import { Card } from '../ui/card';
import { useRouter } from 'next/navigation';
import { pb } from '@/lib/pocketbase';
import { Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';

type RunPlayerProps = {
    book: Book;
};

type RunState = 'idle' | 'countdown' | 'running' | 'paused' | 'saving';

export default function RunPlayer({ book }: RunPlayerProps) {
    const router = useRouter();
    const { user } = useAuth();
    const userId = user?.id;

    const [runState, setRunState] = useState<RunState>('idle');
    const [countdown, setCountdown] = useState(3);

    const [isLoading, setIsLoading] = useState(true);
    const [progressRecordId, setProgressRecordId] = useState<string | null>(null);

    const [startTime, setStartTime] = useState<Date | null>(null);
    const [elapsedTime, setElapsedTime] = useState(0); // in seconds
    const [distance, setDistance] = useState(0); // in km
    const [currentPace, setCurrentPace] = useState(330); // seconds per km (5'30")
    
    // --- Audio State ---
    const audioRef = useRef<HTMLAudioElement>(null);
    const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
    const [audioPosition, setAudioPosition] = useState(0); // Cumulative seconds across all tracks

    const bookTotalSeconds = book.durationMinutes * 60;
    const audioProgressPercent = bookTotalSeconds > 0 ? (audioPosition / bookTotalSeconds) * 100 : 0;
    
    const [bookTimeRemaining, setBookTimeRemaining] = useState(bookTotalSeconds);

    // Fetch initial progress
    useEffect(() => {
        async function fetchProgress() {
            if (!userId) {
                setIsLoading(false);
                return;
            };

            try {
                const progressRecords = await pb.collection('user_progress').getFullList({
                    filter: `user.id = "${userId}" && book.id = "${book.id}"`
                });

                let savedPosition = 0;
                if (progressRecords.length > 0) {
                    const record = progressRecords[0];
                    setProgressRecordId(record.id);
                    savedPosition = record.last_position_seconds || 0;
                    setAudioPosition(savedPosition);
                }

                // Determine which track and what time to start from
                let cumulativeDuration = 0;
                let trackFound = false;
                // Assuming average duration per track if individual ones aren't stored
                const avgTrackDuration = bookTotalSeconds / book.audioUrls.length;

                for (let i = 0; i < book.audioUrls.length; i++) {
                    const trackDuration = avgTrackDuration; // Use approximation
                    if (savedPosition < cumulativeDuration + trackDuration) {
                        setCurrentTrackIndex(i);
                        if (audioRef.current) {
                           audioRef.current.src = book.audioUrls[i];
                           audioRef.current.currentTime = savedPosition - cumulativeDuration;
                        }
                        trackFound = true;
                        break;
                    }
                    cumulativeDuration += trackDuration;
                }
                 if (!trackFound && book.audioUrls.length > 0) {
                    // Fallback to first track if something goes wrong
                    setCurrentTrackIndex(0);
                    if (audioRef.current) {
                        audioRef.current.src = book.audioUrls[0];
                        audioRef.current.currentTime = 0;
                    }
                }

            } catch (error) {
                console.warn("Could not fetch user progress (might be a new book)", error);
                 if (audioRef.current && book.audioUrls.length > 0) {
                    audioRef.current.src = book.audioUrls[0];
                }
            } finally {
                setIsLoading(false);
            }
        }
        fetchProgress();
    }, [book.id, userId, book.audioUrls, bookTotalSeconds]);
    
    // Countdown timer
    useEffect(() => {
        if (runState !== 'countdown') return;

        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
            return () => clearTimeout(timer);
        } else {
            setRunState('running');
            setStartTime(new Date());
        }
    }, [runState, countdown]);


    // Main run timer and audio sync
    useEffect(() => {
        let interval: NodeJS.Timeout | null = null;
        
        if (runState === 'running') {
            audioRef.current?.play().catch(e => console.error("Audio play failed:", e));
            
            interval = setInterval(() => {
                setElapsedTime(prev => prev + 1);
                setDistance(prev => prev + 1 / currentPace);
            }, 1000);
        } else if (runState === 'paused') {
            audioRef.current?.pause();
        }
        
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [runState, currentPace]);

    // Audio element event listeners
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const handleTimeUpdate = () => {
            let baseTime = 0;
            const avgDuration = bookTotalSeconds / book.audioUrls.length;
            baseTime = currentTrackIndex * avgDuration;
            
            const currentTotalPosition = baseTime + audio.currentTime;
            setAudioPosition(currentTotalPosition);
            setBookTimeRemaining(bookTotalSeconds - currentTotalPosition);
        };

        const handleEnded = () => {
            if (currentTrackIndex < book.audioUrls.length - 1) {
                setCurrentTrackIndex(prev => prev + 1);
            } else {
                setRunState('paused'); 
            }
        };

        audio.addEventListener('timeupdate', handleTimeUpdate);
        audio.addEventListener('ended', handleEnded);

        return () => {
            audio.removeEventListener('timeupdate', handleTimeUpdate);
            audio.removeEventListener('ended', handleEnded);
        };
    }, [currentTrackIndex, book.audioUrls.length, bookTotalSeconds]);

    // Effect to change audio source when track index changes
     useEffect(() => {
        if (audioRef.current && book.audioUrls[currentTrackIndex]) {
            // Only change src if it's different to prevent reloads
            const currentSrc = audioRef.current.currentSrc;
            const newSrc = book.audioUrls[currentTrackIndex];
            if (currentSrc !== newSrc) {
                 audioRef.current.src = newSrc;
            }
            
            if(runState === 'running') {
                audioRef.current.play().catch(e => console.error("Audio play failed on track change:", e));
            }
        }
    }, [currentTrackIndex, book.audioUrls, runState]);


    const handleSeek = (seconds: number) => {
        const newPosition = Math.max(0, Math.min(bookTotalSeconds, audioPosition + seconds));
        // This is a simplified seek; it doesn't cross track boundaries.
        // A more complex implementation would be needed for that.
        if (audioRef.current) {
            audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime + seconds);
        }
        setAudioPosition(newPosition);
    };

    const formatTime = (seconds: number) => {
        if (isNaN(seconds) || seconds < 0) seconds = 0;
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

    const handleFinishRun = async () => {
        if (!userId || !startTime) return;
        setRunState('saving');
        
        audioRef.current?.pause();
        const endTime = new Date();

        try {
            // 1. Save Run History
            await pb.collection('runs').create({
                user: userId,
                book: book.id,
                startedAt: startTime.toISOString(),
                endedAt: endTime.toISOString(),
                distanceKm: distance,
                durationSec: elapsedTime,
            });

            // 2. Update User Progress
            const finalProgressPercent = Math.min(100, (audioPosition / bookTotalSeconds) * 100);
            const data = {
                user: userId,
                book: book.id,
                progress_percent: finalProgressPercent,
                last_position_seconds: audioPosition,
            };

            if (progressRecordId) {
                await pb.collection('user_progress').update(progressRecordId, data);
            } else {
                await pb.collection('user_progress').create(data);
            }
             console.log("Run data saved successfully!");

        } catch (error) {
            console.error("Failed to save run data:", error);
        } finally {
            router.push('/dashboard');
        }
    };

    const handlePlayPause = () => {
        if (runState === 'running') {
            setRunState('paused');
        } else if (runState === 'paused') {
            setRunState('running');
        }
    }
    
    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-background">
                 <Loader2 className="h-8 w-8 animate-spin text-primary mr-3" />
                <p className="text-foreground">Carregando sua corrida...</p>
            </div>
        );
    }
    
    if (runState === 'countdown') {
        return (
             <div className="relative min-h-screen w-full flex flex-col items-center justify-center text-white p-4">
                 <Image
                    src={book.coverImageUrl}
                    alt={book.title}
                    fill
                    className="object-cover z-0 opacity-10"
                />
                <div className="absolute inset-0 bg-background/80 z-0" />
                <div className="relative z-10 text-center">
                    <p className="text-9xl font-bold font-mono">{countdown > 0 ? countdown : '▶'}</p>
                    <p className="text-2xl mt-4 text-muted-foreground">{countdown > 0 ? 'Prepare-se...' : 'Começar!'}</p>
                </div>
            </div>
        )
    }


    return (
        <div className="relative min-h-screen w-full flex flex-col items-center justify-between text-white p-4 sm:p-6 md:p-8">
            {/* Hidden Audio Player */}
            <audio ref={audioRef} />

            <Image
                src={book.coverImageUrl}
                alt={book.title}
                fill
                className="object-cover z-0 opacity-10"
            />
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
               {runState === 'idle' ? (
                    <div className="text-center">
                        <Button size="lg" className="h-24 w-auto px-12 text-2xl rounded-full" onClick={() => setRunState('countdown')}>
                            INICIAR
                        </Button>
                    </div>
                ) : (
                    <>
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
                    </>
                )}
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

                {runState !== 'idle' && (
                    <>
                        <div className="flex items-center justify-center gap-4">
                            <Button variant="ghost" size="icon" className="h-16 w-16" onClick={() => handleSeek(-30)}>
                                <SkipBack className="h-8 w-8"/>
                            </Button>
                            <Button
                                size="icon"
                                className="h-20 w-20 rounded-full"
                                onClick={handlePlayPause}
                            >
                                {runState === 'running' ? <Pause className="h-10 w-10"/> : <Play className="h-10 w-10 ml-1"/>}
                            </Button>
                            <Button variant="ghost" size="icon" className="h-16 w-16" onClick={() => handleSeek(30)}>
                                <SkipForward className="h-8 w-8"/>
                            </Button>
                        </div>
                        <Button 
                            variant="destructive" 
                            size="lg" 
                            className="w-full" 
                            onClick={handleFinishRun}
                            disabled={runState === 'saving'}
                        >
                            {runState === 'saving' ? (
                                <Loader2 className="mr-2 h-5 w-5 animate-spin"/>
                            ) : (
                                <Square className="mr-2 h-5 w-5"/>
                            )}
                            Terminar Corrida
                        </Button>
                    </>
                )}
            </footer>
        </div>
    )
}

    