export interface DecisionOutput {
  normalizedInvoice: any;
  proposedCorrections: string[];
  requiresHumanReview: boolean;
  reasoning: string;
  confidenceScore: number;
  memoryUpdates: string[];
  auditTrail: {
    step: "recall" | "apply" | "decide" | "learn";
    timestamp: string;
    details: string;
  }[];
}
