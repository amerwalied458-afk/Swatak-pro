/**
 * ==========================================================================
 * PROJECT: صوتك PRO - AI VOICE PLATFORM
 * DEVELOPER: AMER WALEED (SYSTEM ARCHITECT)
 * MARKETING: AHMED KHALED
 * MODULE: GLOBAL DATA & STORAGE ENGINE
 * DESCRIPTION: MANAGING CUSTOM VOICES AND PERSISTENT STORAGE
 * ==========================================================================
 */

const SawtakData = {
    // 1. إعدادات النظام الأساسية
    config: {
        appName: "صوتك PRO",
        version: "1.0.0",
        developer: "Amer Waleed",
        marketing: "Ahmed Khaled",
        masterPin: "2098", // الرمز السري المتفق عليه
        storageKey: "sawtak_pro_custom_voices"
    },

    // 2. الأصوات الافتراضية (Initial Professional Voices)
    // دي أصوات بنحطها كعينة احترافية ببياناتها
    defaultVoices: [
        {
            id: "v_01",
            name: "أحمد الوقور",
            category: "elderly",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
            voiceId: "pNInz6OB8busSAsv73S" // مثال لمعرف صوت حقيقي
        },
        {
            id: "v_02",
            name: "سارة (خامة هادئة)",
            category: "adult",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200",
            voiceId: "21m00Tcm4TlvDq8ikWAM"
        },
        {
            id: "v_03",
            name: "شاب حماسي",
            category: "young",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
            voiceId: "D38z5qCjzOfv73n"
        }
    ],

    /**
     * 3. محرك جلب الأصوات (Voice Retriever)
     * بيجيب الأصوات الافتراضية + اللي إنت ضفتها من لوحة الإدارة
     */
    getAllVoices() {
        const customVoices = JSON.parse(localStorage.getItem(this.config.storageKey)) || [];
        return [...this.defaultVoices, ...customVoices];
    },

    /**
     * 4. محرك إضافة صوت جديد (Voice Creator)
     * بيستخدمه الأدمن (عامر وليد) لإضافة صوت مستنسخ جديد
     */
    saveNewVoice(voiceObj) {
        try {
            const customVoices = JSON.parse(localStorage.getItem(this.config.storageKey)) || [];
            
            // إضافة المعرف الفريد والبيانات
            const newVoice = {
                id: 'custom_' + Date.now(),
                name: voiceObj.name,
                category: voiceObj.category,
                image: voiceObj.image || 'https://via.placeholder.com/150/121212/ffffff?text=Voice',
                voiceId: voiceObj.voiceId
            };

            customVoices.push(newVoice);
            localStorage.setItem(this.config.storageKey, JSON.stringify(customVoices));
            console.log(`%c [صوتك PRO] تم إضافة الصوت: ${newVoice.name} بنجاح.`, "color: #10b981; font-weight: bold;");
            return true;
        } catch (e) {
            console.error("خطأ في حفظ الصوت الجديد:", e);
            return false;
        }
    },

    /**
     * 5. محرك الحذف (Voice Eraser)
     * لمسح الأصوات التي تمت إضافتها
     */
    deleteVoice(id) {
        let customVoices = JSON.parse(localStorage.getItem(this.config.storageKey)) || [];
        customVoices = customVoices.filter(v => v.id !== id);
        localStorage.setItem(this.config.storageKey, JSON.stringify(customVoices));
        return true;
    },

    /**
     * 6. التحقق من الصلاحيات (Security Gate)
     */
    validateAdmin(pin) {
        return pin === this.config.masterPin;
    }
};

// تجميد الكائن لضمان عدم العبث به من الخارج (Security Practice)
Object.freeze(SawtakData.config);

console.log(`%c ATHEER VOICE DATA SYSTEM V${SawtakData.config.version} LOADED `, "background: #d4af37; color: #000; font-weight: 900;");
