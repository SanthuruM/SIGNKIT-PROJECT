/**
 * Utility for converting natural English sentences into ISL/ASL-style glosses.
 * Indian Sign Language and ASL typically use a Subject-Object-Verb (SOV) order 
 * and omit many articles and helping verbs.
 */

const STOP_WORDS = new Set([
    'A', 'AN', 'THE', 'IS', 'AM', 'ARE', 'WAS', 'WERE', 'BE', 'BEEN', 'BEING',
    'HAS', 'HAVE', 'HAD', 'DO', 'DOES', 'DID', 'SHALL', 'WILL', 'SHOULD', 'WOULD',
    'MAY', 'MIGHT', 'MUST', 'CAN', 'COULD', 'TO', 'OF', 'IN', 'FOR', 'WITH', 'ON', 'AT',
    'BY', 'FROM', 'UP', 'DOWN', 'INTO', 'OVER', 'THROUGH', 'DURING', 'INCLUDING', 'UNTIL',
    'AGAINST', 'AMONG', 'THROUGHOUT', 'DESPITE', 'TOWARDS', 'UPON', 'CONCERNING', 'ABOUT'
]);

const PRONOUNS = new Set(['I', 'YOU', 'HE', 'SHE', 'IT', 'WE', 'THEY', 'ME', 'HIM', 'HER', 'US', 'THEM']);

export const convertToGloss = (text) => {
    if (!text) return "";

    // 1. Initial cleaning: Uppercase and remove punctuation
    let cleaned = text.toUpperCase().replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "");

    // 2. Tokenize
    let words = cleaned.split(/\s+/).filter(w => w.length > 0);

    // 3. Simple Grammar Handling
    // If the sentence starts with a pronoun, we often want to prioritize the "Object" then "Verb"
    // e.g. "I LIKE SCHOOL" -> "I SCHOOL LIKE"

    // Filter stop words
    let filtered = words.filter(word => !STOP_WORDS.has(word));

    if (filtered.length >= 3) {
        // Very basic SOV rearrangement for 3-word sentences
        // If it starts with a pronoun or common subject indicator
        if (PRONOUNS.has(filtered[0])) {
            const subject = filtered[0];
            const verb = filtered[1];
            const rest = filtered.slice(2);
            // Result: Subject + Object(s) + Verb
            filtered = [subject, ...rest, verb];
        }
    }

    // 4. Deduplication
    let results = [];
    for (let i = 0; i < filtered.length; i++) {
        if (filtered[i] !== filtered[i - 1]) {
            results.push(filtered[i]);
        }
    }

    return results.join(" ");
};
