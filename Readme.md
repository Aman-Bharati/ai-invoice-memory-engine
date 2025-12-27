# AI Invoice Memory Engine – Learned Memory Assignment

## 🎯 Problem
Most invoice automation systems do extraction but **forget human corrections**.  
This leads to repeated effort, escalations & poor automation.

This solution implements a **memory layer** that learns and improves behavior over time.

---

## ✅ Key Capabilities
✔ Vendor Memory  
✔ Correction Memory  
✔ Resolution Memory  
✔ Duplicate Detection  
✔ Confidence Evolution (reinforcement + penalty)  
✔ SQLite Persistent Memory  
✔ Explainable + Auditable Decisions  
✔ No ML model required – deterministic + transparent

---

## 🧠 Memory Behaviors Demonstrated
### Supplier GmbH
- Learns: “Leistungsdatum” = service date  
- Autofills future invoices
- Links invoices to correct PO after learning
- Detects duplicates

### Parts AG
- Learns VAT “Prices incl. MwSt / VAT included”
- Recomputes tax correctly
- Recovers missing currency
- Duplicate detection

### Freight & Co
- Learns Skonto (discount) terms
- Maps “Seefracht / Shipping” to SKU FREIGHT
- Reduces review over time

---

## ⚙️ Architecture
Invoice Input
↓
Memory Recall
(Vendor + Correction + Resolution + Duplicate)
↓
Rule Application
↓
Decision Engine
(auto-accept | auto-correct | escalate)
↓
Learning & Reinforcement
↓
JSON Output + Audit Trail

---

## 4️⃣ Key Capabilities
- Vendor Memory
- Correction Memory
- Resolution Memory
- Duplicate Detection
- Confidence Evolution
- Reinforcement + Decay Support
- Persistent SQLite Storage
- Fully Explainable & Auditable
- Deterministic (No ML model required)

---

## 5️⃣ Project Structure
memory-layer/
│
├─ src/
│ ├─ index.ts # Demo runner
│ ├─ engine.ts # Core memory engine
│ ├─ learn.ts # Loads human corrections
│ ├─ db.ts # SQLite schema
│ ├─ rules.ts / utils.ts / types.ts / decay.ts
│
├─ data/
│ ├─ invoices_extracted.json
│ ├─ human_corrections.json
│ ├─ purchase_orders.json
│ └─ delivery_notes.json
│
├─ package.json
├─ tsconfig.json
└─ README.md


---

## 6️⃣ Run Instructions

### Install
npm install

### Build
npm run build

### Load Human Learning
node dist/learn.js

Expected:
Learning completed. Memory updated.



### Run Demo
npm run demo


---

## 7️⃣ Output Contract
Each invoice returns structured, auditable reasoning:

```json
{
  "normalizedInvoice": {},
  "proposedCorrections": [],
  "requiresHumanReview": true,
  "reasoning": "Explainable reasoning text",
  "confidenceScore": 0.0,
  "memoryUpdates": [],
  "auditTrail": [
    {
      "step": "recall | apply | decide | learn",
      "timestamp": "...",
      "details": "..."
    }
  ]
}

---

## 8️⃣ Confidence & Safety
Reinforces correct learning

Penalizes risky situations

Prevents blind automation

Duplicate risks reduce trust

Memory confidence decays if unused

Ensures responsible automation

---

## 9️⃣ Result
After learning:
  Reduced human escalations
  Higher automation reliability
  Vendor-specific optimization

Transparent and traceable decisions

This system demonstrates a true Learned Memory AI Agent Architecture suitable for enterprise document automation.
