
'use server'

import { estimateRunCompletion, EstimateRunCompletionInput, EstimateRunCompletionOutput } from "@/ai/flows/estimate-run-completion";

export async function getEstimation(input: EstimateRunCompletionInput): Promise<EstimateRunCompletionOutput> {
    try {
        const result = await estimateRunCompletion(input);
        return result;
    } catch (error) {
        console.error("Erro na ação do servidor getEstimation:", error);
        throw new Error("Falha ao obter a estimativa do fluxo de IA.");
    }
}
