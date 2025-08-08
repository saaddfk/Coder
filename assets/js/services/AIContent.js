/**
 * A mock service for generating "AI" content.
 */
export class AIContentService {
    constructor() {
        this.mockContents = [
            "Innovate. Create. Inspire.",
            "The Future of Branding, Today.",
            "Synergy in Design and Technology.",
            "Crafting Experiences, Building Dreams.",
            "Unleash Your Brand's Potential.",
        ];
    }

    /**
     * Returns a random piece of mock content.
     * @returns {string} A mock content string.
     */
    generate() {
        const randomIndex = Math.floor(Math.random() * this.mockContents.length);
        return this.mockContents[randomIndex];
    }
}
