/**
 * Manages the application's global state.
 * Implements a simple pub/sub pattern to notify listeners of state changes.
 */
class State {
    constructor() {
        this._state = {
            brandName: 'Your Brand',
            tagline: 'A catchy tagline',
            logo: 'assets/img/placeholder-logo.png',
            primaryColor: '#3498db',
            mainContent: 'Welcome to your new brand visual!',
            fontSize: 32,
            fontFamily: 'Arial, sans-serif',
            background: {
                type: 'color', // 'color', 'gradient', 'image', 'video'
                color: '#f0f0f0',
                gradientStart: '#f0f0f0',
                gradientEnd: '#e0e0e0',
                image: '',
                video: '',
            },
            aspectRatio: '16/9',
            template: 'default',
        };
        this._listeners = [];
        this.collaborationService = null;
    }

    /**
     * Registers a collaboration service to send updates.
     * @param {Collaboration} service - The collaboration service instance.
     */
    setCollaborationService(service) {
        this.collaborationService = service;
    }

    /**
     * Returns the current state.
     * @returns {object} The current state object.
     */
    getState() {
        return this._state;
    }

    /**
     * Updates the state and notifies listeners.
     * @param {object} newState - An object with the new state properties.
     * @param {boolean} [broadcast=true] - Whether to broadcast the change to collaborators.
     */
    setState(newState, broadcast = true) {
        // Deep merge for nested objects like 'background'
        for (const key in newState) {
            if (newState.hasOwnProperty(key)) {
                if (typeof newState[key] === 'object' && newState[key] !== null && !Array.isArray(newState[key]) && this._state[key]) {
                    this._state[key] = { ...this._state[key], ...newState[key] };
                } else {
                    this._state[key] = newState[key];
                }
            }
        }

        console.log('State updated:', this._state);
        this._notifyListeners();

        if (broadcast && this.collaborationService) {
            this.collaborationService.sendState(this._state);
        }
    }

    /**
     * Adds a listener function to be called on state changes.
     * @param {Function} listener - The callback function.
     */
    subscribe(listener) {
        this._listeners.push(listener);
    }

    /**
     * Notifies all registered listeners of a state change.
     */
    _notifyListeners() {
        for (const listener of this._listeners) {
            listener(this._state);
        }
    }
}

// Export a singleton instance
export const appState = new State();
