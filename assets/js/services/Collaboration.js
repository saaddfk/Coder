/**
 * Manages real-time collaboration via WebSockets.
 */
export class CollaborationService {
    /**
     * @param {State} state - The application state manager.
     * @param {UIManager} uiManager - The UI manager instance.
     */
    constructor(state, uiManager) {
        this.state = state;
        this.ui = uiManager;
        this.ws = null;
        // The WebSocket server URL. This should be configurable in a real app.
        this.serverUrl = 'ws://localhost:8080';
    }

    /**
     * Initializes the service and attempts to connect.
     */
    init() {
        this.connect();
    }

    /**
     * Establishes a WebSocket connection.
     */
    connect() {
        this.ui.updateConnectionStatus('Connecting...');
        try {
            this.ws = new WebSocket(this.serverUrl);
            this.ws.onopen = () => this.onOpen();
            this.ws.onmessage = (event) => this.onMessage(event);
            this.ws.onclose = () => this.onClose();
            this.ws.onerror = (error) => this.onError(error);
        } catch (error) {
            this.onError(error);
        }
    }

    /**
     * Handles the WebSocket connection opening.
     */
    onOpen() {
        this.ui.updateConnectionStatus('Connected');
        console.log('WebSocket connection established.');
        // Maybe send the current state upon connecting
        // this.sendState(this.state.getState());
    }

    /**
     * Handles incoming messages from the WebSocket server.
     * @param {MessageEvent} event - The message event.
     */
    onMessage(event) {
        try {
            const receivedState = JSON.parse(event.data);
            console.log('State received from server:', receivedState);
            // Set state without broadcasting it back to the server
            this.state.setState(receivedState, false);
        } catch (error) {
            console.error('Error parsing received state:', error);
        }
    }

    /**
     * Handles the WebSocket connection closing.
     */
    onClose() {
        this.ui.updateConnectionStatus('Disconnected. Retrying...', true);
        console.log('WebSocket connection closed. Attempting to reconnect in 3 seconds.');
        // Simple auto-reconnect logic
        setTimeout(() => this.connect(), 3000);
    }

    /**
     * Handles WebSocket errors.
     * @param {Event|Error} error - The error event.
     */
    onError(error) {
        this.ui.updateConnectionStatus('Connection Error', true);
        console.error('WebSocket error:', error);
        // The 'onclose' event will usually fire after an error, handling reconnection.
    }

    /**
     * Sends the current application state to the server.
     * @param {object} state - The state to send.
     */
    sendState(state) {
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify(state));
        }
    }
}
