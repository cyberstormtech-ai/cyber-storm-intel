/* =====================================
   CYBER STORM INTEL
   NOTIFICATION ENGINE
   ===================================== */

"use strict";

const CyberNotifications = {

    items: [],

    // CREATE NOTIFICATION
    add(title, message, type = "info") {

        const notification = {
            id: Date.now().toString(),
            title: String(title),
            message: String(message),
            type: type,
            createdAt: new Date().toISOString(),
            read: false
        };

        this.items.unshift(notification);

        this.save();
        this.render();

        return notification;
    },

    // SAVE NOTIFICATIONS
    save() {
        if (typeof CyberDatabase !== "undefined") {
            CyberDatabase.save("notifications", this.items);
        }
    },

    // LOAD NOTIFICATIONS
    load() {
        if (typeof CyberDatabase !== "undefined") {
            this.items = CyberDatabase.getRecords("notifications");
        }
    },

    // MARK AS READ
    markRead(id) {
        const item = this.items.find(n => n.id === id);

        if (!item) return;

        item.read = true;

        this.save();
        this.render();
    },

    // CLEAR ALL
    clearAll() {
        this.items = [];

        this.save();
        this.render();
    },

    // DISPLAY NOTIFICATIONS
    render() {

        const container =
            document.getElementById("notificationList");

        const counter =
            document.getElementById("notificationCount");

        const unread =
            this.items.filter(item => !item.read).length;

        if (counter) {
            counter.textContent = unread;
        }

        if (!container) return;

        container.replaceChildren();

        if (this.items.length === 0) {
            const empty = document.createElement("p");

            empty.textContent = "لا توجد إشعارات حاليًا.";

            container.appendChild(empty);

            return;
        }

        this.items.slice(0, 20).forEach(item => {

            const card = document.createElement("div");

            card.className =
                "notification-item " +
                (item.read ? "read" : "unread");

            const heading = document.createElement("strong");
            heading.textContent = item.title;

            const message = document.createElement("p");
            message.textContent = item.message;

            const date = document.createElement("small");
            date.textContent =
                new Date(item.createdAt).toLocaleString("ar");

            card.append(heading, message, date);

            if (!item.read) {
                card.addEventListener("click", () => {
                    this.markRead(item.id);
                });
            }

            container.appendChild(card);
        });
    },

    // INITIALIZE
    init() {
        this.load();
        this.render();

        console.log("Notification Engine ready");
    }
};

document.addEventListener("DOMContentLoaded", () => {
    CyberNotifications.init();
});،