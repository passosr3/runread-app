'use client';

import ChallengeCard from "@/components/challenges/challenge-card";
import { useAuth } from "@/contexts/auth-context";
import { getChallenges } from "@/lib/data-service";
import { Challenge } from "@/lib/types";
import { useEffect, useState } from "react";

export default function ChallengesPage() {
    const { user } = useAuth();
    const [challenges, setChallenges] = useState<Challenge[]>([]);

    useEffect(() => {
        async function loadChallenges() {
            const fetchedChallenges = await getChallenges();
            setChallenges(fetchedChallenges);
        }
        loadChallenges();
    }, []);

    if (!user) {
        return null; // Or loading indicator
    }

    return (
        <div className="p-4 sm:p-6 md:p-8 space-y-8">
            <header>
                <h1 className="text-3xl font-bold font-headline">Desafios RunRead</h1>
                <p className="text-muted-foreground">Encare um desafio, complete os livros e ganhe seu emblema.</p>
            </header>

            <div className="grid md:grid-cols-2 gap-8">
                {challenges.map(challenge => (
                    <ChallengeCard key={challenge.id} challenge={challenge} userId={user.id} />
                ))}
            </div>
        </div>
    )
}
