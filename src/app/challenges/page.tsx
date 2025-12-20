import ChallengeCard from "@/components/challenges/challenge-card";
import { getChallenges } from "@/lib/data-service";
import { notFound } from "next/navigation";

const MOCK_USER_ID = 'pvl44h0l3f2cb09';

export default async function ChallengesPage() {
    const challenges = await getChallenges();

    return (
        <div className="p-4 sm:p-6 md:p-8 space-y-8">
            <header>
                <h1 className="text-3xl font-bold font-headline">Desafios RunRead</h1>
                <p className="text-muted-foreground">Encare um desafio, complete os livros e ganhe seu emblema.</p>
            </header>

            <div className="grid md:grid-cols-2 gap-8">
                {challenges.map(challenge => (
                    <ChallengeCard key={challenge.id} challenge={challenge} userId={MOCK_USER_ID} />
                ))}
            </div>
        </div>
    )
}
