import { on } from '../utils/dom.js';

/**
 * Handles applying pre-defined design templates.
 */
export class TemplateSelector {
    /**
     * @param {State} state - The application state manager.
     */
    constructor(state) {
        this.state = state;
        this.templates = {
            minimalist: {
                primaryColor: '#333333',
                fontFamily: 'Arial, sans-serif',
                fontSize: 28,
                background: { type: 'color', color: '#f5f5f5' },
            },
            corporate: {
                primaryColor: '#004080',
                fontFamily: 'Georgia, serif',
                fontSize: 34,
                background: { type: 'gradient', gradientStart: '#eaf2f8', gradientEnd: '#d4e6f1' },
            },
            artistic: {
                primaryColor: '#d9534f',
                fontFamily: "'Courier New', monospace",
                fontSize: 30,
                background: { type: 'gradient', gradientStart: '#fdf2e9', gradientEnd: '#fadbd8' },
            },
        };
    }

    /**
     * Initializes the component by attaching event listeners.
     */
    init() {
        on(document.querySelector('#templates'), 'click', (e) => {
            const button = e.target.closest('.template-btn');
            if (button) {
                const templateName = button.dataset.template;
                this.applyTemplate(templateName);
            }
        });
    }

    /**
     * Applies a template by updating the application state.
     * @param {string} templateName - The name of the template to apply.
     */
    applyTemplate(templateName) {
        const template = this.templates[templateName];
        if (template) {
            this.state.setState(template);
        }
    }
}
