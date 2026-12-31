// =====================================================================
// LOGIKA UTAMA & UI APLIKASI INFAQMU (js/app.js)
// =====================================================================
const APP_VERSION = 'v.4';
const APP_SESSION_ROLE_KEY = 'infaqmu_session_role_v1';
const APP_SESSION_VIEW_KEY = 'infaqmu_session_view_v1';

let supabaseClient = null;
let isCloudConnected = false;
let sbCredentials = { url: DEFAULT_SUPABASE_URL, key: DEFAULT_SUPABASE_KEY };

let appSettings = {
    orgName: 'InfaqMU Peduli',
    orgHandle: 'prm.bandarmalela',
    orgBio: 'Laporan Transparansi Penerimaan & Penyaluran Infaq Sedekah • Terverifikasi Bendahara',
    viewerPin: '112233',
    memberPin: '334455',
    adminPin: '999999',
    showFeedForViewer: false,
    loginLayout: 'classic',
    brandLogoDataUrl: '',
    jurnalReportSignatories: {
        chair: '',
        treasurer: '',
        deputyTreasurer: '',
        secretary: '',
        deputySecretary: ''
    }
};

let transactions = [];
let waReportsStore = {};
let suggestionItems = [];
let jurnalReportSignatoriesColumnAvailable = false;
let brandLogoColumnAvailable = false;
let suggestionsHintShown = false;
let likedTxIds = new Set();
let currentRole = null;
let selectedGateRole = 'viewer';
let currentMainView = 'feed';
let feedLayoutMode = 'feed';
let monthlyChartInstance = null;
let pendingDeleteId = null;
let isWaFormEditable = false;
let monthlyNewsTitleMigrationScheduled = false;
let waEditSnapshot = null;
let currentStorySlide = 0;
let expandedPosterIds = new Set();

function updateLoginGreetingAndDate(now = new Date()) {
    const hour = now.getHours();
    const greetingPeriod = hour >= 4 && hour < 11
        ? 'pagi'
        : hour >= 11 && hour < 15
            ? 'siang'
            : hour >= 15 && hour < 19
                ? 'sore'
                : 'malam';
    const greeting = `Assalamu’alaikum, selamat ${greetingPeriod}`;
    const gregorian = new Intl.DateTimeFormat('id-ID', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    }).format(now);

    let hijri;
    try {
        hijri = new Intl.DateTimeFormat('id-ID-u-ca-islamic-umalqura', {
            day: 'numeric', month: 'long', year: 'numeric'
        }).format(now);
    } catch (error) {
        hijri = new Intl.DateTimeFormat('id-ID-u-ca-islamic', {
            day: 'numeric', month: 'long', year: 'numeric'
        }).format(now);
    }

    ['login-greeting', 'beyond-login-greeting'].forEach(id => {
        const element = document.getElementById(id);
        if (element) element.textContent = greeting;
    });
    const dateText = `${gregorian} M • ${hijri} H`;
    ['login-calendar-date', 'beyond-login-calendar-date'].forEach(id => {
        const element = document.getElementById(id);
        if (element) element.textContent = dateText;
    });
}

let waFormState = {
    month: '10',
    year: '2026',
    incomes: [{ name: 'Kaleng Infaqmu', breakdown: '686.500 + 807.500 + 612.500' }],
    prevLabel: 'Sisa saldo bulan September',
    prevAmount: 12500,
    expenseGroupTitle: 'Belanja sembako',
    isDisbursementCompleted: true,
    recipients: [],
    expenses: [
        { name: 'Beras Horas', qty: 19, unit: 'sak', price: 74000 },
        { name: 'Minyakita', qty: 19, unit: 'bks', price: 16500 },
        { name: 'Telur', qty: 190, unit: 'butir', price: 1650 }
    ]
};

function showInAppDialog({ title = 'Konfirmasi', message = '', inputDefault = null, confirmText = 'Lanjutkan', cancelText = 'Batal', singleAction = false }) {
    return new Promise((resolve) => {
        const modal = document.getElementById('inapp-dialog-modal');
        const titleEl = document.getElementById('inapp-dialog-title');
        const msgEl = document.getElementById('inapp-dialog-message');
        const inputEl = document.getElementById('inapp-dialog-input');
        const okBtn = document.getElementById('inapp-dialog-confirm');
        const cancelBtn = document.getElementById('inapp-dialog-cancel');

        titleEl.textContent = title;
        msgEl.textContent = message;
        okBtn.textContent = confirmText;
        cancelBtn.textContent = cancelText;
        cancelBtn.classList.toggle('hidden', singleAction);
        okBtn.parentElement?.classList.toggle('grid-cols-1', singleAction);
        okBtn.parentElement?.classList.toggle('grid-cols-2', !singleAction);

        if (inputDefault !== null) {
            inputEl.classList.remove('hidden');
            inputEl.value = inputDefault;
        } else {
            inputEl.classList.add('hidden');
            inputEl.value = '';
        }

        modal.classList.remove('hidden');
        modal.classList.add('flex');
        if (inputDefault !== null) {
            setTimeout(() => inputEl.focus(), 40);
        }

        const cleanup = (result) => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            okBtn.onclick = null;
            cancelBtn.onclick = null;
            inputEl.onkeydown = null;
            resolve(result);
        };

        okBtn.onclick = () => cleanup(inputDefault !== null ? inputEl.value : true);
        cancelBtn.onclick = () => cleanup(inputDefault !== null ? null : false);
        inputEl.onkeydown = (ev) => {
            if (ev.key === 'Enter') {
                ev.preventDefault();
                cleanup(inputEl.value);
            } else if (ev.key === 'Escape') {
                ev.preventDefault();
                cleanup(null);
            }
        };
    });
}

async function confirmAdminPinForDeletion(actionLabel = 'menghapus data') {
    if (currentRole !== 'admin') return false;
    const inputEl = document.getElementById('inapp-dialog-input');
    if (!inputEl) return false;
    const oldType = inputEl.type;
    const oldInputMode = inputEl.getAttribute('inputmode');
    const oldMaxLength = inputEl.getAttribute('maxlength');
    inputEl.type = 'password';
    inputEl.setAttribute('inputmode', 'numeric');
    inputEl.setAttribute('maxlength', '6');
    inputEl.autocomplete = 'current-password';

    let enteredPin = null;
    try {
        enteredPin = await showInAppDialog({
            title: 'Verifikasi PIN Admin',
            message: `Masukkan PIN Admin 6 digit untuk melanjutkan ${actionLabel}.`,
            inputDefault: '',
            confirmText: 'Verifikasi',
            cancelText: 'Batal'
        });
    } finally {
        inputEl.value = '';
        inputEl.type = oldType;
        if (oldInputMode === null) inputEl.removeAttribute('inputmode');
        else inputEl.setAttribute('inputmode', oldInputMode);
        if (oldMaxLength === null) inputEl.removeAttribute('maxlength');
        else inputEl.setAttribute('maxlength', oldMaxLength);
        inputEl.autocomplete = '';
    }

    if (enteredPin === null || enteredPin === false) return false;
    if (String(enteredPin).trim() !== String(appSettings.adminPin)) {
        showToast('PIN Admin salah. Penghapusan dibatalkan.', 'error');
        return false;
    }
    return true;
}

document.addEventListener('DOMContentLoaded', () => {
    try {
        updateLoginGreetingAndDate();
        window.setInterval(updateLoginGreetingAndDate, 60 * 1000);
        loadLocalFallbackData();
        loadLocalSuggestionItems();
        loadTakziahState();
        if (typeof loadJurnalKasState === 'function') loadJurnalKasState();
        ensureTakziahMenuAndViewMounted();
        deduplicateMonthlyLedgerRecords();
        syncWaReportsStoreFromTransactions();
        initSupabaseCredentials();
        setupPinInputListeners();
        setupRealtimeMoneyFormatters();
        setupStickyWaPeriodHeader();
        applySettingsToUI();

        let restoredSession = false;
        try {
            const savedRole = sessionStorage.getItem(APP_SESSION_ROLE_KEY);
            if (savedRole === 'admin' || savedRole === 'anggota' || savedRole === 'viewer') {
                grantAccess(savedRole, { restoreSession: true });
                restoredSession = true;
            }
        } catch (e) {}

        const firstPinBox = document.querySelector('.pin-box');
        if (!restoredSession && firstPinBox) firstPinBox.focus();

        setTimeout(() => {
            syncInitialData(false).catch(() => {});
        }, 150);
    } catch (err) {
        console.error('Init error:', err);
    }
});

