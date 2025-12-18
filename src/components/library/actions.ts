
'use server'

import { estimateRunCompletion, EstimateRunCompletionInput, EstimateRunCompletionOutput } from "@/ai/flows/estimate-run-completion";

export async function getEstimation(input: EstimateRunCompletionInput): Promise<EstimateRunCompletionOutput> {
    try {
        const result = await estimateRunCompletion(input);
        return result;
    } catch (error) {
        console.error("Error in getEstimation server action:", error);
        throw new Error("Failed to get estimation from AI flow.");
    }
}
