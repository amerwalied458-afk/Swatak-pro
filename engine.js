/**
 * ==========================================================================
 * PROJECT: صوتك PRO - AI VOICE PLATFORM
 * DEVELOPER: AMER WALEED (SYSTEM ARCHITECT)
 * MARKETING: AHMED KHALED
 * MODULE: CORE AI VOICE ENGINE & DOWNLOADER
 * DESCRIPTION: HANDLING TTS API CALLS AND BLOB DOWNLOAD LOGIC
 * ==========================================================================
 */

const SawtakEngine = {
    // 1. الخصائص التشغيلية
    currentAudio: null,
    isProcessing: false,
    apiKey: "YOUR_ELEVENLABS_API_KEY", // يتم وضعه هنا أو جلبه من الإدارة

    /**
     * 2. محرك توليد الصوت (The Neural Generator)
     * @param {string} text - النص المراد تحويله
     * @param {string} voiceId - معرف الصوت المستنسخ
     * @param {object} settings - السرعة والنبرة
     */
    async processVoice(text, voiceId, settings = { speed: 1, pitch: 1 }, isDownload = false) {
        if (this.isProcessing) return;
        this.isProcessing = true;

        console.log(`%c [محرك عامر وليد] جاري معالجة النص بصوت: ${voiceId}`, "color: #d4af37;");

        try {
            // ملاحظة للمطور: هنا يتم الربط مع API احترافي (مثل ElevenLabs) لضمان جودة 100% بشرية
            const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'xi-api-key': this.apiKey
                },
                body: JSON.stringify({
                    text: text,
                    model_id: "eleven_multilingual_v2",
                    voice_settings: {
                        stability: 0.5,
                        similarity_boost: 0.8,
                        style: 0.5,
                        use_speaker_boost: true
                    }
                })
            });

            if (!response.ok) throw new Error("فشل الاتصال بسيرفر الذكاء الاصطناعي");

            const audioBlob = await response.blob();
            const audioUrl = URL.createObjectURL(audioBlob);

            if (isDownload) {
                this.executeDownload(audioBlob, `sawtak_pro_${Date.now()}.mp3`);
            } else {
                this.playPreview(audioUrl);
            }

        } catch (error) {
            console.error("Engine Error:", error);
            alert("عذراً هندسة، حدث خطأ في معالجة الصوت. تأكد من إعدادات الـ API.");
        } finally {
            this.isProcessing = false;
        }
    },

    /**
     * 3. خوارزمية التحميل الاحترافية (Professional Downloader)
     * تحول الـ Blob لملف حقيقي على الجهاز
     */
    executeDownload(blob, fileName) {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        
        // تنظيف الذاكرة بعد التحميل
        setTimeout(() => {
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            console.log("%c [صوتك PRO] تم تحميل الملف بنجاح.", "color: #10b981;");
        }, 100);
    },

    /**
     * 4. محرك الاستماع المؤقت (Preview Engine)
     */
    playPreview(url) {
        if (this.currentAudio) this.currentAudio.pause();
        this.currentAudio = new Audio(url);
        this.currentAudio.play();
    },

    /**
     * 5. تهيئة شاشة البداية (Splash Sequence)
     */
    startSystem() {
        const bar = document.getElementById('splash-bar');
        if (bar) {
            setTimeout(() => {
                bar.style.width = "100%";
                setTimeout(() => {
                    const splash = document.getElementById('master-splash');
                    if (splash) {
                        splash.style.opacity = '0';
                        setTimeout(() => splash.remove(), 800);
                    }
                }, 1500);
            }, 200);
        }
    }
};

// بدء تهيئة المحرك فور التحميل
document.addEventListener('DOMContentLoaded', () => SawtakEngine.startSystem());
