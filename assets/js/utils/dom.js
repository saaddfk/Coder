/**
 * A utility module for DOM manipulation.
 */

/**
 * Selects a single DOM element.
 * @param {string} selector - The CSS selector.
 * @param {Document|Element} [scope=document] - The scope to search within.
 * @returns {Element|null} The found element or null.
 */
export function $(selector, scope = document) {
    return scope.querySelector(selector);
}

/**
 * Selects multiple DOM elements.
 * @param {string} selector - The CSS selector.
 * @param {Document|Element} [scope=document] - The scope to search within.
 * @returns {NodeListOf<Element>} A NodeList of found elements.
 */
export function $$(selector, scope = document) {
    return scope.querySelectorAll(selector);
}

/**
 * Adds an event listener to an element.
 * @param {Element} target - The target element.
 * @param {string} type - The event type.
 * @param {Function} callback - The event handler.
 * @param {boolean|AddEventListenerOptions} [options] - Event listener options.
 */
export function on(target, type, callback, options) {
    target.addEventListener(type, callback, options);
}
