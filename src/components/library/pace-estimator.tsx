import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit } from "lucide-react";
import PaceEstimatorClient from "./pace-estimator-client";

type PaceEstimatorProps = {
    bookDurationMinutes: number;
}

export default function PaceEstimator({ bookDurationMinutes }: PaceEstimatorProps) {
    return (
        <Card className="bg-muted/30">
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <BrainCircuit className="h-5 w-5 text-primary" />
                    Estime Sua Corrida
                </CardTitle>
                <CardDescription>
                    Use nossa ferramenta de IA para ver quanto tempo levará para terminar este livro em sua corrida.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <PaceEstimatorClient bookDurationMinutes={bookDurationMinutes} />
            </CardContent>
        </Card>
    )
}
