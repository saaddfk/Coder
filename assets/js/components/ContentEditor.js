import { on } from '../utils/dom.js';

/**
 * Handles interactions with the content editor controls.
 */
export class ContentEditor {
    /**
     * @param {State} state - The application state manager.
     * @param {UIManager} uiManager - The UI manager instance.
     * @param {AIContentService} aiService - The AI content generation service.
     */
    constructor(state, uiManager, aiService) {
        this.state = state;
        this.ui = uiManager;
        this.aiService = aiService;
        this.elements = uiManager.elements;
        this.aiButton = document.getElementById('ai-generate-btn');
    }

    /**
     * Initializes the component by attaching event listeners.
     */
    init() {
        on(this.elements.mainContentInput, 'input', (e) => {
            this.state.setState({ mainContent: e.target.value });
        });

        on(this.elements.fontSizeInput, 'input', (e) => {
            this.state.setState({ fontSize: parseInt(e.target.value, 10) });
        });

        on(this.elements.fontFamilyInput, 'change', (e) => {
            this.state.setState({ fontFamily: e.target.value });
        });

        if (this.aiButton) {
            on(this.aiButton, 'click', () => this.generateAIContent());
        }
    }

    /**
     * Generates content using the AI service and updates the state.
     */
    generateAIContent() {
        const newContent = this.aiService.generate();
        this.state.setState({ mainContent: newContent });
        // Also update the control in the UI directly
        this.elements.mainContentInput.value = newContent;
    }
}
