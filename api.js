/* =====================================
   CYBER STORM INTEL
   Main Application Controller
   ===================================== */

"use strict";

const CyberStormApp = {
    version: "0.1.0",
    name: "CYBER STORM INTEL",

    init() {
        console.log("CYBER STORM INTEL initialized");

        this.setupMenu();
        this.setupClock();
        this.setupNavigation();
        this.setupNotifications();
        this.updateSystemStatus();
    },

    // MOBILE MENU
    setupMenu() {
        const menuButton = document.getElementById("menuToggle");
        const sidebar = document.getElementById("sidebar");

        if (!menuButton || !sidebar) return;

        menuButton.addEventListener("click", () => {
            sidebar.classList.toggle("open");
        });

        document.addEventListener("click", (event) => {
            if (
                window.innerWidth <= 768 &&
                !sidebar.contains(event.target) &&
                !menuButton.contains(event.target)
            ) {
                sidebar.classList.remove("open");
            }
        });
    },

    // LIVE CLOCK
    setupClock() {
        const clock = document.getElementById("systemClock");

        if (!clock) return;

        const updateClock = () => {
            clock.textContent = new Date().toLocaleString("ar");
        };

        updateClock();
        setInterval(updateClock, 1000);
    },

    // NAVIGATION
    setupNavigation() {
        const links = document.querySelectorAll(".sidebar a");

        links.forEach((link) => {
            link.addEventListener("click", () => {
                links.forEach(item => item.classList.remove("active"));
                link.classList.add("active");
            });
        });
    },

    // NOTIFICATIONS
    setupNotifications() {
        const notificationButton =
            document.getElementById("notificationButton");

        if (!notificationButton) return;

        notificationButton.addEventListener("click", () => {
            alert("لا توجد إشعارات جديدة حاليًا.");
        });
    },

    // SYSTEM STATUS
    updateSystemStatus() {
        const status = document.getElementById("systemStatus");

        if (status) {
            status.textContent = "النظام المحلي يعمل";
        }
    }
};

// START APPLICATION
document.addEventListener("DOMContentLoaded", () => {
    CyberStormApp.init();
});