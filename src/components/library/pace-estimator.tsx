import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Footprints, Rabbit } from "lucide-react";

type PaceEstimatorProps = {
    bookDurationMinutes: number;
}

export default function PaceEstimator({ bookDurationMinutes }: PaceEstimatorProps) {
    
    // Pace médio de corrida: 6 min/km (10 km/h)
    const runningPaceMinPerKm = 6;
    const runningDistance = bookDurationMinutes / runningPaceMinPerKm;

    // Pace médio de caminhada: 10 min/km (6 km/h)
    const walkingPaceMinPerKm = 10;
    const walkingDistance = bookDurationMinutes / walkingPaceMinPerKm;

    const bookDurationHours = (bookDurationMinutes / 60).toFixed(1);

    return (
        <Card className="bg-muted/30">
            <CardHeader className="pb-4">
                <CardTitle className="font-headline flex items-center gap-2 text-lg">
                    <BrainCircuit className="h-5 w-5 text-primary" />
                    Termine este livro correndo
                </CardTitle>
                <CardDescription>
                    Para terminar este audiolivro de <strong>{bookDurationHours} horas</strong>, você precisaria de:
                </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-background/50 text-center">
                    <div className="flex items-center justify-center gap-2 text-primary">
                        <Rabbit className="h-5 w-5" />
                        <h3 className="font-semibold font-headline">Correndo</h3>
                    </div>
                    <p className="text-2xl font-bold mt-1">{runningDistance.toFixed(1)} km</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{runningPaceMinPerKm} min/km</p>
                </div>
                 <div className="p-4 rounded-lg bg-background/50 text-center">
                    <div className="flex items-center justify-center gap-2 text-primary">
                        <Footprints className="h-5 w-5" />
                        <h3 className="font-semibold font-headline">Caminhando</h3>
                    </div>
                    <p className="text-2xl font-bold mt-1">{walkingDistance.toFixed(1)} km</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{walkingPaceMinPerKm} min/km</p>
                </div>
            </CardContent>
        </Card>
    )
}
