import { on } from '../utils/dom.js';

/**
 * Handles the logic for the theme switcher.
 */
export class ThemeToggler {
    /**
     * @param {UIManager} uiManager - The UI manager instance.
     */
    constructor(uiManager) {
        this.uiManager = uiManager;
    }

    /**
     * Initializes the component by attaching event listeners.
     */
    init() {
        on(this.uiManager.elements.themeToggle, 'change', () => {
            this.uiManager.toggleTheme();
        });
    }
}
