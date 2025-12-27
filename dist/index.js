import { initDB } from "./db.js";
import { MemoryEngine } from "./engine.js";
import fs from "fs-extra";
async function run() {
    initDB();
    const engine = new MemoryEngine();
    const invoices = await fs.readJson("./data/invoices_extracted.json");
    for (const inv of invoices) {
        console.log("\n====================");
        console.log("Processing:", inv.invoiceId);
        const result = engine.process(inv);
        console.log(JSON.stringify(result, null, 2));
    }
}
run();
