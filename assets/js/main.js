import { appState } from './State.js';
import { UIManager } from './UIManager.js';
import { ThemeToggler } from './components/ThemeToggler.js';
import { BrandSettings } from './components/BrandSettings.js';
import { ContentEditor } from './components/ContentEditor.js';
import { BackgroundSettings } from './components/BackgroundSettings.js';
import { AspectRatio } from './components/AspectRatio.js';
import { TemplateSelector } from './components/TemplateSelector.js';
import { AIContentService } from './services/AIContent.js';
import { ExportService } from './services/Export.js';
import { CollaborationService } from './services/Collaboration.js';

/**
 * Main application class.
 * Orchestrates the entire application.
 */
class App {
    constructor() {
        this.state = appState;
        this.uiManager = new UIManager();

        // Expose state for services that might need it without full DI
        window.app = { state: this.state };
    }

    /**
     * Initializes the application.
     */
    init() {
        // --- Instantiate Services ---
        const aiService = new AIContentService();
        const exportService = new ExportService();
        const collaborationService = new CollaborationService(this.state, this.uiManager);

        // Link collaboration service to state for broadcasting
        this.state.setCollaborationService(collaborationService);

        // --- Instantiate Components ---
        const components = [
            new ThemeToggler(this.uiManager),
            new BrandSettings(this.state, this.uiManager),
            new ContentEditor(this.state, this.uiManager, aiService),
            new BackgroundSettings(this.state, this.uiManager),
            new AspectRatio(this.state, this.uiManager),
            new TemplateSelector(this.state)
        ];

        // --- Initialize Everything ---

        // Subscribe UI updates to state changes
        this.state.subscribe((newState) => {
            this.uiManager.updatePreview(newState);
            // We might not always want to update controls, e.g., while a user is typing
            // For now, we update them to keep things in sync with templates/collaboration
            this.uiManager.updateControls(newState);
            this.uiManager.updateAspectRatioButtons(newState.aspectRatio);
        });

        // Initialize all components (attaches event listeners)
        components.forEach(component => component.init());

        // Initialize services
        exportService.init();
        collaborationService.init();

        // --- Perform Initial Render ---
        const initialState = this.state.getState();
        this.uiManager.updatePreview(initialState);
        this.uiManager.updateControls(initialState);
        this.uiManager.updateAspectRatioButtons(initialState.aspectRatio);
        this.uiManager.updateBackgroundControls(initialState.background.type);
    }
}

// --- Start the App ---
document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
    app.init();
});