// --- UTILITAS FORMATTER & PARSER INDONESIA ---
function formatIndoDots(num) {
    return new Intl.NumberFormat('id-ID', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(Math.round(Number(num) || 0));
}

function loadLocalSuggestionItems() {
    try {
        const saved = JSON.parse(localStorage.getItem('infaqmu_suggestions_v1') || '[]');
        suggestionItems = Array.isArray(saved) ? saved : [];
    } catch (e) {
        suggestionItems = [];
    }
}

function saveLocalSuggestionItems() {
    try { localStorage.setItem('infaqmu_suggestions_v1', JSON.stringify(suggestionItems)); } catch (e) {}
}

function showSuggestionsHintOnce() {
    if (suggestionsHintShown) return;
    const button = document.querySelector('.suggestions-icon-button');
    if (!button) return;
    suggestionsHintShown = true;
    button.classList.add('is-hint-visible');
    window.setTimeout(() => button.classList.remove('is-hint-visible'), 5000);
}

function openSuggestionsModal() {
    const modal = document.getElementById('suggestions-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    const isAdmin = currentRole === 'admin';
    const form = document.getElementById('suggestion-form');
    const adminSection = document.getElementById('suggestions-admin-section');
    const description = document.getElementById('suggestions-modal-description');
    form?.classList.toggle('hidden', isAdmin);
    adminSection?.classList.toggle('hidden', !isAdmin);
    if (description) description.textContent = isAdmin
        ? 'Tinjau masukan yang dikirim oleh pengguna aplikasi.'
        : 'Sampaikan ide atau kendala untuk membantu kami memperbaiki aplikasi.';
    if (isAdmin) {
        renderAdminSuggestionList();
        refreshSuggestionsFromCloud().then(renderAdminSuggestionList).catch(() => {});
    }
}

function closeSuggestionsModal() {
    const modal = document.getElementById('suggestions-modal');
    modal?.classList.add('hidden');
    modal?.classList.remove('flex');
}

function renderAdminSuggestionList() {
    if (currentRole !== 'admin') return;
    const list = document.getElementById('suggestions-admin-list');
    const count = document.getElementById('suggestions-count');
    if (!list || !count) return;
    const sorted = [...suggestionItems].sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    count.textContent = `${sorted.length} masukan`;
    if (!sorted.length) {
        list.innerHTML = '<div class="rounded-xl border border-dashed border-slate-200 p-5 text-center text-[11px] text-slate-400">Belum ada masukan yang diterima.</div>';
        return;
    }
    list.innerHTML = sorted.map(item => {
        const isReviewed = item.status === 'ditinjau';
        const dateText = item.createdAt ? new Date(item.createdAt).toLocaleString('id-ID') : 'Waktu tidak tersedia';
        return `
            <article class="rounded-xl border ${isReviewed ? 'border-orange-200 bg-orange-50/60' : 'border-orange-300 bg-gradient-to-br from-orange-50 via-amber-50 to-white'} p-3 shadow-sm shadow-orange-100/70">
                <div class="flex items-start justify-between gap-2">
                    <div class="min-w-0">
                        <div class="flex flex-wrap items-center gap-1.5">
                            <span class="rounded-full bg-orange-100 px-2 py-0.5 text-[10px] font-bold text-orange-900">${escapeHtml(item.category || 'Saran')}</span>
                            <span class="text-[10px] font-semibold text-slate-600">${escapeHtml(item.name || 'Anonim')}</span>
                        </div>
                        <p class="mt-1 text-[10px] text-slate-400">${escapeHtml(dateText)}</p>
                    </div>
                    ${isReviewed ? '<span class="shrink-0 rounded-full bg-orange-100 px-2 py-1 text-[9px] font-bold text-orange-900">Ditinjau</span>' : `<button type="button" onclick="markSuggestionReviewed('${escapeHtml(item.id)}')" class="shrink-0 rounded-lg bg-white px-2.5 py-1.5 text-[10px] font-bold text-orange-800 shadow-sm hover:bg-orange-100">Tandai ditinjau</button>`}
                </div>
                <div class="mt-2 grid gap-1 rounded-lg bg-white/80 px-2.5 py-2 text-[10px] text-slate-500 sm:grid-cols-2">
                    <p><span class="font-bold text-slate-600">IP:</span> ${escapeHtml(item.ip || 'Tidak tersedia')}</p>
                    <p><span class="font-bold text-slate-600">Perangkat:</span> ${escapeHtml([item.device?.brand, item.device?.model].filter(Boolean).join(' ') || item.device?.label || 'Tidak terdeteksi')}</p>
                    <p><span class="font-bold text-slate-600">Sistem:</span> ${escapeHtml(item.device?.os || 'Tidak terdeteksi')}</p>
                    <p><span class="font-bold text-slate-600">Browser:</span> ${escapeHtml(item.device?.browser || 'Tidak terdeteksi')}</p>
                </div>
                <p class="mt-2 whitespace-pre-wrap break-words text-sm font-medium leading-relaxed text-blue-950">${escapeHtml(item.message || '')}</p>
            </article>
        `;
    }).join('');
}

async function refreshSuggestionsFromCloud() {
    const rows = await supabaseRestFetch('infaq_settings?id=eq.1&select=suggestions_data', { timeout: 10000 });
    if (!Array.isArray(rows) || rows.length === 0) throw new Error('Data masukan Cloud tidak ditemukan.');
    suggestionItems = Array.isArray(rows[0].suggestions_data) ? rows[0].suggestions_data : [];
    saveLocalSuggestionItems();
    return suggestionItems;
}

async function getSuggestionDeviceInfo() {
    const ua = navigator.userAgent || '';
    let hints = {};
    try {
        if (navigator.userAgentData?.getHighEntropyValues) {
            hints = await navigator.userAgentData.getHighEntropyValues(['model', 'platform', 'mobile']);
        }
    } catch (e) {}

    const modelFromUa = ua.match(/Android[^;)]*;\s*([^;)]+)/i)?.[1]?.trim() || '';
    let model = String(hints.model || modelFromUa).trim();
    if (/^(k|wv|linux|android|unknown|\d+\s*x\s*\d+)$/i.test(model) || /build\//i.test(model)) model = '';
    const brandRules = [
        ['Samsung', /samsung|\bsm-[a-z0-9]+|\bgt-[a-z0-9]+/i],
        ['Apple', /iphone|ipad|ipod|apple/i],
        ['Xiaomi', /xiaomi|redmi|poco|\bm\d{4}[a-z0-9]+/i],
        ['OPPO', /oppo|\bcph\d+/i],
        ['vivo', /vivo|\bv\d{4}[a-z0-9]*/i],
        ['realme', /realme|\brmx\d+/i],
        ['Huawei', /huawei/i],
        ['HONOR', /honor/i],
        ['Google', /pixel/i],
        ['Motorola', /motorola|\bmoto\b/i],
        ['OnePlus', /oneplus/i],
        ['Infinix', /infinix|\bx\d{3,4}[a-z0-9]*/i],
        ['TECNO', /tecno/i],
        ['ASUS', /asus|zenfone/i]
    ];
    const brand = brandRules.find(([, pattern]) => pattern.test(`${model} ${ua}`))?.[0]
        || (/iPhone|iPad/i.test(ua) ? 'Apple' : (hints.mobile || /Android|Mobile/i.test(ua) ? 'Android' : 'Komputer'));
    const os = String(hints.platform || (/Android/i.test(ua) ? 'Android' : /iPhone|iPad|iPod/i.test(ua) ? 'iOS' : /Windows/i.test(ua) ? 'Windows' : /Mac OS/i.test(ua) ? 'macOS' : /Linux/i.test(ua) ? 'Linux' : 'Tidak terdeteksi')).slice(0, 80);
    const browser = /Edg\//i.test(ua) ? 'Microsoft Edge' : /OPR\//i.test(ua) ? 'Opera' : /Firefox\//i.test(ua) ? 'Firefox' : /Chrome\//i.test(ua) ? 'Google Chrome' : /Safari\//i.test(ua) ? 'Safari' : 'Browser tidak terdeteksi';
    return {
        brand: brand.slice(0, 60),
        model: (model || (/iPhone/i.test(ua) ? 'iPhone (model tidak tersedia)' : /iPad/i.test(ua) ? 'iPad (model tidak tersedia)' : 'Model tidak tersedia dari browser')).slice(0, 100),
        os,
        browser: browser.slice(0, 80),
        label: `${brand} · ${os}`.slice(0, 120)
    };
}

async function submitSuggestion(event) {
    event.preventDefault();
    if (currentRole === 'admin') {
        showToast('Admin hanya dapat menerima dan mengelola masukan.', 'error');
        return;
    }
    const name = document.getElementById('suggestion-name')?.value.trim() || '';
    const category = document.getElementById('suggestion-category')?.value || 'Saran';
    const message = document.getElementById('suggestion-message')?.value.trim() || '';
    const button = document.getElementById('suggestion-submit');
    if (message.length < 5) {
        showToast('Pesan masukan minimal 5 karakter.', 'error');
        return;
    }
    if (!sbCredentials?.url || !sbCredentials?.key) {
        showToast('Koneksi Cloud belum siap; masukan belum dapat dikirim.', 'error');
        return;
    }

    if (button) {
        button.disabled = true;
        button.textContent = 'Mengirim…';
    }
    try {
        const device = await getSuggestionDeviceInfo();
        let deviceMetadataSaved = true;
        try {
            await supabaseRestFetch('rpc/submit_app_suggestion', {
                method: 'POST',
                headers: { Prefer: 'return=representation' },
                body: { p_name: name, p_category: category, p_message: message, p_device: device }
            }, 0);
        } catch (rpcError) {
            const rpcErrorText = rpcError?.message || '';
            if (!/42883|No function matches the given name and argument types/i.test(rpcErrorText)) throw rpcError;

            // Versi SQL lama menerima tiga argumen; gunakan sementara agar masukan tetap terkirim.
            await supabaseRestFetch('rpc/submit_app_suggestion', {
                method: 'POST',
                headers: { Prefer: 'return=representation' },
                body: { p_name: name, p_category: category, p_message: message }
            }, 0);
            deviceMetadataSaved = false;
        }
        await refreshSuggestionsFromCloud();
        document.getElementById('suggestion-form')?.reset();
        if (currentRole === 'admin') renderAdminSuggestionList();
        showToast(deviceMetadataSaved
            ? 'Terima kasih, masukan Anda berhasil dikirim.'
            : 'Masukan terkirim. Jalankan supabase/realtime.sql agar IP dan perangkat ikut tercatat.', 'success');
    } catch (error) {
        const messageText = error?.message || 'Gagal mengirim masukan.';
        if (/PGRST202|42883|No function matches the given name and argument types|function .*submit_app_suggestion|schema cache/i.test(messageText)) {
            showToast('Fitur kotak masukan belum aktif di Cloud. Jalankan supabase/realtime.sql, lalu muat ulang aplikasi.', 'error');
        } else {
            showToast(`Masukan gagal dikirim: ${messageText}`, 'error');
        }
    } finally {
        if (button) {
            button.disabled = false;
            button.textContent = 'Kirim Masukan';
        }
    }
}

async function markSuggestionReviewed(suggestionId) {
    if (currentRole !== 'admin') return;
    const previous = suggestionItems;
    suggestionItems = suggestionItems.map(item => item.id === suggestionId
        ? { ...item, status: 'ditinjau', reviewedAt: new Date().toISOString() }
        : item);
    try {
        await saveSharedAppStatePatch({ suggestions_data: suggestionItems });
        saveLocalSuggestionItems();
        renderAdminSuggestionList();
    } catch (error) {
        suggestionItems = previous;
        showToast(`Status masukan gagal diperbarui: ${error.message}`, 'error');
    }
}

function parseIndoNumber(val) {
    if (typeof val === 'number') return isFinite(val) ? val : 0;
    if (!val) return 0;
    const cleaned = String(val).replace(/[^0-9-]/g, '');
    return Number(cleaned) || 0;
}

function formatBreakdownExpression(rawStr) {
    if (!rawStr) return '';
    return String(rawStr).replace(/\d[\d.]*/g, (match) => {
        const digitsOnly = match.replace(/\D/g, '');
        if (!digitsOnly) return '';
        return formatIndoDots(Number(digitsOnly));
    });
}

function formatMoneyInputLive(inputEl) {
    if (!inputEl) return;
    const rawDigits = String(inputEl.value).replace(/\D/g, '');
    if (!rawDigits) {
        inputEl.value = '';
        updateWaLivePreview();
        return;
    }
    const num = Number(rawDigits);
    inputEl.value = formatIndoDots(num);
    updateWaLivePreview();
}

function formatMoneyInputOnBlur(inputEl) {
    const num = parseIndoNumber(inputEl.value);
    inputEl.value = formatIndoDots(num);
    updateWaLivePreview();
}

function setupRealtimeMoneyFormatters() {
    const prevAmountEl = document.getElementById('wa-prev-amount');
    if (prevAmountEl) {
        prevAmountEl.setAttribute('inputmode', 'numeric');
        prevAmountEl.addEventListener('input', function () {
            formatMoneyInputLive(this);
        });
    }

    document.addEventListener('input', (e) => {
        if (e.target && e.target.classList && e.target.classList.contains('format-ribuan')) {
            const rawDigits = String(e.target.value).replace(/\D/g, '');
            e.target.value = rawDigits ? formatIndoDots(Number(rawDigits)) : '';
        }
    });
}

function formatRupiah(number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(Math.round(Number(number) || 0));
}

function formatShortRupiah(number) {
    const abs = Math.abs(number);
    const sign = number < 0 ? '-' : '';
    if (abs >= 1000000) {
        const jt = (abs / 1000000).toFixed(1).replace(/\.0$/, '').replace('.', ',');
        return `${sign}Rp${jt}Jt`;
    }
    if (abs >= 1000) {
        return `${sign}Rp${Math.round(abs / 1000)}Rb`;
    }
    return `${sign}Rp${abs}`;
}

function formatDateIndo(dateStr) {
    if (!dateStr) return '-';
    const [y, m, d] = dateStr.split('-');
    const monthShort = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    return `${parseInt(d, 10)} ${monthShort[parseInt(m, 10) - 1]} ${y}`;
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function applyBrandLogoToApp() {
    const logo = String(appSettings.brandLogoDataUrl || '').trim();
    const pairs = [
        ['login-classic-brand-logo', 'login-classic-brand-fallback'],
        ['login-beyond-brand-logo', 'login-beyond-brand-fallback'],
        ['sidebar-brand-logo', 'sidebar-brand-fallback'],
        ['sidebar-profile-logo', 'sidebar-profile-logo-fallback'],
        ['profile-brand-logo', 'profile-brand-fallback'],
        ['story-brand-logo', 'story-brand-fallback']
    ];
    pairs.forEach(([imageId, fallbackId]) => {
        const image = document.getElementById(imageId);
        const fallback = document.getElementById(fallbackId);
        if (image) {
            if (logo) image.src = logo;
            image.classList.toggle('hidden', !logo);
        }
        fallback?.classList.toggle('hidden', Boolean(logo));
    });
}

// --- GERBANG PIN 6 DIGIT ---
function applySettingsToUI() {
    const cleanHandle = appSettings.orgHandle.replace(/^@/, '');
    appSettings.loginLayout = appSettings.loginLayout === 'beyond' ? 'beyond' : 'classic';
    document.getElementById('gate-org-name').textContent = appSettings.orgName;
    document.getElementById('gate-org-handle').textContent = `@${cleanHandle} • Berita & Transparansi`;
    document.getElementById('header-org-name').textContent = appSettings.orgName;
    document.getElementById('header-org-handle').textContent = cleanHandle;
    document.getElementById('header-org-bio').textContent = appSettings.orgBio;
    const gate = document.getElementById('access-gate');
    const classicCard = document.getElementById('login-classic-card');
    const beyondCard = document.getElementById('login-beyond-card');
    const layoutSelect = document.getElementById('set-login-layout');
    const useBeyond = appSettings.loginLayout === 'beyond';
    gate?.classList.toggle('login-layout-beyond', useBeyond);
    classicCard?.classList.toggle('hidden', useBeyond);
    beyondCard?.classList.toggle('hidden', !useBeyond);
    if (layoutSelect && layoutSelect.value !== appSettings.loginLayout) layoutSelect.value = appSettings.loginLayout;
    const beyondOrgName = document.getElementById('beyond-org-name');
    const beyondOrgHandle = document.getElementById('beyond-org-handle');
    if (beyondOrgName) beyondOrgName.textContent = appSettings.orgName;
    if (beyondOrgHandle) beyondOrgHandle.textContent = '@infaqmu peduli • PRM Bandar Malela';
    applyBrandLogoToApp();
    mountBeyondPinInputs();
    // Beranda selalu tersedia untuk Admin, Anggota, dan User.
    if (currentRole) {
        const isAdmin = currentRole === 'admin';
        const canSeeFeed = isAdmin || currentRole === 'anggota' || currentRole === 'viewer' || appSettings.showFeedForViewer === true;
        const sidebarFeedBtn = document.getElementById('sidebar-nav-btn-feed');
        if (sidebarFeedBtn) {
            sidebarFeedBtn.classList.toggle('hidden', !canSeeFeed);
        }
        const navFeedBtn = document.getElementById('nav-btn-feed');
        if (navFeedBtn) {
            navFeedBtn.classList.toggle('hidden', !canSeeFeed);
            navFeedBtn.classList.toggle('flex', canSeeFeed);
        }
        const sidebarJurnalBtn = document.getElementById('sidebar-nav-btn-jurnal');
        if (sidebarJurnalBtn) sidebarJurnalBtn.classList.toggle('hidden', currentRole === 'viewer');
        const navJurnalBtn = document.getElementById('nav-btn-jurnal');
        if (navJurnalBtn) {
            navJurnalBtn.classList.toggle('hidden', currentRole === 'viewer');
            navJurnalBtn.classList.toggle('flex', currentRole !== 'viewer');
        }
        const sidebarReportBtn = document.getElementById('sidebar-nav-btn-jurnal-report');
        if (sidebarReportBtn) sidebarReportBtn.classList.toggle('hidden', currentRole === 'viewer');
        const navReportBtn = document.getElementById('nav-btn-jurnal-report');
        if (navReportBtn) {
            navReportBtn.classList.toggle('hidden', currentRole === 'viewer');
            navReportBtn.classList.toggle('flex', currentRole !== 'viewer');
        }
    }
}

function mountBeyondPinInputs() {
    const slot = document.getElementById('beyond-pin-slot');
    const source = document.getElementById('pin-inputs-container');
    if (!slot || !source || slot.childElementCount) return;
    Array.from(source.querySelectorAll('.pin-box')).forEach((_, index) => {
        const input = document.createElement('input');
        input.type = document.getElementById('toggle-show-pin')?.checked ? 'text' : 'password';
        input.inputMode = 'numeric';
        input.maxLength = 1;
        input.className = 'beyond-pin-box h-11 w-full rounded-xl border border-white/25 bg-white/10 text-center text-lg font-extrabold text-white outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-200/40';
        input.setAttribute('aria-label', `Digit PIN ${index + 1}`);
        input.addEventListener('input', () => {
            input.value = input.value.replace(/[^0-9]/g, '').slice(-1);
            const boxes = getActivePinBoxes();
            if (input.value && index < boxes.length - 1) boxes[index + 1].focus();
            if (index === boxes.length - 1 && input.value) submitBeyondPin();
        });
        input.addEventListener('keydown', event => {
            const boxes = getActivePinBoxes();
            if (event.key === 'Backspace' && !input.value && index > 0) boxes[index - 1].focus();
        });
        slot.appendChild(input);
    });
}

function isBeyondLoginActive() {
    return appSettings.loginLayout === 'beyond' && !document.getElementById('login-beyond-card')?.classList.contains('hidden');
}

function getActivePinBoxes() {
    const selector = isBeyondLoginActive() ? '#beyond-pin-slot .beyond-pin-box' : '#pin-inputs-container .pin-box';
    return Array.from(document.querySelectorAll(selector));
}

function toggleBeyondLoginPanel(show) {
    const panel = document.getElementById('beyond-pin-panel');
    const button = document.getElementById('beyond-login-button');
    panel?.classList.toggle('hidden', !show);
    button?.classList.toggle('hidden', show);
    if (show) getActivePinBoxes()[0]?.focus();
}

function submitBeyondPin() {
    const pin = getActivePinBoxes().map(box => box.value).join('');
    const error = document.getElementById('beyond-pin-error');
    if (error) error.classList.add('hidden');
    verifyAndUnlock(pin);
}

function previewLoginLayout() {
    const selected = document.getElementById('set-login-layout')?.value;
    appSettings.loginLayout = selected === 'beyond' ? 'beyond' : 'classic';
    applySettingsToUI();
    document.getElementById('main-app')?.classList.add('hidden');
    const gate = document.getElementById('access-gate');
    gate?.classList.remove('hidden');
    document.getElementById('beyond-preview-back')?.classList.toggle('hidden', currentRole !== 'admin');
    if (appSettings.loginLayout === 'beyond') {
        document.getElementById('beyond-pin-panel')?.classList.add('hidden');
        document.getElementById('beyond-login-button')?.classList.remove('hidden');
    }
}

function exitLoginPreview() {
    document.getElementById('beyond-preview-back')?.classList.add('hidden');
    document.getElementById('access-gate')?.classList.add('hidden');
    document.getElementById('main-app')?.classList.remove('hidden');
    openSecurityModal();
}

function switchGateRole(role) {
    selectedGateRole = role;
    const tabViewer = document.getElementById('tab-role-viewer');
    const tabAdmin = document.getElementById('tab-role-admin');
    const promptLabel = document.getElementById('pin-prompt-label');
    const btnUnlock = document.getElementById('btn-unlock');

    if (tabViewer) tabViewer.classList.toggle('bg-white', role === 'viewer');
    if (tabAdmin) tabAdmin.classList.toggle('bg-white', role === 'admin');
    if (promptLabel) promptLabel.textContent = 'Masukkan PIN 6 Digit untuk Log in';
    if (btnUnlock) {
        btnUnlock.className = 'w-full py-3.5 px-5 rounded-2xl bg-slate-900 hover:bg-emerald-800 text-white font-bold text-sm shadow-lg transition-all active:scale-[0.98]';
        btnUnlock.innerHTML = '<span>Log in ke Aplikasi</span>';
    }
    clearPinInputs();
}

function pressKeypad(digit) {
    const boxes = getActivePinBoxes();
    document.getElementById('pin-error-msg')?.classList.add('hidden');
    document.getElementById('beyond-pin-error')?.classList.add('hidden');
    for (let i = 0; i < boxes.length; i++) {
        if (!boxes[i].value) {
            boxes[i].value = digit;
            if (i < boxes.length - 1) boxes[i + 1].focus();
            else {
                const fullPin = Array.from(boxes).map(b => b.value).join('');
                if (fullPin.length === 6) verifyAndUnlock(fullPin);
            }
            break;
        }
    }
}

function backspaceKeypad() {
    const boxes = getActivePinBoxes();
    for (let i = boxes.length - 1; i >= 0; i--) {
        if (boxes[i].value) {
            boxes[i].value = '';
            boxes[i].focus();
            break;
        }
    }
}

function setupPinInputListeners() {
    const boxes = document.querySelectorAll('.pin-box');
    boxes.forEach((box, idx) => {
        box.addEventListener('input', (e) => {
            const val = e.target.value.replace(/[^0-9]/g, '');
            e.target.value = val;
            if (val && idx < boxes.length - 1) boxes[idx + 1].focus();
            if (idx === boxes.length - 1 && val) {
                const fullPin = Array.from(boxes).map(b => b.value).join('');
                if (fullPin.length === 6) verifyAndUnlock(fullPin);
            }
        });
        box.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !e.target.value && idx > 0) boxes[idx - 1].focus();
        });
    });
}

