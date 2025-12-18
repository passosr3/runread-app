import ChallengeCard from "@/components/challenges/challenge-card";
import { getChallenges, getMockUser } from "@/lib/data-service";
import { notFound } from "next/navigation";

export default async function ChallengesPage() {
    const challenges = await getChallenges();
    const user = await getMockUser();

    if (!user) {
        return notFound();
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
