
/* =====================================
   CYBER STORM INTELLIGENCE
   SUPABASE DATABASE
===================================== */

// رابط المشروع الأساسي
const SUPABASE_URL =
"https://lvngzrjdujycplocyloc.supabase.co";

// المفتاح العام
const SUPABASE_KEY = "sb_publishable_e4Mn9gaa_dgQeAk9fNgfEQ_lFs--joE";

// إنشاء الاتصال
let supabaseClient = null;

if (window.supabase) {
    supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );

    console.log("CYBER STORM: Client initialized");
} else {
    console.error("Supabase library not loaded");
}

// اختبار قاعدة البيانات
async function testDatabaseConnection() {

    if (!supabaseClient) {
        return {
            success: false,
            message: "الاتصال غير مهيأ"
        };
    }

    const { data, error } = await supabaseClient
        .from("profiles")
        .select("*")
        .limit(1);

    if (error) {
        console.error("Database error:", error);

        return {
            success: false,
            message: error.message
        };
    }

    console.log("Database connected:", data);

    return {
        success: true,
        message: "قاعدة البيانات متصلة"
    };
}

// عرض حالة الاتصال
async function checkSupabaseConnection() {

    const status = document.getElementById("storageStatus");

    if (!status) return;

    status.textContent = "● جاري الاتصال...";

    const result = await testDatabaseConnection();

    status.textContent = result.success
        ? "● قاعدة البيانات متصلة"
        : "● " + result.message;
}
document.addEventListener("DOMContentLoaded", function () {
    checkSupabaseConnection();
});