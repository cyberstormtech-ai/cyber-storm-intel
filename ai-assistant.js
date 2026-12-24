/* =====================================
   CYBER STORM INTEL
   AI ANALYST ENGINE
   ===================================== */

"use strict";

const CyberAI = {

    name: "CYBER STORM AI",
    version: "0.1.0",

    // ANALYZE USER INPUT
    analyze(input) {

        if (
            typeof input !== "string" ||
            !input.trim() ||
            input.length > 2000
        ) {
            return "يرجى إدخال سؤال صحيح لا يتجاوز 2000 حرف.";
        }

        const query = input.trim().toLowerCase();

        if (query.includes("ip")) {
            return this.ipGuidance();
        }

        if (
            query.includes("domain") ||
            query.includes("نطاق")
        ) {
            return this.domainGuidance();
        }

        if (
            query.includes("threat") ||
            query.includes("تهديد")
        ) {
            return this.threatGuidance();
        }

        if (
            query.includes("osint") ||
            query.includes("استخبارات")
        ) {
            return this.osintGuidance();
        }

        return this.generalGuidance();
    },

    // IP ANALYSIS GUIDANCE
    ipGuidance() {
        return `
تحليل عنوان IP:

1. تحقق من صحة عنوان IP.
2. افحص بيانات التسجيل العامة.
3. راجع معلومات ASN ومزود الخدمة.
4. افحص السمعة الأمنية من مصادر موثوقة.
5. سجل النتائج مع مصدرها وتاريخها.

تنبيه: موقع IP تقريبي ولا يحدد موقع شخص بدقة.
        `.trim();
    },

    // DOMAIN GUIDANCE
    domainGuidance() {
        return `
تحليل النطاق:

1. تحقق من اسم النطاق.
2. افحص سجلات DNS.
3. راجع بيانات WHOIS العامة.
4. تحقق من شهادات TLS.
5. افحص مؤشرات السمعة الأمنية.

استخدم المصادر العامة والمصرح بها فقط.
        `.trim();
    },

    // THREAT GUIDANCE
    threatGuidance() {
        return `
تحليل التهديدات:

1. حدد نوع المؤشر.
2. تحقق من مصدر البيانات.
3. راجع تاريخ آخر تحديث.
4. قارن النتائج مع مصادر أخرى.
5. صنف مستوى الثقة.
6. وثق النتيجة والتوصيات.
        `.trim();
    },

    // OSINT GUIDANCE
    osintGuidance() {
        return `
منهجية OSINT:

1. حدد سؤال التحقيق.
2. اجمع المعلومات المتاحة للعامة.
3. تحقق من موثوقية المصادر.
4. قارن الأدلة المستقلة.
5. وثق الروابط والتواريخ.
6. تجنب نشر البيانات الشخصية الحساسة.
        `.trim();
    },

    // GENERAL GUIDANCE
    generalGuidance() {
        return `
مرحبًا بك في CYBER STORM AI.

أنا مساعد إرشادي أولي داخل النظام.

يمكنني مساعدتك في:
- تحليل عناوين IP العامة.
- فهم سجلات DNS.
- منهجية OSINT.
- تحليل مؤشرات التهديدات.
- توثيق التحقيقات الرقمية.

هذه النسخة تستخدم قواعد إرشادية محلية،
وليست نموذج ذكاء اصطناعي متصلًا بالإنترنت.
        `.trim();
    },

    // DISPLAY RESPONSE
    ask(input, outputId = "aiResponse") {

        const response = this.analyze(input);

        const output = document.getElementById(outputId);

        if (output) {
            output.textContent = response;
        }

        return response;
    }
};

console.log("CYBER STORM AI Engine loaded");