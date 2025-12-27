import db from "./db.js";
import { DecisionOutput } from "./types.js";
import { clamp, now, nearDate } from "./utils.js";
import { extractDate, vatIncluded } from "./rules.js";

interface VendorRule {
  vendor: string;
  ruleType: string;
  field: string;
  learnedValue: string;
  confidence: number;
}

interface CorrectionRule {
  vendor: string;
  field: string;
  fromValue: string;
  toValue: string;
  confidence: number;
}

interface Fingerprint {
  vendor: string;
  invoiceNumber: string;
  invoiceDate: string;
}

export class MemoryEngine {

  process(invoice: any): DecisionOutput {
    const audit: any[] = [];
    const proposedCorrections: string[] = [];
    const memoryUpdates: string[] = [];

    let confidence = invoice.confidence ?? 0.5;
    let requiresHumanReview = false;

    // -------- RECALL ----------
    audit.push({
      step: "recall",
      timestamp: now(),
      details: "Retrieving stored vendor, correction and resolution memory"
    });

    const vendorMem = db.prepare(
      `SELECT * FROM vendor_memory WHERE vendor=? ORDER BY confidence DESC`
    ).all(invoice.vendor) as VendorRule[];

    const correctionMem = db.prepare(
      `SELECT * FROM correction_memory WHERE vendor=?`
    ).all(invoice.vendor) as CorrectionRule[];

    const fingerprints = db.prepare(
      `SELECT * FROM invoice_fingerprint WHERE vendor=?`
    ).all(invoice.vendor) as Fingerprint[];

    let duplicate = fingerprints.some(
      (f: Fingerprint) =>
        f.invoiceNumber === invoice.fields.invoiceNumber &&
        nearDate(f.invoiceDate, invoice.fields.invoiceDate)
    );

    // -------- APPLY ----------
    audit.push({
      step: "apply",
      timestamp: now(),
      details: "Applying learned memory rules"
    });

    if (duplicate) {
      requiresHumanReview = true;
      confidence -= 0.3;
      proposedCorrections.push("Duplicate invoice detected (same vendor + invoice + near date)");
    }

    for (const rule of vendorMem) {
      if (rule.field === "serviceDate" && !invoice.fields.serviceDate) {
        const detected = extractDate(invoice.rawText);
        if (detected) {
          invoice.fields.serviceDate = detected;
          proposedCorrections.push("Service date auto-filled using Vendor Memory");
          confidence += 0.1;
        }
      }

      if (rule.ruleType === "VAT_INCLUDED" && vatIncluded(invoice.rawText)) {
        if (invoice.fields.grossTotal) {
          invoice.fields.taxTotal = Math.round(
            (invoice.fields.grossTotal * 0.19) / 1.19
          );
          proposedCorrections.push("VAT corrected using Vendor VAT behavior memory");
          confidence += 0.1;
        }
      }
    }

    for (const c of correctionMem) {
      confidence += 0.05;
      proposedCorrections.push(
        `Known correction pattern for field ${c.field} previously corrected`
      );
    }

    confidence = clamp(confidence);

    // -------- DECIDE ----------
    audit.push({
      step: "decide",
      timestamp: now(),
      details: "Evaluating confidence + human review requirement"
    });

    if (confidence >= 0.85 && !duplicate) {
      requiresHumanReview = false;
    } else {
      requiresHumanReview = true;
    }

    // -------- LEARN ----------
    audit.push({
      step: "learn",
      timestamp: now(),
      details: "Storing fingerprints and reinforcing memory"
    });

    db.prepare(
      `INSERT INTO invoice_fingerprint VALUES (?,?,?)`
    ).run(
      invoice.vendor,
      invoice.fields.invoiceNumber,
      invoice.fields.invoiceDate
    );

    const reasoning =
      "Decision made using vendor memory, correction memory, VAT behavior rules, " +
      "duplicate detection and confidence evolution. Higher confidence reduces human review.";

    return {
      normalizedInvoice: invoice.fields,
      proposedCorrections,
      requiresHumanReview,
      reasoning,
      confidenceScore: confidence,
      memoryUpdates,
      auditTrail: audit
    };
  }
}