function clearPinInputs() {
    getActivePinBoxes().forEach(b => b.value = '');
    document.getElementById('pin-error-msg')?.classList.add('hidden');
    document.getElementById('beyond-pin-error')?.classList.add('hidden');
}

function togglePinVisibility() {
    const boxes = getActivePinBoxes();
    if (isBeyondLoginActive()) {
        const show = boxes[0]?.type === 'password';
        boxes.forEach(box => box.type = show ? 'text' : 'password');
        return;
    }
    const show = document.getElementById('toggle-show-pin')?.checked;
    boxes.forEach(box => box.type = show ? 'text' : 'password');
}

function handlePinSubmit(e) {
    e.preventDefault();
    const enteredPin = getActivePinBoxes().map(b => b.value).join('');
    verifyAndUnlock(enteredPin);
}

function verifyAndUnlock(enteredPin) {
    const errorEl = document.getElementById(isBeyondLoginActive() ? 'beyond-pin-error' : 'pin-error-msg');
    if (enteredPin.length !== 6) {
        errorEl.textContent = 'Harap lengkapi 6 digit angka PIN.';
        errorEl.classList.remove('hidden');
        return;
    }

    if (enteredPin === appSettings.adminPin) {
        grantAccess('admin');
        logAdminActivity('Login Berhasil', 'Admin berhasil masuk ke sistem menggunakan PIN', 'success');
    } else if (enteredPin === appSettings.memberPin) {
        grantAccess('anggota');
        logAdminActivity('Login Berhasil', 'Anggota berhasil masuk ke sistem menggunakan PIN', 'success');
    } else if (enteredPin === appSettings.viewerPin) {
        grantAccess('viewer');
        logAdminActivity('Login Berhasil', 'Pengguna berhasil masuk ke sistem menggunakan PIN', 'success');
    } else {
        clearPinInputs();
        errorEl.textContent = 'Kode PIN 6 digit salah. Silakan coba lagi.';
        errorEl.classList.remove('hidden');
    }
}

function grantAccess(role, options = {}) {
    currentRole = role;
    try { sessionStorage.setItem(APP_SESSION_ROLE_KEY, role); } catch (e) {}
    document.getElementById('access-gate').classList.add('hidden');
    document.getElementById('main-app').classList.remove('hidden');
    window.setTimeout(showSuggestionsHintOnce, 250);

    const isAdmin = role === 'admin';
    const roleLabel = isAdmin ? 'Admin' : role === 'anggota' ? 'Anggota' : 'User';
    document.getElementById('role-badge').textContent = roleLabel;
    document.getElementById('role-badge-mobile').textContent = roleLabel;
    document.getElementById('btn-open-security').classList.toggle('hidden', !isAdmin);
    document.getElementById('fab-create-post').classList.toggle('hidden', !isAdmin);
    document.getElementById('fab-create-post').classList.toggle('flex', isAdmin);

    // Sync Desktop Sidebar Nav & Role (ala TikTok)
    const sidebarRoleBadge = document.getElementById('sidebar-role-badge');
    if (sidebarRoleBadge) {
        sidebarRoleBadge.textContent = roleLabel;
    }
    const canSeeFeed = isAdmin || role === 'anggota' || role === 'viewer' || appSettings.showFeedForViewer === true;
    const sidebarFeedBtn = document.getElementById('sidebar-nav-btn-feed');
    if (sidebarFeedBtn) {
        sidebarFeedBtn.classList.toggle('hidden', !canSeeFeed);
    }
    const sidebarCreateBtn = document.getElementById('sidebar-btn-create-post');
    if (sidebarCreateBtn) {
        sidebarCreateBtn.classList.toggle('hidden', !isAdmin);
        sidebarCreateBtn.classList.toggle('flex', isAdmin);
    }
    const sidebarSecBtn = document.getElementById('sidebar-btn-security');
    if (sidebarSecBtn) {
        sidebarSecBtn.classList.toggle('hidden', !isAdmin);
        sidebarSecBtn.classList.toggle('flex', isAdmin);
    }
    const sidebarLogBtn = document.getElementById('sidebar-btn-activity-logs');
    if (sidebarLogBtn) {
        sidebarLogBtn.classList.toggle('hidden', !isAdmin);
        sidebarLogBtn.classList.toggle('flex', isAdmin);
    }
    const topBarLogBtn = document.getElementById('btn-open-activity-logs');
    if (topBarLogBtn) {
        topBarLogBtn.classList.toggle('hidden', !isAdmin);
    }

    // Navigasi Beranda: tampil jika Admin atau jika diizinkan di Pengaturan
    const navFeedBtn = document.getElementById('nav-btn-feed');
    if (navFeedBtn) {
        navFeedBtn.classList.toggle('hidden', !canSeeFeed);
        navFeedBtn.classList.toggle('flex', canSeeFeed);
    }

    // Navigasi Laporan InfaqMu: tampil untuk Admin dan Jamaah
    const navWaBtn = document.getElementById('nav-btn-wa');
    if (navWaBtn) {
        navWaBtn.classList.remove('hidden');
        navWaBtn.classList.add('flex');
    }

    // Navigasi Jurnal Kas: tampil untuk Admin dan Jamaah
    const navJurnalBtn = document.getElementById('nav-btn-jurnal');
    if (navJurnalBtn) {
        navJurnalBtn.classList.toggle('hidden', role === 'viewer');
        navJurnalBtn.classList.toggle('flex', role !== 'viewer');
    }
    const sidebarJurnalBtn = document.getElementById('sidebar-nav-btn-jurnal');
    if (sidebarJurnalBtn) sidebarJurnalBtn.classList.toggle('hidden', role === 'viewer');
    const navJurnalReportBtn = document.getElementById('nav-btn-jurnal-report');
    if (navJurnalReportBtn) {
        navJurnalReportBtn.classList.toggle('hidden', role === 'viewer');
        navJurnalReportBtn.classList.toggle('flex', role !== 'viewer');
    }
    const sidebarJurnalReportBtn = document.getElementById('sidebar-nav-btn-jurnal-report');
    if (sidebarJurnalReportBtn) sidebarJurnalReportBtn.classList.toggle('hidden', role === 'viewer');

    // Highlight Story Laporan InfaqMu: tampil untuk Admin dan Jamaah
    const storyWaBtn = document.getElementById('story-highlight-wa');
    if (storyWaBtn) {
        storyWaBtn.classList.remove('hidden');
        storyWaBtn.classList.add('flex');
    }

    // Highlight Story Jurnal Kas: tampil untuk Admin dan Jamaah
    const storyJurnalBtn = document.getElementById('story-highlight-jurnal');
    if (storyJurnalBtn) {
        storyJurnalBtn.classList.remove('hidden');
        storyJurnalBtn.classList.add('flex');
    }

    // Header & Editor Laporan InfaqMu: Admin vs Jamaah
    const waAdminHeader = document.getElementById('wa-admin-header-card');
    const waViewerHeader = document.getElementById('wa-viewer-header-card');
    const waEditorBox = document.getElementById('wa-admin-editor-box');
    const waPeriodAdminActions = document.getElementById('wa-period-admin-actions');
    const waPeriodGrid = document.getElementById('wa-period-grid');
    if (waAdminHeader) waAdminHeader.classList.toggle('hidden', !isAdmin);
    if (waViewerHeader) waViewerHeader.classList.toggle('hidden', isAdmin);
    if (waEditorBox) waEditorBox.classList.toggle('hidden', !isAdmin);
    if (waPeriodAdminActions) waPeriodAdminActions.classList.toggle('hidden', !isAdmin);
    if (waPeriodGrid) {
        waPeriodGrid.classList.toggle('grid-cols-2', !isAdmin);
        waPeriodGrid.classList.toggle('grid-cols-[minmax(0,1fr)_minmax(72px,0.55fr)_minmax(96px,auto)]', isAdmin);
    }
    const waPreviewActions = document.getElementById('wa-preview-actions');
    if (waPreviewActions) waPreviewActions.classList.toggle('hidden', role === 'viewer');

    const btnSecondary = document.getElementById('btn-profile-secondary');
    if (isAdmin) {
        btnSecondary.textContent = 'Rekap Laporan InfaqMU';
        btnSecondary.onclick = () => switchMainView('wa');
    } else {
        btnSecondary.textContent = 'Laporan InfaqMu';
        btnSecondary.onclick = () => switchMainView('wa');
    }

    const periods = getRealtimePeriods();
    populateYearFilter();
    document.getElementById('filter-year').value = periods.current.year;
    document.getElementById('filter-month').value = periods.current.month;

    loadWaReportForPeriod(periods.current.year, periods.current.month, false);

    ensureTakziahMenuAndViewMounted();
    setupStickyWaPeriodHeader();

    // Pulihkan menu aktif hanya saat sesi tab yang sama dipulihkan setelah refresh.
    let targetView = isAdmin ? 'feed' : 'wa';
    if (options.restoreSession) {
        try {
            const savedView = sessionStorage.getItem(APP_SESSION_VIEW_KEY);
            const validViews = ['feed', 'wa', 'jurnal', 'jurnal-report', 'takziah', 'stats'];
            if (validViews.includes(savedView) && (savedView !== 'feed' || isAdmin || role === 'anggota' || role === 'viewer' || appSettings.showFeedForViewer === true) && (!['jurnal', 'jurnal-report'].includes(savedView) || role !== 'viewer')) {
                targetView = savedView;
            }
        } catch (e) {}
    }
    switchMainView(targetView);

    if (!options.restoreSession && isAdmin) {
        showToast('Selamat datang, Admin! Menampilkan sistem InfaqMu.', 'success');
    }

    if (isAdmin && !monthlyNewsTitleMigrationScheduled && sbCredentials?.url && sbCredentials?.key) {
        monthlyNewsTitleMigrationScheduled = true;
        window.setTimeout(async () => {
            try {
                const synced = await syncInitialData(false);
                if (synced && typeof migrateExistingMonthlyNewsTitles === 'function') {
                    await migrateExistingMonthlyNewsTitles();
                }
            } catch (error) {
                console.warn('Migrasi judul berita laporan bulanan gagal:', error);
            } finally {
                monthlyNewsTitleMigrationScheduled = false;
            }
        }, 250);
    }
}

function lockApplication() {
    currentRole = null;
    try {
        sessionStorage.removeItem(APP_SESSION_ROLE_KEY);
        sessionStorage.removeItem(APP_SESSION_VIEW_KEY);
    } catch (e) {}
    clearPinInputs();
    document.getElementById('main-app').classList.add('hidden');
    document.getElementById('access-gate').classList.remove('hidden');
    applySettingsToUI();
}

// --- NAVIGASI & BERANDA ALA INSTAGRAM ---
function populateYearFilter() {
    const select = document.getElementById('filter-year');
    const periods = getRealtimePeriods();
    const years = new Set(['2026', '2025', periods.current.year, periods.previous.year]);
    transactions.forEach(t => { if (t.tx_date) years.add(t.tx_date.substring(0, 4)); });
    const sorted = Array.from(years).sort((a, b) => b - a);
    select.innerHTML = sorted.map(y => `<option value="${y}">${y}</option>`).join('');
}

function toggleSearchBar() {
    const el = document.getElementById('search-bar-wrapper');
    el.classList.toggle('hidden');
    if (!el.classList.contains('hidden')) document.getElementById('search-input').focus();
}

function clearSearch() {
    document.getElementById('search-input').value = '';
    document.getElementById('search-bar-wrapper').classList.add('hidden');
    refreshDashboard();
}

function switchMainView(view) {
    if (['jurnal', 'jurnal-report'].includes(view) && currentRole === 'viewer') {
        showToast('Menu Jurnal Kas Ranting hanya tersedia untuk Anggota dan Admin.', 'info');
        return;
    }
    if (view === 'feed' && currentRole !== 'admin') {
        const canSeeFeed = currentRole === 'anggota' || currentRole === 'viewer' || appSettings.showFeedForViewer === true;
        if (!canSeeFeed) {
            showToast('Menu Beranda tidak tersedia untuk level ini.', 'info');
            return;
        }
    }
    currentMainView = view;
    if (currentRole) {
        try { sessionStorage.setItem(APP_SESSION_VIEW_KEY, view); } catch (e) {}
    }

    const activeCls = 'flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 text-emerald-400 font-bold text-xs transition-all';
    const inactiveCls = 'flex items-center gap-1.5 px-3.5 py-2 rounded-full text-slate-400 hover:text-white font-semibold text-xs transition-all';

    ensureTakziahMenuAndViewMounted();
    const navFeedEl = document.getElementById('nav-btn-feed');
    if (navFeedEl) {
        const canSeeFeed = currentRole === 'admin' || currentRole === 'anggota' || currentRole === 'viewer' || appSettings.showFeedForViewer === true;
        if (!canSeeFeed) {
            navFeedEl.className = 'hidden';
        } else {
            navFeedEl.className = view === 'feed' ? activeCls : inactiveCls;
        }
    }
    const navStatsEl = document.getElementById('nav-btn-stats');
    if (navStatsEl) navStatsEl.className = view === 'stats' ? activeCls : inactiveCls;
    const navWaEl = document.getElementById('nav-btn-wa');
    if (navWaEl) navWaEl.className = view === 'wa' ? activeCls : inactiveCls;
    const navJurnalEl = document.getElementById('nav-btn-jurnal');
    if (navJurnalEl) navJurnalEl.className = currentRole === 'viewer' ? 'hidden' : (view === 'jurnal' ? activeCls : inactiveCls);
    const navJurnalReportEl = document.getElementById('nav-btn-jurnal-report');
    if (navJurnalReportEl) navJurnalReportEl.className = currentRole === 'viewer' ? 'hidden' : (view === 'jurnal-report' ? activeCls : inactiveCls);
    const navTakziahEl = document.getElementById('nav-btn-takziah');
    if (navTakziahEl) navTakziahEl.className = view === 'takziah' ? activeCls : inactiveCls;

    document.getElementById('feed-mode-tabs').classList.toggle('hidden', view !== 'feed');

    if (view === 'wa') {
        const periods = getRealtimePeriods();
        if (!waFormState || !waFormState.month) {
            loadWaReportForPeriod(periods.previous.year, periods.previous.month, false);
        }
        setTimeout(setupStickyWaPeriodHeader, 50);
    }

    if (view === 'jurnal') {
        isJurnalFilterCollapsed = true;
        lastJurnalScrollY = window.scrollY || document.documentElement.scrollTop || 0;
        jurnalScrollDownStartY = null;
        if (typeof setupStickyJurnalHeader === 'function') {
            setTimeout(setupStickyJurnalHeader, 50);
        }
    }

    updateSidebarNavActive(view);
    refreshDashboard();
}

