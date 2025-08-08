import { on } from '../utils/dom.js';

/**
 * Manages the background settings controls.
 */
export class BackgroundSettings {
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
        this.elements.backgroundTypeRadios.forEach(radio => {
            on(radio, 'change', (e) => {
                const newType = e.target.value;
                this.state.setState({ background: { type: newType } });
                this.ui.updateBackgroundControls(newType);
            });
        });

        on(this.elements.bgColorInput, 'input', (e) => {
            this.state.setState({ background: { color: e.target.value } });
        });

        on(this.elements.bgGradient1Input, 'input', (e) => {
            this.state.setState({ background: { gradientStart: e.target.value } });
        });

        on(this.elements.bgGradient2Input, 'input', (e) => {
            this.state.setState({ background: { gradientEnd: e.target.value } });
        });

        on(this.elements.bgImageInput, 'change', (e) => {
            this.handleFileUpload(e.target.files[0], 'image');
        });

        on(this.elements.bgVideoInput, 'change', (e) => {
            this.handleFileUpload(e.target.files[0], 'video');
        });
    }

    /**
     * Handles file uploads for background image or video.
     * @param {File} file - The uploaded file.
     * @param {string} type - 'image' or 'video'.
     */
    handleFileUpload(file, type) {
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                this.state.setState({ background: { [type]: e.target.result } });
            };
            reader.readAsDataURL(file);
        }
    }
}
