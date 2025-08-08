import { on } from '../utils/dom.js';

/**
 * Manages the aspect ratio controls for the preview canvas.
 */
export class AspectRatio {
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
        on(this.elements.aspectRatioControls, 'click', (e) => {
            const button = e.target.closest('button');
            if (button) {
                const newRatio = button.dataset.ratio;
                if (newRatio) {
                    this.state.setState({ aspectRatio: newRatio });
                    this.ui.updateAspectRatioButtons(newRatio);
                }
            }
        });
    }
}