function updateSidebarNavActive(view) {
    const items = [
        { id: 'sidebar-nav-btn-feed', view: 'feed' },
        { id: 'sidebar-nav-btn-wa', view: 'wa' },
        { id: 'sidebar-nav-btn-jurnal', view: 'jurnal' },
        { id: 'sidebar-nav-btn-jurnal-report', view: 'jurnal-report' },
        { id: 'sidebar-nav-btn-takziah', view: 'takziah' },
        { id: 'sidebar-nav-btn-stats', view: 'stats' }
    ];

    items.forEach(item => {
        const btn = document.getElementById(item.id);
        if (!btn) return;
        const isRestricted = ['jurnal', 'jurnal-report'].includes(item.view) && currentRole === 'viewer';
        btn.classList.toggle('hidden', isRestricted);
        if (isRestricted) return;
        const isActive = item.view === view;
        const icon = btn.querySelector('.sidebar-icon');
        if (isActive) {
            btn.className = 'w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold bg-emerald-500 text-white shadow-md shadow-emerald-950/40 transition-all';
            if (icon) {
                icon.className = 'sidebar-icon w-5 h-5 text-white shrink-0';
            }
        } else {
            btn.className = 'w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold text-emerald-100/80 hover:bg-white/10 hover:text-white transition-all';
            if (icon) {
                icon.className = 'sidebar-icon w-5 h-5 text-emerald-300/70 shrink-0';
            }
        }
    });

    // Sesuaikan lebar konten tengah agar tampilan tabel jurnal/takziah lega di desktop
    const centerCol = document.getElementById('main-content-column');
    if (centerCol) {
        if (view === 'jurnal' || view === 'jurnal-report' || view === 'takziah') {
            centerCol.classList.remove('lg:max-w-[620px]');
            centerCol.classList.add('lg:max-w-[880px]');
        } else {
            centerCol.classList.remove('lg:max-w-[880px]');
            centerCol.classList.add('lg:max-w-[620px]');
        }
    }
}

function syncSidebarSearch(query) {
    const mainSearch = document.getElementById('search-input');
    if (mainSearch) {
        mainSearch.value = query;
        refreshDashboard();
    }
}

function setFeedLayoutMode(mode) {
    feedLayoutMode = mode;
    document.getElementById('tab-subview-feed').className = mode === 'feed'
        ? 'py-2.5 flex items-center justify-center gap-1.5 border-b-2 border-slate-900 text-slate-900 font-bold text-xs'
        : 'py-2.5 flex items-center justify-center gap-1.5 border-b-2 border-transparent text-slate-400 font-semibold text-xs';
    document.getElementById('tab-subview-grid').className = mode === 'grid'
        ? 'py-2.5 flex items-center justify-center gap-1.5 border-b-2 border-slate-900 text-slate-900 font-bold text-xs'
        : 'py-2.5 flex items-center justify-center gap-1.5 border-b-2 border-transparent text-slate-400 font-semibold text-xs';
    refreshDashboard();
}

function refreshDashboard() {
    deduplicateMonthlyLedgerRecords();
    const selectedMonth = document.getElementById('filter-month').value;
    const selectedYear = document.getElementById('filter-year').value;
    const searchQuery = document.getElementById('search-input').value.trim().toLowerCase();

    const newsPostsAll = transactions.filter(t => t.type === 'news');
    document.getElementById('profile-stat-posts').textContent = newsPostsAll.length;

    syncTopKpiCardsRealtime();

    const ledger = computeMonthlyLedgerBreakdown(true);
    const periodLabel = selectedMonth === 'all'
        ? `Tahun ${selectedYear}`
        : `${MONTH_NAMES[parseInt(selectedMonth, 10) - 1]} ${selectedYear}`;
    document.getElementById('active-period-badge').textContent = periodLabel;

    const periodFilterSection = document.getElementById('period-filter-section');
    if (periodFilterSection) {
        periodFilterSection.classList.toggle('hidden', currentMainView !== 'stats');
    }

    const hideProfileOverview = ['jurnal', 'jurnal-report', 'takziah'].includes(currentMainView);
    document.getElementById('profile-overview-section')?.classList.toggle('hidden', hideProfileOverview);
    document.getElementById('story-highlights-section')?.classList.toggle('hidden', hideProfileOverview);

    ensureTakziahMenuAndViewMounted();
    document.getElementById('feed-view').classList.add('hidden');
    document.getElementById('grid-view').classList.add('hidden');
    document.getElementById('wa-view').classList.add('hidden');
    document.getElementById('stats-view').classList.add('hidden');
    const takziahViewEl = document.getElementById('takziah-view');
    if (takziahViewEl) takziahViewEl.classList.add('hidden');
    const jurnalViewEl = document.getElementById('jurnal-view');
    if (jurnalViewEl) jurnalViewEl.classList.add('hidden');
    const jurnalReportViewEl = document.getElementById('jurnal-report-view');
    if (jurnalReportViewEl) jurnalReportViewEl.classList.add('hidden');
    document.getElementById('empty-state').classList.add('hidden');

    if (currentMainView === 'jurnal') {
        if (jurnalViewEl) jurnalViewEl.classList.remove('hidden');
        if (typeof renderJurnalView === 'function') renderJurnalView();
        return;
    }

    if (currentMainView === 'jurnal-report') {
        if (jurnalReportViewEl) jurnalReportViewEl.classList.remove('hidden');
        if (typeof renderJurnalReportView === 'function') renderJurnalReportView();
        return;
    }

    if (currentMainView === 'takziah') {
        if (takziahViewEl) takziahViewEl.classList.remove('hidden');
        renderTakziahView();
        return;
    }

    if (currentMainView === 'wa') {
        document.getElementById('wa-view').classList.remove('hidden');
        const isAdmin = currentRole === 'admin';
        const waAdminHeader = document.getElementById('wa-admin-header-card');
        const waViewerHeader = document.getElementById('wa-viewer-header-card');
        const waEditorBox = document.getElementById('wa-admin-editor-box');
        const waPeriodAdminActions = document.getElementById('wa-period-admin-actions');
        const waPeriodGrid = document.getElementById('wa-period-grid');
        if (waAdminHeader) waAdminHeader.classList.toggle('hidden', !isAdmin);
        if (waViewerHeader) waViewerHeader.classList.toggle('hidden', isAdmin);
        if (waEditorBox) waEditorBox.classList.toggle('hidden', !isAdmin);
        if (waPeriodAdminActions) waPeriodAdminActions.classList.toggle('hidden', !isAdmin);
        if (waPeriodGrid) {
            waPeriodGrid.classList.toggle('grid-cols-2', !isAdmin);
            waPeriodGrid.classList.toggle('grid-cols-[minmax(0,1fr)_minmax(72px,0.55fr)_minmax(96px,auto)]', isAdmin);
        }
        const waPreviewActions = document.getElementById('wa-preview-actions');
        if (waPreviewActions) waPreviewActions.classList.toggle('hidden', currentRole === 'viewer');

        renderPublishedMonthsBar();
        updateWaLivePreview();
        return;
    }

    if (currentMainView === 'stats') {
        document.getElementById('stats-view').classList.remove('hidden');
        renderStatsView(selectedYear, selectedMonth, periodLabel, ledger);
        return;
    }

    // Filter semua berita yang ada (berdasarkan pencarian jika ada)
    const allFilteredNews = newsPostsAll.filter(tx => {
        if (!tx.tx_date) return false;
        if (!searchQuery) return true;
        return (tx.title || '').toLowerCase().includes(searchQuery) ||
               (tx.description || '').toLowerCase().includes(searchQuery) ||
               (tx.category || '').toLowerCase().includes(searchQuery);
    });

    if (allFilteredNews.length === 0) {
        document.getElementById('empty-state').classList.remove('hidden');
        return;
    }

    // Urutkan semua berita secara descending (terbaru ke terlama)
    const sortedNews = [...allFilteredNews].sort((a, b) => new Date(b.tx_date) - new Date(a.tx_date));

    if (feedLayoutMode === 'grid') {
        document.getElementById('grid-view').classList.remove('hidden');
        renderInstagramGrid(sortedNews);
    } else {
        document.getElementById('feed-view').classList.remove('hidden');
        renderInstagramFeed(sortedNews);
    }
}

function getThemeGradient(theme) {
    const map = {
        emerald: 'from-emerald-600 via-emerald-700 to-teal-900',
        blue: 'from-blue-600 via-indigo-700 to-slate-900',
        amber: 'from-amber-500 via-orange-600 to-amber-900',
        rose: 'from-rose-600 via-pink-700 to-rose-950',
        purple: 'from-purple-600 via-violet-700 to-indigo-950'
    };
    return map[theme] || map.emerald;
}

function togglePosterExpand(txKey, event) {
    if (event) event.stopPropagation();
    const key = String(txKey);
    if (expandedPosterIds.has(key)) {
        expandedPosterIds.delete(key);
    } else {
        expandedPosterIds.add(key);
    }
    refreshDashboard();
}

function renderInstagramFeed(list) {
    const container = document.getElementById('feed-view');
    const isAdmin = currentRole === 'admin';
    const handle = appSettings.orgHandle.replace(/^@/, '');

    container.innerHTML = list.map(tx => {
        const txKey = String(tx.id);
        const isLiked = likedTxIds.has(txKey);
        const isExpanded = expandedPosterIds.has(txKey);
        const grad = getThemeGradient(tx.theme);
        const waPreviewText = getWaPreviewTextForPost(tx);

        const adminActions = isAdmin ? `
            <div class="flex items-center gap-1">
                <button type="button" onclick="openNewsModal('${txKey}')" class="px-2 py-1 rounded-lg bg-slate-100 text-[11px] font-bold text-slate-700">Edit</button>
                <button type="button" onclick="promptDeleteTransaction('${txKey}')" class="px-2 py-1 rounded-lg bg-rose-50 text-[11px] font-bold text-rose-600">Hapus</button>
            </div>
        ` : `<span class="text-[11px] text-slate-400">${formatDateIndo(tx.tx_date)}</span>`;

        const expandedContent = isExpanded ? `
            <div class="mt-4 pt-3.5 border-t border-white/20 space-y-3 animate-fadeIn">
                <div class="rounded-xl bg-black/25 backdrop-blur-sm p-3.5 border border-white/15">
                    <div class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-200 mb-2">
                        Rincian Laporan Kas &amp; Penyaluran
                    </div>
                    <pre class="whitespace-pre-wrap font-sans text-[11px] sm:text-xs leading-relaxed text-white/95">${escapeHtml(waPreviewText)}</pre>
                </div>
            </div>
        ` : '';

        return `
            <article id="post-${txKey}" class="bg-white py-4 px-4 scroll-mt-24">
                <div class="flex items-center justify-between mb-2.5">
                    <div class="flex items-center gap-2.5">
                        <div class="w-9 h-9 rounded-full story-ring-ig">
                            <div class="w-full h-full overflow-hidden rounded-full bg-slate-900 text-emerald-300 font-display font-extrabold text-[10px] flex items-center justify-center border border-white">${appSettings.brandLogoDataUrl ? `<img src="${escapeHtml(appSettings.brandLogoDataUrl)}" alt="Logo aplikasi" class="h-full w-full rounded-full bg-white p-0.5 object-contain">` : 'MU'}</div>
                        </div>
                        <div>
                            <div class="text-xs font-bold text-slate-900">${escapeHtml(handle)}</div>
                            <div class="text-[11px] text-slate-500">${escapeHtml(tx.category)}</div>
                        </div>
                    </div>
                    ${adminActions}
                </div>

                <div onclick="togglePosterExpand('${txKey}', event)" ondblclick="handleDoubleTapPoster('${txKey}', this)" class="rounded-2xl ${tx.image ? 'bg-slate-900' : 'bg-gradient-to-br ' + grad} ${isExpanded ? 'p-6 sm:p-7' : 'p-6'} text-white relative overflow-hidden select-none cursor-pointer shadow-sm transition-all duration-300">
                    ${tx.image ? `
                        <img src="${escapeHtml(tx.image)}" alt="${escapeHtml(tx.title)}" class="absolute inset-0 w-full h-full object-cover pointer-events-none">
                        <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/35 pointer-events-none"></div>
                    ` : ''}
                    <div class="relative z-10">
                        <span class="inline-block px-2.5 py-1 rounded-full ${tx.image ? 'bg-black/50 backdrop-blur-sm border border-white/20' : 'bg-white/20'} text-[10px] font-extrabold uppercase tracking-wider mb-3">
                            ${escapeHtml(tx.category)}
                        </span>
                        <h3 class="font-display font-extrabold text-lg sm:text-xl leading-snug drop-shadow-sm">
                            ${escapeHtml(tx.title)}
                        </h3>
                        ${expandedContent}
                        <div class="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-[11px] text-white/90">
                            <a href="javascript:void(0)" onclick="togglePosterExpand('${txKey}', event)" class="underline decoration-white/70 hover:text-white font-semibold cursor-pointer">
                                ${isExpanded ? 'tutup..' : 'selengkapnya..'}
                            </a>
                            <span>${formatDateIndo(tx.tx_date)}</span>
                        </div>
                    </div>
                    <div class="double-tap-overlay hidden absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                        <svg class="w-20 h-20 text-white drop-shadow-lg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                    </div>
                </div>

                <div class="flex items-center justify-between mt-3 mb-2">
                    <div class="flex items-center gap-2">
                        <button type="button" onclick="toggleAamiin('${txKey}')" class="px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${isLiked ? 'bg-rose-50 text-rose-600 border border-rose-200' : 'bg-slate-100 text-slate-700'}">
                            ${isLiked ? '♥' : '♡'} Aamiin (${tx.aamiin_count || 0})
                        </button>
                        <button type="button" onclick="sharePostDetail('${txKey}')" class="px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                            Bagikan
                        </button>
                    </div>
                    <span class="text-[11px] font-semibold text-emerald-700">#InfaqmuPeduli</span>
                </div>

                <div class="text-xs text-slate-800 leading-relaxed">
                    <span class="font-bold mr-1">${escapeHtml(handle)}</span>
                    <span>${escapeHtml(tx.description)}</span>
                </div>
            </article>
        `;
    }).join('');
}

