/* =====================================
   CYBER STORM INTEL
   CHARTS ENGINE
   ===================================== */

"use strict";

const CyberCharts = {

    // DRAW BAR CHART
    drawBarChart(canvasId, labels, values) {

        const canvas = document.getElementById(canvasId);

        if (!canvas) return;

        const ctx = canvas.getContext("2d");

        if (!ctx) return;

        const width = canvas.width;
        const height = canvas.height;

        ctx.clearRect(0, 0, width, height);

        if (!Array.isArray(values) || values.length === 0) {
            ctx.fillStyle = "#91a4b5";
            ctx.font = "14px Arial";
            ctx.fillText("لا توجد بيانات للرسم", 20, 30);
            return;
        }

        const maxValue = Math.max(...values, 1);
        const gap = 15;
        const barWidth =
            (width - gap * (values.length + 1)) / values.length;

        values.forEach((value, index) => {

            const barHeight =
                (Math.max(0, value) / maxValue) * (height - 55);

            const x = gap + index * (barWidth + gap);
            const y = height - 35 - barHeight;

            ctx.fillStyle = "#00e5cc";

            ctx.fillRect(
                x,
                y,
                barWidth,
                barHeight
            );

            ctx.fillStyle = "#e8f1f5";
            ctx.font = "12px Arial";
            ctx.textAlign = "center";

            ctx.fillText(
                String(value),
                x + barWidth / 2,
                y - 7
            );

            ctx.fillStyle = "#91a4b5";

            ctx.fillText(
                String(labels[index] || ""),
                x + barWidth / 2,
                height - 12
            );
        });
    },

    // DRAW LINE CHART
    drawLineChart(canvasId, values) {

        const canvas = document.getElementById(canvasId);

        if (!canvas) return;

        const ctx = canvas.getContext("2d");

        const width = canvas.width;
        const height = canvas.height;

        ctx.clearRect(0, 0, width, height);

        if (!Array.isArray(values) || values.length < 2) {
            ctx.fillStyle = "#91a4b5";
            ctx.font = "14px Arial";
            ctx.fillText("بيانات غير كافية للرسم", 20, 30);
            return;
        }

        const maxValue = Math.max(...values, 1);
        const minValue = Math.min(...values, 0);

        const range = Math.max(maxValue - minValue, 1);

        const stepX = width / (values.length - 1);

        ctx.beginPath();
        ctx.strokeStyle = "#00e5cc";
        ctx.lineWidth = 3;

        values.forEach((value, index) => {

            const x = index * stepX;

            const y =
                height - 20 -
                ((value - minValue) / range) * (height - 40);

            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.stroke();
    },

    // INITIALIZE DASHBOARD CHARTS
    init() {

        this.drawBarChart(
            "threatChart",
            ["IP", "DNS", "OSINT", "أخرى"],
            [0, 0, 0, 0]
        );

        this.drawLineChart(
            "activityChart",
            [0, 0, 0, 0, 0]
        );

        console.log("Charts Engine ready");
    }
};

document.addEventListener("DOMContentLoaded", () => {
    CyberCharts.init();
});