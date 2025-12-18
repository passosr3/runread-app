import ChallengeCard from "@/components/challenges/challenge-card";
import { challenges } from "@/lib/data";

export default function ChallengesPage() {
    return (
        <div className="p-4 sm:p-6 md:p-8 space-y-8">
            <header>
                <h1 className="text-3xl font-bold font-headline">Run4Book Challenges</h1>
                <p className="text-muted-foreground">Take on a challenge, complete the books, and earn your badge.</p>
            </header>

            <div className="grid md:grid-cols-2 gap-8">
                {challenges.map(challenge => (
                    <ChallengeCard key={challenge.id} challenge={challenge} />
                ))}
            </div>
        </div>
    )
}
