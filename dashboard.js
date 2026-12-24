/* =====================================
   CYBER STORM INTEL
   DASHBOARD ENGINE
   ===================================== */

"use strict";

const CyberDashboard = {

    init() {
        this.updateStatistics();
        this.loadRecentActivity();
        this.setupRefresh();
    },

    // UPDATE DASHBOARD STATISTICS
    updateStatistics() {
        if (typeof CyberDatabase === "undefined") return;

        const indicators = CyberDatabase.getRecords("indicators");
        const threats = CyberDatabase.getRecords("threats");
        const investigations = CyberDatabase.getRecords("investigations");
        const reports = CyberDatabase.getRecords("reports");

        this.setValue("indicatorsCount", indicators.length);
        this.setValue("threatsCount", threats.length);
        this.setValue("investigationsCount", investigations.length);
        this.setValue("reportsCount", reports.length);
    },

    // UPDATE HTML VALUE
    setValue(id, value) {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }
    },

    // RECENT ACTIVITY
    loadRecentActivity() {
        const container = document.getElementById("recentActivity");

        if (!container || typeof CyberDatabase === "undefined") return;

        const activities = [
            ...CyberDatabase.getRecords("investigations"),
            ...CyberDatabase.getRecords("indicators")
        ];

        activities.sort((a, b) => {
            return new Date(b.createdAt) - new Date(a.createdAt);
        });

        container.replaceChildren();

        if (activities.length === 0) {
            const message = document.createElement("p");
            message.textContent = "لا توجد أنشطة مسجلة حتى الآن.";
            container.appendChild(message);
            return;
        }

        activities.slice(0, 5).forEach(activity => {
            const item = document.createElement("div");
            item.className = "activity-item";

            const title = document.createElement("strong");
            title.textContent = activity.title || activity.name || "سجل جديد";

            const date = document.createElement("small");
            date.textContent = activity.createdAt
                ? new Date(activity.createdAt).toLocaleString("ar")
                : "";

            item.append(title, date);
            container.appendChild(item);
        });
    },

    // REFRESH DASHBOARD
    setupRefresh() {
        const refreshButton = document.getElementById("refreshDashboard");

        if (!refreshButton) return;

        refreshButton.addEventListener("click", () => {
            this.updateStatistics();
            this.loadRecentActivity();
        });
    }
};

document.addEventListener("DOMContentLoaded", () => {
    CyberDashboard.init();
});