function openPostInFullMode(txKey) {
    const key = String(txKey);
    expandedPosterIds.add(key);
    setFeedLayoutMode('feed');
    setTimeout(() => {
        const targetEl = document.getElementById(`post-${key}`);
        if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, 120);
}

function renderInstagramGrid(list) {
    const container = document.getElementById('grid-view');
    const isAdmin = currentRole === 'admin';
    container.innerHTML = list.map(tx => {
        const txKey = String(tx.id);
        const grad = getThemeGradient(tx.theme);
        return `
            <div class="aspect-square ${tx.image ? 'bg-slate-900' : 'bg-gradient-to-br ' + grad} overflow-hidden relative group rounded-xl">
                ${tx.image ? `
                    <img src="${escapeHtml(tx.image)}" alt="${escapeHtml(tx.title)}" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20 pointer-events-none"></div>
                ` : ''}
                <button type="button" onclick="openPostInFullMode('${txKey}')" aria-label="Buka berita ${escapeHtml(tx.title)}" class="absolute inset-0 w-full h-full p-2.5 text-left text-white flex flex-col justify-between active:scale-[0.99] transition-transform cursor-pointer">
                    <span class="relative z-10 text-[9px] font-bold uppercase bg-black/40 backdrop-blur-xs px-1.5 py-0.5 rounded w-fit">${escapeHtml(tx.category)}</span>
                    <div class="relative z-10 font-display font-bold text-[11px] leading-tight line-clamp-3 drop-shadow-sm">${escapeHtml(tx.title)}</div>
                </button>
                ${isAdmin ? `<button type="button" onclick="event.stopPropagation(); promptDeleteTransaction('${txKey}')" aria-label="Hapus berita ${escapeHtml(tx.title)}" class="absolute top-2 right-2 z-20 px-2 py-1 rounded-lg bg-rose-600 text-white text-[10px] font-bold shadow">Hapus</button>` : ''}
            </div>
        `;
    }).join('');
}

function handleDoubleTapPoster(txId, el) {
    const overlay = el.querySelector('.double-tap-overlay');
    if (overlay) {
        overlay.classList.remove('hidden');
        overlay.classList.add('animate-double-tap-heart');
        setTimeout(() => {
            overlay.classList.add('hidden');
            overlay.classList.remove('animate-double-tap-heart');
        }, 750);
    }
    if (!likedTxIds.has(String(txId))) toggleAamiin(txId);
}

async function toggleAamiin(txId) {
    const idx = transactions.findIndex(t => String(t.id) === String(txId));
    if (idx === -1) return;

    const key = String(txId);
    const liked = likedTxIds.has(key);
    const nextCount = liked ? Math.max(0, (transactions[idx].aamiin_count || 0) - 1) : (transactions[idx].aamiin_count || 0) + 1;

    if (liked) likedTxIds.delete(key);
    else likedTxIds.add(key);

    transactions[idx].aamiin_count = nextCount;
    try { localStorage.setItem(STORAGE_KEYS.LIKED_IDS, JSON.stringify(Array.from(likedTxIds))); } catch (e) {}
    saveLocalCache();
    refreshDashboard();

    if (sbCredentials.url && sbCredentials.key && !key.startsWith('local-')) {
        try {
            const updated = await supabaseRestFetch(`infaq_transactions?id=eq.${encodeURIComponent(key)}`, {
                method: 'PATCH',
                headers: { Prefer: 'return=representation' },
                body: { aamiin_count: nextCount }
            });
            if (!Array.isArray(updated) || updated.length === 0) {
                throw new Error('Transaksi tidak ditemukan atau akses tulis ditolak.');
            }
        } catch (err) {
            if (liked) likedTxIds.add(key);
            else likedTxIds.delete(key);
            transactions[idx].aamiin_count = liked ? nextCount + 1 : Math.max(0, nextCount - 1);
            try { localStorage.setItem(STORAGE_KEYS.LIKED_IDS, JSON.stringify(Array.from(likedTxIds))); } catch (e) {}
            saveLocalCache();
            refreshDashboard();
            showToast(`Perubahan Aamiin gagal disimpan ke Supabase: ${err.message}`, 'error');
        }
    }
}

function sharePostDetail(txId) {
    const tx = transactions.find(t => String(t.id) === String(txId));
    if (!tx) return;
    const text = `*${appSettings.orgName}*\n_${tx.category} (${formatDateIndo(tx.tx_date)})_\n\n*${tx.title}*\n${tx.description}`;
    copyTextFallback(text, 'Berita berhasil disalin untuk dibagikan!');
}

// --- STORY VIEWER INTERAKTIF ---
function openStoryViewer(slideIdx = 0) {
    currentStorySlide = slideIdx;
    document.getElementById('story-viewer-modal').classList.remove('hidden');
    document.getElementById('story-viewer-modal').classList.add('flex');
    renderStorySlide();
}

function closeStoryViewer() {
    document.getElementById('story-viewer-modal').classList.add('hidden');
    document.getElementById('story-viewer-modal').classList.remove('flex');
}

function nextStorySlide() {
    if (currentStorySlide < 3) {
        currentStorySlide++;
        renderStorySlide();
    } else {
        closeStoryViewer();
    }
}

function prevStorySlide() {
    if (currentStorySlide > 0) {
        currentStorySlide--;
        renderStorySlide();
    }
}

function renderStorySlide() {
    for (let i = 0; i < 4; i++) {
        const bar = document.getElementById(`story-prog-${i}`);
        if (bar) bar.style.width = i <= currentStorySlide ? '100%' : '0%';
    }

    const selectedMonth = document.getElementById('filter-month').value;
    const selectedYear = document.getElementById('filter-year').value;
    const ledger = computeMonthlyLedgerBreakdown(true);

    let openingVal = 0;
    let pureInVal = 0;
    let outVal = 0;
    let closingBalVal = 0;
    let periodDesc = `Tahun ${selectedYear}`;

    if (currentMainView === 'wa' && waFormState.year && waFormState.month) {
        const activeYm = `${waFormState.year}-${waFormState.month}`;
        const mName = MONTH_NAMES[parseInt(waFormState.month, 10) - 1] || '';
        periodDesc = `Periode ${mName} ${waFormState.year}`;
        if (ledger.monthlyMap[activeYm]) {
            openingVal = ledger.monthlyMap[activeYm].openingBalance;
            pureInVal = ledger.monthlyMap[activeYm].pureIncome;
            outVal = ledger.monthlyMap[activeYm].expense;
            closingBalVal = ledger.monthlyMap[activeYm].closingBalance;
        }
    } else if (selectedMonth !== 'all') {
        const activeYm = `${selectedYear}-${selectedMonth}`;
        const mName = MONTH_NAMES[parseInt(selectedMonth, 10) - 1] || '';
        periodDesc = `Periode ${mName} ${selectedYear}`;
        if (ledger.monthlyMap[activeYm]) {
            openingVal = ledger.monthlyMap[activeYm].openingBalance;
            pureInVal = ledger.monthlyMap[activeYm].pureIncome;
            outVal = ledger.monthlyMap[activeYm].expense;
            closingBalVal = ledger.monthlyMap[activeYm].closingBalance;
        } else {
            openingVal = getEndingBalanceBeforePeriod(selectedYear, selectedMonth);
            closingBalVal = openingVal;
        }
    } else {
        const yearKeys = ledger.sortedKeys.filter(k => k.startsWith(`${selectedYear}-`));
        if (yearKeys.length > 0) {
            openingVal = ledger.monthlyMap[yearKeys[0]].openingBalance;
            yearKeys.forEach(k => {
                pureInVal += ledger.monthlyMap[k].pureIncome;
                outVal += ledger.monthlyMap[k].expense;
            });
            closingBalVal = ledger.monthlyMap[yearKeys[yearKeys.length - 1]].closingBalance;
        } else {
            openingVal = getEndingBalanceBeforePeriod(selectedYear, '01');
            closingBalVal = openingVal;
        }
    }

    const totalAvailVal = openingVal + pureInVal;
    const titleEl = document.getElementById('story-viewer-title');
    const subEl = document.getElementById('story-viewer-subtitle');
    const bodyEl = document.getElementById('story-viewer-body');

    if (currentStorySlide === 0) {
        titleEl.textContent = 'Posisi Saldo Kas Akhir';
        subEl.textContent = periodDesc;
        bodyEl.innerHTML = `
            <div class="text-center space-y-3">
                <div class="text-xs uppercase tracking-wider text-emerald-300 font-bold">Saldo Kas Akhir Real (Buku Kas Umum)</div>
                <div class="font-display font-extrabold text-3xl text-white">${formatRupiah(closingBalVal)}</div>
                <div class="p-3.5 rounded-2xl bg-white/10 text-left text-xs space-y-1.5">
                    <div class="flex justify-between"><span>Saldo Awal Periode:</span><span class="font-bold text-slate-200">${formatRupiah(openingVal)}</span></div>
                    <div class="flex justify-between"><span>Penerimaan Kas (+):</span><span class="font-bold text-emerald-300">+ ${formatRupiah(pureInVal)}</span></div>
                    <div class="border-t border-white/10 pt-1 flex justify-between text-slate-200"><span>Total Kas Tersedia:</span><span class="font-bold">${formatRupiah(totalAvailVal)}</span></div>
                    <div class="flex justify-between"><span>Pengeluaran Kas (-):</span><span class="font-bold text-amber-300">- ${formatRupiah(outVal)}</span></div>
                    <div class="border-t border-white/15 pt-1.5 flex justify-between font-bold text-emerald-300"><span>Saldo Kas Akhir Real:</span><span>${formatRupiah(closingBalVal)}</span></div>
                </div>
            </div>
        `;
    } else if (currentStorySlide === 1) {
        titleEl.textContent = 'Penerimaan Kas';
        subEl.textContent = periodDesc;
        bodyEl.innerHTML = `
            <div class="text-center space-y-3">
                <div class="text-xs uppercase tracking-wider text-sky-300 font-bold">Arus Kas Masuk (Cash Inflow)</div>
                <div class="font-display font-extrabold text-3xl text-white">${formatRupiah(pureInVal)}</div>
                <p class="text-xs text-slate-300 leading-relaxed">Total penerimaan infaq murni pada ${periodDesc} (di luar saldo awal ${formatRupiah(openingVal)}).</p>
            </div>
        `;
    } else if (currentStorySlide === 2) {
        titleEl.textContent = 'Pengeluaran Kas';
        subEl.textContent = periodDesc;
        bodyEl.innerHTML = `
            <div class="text-center space-y-3">
                <div class="text-xs uppercase tracking-wider text-amber-300 font-bold">Arus Kas Keluar (Cash Outflow)</div>
                <div class="font-display font-extrabold text-3xl text-white">${formatRupiah(outVal)}</div>
                <p class="text-xs text-slate-300 leading-relaxed">Total penyaluran belanja sembako dhuafa dan santunan sosial pada ${periodDesc}.</p>
            </div>
        `;
    } else {
        titleEl.textContent = 'Rasio Penyaluran Kas';
        subEl.textContent = periodDesc;
        const pct = totalAvailVal > 0 ? Math.round((outVal / totalAvailVal) * 100) : 0;
        bodyEl.innerHTML = `
            <div class="text-center space-y-3">
                <div class="font-display font-extrabold text-4xl text-emerald-400">${pct}%</div>
                <div class="text-xs font-bold text-white">Tersalurkan dari Total Kas Tersedia</div>
                <p class="text-xs text-slate-300 leading-relaxed">Dari total kas tersedia ${formatRupiah(totalAvailVal)}, tersalurkan ${formatRupiah(outVal)} sehingga saldo akhir kas berlanjut sebesar ${formatRupiah(closingBalVal)}.</p>
            </div>
        `;
    }
}

// --- STATISTIK & GRAFIK ---
function renderStatsView(year, month, periodLabel, ledger) {
    let displayCarry = 0;
    let displayIn = 0;
    let displayOut = 0;
    let displayClosing = 0;

    if (month !== 'all') {
        const activeYm = `${year}-${month}`;
        if (ledger.monthlyMap[activeYm]) {
            const mSum = ledger.monthlyMap[activeYm];
            displayCarry = mSum.openingBalance;
            displayIn = mSum.pureIncome;
            displayOut = mSum.expense;
            displayClosing = mSum.closingBalance;
        } else {
            displayCarry = getEndingBalanceBeforePeriod(year, month);
            displayClosing = displayCarry;
        }
    } else {
        const yearKeys = ledger.sortedKeys.filter(k => k.startsWith(`${year}-`));
        if (yearKeys.length > 0) {
            displayCarry = ledger.monthlyMap[yearKeys[0]].openingBalance;
            yearKeys.forEach(k => {
                displayIn += ledger.monthlyMap[k].pureIncome;
                displayOut += ledger.monthlyMap[k].expense;
            });
            displayClosing = ledger.monthlyMap[yearKeys[yearKeys.length - 1]].closingBalance;
        } else {
            displayCarry = getEndingBalanceBeforePeriod(year, '01');
            displayClosing = displayCarry;
        }
    }

    const totalAvail = displayCarry + displayIn;
    document.getElementById('stats-card-in').textContent = formatRupiah(displayIn);
    document.getElementById('stats-sub-in').textContent = `Saldo Awal: ${formatRupiah(displayCarry)} | Total Tersedia: ${formatRupiah(totalAvail)}`;
    document.getElementById('stats-card-out').textContent = formatRupiah(displayOut);
    document.getElementById('stats-sub-out').textContent = `Saldo Akhir Kas: ${formatRupiah(displayClosing)}`;
    document.getElementById('chart-year-label').textContent = year;
    document.getElementById('category-period-subtitle').textContent = `Periode ${periodLabel}`;

    const ratio = totalAvail > 0 ? Math.round((displayOut / totalAvail) * 100) : 0;
    document.getElementById('disbursement-ratio').textContent = `${ratio}% Tersalurkan`;

    const inData = Array(12).fill(0);
    const outData = Array(12).fill(0);
    for (let i = 0; i < 12; i++) {
        const mStr = String(i + 1).padStart(2, '0');
        const mSum = ledger.monthlyMap[`${year}-${mStr}`];
        if (mSum) {
            inData[i] = mSum.pureIncome;
            outData[i] = mSum.expense;
        }
    }

    const canvas = document.getElementById('monthlyChart');
    const fallbackBox = document.getElementById('fallback-bar-chart');

    if (window.Chart && canvas) {
        canvas.classList.remove('hidden');
        fallbackBox.classList.add('hidden');
        if (monthlyChartInstance) monthlyChartInstance.destroy();
        monthlyChartInstance = new Chart(canvas.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
                datasets: [
                    { label: 'Masuk', data: inData, backgroundColor: '#10b981', borderRadius: 4 },
                    { label: 'Salur', data: outData, backgroundColor: '#f59e0b', borderRadius: 4 }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true } }
            }
        });
    } else if (fallbackBox) {
        canvas.classList.add('hidden');
        fallbackBox.classList.remove('hidden');
        const maxVal = Math.max(1, ...inData, ...outData);
        fallbackBox.innerHTML = inData.map((v, i) => {
            const hIn = Math.round((v / maxVal) * 100);
            const hOut = Math.round((outData[i] / maxVal) * 100);
            return `
                <div class="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <div class="w-full flex items-end gap-0.5 h-32">
                        <div class="flex-1 bg-emerald-500 rounded-t" style="height:${hIn}%"></div>
                        <div class="flex-1 bg-amber-500 rounded-t" style="height:${hOut}%"></div>
                    </div>
                    <span class="text-[9px] text-slate-500">${i + 1}</span>
                </div>
            `;
        }).join('');
    }

    const outMap = {};
    const filteredOuts = transactions.filter(t => {
        if (t.type !== 'out' || !t.tx_date) return false;
        if (month === 'all') return t.tx_date.startsWith(year);
        return t.tx_date.startsWith(`${year}-${month}`);
    });
    filteredOuts.forEach(t => {
        outMap[t.category] = (outMap[t.category] || 0) + (Number(t.amount) || 0);
    });

    const listBox = document.getElementById('category-breakdown-list');
    const entries = Object.entries(outMap).sort((a, b) => b[1] - a[1]);
    if (entries.length === 0) {
        listBox.innerHTML = '<div class="text-xs text-slate-400 text-center py-4">Belum ada data penyaluran pada periode ini.</div>';
    } else {
        listBox.innerHTML = entries.map(([cat, amt]) => {
            const pct = displayOut > 0 ? Math.round((amt / displayOut) * 100) : 0;
            return `
                <div>
                    <div class="flex justify-between text-xs mb-1">
                        <span class="font-bold text-slate-700">${escapeHtml(cat)}</span>
                        <span class="font-bold">${formatRupiah(amt)} (${pct}%)</span>
                    </div>
                    <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div class="h-full bg-emerald-600 rounded-full" style="width:${pct}%"></div>
                    </div>
                </div>
            `;
        }).join('');
    }
}

