import * as words from './words';
import * as alphabets from './alphabets';
import * as numbers from './numbers';

/**
 * Registry for all available animations.
 * Provides a unified interface to retrieve animations by keyword.
 */
class AnimationRegistry {
    constructor() {
        this.cache = new Map();
        this.initialize();
    }

    initialize() {
        // Load words
        const wordList = words.wordList || [];
        wordList.forEach(word => {
            if (words[word]) {
                const key = word.toUpperCase();
                this.cache.set(key, words[word]);

                // Add common variations
                if (key === "THANKYOU") this.cache.set("THANK YOU", words[word]);
                if (key === "HELLO") this.cache.set("HI", words[word]);
            }
        });

        // Load alphabets
        const alphabetList = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
        alphabetList.forEach(letter => {
            if (alphabets[letter]) {
                this.cache.set(letter, alphabets[letter]);
            }
        });

        // Load numbers
        const numberMap = {
            "0": "Zero", "1": "One", "2": "Two", "3": "Three", "4": "Four",
            "5": "Five", "6": "Six", "7": "Seven", "8": "Eight", "9": "Nine"
        };
        Object.keys(numberMap).forEach(num => {
            const funcName = numberMap[num];
            if (numbers[funcName]) {
                this.cache.set(num, numbers[funcName]);
            }
        });

    }

    /**
     * Get animation function for a word or character.
     * @param {string} key - The word or character to look up.
     * @returns {Function|null} - The animation function or null if not found.
     */
    getAnimation(key) {
        if (!key) return null;
        const upperKey = key.toUpperCase().trim();
        return this.cache.get(upperKey) || null;
    }

    /**
     * Check if an animation exists.
     * @param {string} key 
     * @returns {boolean}
     */
    hasAnimation(key) {
        if (!key) return false;
        return this.cache.has(key.toUpperCase().trim());
    }

    /**
     * Returns all registered word keys.
     */
    getRegisteredWords() {
        return words.wordList || [];
    }
}

const registry = new AnimationRegistry();
export default registry;
