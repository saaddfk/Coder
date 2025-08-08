# Professional Brand Studio

A powerful, framework-free web application for creating professional brand visuals. Built with pure vanilla JavaScript, HTML5, and CSS3, this tool is designed for performance, accessibility, and ease of use. It includes real-time collaboration features, advanced export options, and is a fully installable Progressive Web App (PWA).

## Features

-   **Brand Identity Management:** Easily set your brand name, tagline, logo, and primary color.
-   **Dynamic Content Editor:** Edit text content directly on the canvas with controls for font size and family.
-   **Mock AI Content Generation:** Instantly generate placeholder text for your designs.
-   **Versatile Backgrounds:** Choose between solid colors, gradients, custom images, or even video backgrounds.
-   **Professional Templates:** Kickstart your design with a selection of pre-built templates (Minimalist, Corporate, Artistic).
-   **Real-Time Collaboration:** Work with teammates on the same design in real-time. Changes are synced instantly across all connected clients.
-   **Multiple Aspect Ratios:** Adapt your design for any platform with 16:9, 1:1, and 9:16 aspect ratio controls.
-   **Advanced Export Options:** Export your final design as **PNG**, **JPG**, **SVG**, or **PDF**.
-   **PWA Ready:** Install the app on your desktop or mobile device for a native-like experience with offline access to the app shell.
-   **Responsive Design:** A mobile-first design that works beautifully on all screen sizes.
-   **Light/Dark Theme:** Switch between light and dark modes for your comfort.

## Tech Stack

This project is a showcase of what can be achieved with web fundamentals.
-   **JavaScript:** Pure, modern ES6+ vanilla JavaScript, organized into modules.
-   **HTML5:** Semantic and accessible markup.
-   **CSS3:** Modern styling with Flexbox, Grid, and CSS Variables for theming.
-   **No Frameworks:** No React, Vue, Angular, or any other JS framework was used.
-   **External Libraries (from CDN):**
    -   `html2canvas`: For rendering the preview div to a canvas for PNG/JPG/PDF export.
    -   `jsPDF`: For creating PDF documents from the rendered canvas.

## Project Structure

The codebase is organized for clarity and maintainability:
```
/
├── assets/
│   ├── css/
│   │   └── style.css         # Main stylesheet
│   ├── js/
│   │   ├── components/       # UI component modules
│   │   ├── services/         # Services (Export, Collaboration, etc.)
│   │   ├── utils/            # Utility functions
│   │   └── main.js           # Main application entry point
│   └── img/                  # Icons and placeholder assets
├── index.html                # Main HTML file
├── manifest.json             # PWA manifest
└── sw.js                     # PWA Service Worker
```

## Getting Started

### Prerequisites

You only need a modern web browser that supports ES6 modules (Chrome, Firefox, Safari, Edge).

### Running the Application

Because this is a pure client-side application, you can simply open the `index.html` file in your browser.

However, for the best experience and to ensure all features (like the service worker) work correctly, it is recommended to run the project from a local web server.

1.  **Using Python:**
    If you have Python installed, navigate to the project's root directory in your terminal and run:
    ```bash
    # For Python 3
    python -m http.server
    ```
    Then, open your browser to `http://localhost:8000`.

2.  **Using VS Code Live Server:**
    If you are using Visual Studio Code, you can install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension. Right-click on `index.html` and choose "Open with Live Server".

### Setting up the Collaboration Server

The real-time collaboration feature requires a WebSocket server to be running. A simple server that broadcasts all messages to all clients is sufficient.

1.  **Prerequisite:** You need [Node.js](https://nodejs.org/) installed.

2.  **Install `ws` library:** In your terminal, run:
    ```bash
    npm install ws
    ```

3.  **Create `server.js`:** Create a file named `server.js` in the project's root directory and paste the following code into it:
    ```javascript
    const WebSocket = require('ws');

    const wss = new WebSocket.Server({ port: 8080 });

    wss.on('connection', ws => {
        console.log('Client connected');

        ws.on('message', message => {
            console.log('Received:', message.toString());
            // Broadcast the message to all other clients
            wss.clients.forEach(client => {
                if (client !== ws && client.readyState === WebSocket.OPEN) {
                    client.send(message.toString());
                }
            });
        });

        ws.on('close', () => {
            console.log('Client disconnected');
        });
    });

    console.log('WebSocket server started on port 8080');
    ```

4.  **Run the server:** In your terminal, run the server with:
    ```bash
    node server.js
    ```

Now, when you open the application in multiple browser tabs, their states will be synchronized in real-time.