// --- HELPER UNTUK TEMA FOTO POSTER BERITA ---
function clearNewsImageState() {
    const dataEl = document.getElementById('news-image-data');
    const urlEl = document.getElementById('news-image-url');
    const inputEl = document.getElementById('news-image-input');
    const previewWrapper = document.getElementById('news-image-preview-wrapper');
    const previewImg = document.getElementById('news-image-preview');
    const btnRemove = document.getElementById('btn-remove-news-image');
    const btnText = document.getElementById('news-image-btn-text');

    if (dataEl) dataEl.value = '';
    if (urlEl) urlEl.value = '';
    if (inputEl) inputEl.value = '';
    if (previewImg) previewImg.src = '';
    if (previewWrapper) previewWrapper.classList.add('hidden');
    if (btnRemove) btnRemove.classList.add('hidden');
    if (btnText) btnText.textContent = 'Unggah Foto Poster';
}

function clearNewsImage() {
    clearNewsImageState();
    showToast('Foto poster dihapus, kembali menggunakan tema warna.', 'info');
}

function setNewsImagePreview(imgSrc) {
    const dataEl = document.getElementById('news-image-data');
    const previewWrapper = document.getElementById('news-image-preview-wrapper');
    const previewImg = document.getElementById('news-image-preview');
    const btnRemove = document.getElementById('btn-remove-news-image');
    const btnText = document.getElementById('news-image-btn-text');

    if (!imgSrc) {
        clearNewsImageState();
        return;
    }
    if (dataEl) dataEl.value = imgSrc;
    if (previewImg) previewImg.src = imgSrc;
    if (previewWrapper) previewWrapper.classList.remove('hidden');
    if (btnRemove) btnRemove.classList.remove('hidden');
    if (btnText) btnText.textContent = 'Ganti Foto Poster';
}

function handleNewsImageUrlInput(url) {
    const cleanUrl = (url || '').trim();
    if (cleanUrl) {
        setNewsImagePreview(cleanUrl);
    } else {
        clearNewsImageState();
    }
}

async function handleNewsImageSelect(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        showToast('Format file harus berupa gambar/foto.', 'error');
        return;
    }

    try {
        const compressedBase64 = await compressImageFile(file, 1080, 1080, 0.82);
        setNewsImagePreview(compressedBase64);
        const urlInput = document.getElementById('news-image-url');
        if (urlInput) urlInput.value = '';
        showToast('Foto berhasil dimuat untuk poster berita!', 'success');
    } catch (err) {
        showToast('Gagal memproses foto: ' + err.message, 'error');
    }
}

function compressImageFile(file, maxWidth = 1080, maxHeight = 1080, quality = 0.82) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                let { width, height } = img;
                if (width > maxWidth || height > maxHeight) {
                    if (width / height > maxWidth / maxHeight) {
                        height = Math.round((height * maxWidth) / width);
                        width = maxWidth;
                    } else {
                        width = Math.round((width * maxHeight) / height);
                        height = maxHeight;
                    }
                }
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                resolve(canvas.toDataURL('image/jpeg', quality));
            };
            img.onerror = reject;
            img.src = e.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// --- MODAL BERITA & PENGATURAN ADMIN ---
function openNewsModal(editId = null) {
    if (currentRole !== 'admin') return;
    const catSelect = document.getElementById('news-category');
    catSelect.innerHTML = CATEGORIES.news.map(c => `<option value="${c}">${c}</option>`).join('');

    if (editId) {
        const tx = transactions.find(t => String(t.id) === String(editId));
        if (!tx) return;
        document.getElementById('modal-news-title').textContent = 'Edit Berita Kegiatan';
        document.getElementById('news-id').value = tx.id;
        document.getElementById('news-title').value = tx.title;
        document.getElementById('news-description').value = tx.description;
        document.getElementById('news-date').value = tx.tx_date;
        document.getElementById('news-category').value = tx.category;
        document.getElementById('news-theme').value = tx.theme || 'emerald';

        const img = tx.image || '';
        if (img) {
            setNewsImagePreview(img);
            const urlInput = document.getElementById('news-image-url');
            if (urlInput && img.startsWith('http')) urlInput.value = img;
        } else {
            clearNewsImageState();
        }
    } else {
        document.getElementById('modal-news-title').textContent = 'Posting Berita Baru';
        document.getElementById('news-id').value = '';
        document.getElementById('news-form').reset();
        document.getElementById('news-date').value = new Date().toISOString().split('T')[0];
        clearNewsImageState();
    }

    document.getElementById('news-modal').classList.remove('hidden');
    document.getElementById('news-modal').classList.add('flex');
}

function closeNewsModal() {
    document.getElementById('news-modal').classList.add('hidden');
    document.getElementById('news-modal').classList.remove('flex');
}

