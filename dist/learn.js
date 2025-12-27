import db from "./db.js";
import fs from "fs-extra";
async function run() {
    const corrections = await fs.readJson("./data/human_corrections.json");
    for (const entry of corrections) {
        const vendor = entry.vendor;
        for (const c of entry.corrections) {
            // --- Vendor Memory: Service Date via Leistungsdatum ---
            if (c.field === "serviceDate") {
                db.prepare(`
          INSERT INTO vendor_memory (vendor, ruleType, field, learnedValue, confidence, successes, failures, lastSeen)
          VALUES (?, 'SERVICE_DATE_FROM_TEXT', 'serviceDate', 'from_raw_text', 0.8, 1, 0, datetime('now'))
        `).run(vendor);
            }
            // --- Vendor Memory: VAT Included behavior ---
            if (c.field === "taxTotal" || c.field === "grossTotal") {
                db.prepare(`
          INSERT INTO vendor_memory (vendor, ruleType, field, learnedValue, confidence, successes, failures, lastSeen)
          VALUES (?, 'VAT_INCLUDED', 'taxTotal', 'vat_included_strategy', 0.8, 1, 0, datetime('now'))
        `).run(vendor);
            }
            // --- Vendor Memory: FREIGHT SKU Mapping ---
            if (c.field.includes("lineItems") && c.to === "FREIGHT") {
                db.prepare(`
          INSERT INTO vendor_memory (vendor, ruleType, field, learnedValue, confidence, successes, failures, lastSeen)
          VALUES (?, 'FREIGHT_MAPPING', 'sku', 'FREIGHT', 0.8, 1, 0, datetime('now'))
        `).run(vendor);
            }
            // --- Correction Memory ---
            db.prepare(`
        INSERT INTO correction_memory (vendor, field, fromValue, toValue, confidence, occurrences, lastSeen)
        VALUES (?, ?, ?, ?, 0.7, 1, datetime('now'))
      `).run(vendor, c.field, String(c.from), String(c.to));
        }
        // --- Resolution Memory ---
        db.prepare(`
      INSERT INTO resolution_memory (vendor, invoiceId, decision, confidenceImpact, timestamp)
      VALUES (?, ?, ?, ?, datetime('now'))
    `).run(vendor, entry.invoiceId, entry.finalDecision, 0.1);
    }
    console.log("Learning completed. Memory updated.");
}
run();
