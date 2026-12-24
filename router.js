/* =====================================
   CYBER STORM INTEL
   APPLICATION ROUTER
   ===================================== */

"use strict";

const CyberRouter = {

    routes: {
        dashboard: "../index.html",
        osint: "osint.html",
        ip: "ip-intelligence.html",
        domain: "domain-intelligence.html",
        threats: "threat-intelligence.html",
        network: "network-monitor.html",
        forensics: "digital-forensics.html",
        investigations: "investigations.html",
        reports: "reports.html",
        ai: "ai-analyst.html",
        map: "live-map.html",
        settings: "settings.html"
    },

    init() {
        this.highlightCurrentPage();
        this.handleNavigation();
    },

    navigate(page) {
        const destination = this.routes[page];

        if (!destination) {
            console.error("Unknown page:", page);
            return;
        }

        window.location.href = destination;
    },

    highlightCurrentPage() {
        const currentPage = window.location.pathname
            .split("/")
            .pop();

        document.querySelectorAll(".sidebar a").forEach(link => {
            const href = link.getAttribute("href");

            if (href && href.split("/").pop() === currentPage) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });
    },

    handleNavigation() {
        document.querySelectorAll("[data-page]").forEach(element => {
            element.addEventListener("click", event => {
                event.preventDefault();

                const page = element.dataset.page;
                this.navigate(page);
            });
        });
    }
};

document.addEventListener("DOMContentLoaded", () => {
    CyberRouter.init();
});