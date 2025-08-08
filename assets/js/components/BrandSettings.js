import { on } from '../utils/dom.js';

/**
 * Handles all user interactions within the Brand Identity section.
 */
export class BrandSettings {
    /**
     * @param {State} state - The application state manager.
     * @param {UIManager} uiManager - The UI manager instance.
     */
    constructor(state, uiManager) {
        this.state = state;
        this.ui = uiManager;
        this.elements = uiManager.elements;
    }

    /**
     * Initializes the component by attaching event listeners.
     */
    init() {
        on(this.elements.brandNameInput, 'input', (e) => {
            this.state.setState({ brandName: e.target.value });
        });

        on(this.elements.brandTaglineInput, 'input', (e) => {
            this.state.setState({ tagline: e.target.value });
        });

        on(this.elements.brandColorInput, 'input', (e) => {
            this.state.setState({ primaryColor: e.target.value });
        });

        on(this.elements.brandLogoInput, 'change', (e) => {
            this.handleLogoUpload(e.target.files[0]);
        });
    }

    /**
     * Handles the logo file upload.
     * @param {File} file - The uploaded image file.
     */
    handleLogoUpload(file) {
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                this.state.setState({ logo: e.target.result });
            };
            reader.readAsDataURL(file);
        }
    }
}
