"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { getEstimation } from "./actions";
import { Loader2, WandSparkles } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { EstimateRunCompletionOutput } from "@/ai/flows/estimate-run-completion";

const formSchema = z.object({
  runningPaceMinutes: z.coerce.number().min(1, "O ritmo deve ser maior que 0."),
  runningPaceSeconds: z.coerce.number().min(0).max(59),
  preferredOutputType: z.enum(["time", "distance"]),
});

type PaceEstimatorClientProps = {
  bookDurationMinutes: number;
};

export default function PaceEstimatorClient({ bookDurationMinutes }: PaceEstimatorClientProps) {
  const [estimation, setEstimation] = useState<EstimateRunCompletionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      runningPaceMinutes: 5,
      runningPaceSeconds: 30,
      preferredOutputType: "distance",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setEstimation(null);

    const runningPaceMinutesPerKilometer = values.runningPaceMinutes + values.runningPaceSeconds / 60;

    try {
        const result = await getEstimation({
            audiobookDurationMinutes: bookDurationMinutes,
            runningPaceMinutesPerKilometer,
            preferredOutputType: values.preferredOutputType,
        });
        setEstimation(result);
    } catch (e) {
        setError("Ocorreu um erro ao obter a estimativa. Por favor, tente novamente.");
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <div>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                    <FormItem>
                        <FormLabel>Seu Ritmo Médio (/km)</FormLabel>
                        <div className="flex items-center gap-2">
                            <FormField
                                control={form.control}
                                name="runningPaceMinutes"
                                render={({ field }) => (
                                    <FormItem className="flex-1">
                                        <FormControl>
                                            <Input type="number" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <span className="text-muted-foreground">'</span>
                            <FormField
                                control={form.control}
                                name="runningPaceSeconds"
                                render={({ field }) => (
                                    <FormItem className="flex-1">
                                        <FormControl>
                                            <Input type="number" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                             <span className="text-muted-foreground">"</span>
                        </div>
                         <FormMessage>{form.formState.errors.runningPaceMinutes?.message || form.formState.errors.runningPaceSeconds?.message}</FormMessage>
                    </FormItem>
                    <FormField
                        control={form.control}
                        name="preferredOutputType"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Obter Estimativa Em</FormLabel>
                                <FormControl>
                                    <RadioGroup
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                        className="flex items-center space-x-4 pt-2"
                                    >
                                        <FormItem className="flex items-center space-x-2 space-y-0">
                                            <FormControl><RadioGroupItem value="distance" /></FormControl>
                                            <FormLabel className="font-normal">Distância (km)</FormLabel>
                                        </FormItem>
                                        <FormItem className="flex items-center space-x-2 space-y-0">
                                            <FormControl><RadioGroupItem value="time" /></FormControl>
                                            <FormLabel className="font-normal">Tempo (min)</FormLabel>
                                        </FormItem>
                                    </RadioGroup>
                                </FormControl>
                            </FormItem>
                        )}
                    />
                </div>
                <Button type="submit" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <WandSparkles className="mr-2 h-4 w-4" />}
                    Calcular
                </Button>
            </form>
        </Form>
        {estimation && (
            <Alert className="mt-6 border-primary bg-primary/10">
                <AlertTitle className="font-headline flex items-center gap-2">
                    <WandSparkles className="h-5 w-5 text-primary" />
                    Resultado da Estimativa (IA)
                </AlertTitle>
                <AlertDescription>
                    <p className="text-2xl font-bold my-2 text-primary">
                        {estimation.estimatedValue.toFixed(1)}{" "}
                        <span className="text-lg font-medium">{estimation.outputType === 'distance' ? 'km' : 'minutos'}</span>
                    </p>
                    <p className="text-sm text-muted-foreground">{estimation.reasoning}</p>
                </AlertDescription>
            </Alert>
        )}
        {error && (
            <Alert variant="destructive" className="mt-6">
                <AlertTitle>Erro</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
    </div>
  );
}