async function handleSaveNews(e) {
    e.preventDefault();
    if (currentRole !== 'admin') return;

    const id = document.getElementById('news-id').value;
    const imageData = (document.getElementById('news-image-data')?.value || '').trim();
    const payload = {
        type: 'news',
        title: document.getElementById('news-title').value.trim(),
        description: document.getElementById('news-description').value.trim(),
        tx_date: document.getElementById('news-date').value,
        category: document.getElementById('news-category').value,
        theme: document.getElementById('news-theme').value,
        image: imageData || null,
        amount: 0
    };

    const oldRow = id ? transactions.find(t => String(t.id) === String(id)) : null;
    const isCloudRow = Boolean(oldRow && !String(oldRow.id).startsWith('local-'));
    let savedId = id || `local-news-${Date.now()}`;
    let imageColumnUnavailable = false;

    if (sbCredentials.url && sbCredentials.key) {
        const persistNews = async (cloudPayload) => {
            if (isCloudRow) {
                const updated = await supabaseRestFetch(`infaq_transactions?id=eq.${encodeURIComponent(id)}`, {
                    method: 'PATCH',
                    headers: { Prefer: 'return=representation' },
                    body: cloudPayload
                });
                if (!Array.isArray(updated) || updated.length === 0) {
                    throw new Error('Berita tidak ditemukan di Cloud atau akses tulis ditolak.');
                }
            } else {
                const inserted = await supabaseRestFetch('infaq_transactions', {
                    method: 'POST',
                    headers: { Prefer: 'return=representation' },
                    body: [{ ...cloudPayload, aamiin_count: oldRow?.aamiin_count || 1 }]
                });
                if (!Array.isArray(inserted) || inserted.length === 0) {
                    throw new Error('Supabase tidak mengonfirmasi penyimpanan berita.');
                }
                if (inserted[0]?.id != null) savedId = inserted[0].id;
            }
        };

        try {
            try {
                await persistNews(payload);
            } catch (err) {
                const missingImageColumn = /could not find the ['\"]image['\"] column|column ['\"]?image['\"]? does not exist/i.test(err.message || '');
                if (!missingImageColumn) throw err;

                // Kompatibilitas untuk tabel Supabase lama yang belum memiliki kolom image.
                const compatiblePayload = { ...payload };
                delete compatiblePayload.image;
                await persistNews(compatiblePayload);
                payload.image = null;
                imageColumnUnavailable = Boolean(imageData);
            }
        } catch (err) {
            showToast(`Berita gagal disimpan ke Supabase: ${err.message}`, 'error');
            return;
        }
    }

    const savedRow = { ...(oldRow || {}), id: savedId, ...payload, aamiin_count: oldRow?.aamiin_count || 1 };
    if (oldRow) {
        const idx = transactions.findIndex(t => String(t.id) === String(id));
        if (idx !== -1) transactions[idx] = savedRow;
    } else {
        transactions.unshift(savedRow);
    }

    saveLocalCache();
    closeNewsModal();
    refreshDashboard();
    if (sbCredentials.url && sbCredentials.key) {
        await syncInitialData(false);
        showToast(imageColumnUnavailable
            ? 'Berita berhasil disimpan. Foto tidak tersimpan karena kolom image belum tersedia di Supabase.'
            : (id ? 'Berita berhasil diperbarui dan disimpan ke Supabase.' : 'Berita berhasil diterbitkan ke Supabase.'), imageColumnUnavailable ? 'info' : 'success');
    } else {
        showToast('Supabase belum dikonfigurasi. Berita hanya tersimpan di perangkat ini.', 'error');
    }
}

function promptDeleteTransaction(id) {
    if (currentRole !== 'admin') return;
    pendingDeleteId = id;
    document.getElementById('delete-modal').classList.remove('hidden');
    document.getElementById('delete-modal').classList.add('flex');

    document.getElementById('confirm-delete-btn').onclick = async () => {
        const target = String(pendingDeleteId);
        if (sbCredentials.url && sbCredentials.key && !target.startsWith('local-')) {
            try {
                const deleted = await supabaseRestFetch(`infaq_transactions?id=eq.${encodeURIComponent(target)}`, {
                    method: 'DELETE',
                    headers: { Prefer: 'return=representation' }
                });
                // Beberapa respons PostgREST yang sukses tidak mengembalikan body.
                // Pastikan dengan membaca ulang ID sebelum menganggap penghapusan gagal.
                if (!Array.isArray(deleted) || deleted.length === 0) {
                    const remaining = await supabaseRestFetch(`infaq_transactions?select=id&id=eq.${encodeURIComponent(target)}`);
                    if (!Array.isArray(remaining) || remaining.length > 0) {
                        throw new Error('Berita masih ada di Cloud. Periksa izin DELETE Supabase untuk tabel infaq_transactions.');
                    }
                }
            } catch (err) {
                showToast(`Gagal menghapus data di Supabase: ${err.message}`, 'error');
                return;
            }
        }
        transactions = transactions.filter(t => String(t.id) !== target);
        saveLocalCache();
        closeDeleteModal();
        refreshDashboard();
        if (sbCredentials.url && sbCredentials.key) {
            await syncInitialData(false);
            showToast('Postingan berhasil dihapus dari Supabase.', 'success');
        } else {
            showToast('Supabase belum dikonfigurasi. Penghapusan hanya berlaku di perangkat ini.', 'error');
        }
    };
}

function closeDeleteModal() {
    document.getElementById('delete-modal').classList.add('hidden');
    document.getElementById('delete-modal').classList.remove('flex');
}

function openSecurityModal() {
    if (currentRole !== 'admin') return;
    document.getElementById('set-sb-url').value = sbCredentials.url;
    document.getElementById('set-sb-key').value = sbCredentials.key;
    document.getElementById('set-org-name').value = appSettings.orgName;
    document.getElementById('set-org-handle').value = appSettings.orgHandle;
    document.getElementById('set-org-bio').value = appSettings.orgBio;
    document.getElementById('set-viewer-pin').value = appSettings.viewerPin;
    document.getElementById('set-member-pin').value = appSettings.memberPin;
    document.getElementById('set-admin-pin').value = appSettings.adminPin;
    const loginLayoutSelect = document.getElementById('set-login-layout');
    if (loginLayoutSelect) loginLayoutSelect.value = appSettings.loginLayout || 'classic';

    const showFeedCheck = document.getElementById('set-show-feed-viewer');
    if (showFeedCheck) showFeedCheck.checked = appSettings.showFeedForViewer === true;
    document.getElementById('security-modal').classList.remove('hidden');
    document.getElementById('security-modal').classList.add('flex');
}

function closeSecurityModal() {
    document.getElementById('security-modal').classList.add('hidden');
    document.getElementById('security-modal').classList.remove('flex');
}

async function handleSaveSecuritySettings(e) {
    e.preventDefault();
    const newViewerPin = document.getElementById('set-viewer-pin').value.trim();
    const newMemberPin = document.getElementById('set-member-pin').value.trim();
    const newAdminPin = document.getElementById('set-admin-pin').value.trim();

    if (![newViewerPin, newMemberPin, newAdminPin].every(pin => /^\d{6}$/.test(pin))) {
        showToast('Semua PIN wajib terdiri dari 6 digit angka.', 'error');
        return;
    }
    if (new Set([newViewerPin, newMemberPin, newAdminPin]).size !== 3) {
        showToast('PIN Admin, Anggota, dan User harus berbeda.', 'error');
        return;
    }

    const rawUrl = document.getElementById('set-sb-url').value;
    const cleanedUrl = typeof sanitizeSupabaseUrl === 'function' ? sanitizeSupabaseUrl(rawUrl) : rawUrl.trim().replace(/\/rest\/v1(\/.*)?$/i, '').replace(/\/+$/, '');
    sbCredentials = {
        url: cleanedUrl,
        key: document.getElementById('set-sb-key').value.trim()
    };
    document.getElementById('set-sb-url').value = cleanedUrl;
    localStorage.setItem(STORAGE_KEYS.SB_CONFIG, JSON.stringify(sbCredentials));
    initSupabaseCredentials();

    if (!sbCredentials.url || !sbCredentials.key) {
        showToast('URL dan kunci Supabase wajib diisi agar pengaturan tersimpan ke Cloud.', 'error');
        return;
    }

    const newSettings = {
        orgName: document.getElementById('set-org-name').value.trim(),
        orgHandle: document.getElementById('set-org-handle').value.trim().replace(/^@/, ''),
        orgBio: document.getElementById('set-org-bio').value.trim(),
        viewerPin: newViewerPin,
        memberPin: newMemberPin,
        adminPin: newAdminPin,
        showFeedForViewer: document.getElementById('set-show-feed-viewer') ? document.getElementById('set-show-feed-viewer').checked : false,
        loginLayout: document.getElementById('set-login-layout')?.value === 'beyond' ? 'beyond' : 'classic',
        brandLogoDataUrl: appSettings.brandLogoDataUrl || '',
        jurnalReportSignatories: { ...appSettings.jurnalReportSignatories }
    };

    try {
        const savedSettings = await supabaseRestFetch('infaq_settings?on_conflict=id', {
            method: 'POST',
            headers: { 'Prefer': 'resolution=merge-duplicates,return=representation' },
            body: [{
                id: 1,
                org_name: newSettings.orgName,
                org_handle: newSettings.orgHandle,
                org_bio: newSettings.orgBio,
                visitor_pin: newSettings.viewerPin,
                member_pin: newSettings.memberPin,
                admin_pin: newSettings.adminPin,
                show_feed_for_viewer: newSettings.showFeedForViewer,
                login_layout: newSettings.loginLayout,
                ...(jurnalReportSignatoriesColumnAvailable ? { jurnal_report_signatories: newSettings.jurnalReportSignatories } : {}),
                ...(brandLogoColumnAvailable ? { brand_logo_data_url: newSettings.brandLogoDataUrl || '' } : {}),
                wa_reports_data: waReportsStore,
                takziah_data: takziahState,
                jurnal_kas_data: jurnalKasState,
                jurnal_kas_categories: getJurnalUniqueCategories()
            }]
        });
        if (!Array.isArray(savedSettings) || savedSettings.length === 0) {
            throw new Error('Pengaturan Cloud tidak ditemukan atau akses tulis ditolak.');
        }
        appSettings = newSettings;
        saveLocalCache();
        applySettingsToUI();
        closeSecurityModal();
        await syncInitialData(false);
        showToast('Pengaturan berhasil disimpan ke Supabase.', 'success');
    } catch (err) {
        if (/member_pin/i.test(err?.message || '')) {
            showToast('Kolom PIN Anggota belum tersedia di Supabase. Jalankan supabase/realtime.sql di Supabase SQL Editor, lalu simpan ulang.', 'error');
        } else if (/PGRST204|schema cache|could not find the .*column/i.test(err?.message || '')) {
            showToast('Kolom tampilan login belum tersedia. Jalankan supabase/realtime.sql di Supabase SQL Editor, lalu simpan ulang.', 'error');
        } else {
            showToast(`Pengaturan gagal disimpan ke Supabase: ${err.message}`, 'error');
        }
    }
}

function resetDemoData() {
    transactions = getDefaultDummyData();
    waReportsStore = getDefaultWaReports();
    saveLocalCache();
    closeSecurityModal();
    refreshDashboard();
    showToast('Data contoh dipulihkan.', 'info');
}

async function handleManualRefresh() {
    await syncInitialData(true);
}

function backupDatabaseToLocalDrive(format = 'json') {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    const dateFormatted = new Date().toLocaleDateString('id-ID', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\//g, '-');

    if (format === 'sql') {
        const optionalSettingColumns = [];
        const optionalSettingValues = [];
        const optionalSettingUpdates = [];
        if (jurnalReportSignatoriesColumnAvailable) {
            optionalSettingColumns.push('jurnal_report_signatories');
            optionalSettingValues.push(`${escapeSql(JSON.stringify(appSettings.jurnalReportSignatories || {}))}::jsonb`);
            optionalSettingUpdates.push('    jurnal_report_signatories = EXCLUDED.jurnal_report_signatories,');
        }
        if (brandLogoColumnAvailable) {
            optionalSettingColumns.push('brand_logo_data_url');
            optionalSettingValues.push(escapeSql(appSettings.brandLogoDataUrl || ''));
            optionalSettingUpdates.push('    brand_logo_data_url = EXCLUDED.brand_logo_data_url,');
        }
        const settingsColumns = ['id', 'org_name', 'org_handle', 'org_bio', 'visitor_pin', 'member_pin', 'admin_pin', 'login_layout', ...optionalSettingColumns, 'suggestions_data'];
        const settingsValues = [
            '1', escapeSql(appSettings.orgName), escapeSql(appSettings.orgHandle), escapeSql(appSettings.orgBio),
            escapeSql(appSettings.viewerPin), escapeSql(appSettings.memberPin), escapeSql(appSettings.adminPin),
            escapeSql(appSettings.loginLayout || 'classic'), ...optionalSettingValues, `${escapeSql(JSON.stringify(suggestionItems))}::jsonb`
        ];
        const sqlLines = [
            `-- ==============================================================`,
            `-- CADANGAN DATABASE INFAQMU (SQL DUMP)`,
            `-- Tanggal Backup : ${new Date().toLocaleString('id-ID')}`,
            `-- Lembaga        : ${appSettings.orgName || 'INFAQMU'}`,
            `-- ==============================================================`,
            ``,
            `-- 1. Pengaturan Lembaga`,
            `INSERT INTO public.infaq_settings (${settingsColumns.join(', ')})`,
            `VALUES (${settingsValues.join(', ')})`,
            `ON CONFLICT (id) DO UPDATE SET`,
            `    org_name = EXCLUDED.org_name,`,
            `    org_handle = EXCLUDED.org_handle,`,
            `    org_bio = EXCLUDED.org_bio,`,
            `    visitor_pin = EXCLUDED.visitor_pin,`,
            `    member_pin = EXCLUDED.member_pin,`,
            `    admin_pin = EXCLUDED.admin_pin,`,
            `    login_layout = EXCLUDED.login_layout,`,
            ...optionalSettingUpdates,
            `    suggestions_data = EXCLUDED.suggestions_data;`,
            ``,
            `-- 2. Transaksi Kas & Berita Kegiatan (${transactions.length} baris)`
        ];

        if (transactions.length > 0) {
            sqlLines.push(`INSERT INTO public.infaq_transactions (type, category, title, description, amount, tx_date, theme, aamiin_count) VALUES`);
            const rowValues = transactions.map((t, idx) => {
                const isLast = idx === transactions.length - 1;
                const type = escapeSql(t.type || 'in');
                const cat = escapeSql(t.category || 'Kaleng Infaqmu');
                const title = escapeSql(t.title || 'Transaksi');
                const desc = escapeSql(t.description || '');
                const amount = Number(t.amount) || 0;
                const txDate = escapeSql(t.tx_date || '2026-01-01');
                const theme = escapeSql(t.theme || 'emerald');
                const aamiin = Number(t.aamiin_count) || 0;
                return `  (${type}, ${cat}, ${title}, ${desc}, ${amount}, ${txDate}, ${theme}, ${aamiin})${isLast ? ';' : ','}`;
            });
            sqlLines.push(...rowValues);
        }

        const sqlContent = sqlLines.join('\n');
        const blob = new Blob([sqlContent], { type: 'application/sql;charset=utf-8;' });
        triggerDownload(blob, `Backup_Database_InfaqMU_${dateFormatted}_${timestamp}.sql`);
        showToast('File backup SQL berhasil disimpan ke drive lokal!', 'success');
        return;
    }

    // Default: Backup JSON Lengkap (Settings, Transaksi, Laporan WA, Iuran Takziah, Jurnal Kas)
    let takziahData = null;
    try {
        if (typeof takziahState !== 'undefined') takziahData = JSON.parse(JSON.stringify(takziahState));
        else {
            const rawT = localStorage.getItem((typeof STORAGE_KEYS !== 'undefined' && STORAGE_KEYS.TAKZIAH) ? STORAGE_KEYS.TAKZIAH : 'infaqmu_takziah_data_v1');
            if (rawT) takziahData = JSON.parse(rawT);
        }
    } catch (e) {}

    let jurnalKasData = null;
    try {
        if (typeof jurnalKasState !== 'undefined') jurnalKasData = JSON.parse(JSON.stringify(jurnalKasState));
        else {
            const rawJ = localStorage.getItem((typeof STORAGE_KEYS !== 'undefined' && STORAGE_KEYS.JURNAL_KAS) ? STORAGE_KEYS.JURNAL_KAS : 'infaqmu_jurnal_kas_v1');
            if (rawJ) jurnalKasData = JSON.parse(rawJ);
        }
    } catch (e) {}

    const fullBackup = {
        app: 'InfaqMU',
        version: '3.0',
        exportedAt: new Date().toISOString(),
        exportedBy: currentRole || 'admin',
        summary: {
            totalTransactions: transactions.length,
            totalWaReports: typeof getWaReportMonthKeys === 'function' ? getWaReportMonthKeys().length : Object.keys(waReportsStore || {}).length,
            totalTakziahMembers: takziahData?.members?.length || 0,
            totalJurnalKasRows: jurnalKasData?.length || 0
        },
        data: {
            settings: appSettings,
            transactions: transactions,
            waReportsStore: waReportsStore,
            takziah: takziahData,
            jurnalKas: jurnalKasData,
            jurnalKasCategories: typeof jurnalKasCategories !== 'undefined' ? getJurnalUniqueCategories() : [],
            suggestions: suggestionItems
        }
    };

    const jsonString = JSON.stringify(fullBackup, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8;' });
    triggerDownload(blob, `Backup_Database_InfaqMU_${dateFormatted}_${timestamp}.json`);
    showToast('File backup JSON berhasil disimpan ke drive lokal!', 'success');
    return true;
}

function openRestoreBackupPicker() {
    if (currentRole !== 'admin') {
        showToast('Hanya admin yang dapat memulihkan database.', 'error');
        return;
    }
    const picker = document.getElementById('restore-backup-file');
    if (picker) {
        picker.value = '';
        picker.click();
    }
}

function getRestoreTransactions(rows) {
    const allowedFields = ['type', 'category', 'title', 'description', 'amount', 'tx_date', 'theme', 'aamiin_count', 'image'];
    return rows.map((row, index) => {
        if (!row || typeof row !== 'object' || !row.type || !row.title || !row.tx_date) {
            throw new Error(`Transaksi pada urutan ${index + 1} tidak memiliki data wajib.`);
        }
        const clean = {};
        allowedFields.forEach((field) => {
            if (row[field] !== undefined) clean[field] = row[field];
        });
        clean.amount = Number(clean.amount) || 0;
        clean.aamiin_count = Number(clean.aamiin_count) || 0;
        return clean;
    });
}

async function replaceSupabaseDataFromBackup(backupData, settings) {
    if (!sbCredentials.url || !sbCredentials.key) {
        throw new Error('Koneksi Supabase belum dikonfigurasi. Restore database membutuhkan koneksi Cloud.');
    }

    // Pastikan migrasi kolom modul sudah diterapkan sebelum menyentuh data transaksi.
    await supabaseRestFetch(
        'infaq_settings?select=id,member_pin,show_feed_for_viewer,login_layout,suggestions_data,wa_reports_data,takziah_data,jurnal_kas_data,jurnal_kas_categories&limit=0',
        { timeout: 10000 },
        0
    );

    // Ambil salinan Cloud saat ini agar bisa dipulihkan jika proses restore gagal di tengah jalan.
    const [previousRows, previousSettings] = await Promise.all([
        supabaseRestFetch('infaq_transactions?select=*', { timeout: 20000 }),
        supabaseRestFetch('infaq_settings?id=eq.1&select=*', { timeout: 10000 })
    ]);
    if (!Array.isArray(previousRows) || !Array.isArray(previousSettings)) {
        throw new Error('Tidak dapat membaca cadangan Cloud saat ini. Pastikan izin baca Supabase tersedia.');
    }

    const newRows = getRestoreTransactions(backupData.transactions);
    const settingsRow = {
        id: 1,
        org_name: settings.orgName,
        org_handle: settings.orgHandle,
        org_bio: settings.orgBio,
        visitor_pin: settings.viewerPin,
        member_pin: settings.memberPin,
        admin_pin: settings.adminPin,
        show_feed_for_viewer: settings.showFeedForViewer === true,
        login_layout: settings.loginLayout === 'beyond' ? 'beyond' : 'classic',
        suggestions_data: Array.isArray(backupData.suggestions) ? backupData.suggestions : [],
        wa_reports_data: backupData.waReportsStore,
        takziah_data: backupData.takziah,
        jurnal_kas_data: backupData.jurnalKas,
        jurnal_kas_categories: backupData.jurnalKasCategories
    };
    if (jurnalReportSignatoriesColumnAvailable) {
        settingsRow.jurnal_report_signatories = settings.jurnalReportSignatories || appSettings.jurnalReportSignatories;
    }
    if (brandLogoColumnAvailable) {
        settingsRow.brand_logo_data_url = settings.brandLogoDataUrl || appSettings.brandLogoDataUrl || '';
    }

    let cloudChanged = false;
    try {
        if (previousRows.length > 0) {
            const removed = await supabaseRestFetch('infaq_transactions?id=not.is.null&select=id', {
                method: 'DELETE',
                timeout: 20000,
                headers: { Prefer: 'return=representation' }
            }, 0);
            if (Array.isArray(removed) && removed.length > 0) cloudChanged = true;
            if (!Array.isArray(removed) || removed.length !== previousRows.length) {
                throw new Error('Penghapusan data lama tidak lengkap. Restore dibatalkan; periksa izin Supabase.');
            }
        }

        for (let i = 0; i < newRows.length; i += 50) {
            const chunk = newRows.slice(i, i + 50);
            const inserted = await supabaseRestFetch('infaq_transactions', {
                method: 'POST',
                timeout: 20000,
                headers: { Prefer: 'return=representation' },
                body: chunk
            }, 0);
            if (!Array.isArray(inserted) || inserted.length !== chunk.length) {
                if (Array.isArray(inserted) && inserted.length > 0) cloudChanged = true;
                throw new Error(`Supabase tidak mengonfirmasi seluruh data restore (baris ${i + 1}–${i + chunk.length}).`);
            }
            cloudChanged = true;
        }

        const savedSettings = await supabaseRestFetch('infaq_settings?on_conflict=id', {
            method: 'POST',
            timeout: 20000,
            headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
            body: [settingsRow]
        });
        if (!Array.isArray(savedSettings) || savedSettings.length === 0) {
            throw new Error('Supabase tidak mengonfirmasi pemulihan pengaturan dan data modul.');
        }
        cloudChanged = true;
    } catch (err) {
        if (cloudChanged) {
            try {
                const currentRows = await supabaseRestFetch('infaq_transactions?select=id', { timeout: 20000 }, 0);
                if (!Array.isArray(currentRows)) throw new Error('Tidak dapat membaca data saat rollback.');
                if (currentRows.length > 0) {
                    const removed = await supabaseRestFetch('infaq_transactions?id=not.is.null&select=id', {
                        method: 'DELETE',
                        timeout: 20000,
                        headers: { Prefer: 'return=representation' }
                    }, 0);
                    if (!Array.isArray(removed) || removed.length !== currentRows.length) {
                        throw new Error('Data hasil restore tidak dapat dibersihkan seluruhnya.');
                    }
                }
                for (let i = 0; i < previousRows.length; i += 50) {
                    const chunk = getRestoreTransactions(previousRows.slice(i, i + 50));
                    if (chunk.length) {
                        await supabaseRestFetch('infaq_transactions', {
                            method: 'POST',
                            headers: { Prefer: 'return=representation' },
                            body: chunk
                        }, 0);
                    }
                }
                if (previousSettings.length > 0) {
                    const old = previousSettings[0];
                    await supabaseRestFetch('infaq_settings?id=eq.1', {
                        method: 'PATCH',
                        headers: { Prefer: 'return=minimal' },
                        body: old
                    }, 0);
                } else {
                    await supabaseRestFetch('infaq_settings?id=eq.1', { method: 'DELETE' }, 0);
                }
            } catch (rollbackError) {
                throw new Error(`${err.message} Pemulihan otomatis data sebelumnya juga gagal: ${rollbackError.message}`);
            }
        }
        throw err;
    }
}

async function handleRestoreBackupFile(event) {
    const picker = event.target;
    const file = picker?.files?.[0];
    if (!file) return;
    if (currentRole !== 'admin') {
        showToast('Hanya admin yang dapat memulihkan database.', 'error');
        return;
    }

    try {
        if (file.size > 50 * 1024 * 1024) throw new Error('Ukuran file backup melebihi batas 50 MB.');
        const backup = JSON.parse(await file.text());
        const data = backup?.data;
        if (backup?.app !== 'InfaqMU' || !data || !data.settings || !Array.isArray(data.transactions)) {
            throw new Error('Format file tidak dikenali. Pilih file backup JSON InfaqMU.');
        }
        if (!data.waReportsStore || typeof data.waReportsStore !== 'object' || Array.isArray(data.waReportsStore)) {
            throw new Error('Data rekap laporan tidak ditemukan di dalam file backup.');
        }
        if (!data.takziah || !Array.isArray(data.takziah.members) || !Array.isArray(data.takziah.events)) {
            throw new Error('Data Iuran Takziah tidak lengkap di dalam file backup.');
        }
        if (!Array.isArray(data.jurnalKas)) throw new Error('Data Jurnal Kas tidak ditemukan di dalam file backup.');
        if (!Array.isArray(data.jurnalKasCategories)) {
            data.jurnalKasCategories = [...new Set(data.jurnalKas.map(item => item.category).filter(Boolean))];
        }
        if (!Array.isArray(data.suggestions)) data.suggestions = [];

        const confirm = await showInAppDialog({
            title: 'Pulihkan Database?',
            message: `File berisi ${data.transactions.length} transaksi, ${data.takziah.members.length} anggota Takziah, dan ${data.jurnalKas.length} baris Jurnal Kas. Semua data Cloud saat ini akan diganti dengan isi backup. Lanjutkan?`,
            confirmText: 'Pulihkan Database',
            cancelText: 'Batal'
        });
        if (!confirm) return;

        const restoredSettings = {
            ...appSettings,
            ...data.settings,
            orgName: String(data.settings.orgName || appSettings.orgName),
            orgHandle: String(data.settings.orgHandle || appSettings.orgHandle).replace(/^@/, ''),
            orgBio: String(data.settings.orgBio || appSettings.orgBio),
            viewerPin: String(data.settings.viewerPin || appSettings.viewerPin),
            memberPin: String(data.settings.memberPin || appSettings.memberPin),
            adminPin: String(data.settings.adminPin || appSettings.adminPin),
            loginLayout: data.settings.loginLayout === 'beyond' ? 'beyond' : 'classic',
            brandLogoDataUrl: typeof data.settings.brandLogoDataUrl === 'string' && (!data.settings.brandLogoDataUrl || data.settings.brandLogoDataUrl.startsWith('data:image/')) ? data.settings.brandLogoDataUrl : appSettings.brandLogoDataUrl,
            jurnalReportSignatories: {
                ...appSettings.jurnalReportSignatories,
                ...(data.settings.jurnalReportSignatories && typeof data.settings.jurnalReportSignatories === 'object' ? data.settings.jurnalReportSignatories : {})
            }
        };
        const restoredPins = [restoredSettings.viewerPin, restoredSettings.memberPin, restoredSettings.adminPin];
        if (!restoredPins.every(pin => /^\d{6}$/.test(pin)) || new Set(restoredPins).size !== 3) {
            throw new Error('PIN pada file backup tidak valid; ketiga PIN harus terdiri dari 6 angka yang berbeda.');
        }

        showToast('Memulihkan data ke Supabase. Mohon tunggu…', 'info');
        await replaceSupabaseDataFromBackup(data, restoredSettings);

        appSettings = restoredSettings;
        transactions = data.transactions;
        waReportsStore = { ...getDefaultWaReports(), ...data.waReportsStore };
        takziahState = data.takziah;
        jurnalKasState = data.jurnalKas;
        jurnalKasCategories = data.jurnalKasCategories;
        suggestionItems = data.suggestions;
        saveLocalSuggestionItems();
        saveLocalCache();
        saveTakziahState(true);
        saveJurnalKasState(true);
        saveJurnalCategoryState(true);
        applySettingsToUI();
        deduplicateMonthlyLedgerRecords();
        populateYearFilter();
        refreshDashboard();
        if (currentMainView === 'takziah') renderTakziahView();
        if (currentMainView === 'jurnal') renderJurnalView();
        await syncInitialData(false);
        logAdminActivity('Restore Database', `Memulihkan ${transactions.length} transaksi dari file ${file.name}`);
        showToast('Restore database berhasil. Data Cloud dan perangkat ini sudah diperbarui.', 'success');
    } catch (err) {
        const message = err?.message || 'Terjadi kesalahan yang tidak diketahui.';
        if (/PGRST204|schema cache|could not find the .*column/i.test(message)) {
            showToast('Kolom database belum diperbarui. Jalankan supabase/realtime.sql di Supabase SQL Editor, lalu coba restore lagi.', 'error');
        } else {
            showToast(`Restore database gagal: ${message}`, 'error');
        }
    } finally {
        if (picker) picker.value = '';
    }
}

function escapeSql(str) {
    if (str === null || str === undefined) return 'NULL';
    return `'${String(str).replace(/'/g, "''")}'`;
}

function triggerDownload(blob, filename) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
    }, 150);
}

