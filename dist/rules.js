export function extractDate(text) {
    const german = text.match(/\d{2}\.\d{2}\.\d{4}/);
    if (german) {
        const [d, m, y] = german[0].split(".");
        return `${y}-${m}-${d}`;
    }
    return null;
}
export function vatIncluded(raw) {
    return raw.includes("MwSt. inkl.") || raw.includes("Prices incl.") || raw.includes("VAT");
}
