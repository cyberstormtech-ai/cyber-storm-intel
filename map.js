/* =====================================
   CYBER STORM INTEL
   MAP INTELLIGENCE ENGINE
   ===================================== */

"use strict";

const CyberMap = {

    map: null,
    markers: [],

    // INITIALIZE MAP
    init(containerId = "intelMap") {

        const container = document.getElementById(containerId);

        if (!container) {
            console.log("Map container not found");
            return;
        }

        if (typeof L === "undefined") {
            container.textContent =
                "الخريطة تحتاج إلى تحميل مكتبة Leaflet والاتصال بالإنترنت.";
            return;
        }

        this.map = L.map(containerId).setView(
            [15.3694, 44.1910],
            5
        );

        L.tileLayer(
            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                attribution: "&copy; OpenStreetMap contributors",
                maxZoom: 18
            }
        ).addTo(this.map);

        console.log("Cyber Map initialized");
    },

    // ADD AUTHORIZED PUBLIC LOCATION
    addMarker(latitude, longitude, title) {

        if (!this.map) return false;

        const lat = Number(latitude);
        const lng = Number(longitude);

        if (
            !Number.isFinite(lat) ||
            !Number.isFinite(lng) ||
            lat < -90 || lat > 90 ||
            lng < -180 || lng > 180
        ) {
            return false;
        }

        const marker = L.marker([lat, lng])
            .addTo(this.map);

        marker.bindPopup(
            String(title || "موقع عام")
        );

        this.markers.push(marker);

        return true;
    },

    // CLEAR MARKERS
    clearMarkers() {

        this.markers.forEach(marker => {
            this.map.removeLayer(marker);
        });

        this.markers = [];
    },

    // CENTER MAP
    center(latitude, longitude, zoom = 10) {

        if (!this.map) return;

        this.map.setView(
            [latitude, longitude],
            zoom
        );
    },

    // DESTROY MAP
    destroy() {

        if (this.map) {
            this.map.remove();
            this.map = null;
            this.markers = [];
        }
    }
};

document.addEventListener("DOMContentLoaded", () => {
    CyberMap.init();
});