function exportToCSV() {
    const rows = [['Tanggal', 'Jenis', 'Kategori', 'Judul', 'Nominal']];
    transactions.forEach(t => {
        rows.push([t.tx_date, t.type, `"${t.category}"`, `"${t.title}"`, t.amount || 0]);
    });
    const blob = new Blob(['\uFEFF' + rows.map(r => r.join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'Laporan_INFAQMU.csv';
    a.click();
}

function copyTextFallback(text, successMsg) {
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    try {
        document.execCommand('copy');
        showToast(successMsg, 'success');
    } catch (e) {
        showToast('Gagal menyalin teks.', 'error');
    }
    document.body.removeChild(el);
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    const bg = type === 'error' ? 'bg-rose-900 border-rose-500/40' : 'bg-slate-900 border-emerald-500/40';
    toast.className = `${bg} text-white px-4 py-2.5 rounded-full shadow-xl border text-xs font-semibold text-center transition-opacity duration-300`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 2800);
}

// =====================================================================
// SISTEM LOG AKTIVITAS ADMIN (AUDIT TRAIL)
// =====================================================================

let activityLogIpPromise = null;
let activityLogCloudSaveQueue = Promise.resolve();

async function getActivityLogDevice() {
    const ua = navigator.userAgent || '';
    let model = '';
    let platform = '';
    try {
        if (navigator.userAgentData) {
            const hints = await navigator.userAgentData.getHighEntropyValues(['model', 'platform']);
            model = hints.model || '';
            platform = hints.platform || '';
        }
    } catch (e) {}

    if (!platform) {
        if (/Android/i.test(ua)) platform = 'Android';
        else if (/iPhone|iPad|iPod/i.test(ua)) platform = 'iOS';
        else if (/Windows/i.test(ua)) platform = 'Windows';
        else if (/Macintosh|Mac OS/i.test(ua)) platform = 'macOS';
        else if (/Linux/i.test(ua)) platform = 'Linux';
    }
    if (!model) {
        if (/iPhone/i.test(ua)) model = 'iPhone';
        else if (/iPad/i.test(ua)) model = 'iPad';
        else if (/Android/i.test(ua)) {
            const match = ua.match(/Android[^;)]*;\s*([^;)]+?)(?:\s+Build\/|[;)])/i);
            model = match ? match[1].trim() : '';
        }
    }

    const deviceText = `${model} ${platform}`.trim();
    return deviceText || (/Mobile|Tablet/i.test(ua) ? 'Perangkat mobile (model tidak terdeteksi)' : 'Komputer (model tidak terdeteksi)');
}

function getActivityLogClientIp() {
    if (!activityLogIpPromise) {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);
        activityLogIpPromise = fetch('https://api.ipify.org?format=json', { cache: 'no-store', signal: controller.signal })
            .then(response => {
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                return response.json();
            })
            .then(result => typeof result.ip === 'string' ? result.ip : 'Tidak tersedia')
            .catch(() => {
                activityLogIpPromise = null;
                return 'Tidak tersedia';
            })
            .finally(() => clearTimeout(timeout));
    }
    return activityLogIpPromise;
}

function saveActivityLogsToCloud(logs) {
    if (!sbCredentials?.url || !sbCredentials?.key || typeof saveSharedAppStatePatch !== 'function') return;
    const snapshot = logs.slice(0, 300);
    activityLogCloudSaveQueue = activityLogCloudSaveQueue
        .catch(() => {})
        .then(() => saveSharedAppStatePatch({ activity_logs_data: snapshot }));
    activityLogCloudSaveQueue
        .then(() => {
            const footer = document.getElementById('log-storage-info');
            if (footer) footer.textContent = 'Tersimpan di Supabase Cloud';
        })
        .catch(error => {
            console.warn('Gagal menyimpan log aktivitas ke Supabase:', error);
            const footer = document.getElementById('log-storage-info');
            if (footer) footer.textContent = 'Cloud belum menyimpan log; tersimpan di perangkat ini';
        });
}

function logAdminActivity(action, details = '', type = 'info') {
    try {
        const key = (typeof STORAGE_KEYS !== 'undefined' && STORAGE_KEYS.ACTIVITY_LOGS)
            ? STORAGE_KEYS.ACTIVITY_LOGS
            : 'infaqmu_activity_logs_v1';
        let logs = [];
        try {
            const raw = localStorage.getItem(key);
            if (raw) logs = JSON.parse(raw);
        } catch (e) {
            logs = [];
        }
        if (!Array.isArray(logs)) logs = [];

        const now = new Date();
        const newLog = {
            id: 'log-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
            action: action || 'Aktivitas Admin',
            details: details || '',
            type: type || 'info', // 'info' | 'success' | 'warning' | 'danger'
            actor: currentRole === 'admin' ? 'Admin' : currentRole === 'anggota' ? 'Anggota' : currentRole === 'viewer' ? 'User' : 'Pengguna',
            ipAddress: 'Mendeteksi...',
            device: 'Mendeteksi...',
            timestamp: now.toISOString(),
            formattedTime: now.toLocaleString('id-ID', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            })
        };

        logs.unshift(newLog);
        // Simpan maksimal 150 log terakhir agar tidak membebani localStorage
        if (logs.length > 150) logs = logs.slice(0, 150);
        localStorage.setItem(key, JSON.stringify(logs));
        saveActivityLogsToCloud(logs);
        Promise.all([getActivityLogClientIp(), getActivityLogDevice()]).then(([ipAddress, device]) => {
            newLog.ipAddress = ipAddress;
            newLog.device = device;
            const currentLogs = getActivityLogs();
            const logIndex = currentLogs.findIndex(log => log.id === newLog.id);
            if (logIndex >= 0) currentLogs[logIndex] = newLog;
            localStorage.setItem(key, JSON.stringify(currentLogs));
            saveActivityLogsToCloud(currentLogs);
            const modal = document.getElementById('activity-logs-modal');
            if (modal && !modal.classList.contains('hidden')) renderActivityLogsList();
        });
    } catch (err) {
        console.warn('Gagal mencatat log aktivitas admin:', err);
    }
}

function getActivityLogs() {
    try {
        const key = (typeof STORAGE_KEYS !== 'undefined' && STORAGE_KEYS.ACTIVITY_LOGS)
            ? STORAGE_KEYS.ACTIVITY_LOGS
            : 'infaqmu_activity_logs_v1';
        const raw = localStorage.getItem(key);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

function openActivityLogsModal() {
    if (currentRole !== 'admin') return;
    const modal = document.getElementById('activity-logs-modal');
    if (!modal) return;
    const searchInput = document.getElementById('log-search-input');
    if (searchInput) searchInput.value = '';
    renderActivityLogsList();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    refreshActivityLogsFromCloud();
}

async function refreshActivityLogsFromCloud() {
    if (!sbCredentials?.url || !sbCredentials?.key) return;
    try {
        const rows = await supabaseRestFetch('infaq_settings?id=eq.1&select=activity_logs_data', { timeout: 10000 });
        const cloudLogs = Array.isArray(rows) ? rows[0]?.activity_logs_data : null;
        if (!Array.isArray(cloudLogs)) return;
        const key = STORAGE_KEYS.ACTIVITY_LOGS || 'infaqmu_activity_logs_v1';
        localStorage.setItem(key, JSON.stringify(cloudLogs.slice(0, 300)));
        const footer = document.getElementById('log-storage-info');
        if (footer) footer.textContent = 'Menampilkan seluruh log bersama dari Supabase Cloud';
        renderActivityLogsList();
    } catch (error) {
        console.warn('Gagal memuat log aktivitas dari Supabase:', error);
        const footer = document.getElementById('log-storage-info');
        if (footer) footer.textContent = 'Cloud gagal dimuat; menampilkan log perangkat ini';
    }
}

function closeActivityLogsModal() {
    const modal = document.getElementById('activity-logs-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function renderActivityLogsList() {
    const container = document.getElementById('activity-logs-container');
    const counterInfo = document.getElementById('log-count-info');
    if (!container) return;

    const searchInput = document.getElementById('log-search-input');
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();

    const allLogs = getActivityLogs();
    const filtered = query
        ? allLogs.filter(l => [l.action, l.details, l.actor, l.ipAddress, l.device].some(value => String(value || '').toLowerCase().includes(query)))
        : allLogs;

    if (counterInfo) {
        counterInfo.textContent = `${filtered.length} dari ${allLogs.length} aktivitas`;
    }

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="py-12 text-center text-slate-400">
                <svg class="w-10 h-10 mx-auto text-slate-300 mb-2" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <p class="font-medium">Belum ada riwayat aktivitas tercatat</p>
                <p class="text-[10px] text-slate-400 mt-0.5">Login Admin dan Jamaah beserta aktivitas yang tercatat akan muncul di sini</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map(log => {
        let badgeColor = 'bg-slate-100 text-slate-700 border-slate-200';
        let dotColor = 'bg-slate-400';
        if (log.type === 'success') {
            badgeColor = 'bg-emerald-50 text-emerald-700 border-emerald-200';
            dotColor = 'bg-emerald-500';
        } else if (log.type === 'warning') {
            badgeColor = 'bg-amber-50 text-amber-700 border-amber-200';
            dotColor = 'bg-amber-500';
        } else if (log.type === 'danger') {
            badgeColor = 'bg-rose-50 text-rose-700 border-rose-200';
            dotColor = 'bg-rose-500';
        } else if (log.type === 'info') {
            badgeColor = 'bg-sky-50 text-sky-700 border-sky-200';
            dotColor = 'bg-sky-500';
        }

        return `
            <div class="p-2.5 rounded-2xl border ${badgeColor} transition-all hover:shadow-sm">
                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-1.5 font-bold text-[12px] text-slate-800">
                        <span class="w-2 h-2 rounded-full ${dotColor}"></span>
                        <span>${escapeHtml(log.action || 'Aktivitas')}</span>
                    </div>
                    <span class="text-[10px] text-slate-500 font-mono shrink-0">${log.formattedTime || ''}</span>
                </div>
                <div class="mt-1 pl-3.5 flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] text-slate-500">
                    <span>Pengguna: <strong>${escapeHtml(log.actor || 'Admin')}</strong></span>
                    <span class="break-all">IP: <strong class="font-mono">${escapeHtml(log.ipAddress || 'Belum tersedia')}</strong></span>
                    <span>Perangkat: <strong>${escapeHtml(log.device || 'Tidak terdeteksi')}</strong></span>
                </div>
                ${log.details ? `<p class="text-[11px] text-slate-600 mt-1 pl-3.5 leading-relaxed break-words">${escapeHtml(log.details)}</p>` : ''}
            </div>
        `;
    }).join('');
}

function clearActivityLogs() {
    if (confirm('Yakin ingin membersihkan semua riwayat log aktivitas admin?')) {
        const key = (typeof STORAGE_KEYS !== 'undefined' && STORAGE_KEYS.ACTIVITY_LOGS)
            ? STORAGE_KEYS.ACTIVITY_LOGS
            : 'infaqmu_activity_logs_v1';
        localStorage.removeItem(key);
        saveActivityLogsToCloud([]);
        logAdminActivity('Log Dibersihkan', 'Riwayat log aktivitas admin telah dikosongkan', 'warning');
        renderActivityLogsList();
        showToast('Riwayat log aktivitas berhasil dibersihkan', 'info');
    }
}
