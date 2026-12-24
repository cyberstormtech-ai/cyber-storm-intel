/* =====================================
   CYBER STORM INTEL
   SECURITY ENGINE
   ===================================== */

"use strict";

const CyberSecurity = {

    // INPUT VALIDATION
    validateInput(value, maxLength = 500) {
        if (typeof value !== "string") {
            return false;
        }

        const input = value.trim();

        if (!input || input.length > maxLength) {
            return false;
        }

        return true;
    },

    // SAFE TEXT OUTPUT
    safeText(value) {
        const element = document.createElement("span");

        element.textContent = String(value ?? "");

        return element.textContent;
    },

    // GENERATE RANDOM ID
    generateID() {
        if (window.crypto && crypto.randomUUID) {
            return crypto.randomUUID();
        }

        const bytes = new Uint8Array(16);
        crypto.getRandomValues(bytes);

        return Array.from(bytes)
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");
    },

    // CHECK SECURE CONTEXT
    checkSecureContext() {
        return window.isSecureContext === true;
    },

    // CHECK STORAGE AVAILABILITY
    checkStorage() {
        try {
            const key = "__cyber_test__";

            localStorage.setItem(key, "test");
            localStorage.removeItem(key);

            return true;

        } catch (error) {
            return false;
        }
    },

    // BASIC ENVIRONMENT REPORT
    getSecurityReport() {
        return {
            secureContext: this.checkSecureContext(),
            localStorageAvailable: this.checkStorage(),
            https: location.protocol === "https:",
            browser: navigator.userAgent
        };
    },

    // BLOCK UNEXPECTED EXTERNAL LINKS
    isAllowedURL(url) {
        try {
            const parsed = new URL(url, location.href);

            return [
                "https:",
                "http:"
            ].includes(parsed.protocol);

        } catch (error) {
            return false;
        }
    },

    // INITIALIZE SECURITY
    init() {
        console.log("CYBER STORM Security Engine ready");

        const report = this.getSecurityReport();

        console.log("Local security report:", report);

        return report;
    }
};

document.addEventListener("DOMContentLoaded", () => {
    CyberSecurity.init();
});