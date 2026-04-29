/**
 * ==========================================================================
 * PROJECT: صوتك PRO - AI VOICE PLATFORM
 * DEVELOPER: AMER WALEED (SYSTEM ARCHITECT)
 * MARKETING: AHMED KHALED
 * MODULE: UI CONTROLLER & EVENT BRIDGE
 * DESCRIPTION: MASTER LOGIC FOR ADMIN AND USER INTERACTIONS
 * ==========================================================================
 */

const UIController = {
    selectedVoiceId: null,

    /**
     * 1. تهيئة النظام عند التشغيل
     */
    init() {
        this.renderVoices();
        this.setupEventListeners();
        this.selectedVoiceId = SawtakData.defaultVoices[0].voiceId; // اختيار أول صوت تلقائياً
        console.log("✅ [صوتك PRO] نظام التحكم جاهز للعمل.");
    },

    /**
     * 2. بناء بطاقات المعلقين (Dynamic Rendering)
     */
    renderVoices() {
        const container = document.getElementById('voices-list');
        if (!container) return;

        const allVoices = SawtakData.getAllVoices();
        container.innerHTML = '';

        allVoices.forEach(v => {
            const card = document.createElement('div');
            card.className = `voice-card ${this.selectedVoiceId === v.voiceId ? 'active' : ''}`;
            card.innerHTML = `
                <div class="voice-img"><img src="${v.image}" alt="${v.name}"></div>
                <div class="v-name">${v.name}</div>
                <div class="v-tag">${this.getCategoryLabel(v.category)}</div>
            `;
            card.onclick = () => this.selectVoice(v.voiceId, card);
            container.appendChild(card);
        });

        // تحديث قائمة الإدارة أيضاً
        this.renderAdminList(allVoices);
    },

    selectVoice(id, element) {
        this.selectedVoiceId = id;
        document.querySelectorAll('.voice-card').forEach(c => c.classList.remove('active'));
        element.classList.add('active');
    },

    getCategoryLabel(cat) {
        const labels = { 'young': 'شاب', 'adult': 'رجل/امرأة', 'elderly': 'وقور/عجوز' };
        return labels[cat] || 'معلق';
    },

    /**
     * 3. إدارة لوحة التحكم (Admin Panel Logic)
     */
    verifyPin() {
        const input = document.getElementById('master-pin-input');
        if (SawtakData.validateAdmin(input.value)) {
            document.getElementById('pin-screen').style.display = 'none';
            document.getElementById('admin-panel').style.display = 'flex';
            input.value = '';
        } else {
            alert("⚠️ الرمز السري خطأ يا هندسة. حاول مرة أخرى.");
        }
    },

    showAdminLogin() {
        document.getElementById('pin-screen').style.display = 'flex';
    },

    closeAdmin() {
        document.getElementById('admin-panel').style.display = 'none';
        this.renderVoices(); // لتحديث الواجهة في حال إضافة صوت جديد
    },

    renderAdminList(voices) {
        const list = document.getElementById('admin-voices-list');
        if (!list) return;
        list.innerHTML = '';
        
        voices.filter(v => v.id.startsWith('custom_')).forEach(v => {
            const item = document.createElement('div');
            item.className = 'admin-list-item';
            item.innerHTML = `
                <span>${v.name} (${v.voiceId})</span>
                <button class="btn-del" onclick="UIController.handleDelete('${v.id}')">
                    <i class="fa-solid fa-trash"></i>
                </button>
            `;
            list.appendChild(item);
        });
    },

    handleDelete(id) {
        if(confirm("هل أنت متأكد من حذف هذا الصوت المستنسخ؟")) {
            SawtakData.deleteVoice(id);
            this.renderVoices();
        }
    },

    /**
     * 4. ربط الأحداث (Event Listeners)
     */
    setupEventListeners() {
        // إدارة الدخول
        document.getElementById('admin-login-trigger').onclick = () => this.showAdminLogin();

        // عداد الحروف
        const textarea = document.getElementById('main-text-input');
        textarea.oninput = (e) => {
            document.getElementById('char-count').innerText = `${e.target.value.length} / 5000`;
        };

        // مسح النص
        document.getElementById('clear-text').onclick = () => {
            textarea.value = '';
            document.getElementById('char-count').innerText = '0 / 5000';
        };

        // التشغيل والتحميل
        document.getElementById('btn-preview').onclick = () => this.handleGenerate(false);
        document.getElementById('btn-generate-download').onclick = () => this.handleGenerate(true);
    },

    /**
     * 5. معالجة الطلب النهائي
     */
    handleGenerate(isDownload) {
        const text = document.getElementById('main-text-input').value;
        if (!text.trim()) return alert("برجاء إدخال النص أولاً يا هندسة.");
        if (!this.selectedVoiceId) return alert("برجاء اختيار معلق صوتي.");

        const settings = {
            speed: document.getElementById('voice-speed').value,
            pitch: document.getElementById('voice-pitch').value
        };

        SawtakEngine.processVoice(text, this.selectedVoiceId, settings, isDownload);
    }
};

/**
 * كائن إدارة الأدمن الخاص بالمهندس عامر
 */
const AdminController = {
    addNewVoice() {
        const voiceObj = {
            name: document.getElementById('voice-name').value,
            voiceId: document.getElementById('voice-id').value,
            category: document.getElementById('voice-category').value,
            image: document.getElementById('voice-image').value
        };

        if (!voiceObj.name || !voiceObj.voiceId) return alert("برجاء ملء البيانات الأساسية (الاسم والـ ID)");

        if (SawtakData.saveNewVoice(voiceObj)) {
            alert("✅ تم إضافة الصوت بنجاح بملكيتك الخاصة.");
            UIController.renderVoices();
            // مسح الحقول
            document.getElementById('voice-name').value = '';
            document.getElementById('voice-id').value = '';
        }
    }
};

// انطلاق المنصة
document.addEventListener('DOMContentLoaded', () => UIController.init());
