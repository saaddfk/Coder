import { $ } from '../utils/dom.js';

/**
 * Handles exporting the canvas to various formats.
 */
export class ExportService {
    constructor() {
        this.previewCanvas = $('#preview-canvas');
    }

    /**
     * Initializes the export service by attaching event listeners.
     */
    init() {
        $('#export-png').addEventListener('click', () => this.exportAs('png'));
        $('#export-jpg').addEventListener('click', () => this.exportAs('jpg'));
        $('#export-svg').addEventListener('click', () => this.exportAsSvg());
        $('#export-pdf').addEventListener('click', () => this.exportAsPdf());
    }

    /**
     * Exports the canvas as PNG or JPG using html2canvas.
     * @param {string} format - 'png' or 'jpg'.
     */
    async exportAs(format = 'png') {
        try {
            const canvas = await html2canvas(this.previewCanvas, {
                useCORS: true, // For external images
                allowTaint: true,
                backgroundColor: null // Use the actual background
            });
            const mimeType = format === 'jpg' ? 'image/jpeg' : 'image/png';
            const dataUrl = canvas.toDataURL(mimeType, 0.9);
            this.downloadFile(dataUrl, `brand-visual.${format}`);
        } catch (error) {
            console.error('Error exporting as image:', error);
            alert('Could not export image. Check console for details.');
        }
    }

    /**
     * Exports the canvas as an SVG.
     */
    exportAsSvg() {
        const state = window.app.state.getState(); // A bit of a hack to get state, should be improved with DI
        const { width, height } = this.previewCanvas.getBoundingClientRect();

        let backgroundSvg = '';
        const bg = state.background;
        switch (bg.type) {
            case 'color':
                backgroundSvg = `<rect width="100%" height="100%" fill="${bg.color}" />`;
                break;
            case 'gradient':
                backgroundSvg = `
                    <defs>
                        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style="stop-color:${bg.gradientStart};stop-opacity:1" />
                            <stop offset="100%" style="stop-color:${bg.gradientEnd};stop-opacity:1" />
                        </linearGradient>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grad1)" />`;
                break;
            case 'image':
                if (bg.image) {
                     backgroundSvg = `<image href="${bg.image}" x="0" y="0" height="100%" width="100%" preserveAspectRatio="xMidYMid slice"/>`;
                }
                break;
        }

        const logoSvg = state.logo
            ? `<image href="${state.logo}" x="50%" y="30%" transform="translate(-75, -75)" width="150" height="150" />`
            : '';

        const svgContent = `
            <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
                ${backgroundSvg}
                <g style="font-family: ${state.fontFamily}; text-anchor: middle; fill: ${state.primaryColor};">
                    <text x="50%" y="60%" font-size="${state.fontSize * 1.5}">${state.brandName}</text>
                    <text x="50%" y="70%" font-size="${state.fontSize * 0.8}">${state.tagline}</text>
                </g>
                <text x="50%" y="85%" font-size="${state.fontSize}" fill="#ffffff" style="font-family: ${state.fontFamily}; text-anchor: middle;">
                    ${state.mainContent}
                </text>
                ${logoSvg}
            </svg>`;

        const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
        const dataUrl = URL.createObjectURL(blob);
        this.downloadFile(dataUrl, 'brand-visual.svg');
    }

    /**
     * Exports the canvas as a PDF using jsPDF and html2canvas.
     */
    async exportAsPdf() {
        try {
            const { jsPDF } = window.jspdf;
            const canvas = await html2canvas(this.previewCanvas, { useCORS: true, allowTaint: true });
            const imgData = canvas.toDataURL('image/png');

            const pdf = new jsPDF({
                orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
                unit: 'px',
                format: [canvas.width, canvas.height]
            });

            pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
            pdf.save('brand-visual.pdf');
        } catch (error) {
            console.error('Error exporting as PDF:', error);
            alert('Could not export PDF. Check console for details.');
        }
    }

    /**
     * Triggers a file download in the browser.
     * @param {string} url - The data URL of the file.
     * @param {string} filename - The desired filename.
     */
    downloadFile(url, filename) {
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        if (url.startsWith('blob:')) {
            URL.revokeObjectURL(url);
        }
    }
}
