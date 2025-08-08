import { $ } from './utils/dom.js';

/**
 * Manages all direct DOM manipulations and UI updates.
 */
export class UIManager {
    constructor() {
        this.elements = {
            // Theme
            themeToggle: $('#theme-toggle'),
            html: $('html'),

            // Preview Canvas
            previewCanvas: $('#preview-canvas'),
            previewWrapper: $('#preview-wrapper'),
            previewBgVideo: $('#preview-bg-video'),
            previewBgOverlay: $('#preview-bg-overlay'),
            previewLogo: $('#preview-logo'),
            previewBrandName: $('#preview-brand-name'),
            previewTagline: $('#preview-brand-tagline'),
            previewMainContent: $('#preview-main-content'),

            // Brand Settings
            brandNameInput: $('#brand-name'),
            brandTaglineInput: $('#brand-tagline'),
            brandLogoInput: $('#brand-logo'),
            brandColorInput: $('#brand-color'),

            // Content Editor
            mainContentInput: $('#main-content'),
            fontSizeInput: $('#font-size'),
            fontFamilyInput: $('#font-family'),

            // Background Settings
            bgColorInput: $('#bg-color'),
            bgGradient1Input: $('#bg-gradient-1'),
            bgGradient2Input: $('#bg-gradient-2'),
            bgImageInput: $('#bg-image'),
            bgVideoInput: $('#bg-video'),
            backgroundTypeRadios: document.querySelectorAll('input[name="bg-type"]'),
            backgroundControls: $('#background-controls'),

            // Aspect Ratio
            aspectRatioControls: $('#aspect-ratio-controls'),

            // Collaboration
            connStatus: $('#conn-status'),
        };
    }

    /**
     * Toggles the theme between light and dark.
     */
    toggleTheme() {
        const currentTheme = this.elements.html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        this.elements.html.setAttribute('data-theme', newTheme);
    }

    /**
     * Updates the entire preview canvas based on the current state.
     * @param {object} state - The application state.
     */
    updatePreview(state) {
        // Update texts
        this.elements.previewBrandName.textContent = state.brandName;
        this.elements.previewTagline.textContent = state.tagline;
        this.elements.previewMainContent.textContent = state.mainContent;

        // Update logo
        if (state.logo) {
            this.elements.previewLogo.src = state.logo;
            this.elements.previewLogo.style.display = 'block';
        } else {
            this.elements.previewLogo.style.display = 'none';
        }

        // Update styles
        this.elements.previewMainContent.style.fontSize = `${state.fontSize}px`;
        this.elements.previewMainContent.style.fontFamily = state.fontFamily;
        this.elements.previewBrandName.style.color = state.primaryColor;
        this.elements.previewTagline.style.color = state.primaryColor;

        // Update background
        this.elements.previewBgVideo.style.display = 'none';
        this.elements.previewCanvas.style.backgroundImage = 'none';

        const bg = state.background;
        switch (bg.type) {
            case 'color':
                this.elements.previewBgOverlay.style.background = bg.color;
                break;
            case 'gradient':
                this.elements.previewBgOverlay.style.background = `linear-gradient(45deg, ${bg.gradientStart}, ${bg.gradientEnd})`;
                break;
            case 'image':
                if (bg.image) {
                    this.elements.previewCanvas.style.backgroundImage = `url(${bg.image})`;
                }
                this.elements.previewBgOverlay.style.background = 'rgba(0,0,0,0.3)'; // Add a dark overlay for text readability
                break;
            case 'video':
                 if (bg.video) {
                    this.elements.previewBgVideo.src = bg.video;
                    this.elements.previewBgVideo.style.display = 'block';
                }
                this.elements.previewBgOverlay.style.background = 'rgba(0,0,0,0.4)';
                break;
        }

        // Update aspect ratio
        this.elements.previewCanvas.style.aspectRatio = state.aspectRatio;
    }

    /**
     * Updates the control panel inputs to reflect the current state.
     * Useful when loading a template or receiving collaborated state.
     * @param {object} state - The application state.
     */
    updateControls(state) {
        this.elements.brandNameInput.value = state.brandName;
        this.elements.brandTaglineInput.value = state.tagline;
        this.elements.primaryColorInput.value = state.primaryColor;
        this.elements.mainContentInput.value = state.mainContent;
        this.elements.fontSizeInput.value = state.fontSize;
        this.elements.fontFamilyInput.value = state.fontFamily;

        // Background controls
        this.elements.bgColorInput.value = state.background.color;
        this.elements.bgGradient1Input.value = state.background.gradientStart;
        this.elements.bgGradient2Input.value = state.background.gradientEnd;

        const radio = $(`input[name="bg-type"][value="${state.background.type}"]`);
        if(radio) radio.checked = true;
        this.updateBackgroundControls(state.background.type);
    }

    /**
     * Shows/hides background controls based on selected type.
     * @param {string} type - The selected background type.
     */
    updateBackgroundControls(type) {
        const controls = this.elements.backgroundControls.querySelectorAll('.bg-control');
        controls.forEach(control => {
            control.style.display = control.dataset.bgType === type ? 'block' : 'none';
        });
    }

    /**
     * Updates the active state of the aspect ratio buttons.
     * @param {string} ratio - The active aspect ratio.
     */
    updateAspectRatioButtons(ratio) {
        const buttons = this.elements.aspectRatioControls.querySelectorAll('button');
        buttons.forEach(button => {
            button.classList.toggle('active', button.dataset.ratio === ratio);
        });
    }

    /**
     * Updates the collaboration connection status display.
     * @param {string} status - The new status text.
     * @param {boolean} isError - Whether the status is an error.
     */
    updateConnectionStatus(status, isError = false) {
        this.elements.connStatus.textContent = status;
        this.elements.connStatus.style.color = isError ? '#e74c3c' : 'var(--text-color)';
    }
}
