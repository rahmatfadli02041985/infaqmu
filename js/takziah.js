// =====================================================================
// MODUL MANAJEMEN IURAN TAKZIAH (js/takziah.js)
// =====================================================================

let takziahState = {
    nominalPerMusibah: 10000,
    paymentTransactions: [],
    events: [
        { id: 'ev-1', label: 'Iuran Musibah #1', date: 'Musibah #1', note: '' },
        { id: 'ev-2', label: 'Iuran Musibah #2', date: 'Musibah #2', note: '' },
        { id: 'ev-3', label: 'Iuran Musibah #3', date: 'Musibah #3', note: '' },
        { id: 'ev-4', label: 'Iuran Musibah #4', date: 'Musibah #4', note: '' },
        { id: 'ev-5', label: 'Iuran Musibah #5', date: 'Musibah #5', note: '' },
        { id: 'ev-6', label: 'Iuran Musibah #6', date: 'Musibah #6', note: '' },
        { id: 'ev-7', label: 'Iuran Musibah #7', date: 'Musibah #7', note: '' },
        { id: 'ev-8', label: 'Iuran Musibah #8', date: 'Musibah #8', note: '' },
        { id: 'ev-9', label: 'Iuran Musibah #9', date: 'Musibah #9', note: '' },
        { id: 'ev-10', label: 'Iuran Musibah #10', date: 'Musibah #10', note: '' },
        { id: 'ev-11', label: 'Iuran Musibah #11', date: 'Musibah #11', note: '' },
        { id: 'ev-12', label: 'Iuran Musibah #12', date: 'Musibah #12', note: '' },
        { id: 'ev-13', label: 'Iuran Musibah #13', date: 'Musibah #13', note: '' },
        { id: 'ev-14', label: 'Iuran Musibah #14', date: 'Musibah #14', note: '' },
        { id: 'ev-15', label: 'Iuran Musibah #15', date: 'Musibah #15', note: '' },
        { id: 'ev-16', label: 'Iuran Musibah #16', date: 'Musibah #16', note: '' },
        { id: 'ev-17', label: 'Iuran Musibah #17', date: 'Musibah #17', note: '' }
    ],
    members: [
        { id: 'm-1', name: 'Abdul Azis D.', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 10000, 'ev-7': 10000, 'ev-8': 10000, 'ev-9': 10000, 'ev-10': 0, 'ev-11': 0, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-2', name: 'Abdul Hamid S.', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 10000, 'ev-7': 10000, 'ev-8': 10000, 'ev-9': 10000, 'ev-10': 10000, 'ev-11': 10000, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-3', name: 'Adi Kusdi', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 10000, 'ev-7': 10000, 'ev-8': 10000, 'ev-9': 10000, 'ev-10': 10000, 'ev-11': 10000, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-4', name: 'Al-Azhar D.', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 10000, 'ev-7': 10000, 'ev-8': 10000, 'ev-9': 10000, 'ev-10': 10000, 'ev-11': 10000, 'ev-12': 10000, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-5', name: 'Amran D.', payments: { 'ev-1': 0, 'ev-2': 0, 'ev-3': 0, 'ev-4': 0, 'ev-5': 0, 'ev-6': 0, 'ev-7': 0, 'ev-8': 0, 'ev-9': 0, 'ev-10': 0, 'ev-11': 0, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-6', name: 'Budi Setiawan', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 0, 'ev-7': 0, 'ev-8': 0, 'ev-9': 0, 'ev-10': 0, 'ev-11': 0, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-7', name: 'Dodi Suhendra S.', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 0, 'ev-6': 0, 'ev-7': 0, 'ev-8': 0, 'ev-9': 0, 'ev-10': 0, 'ev-11': 0, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-8', name: 'Dzulkarnain D.', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 10000, 'ev-7': 10000, 'ev-8': 10000, 'ev-9': 10000, 'ev-10': 10000, 'ev-11': 10000, 'ev-12': 10000, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-9', name: 'Dzulkifli D.', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 0, 'ev-7': 0, 'ev-8': 0, 'ev-9': 0, 'ev-10': 0, 'ev-11': 0, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-10', name: 'Fatwa Fayandi K.', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 10000, 'ev-7': 0, 'ev-8': 0, 'ev-9': 0, 'ev-10': 0, 'ev-11': 0, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-11', name: 'Julianto D.', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 10000, 'ev-7': 10000, 'ev-8': 10000, 'ev-9': 10000, 'ev-10': 0, 'ev-11': 0, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-12', name: 'Junaidi D.', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 10000, 'ev-7': 10000, 'ev-8': 10000, 'ev-9': 10000, 'ev-10': 0, 'ev-11': 0, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-13', name: 'Kaliaman D.', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 10000, 'ev-7': 10000, 'ev-8': 10000, 'ev-9': 10000, 'ev-10': 10000, 'ev-11': 10000, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-14', name: 'Kardi', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 10000, 'ev-7': 10000, 'ev-8': 10000, 'ev-9': 10000, 'ev-10': 10000, 'ev-11': 10000, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-15', name: 'Khairul A.F.', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 10000, 'ev-7': 10000, 'ev-8': 10000, 'ev-9': 10000, 'ev-10': 10000, 'ev-11': 10000, 'ev-12': 10000, 'ev-13': 10000, 'ev-14': 10000, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-16', name: 'Kamal D.', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 10000, 'ev-7': 10000, 'ev-8': 10000, 'ev-9': 10000, 'ev-10': 10000, 'ev-11': 10000, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-17', name: 'Rahmat Fadli', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 10000, 'ev-7': 10000, 'ev-8': 10000, 'ev-9': 10000, 'ev-10': 0, 'ev-11': 0, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-18', name: 'Rindu Syahhada H.', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 10000, 'ev-7': 10000, 'ev-8': 10000, 'ev-9': 10000, 'ev-10': 0, 'ev-11': 0, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-19', name: 'Sahriudin S.', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 10000, 'ev-7': 10000, 'ev-8': 10000, 'ev-9': 10000, 'ev-10': 10000, 'ev-11': 0, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-20', name: 'Sudianto', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 0, 'ev-7': 0, 'ev-8': 0, 'ev-9': 0, 'ev-10': 0, 'ev-11': 0, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-21', name: 'Suhendy', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 10000, 'ev-7': 10000, 'ev-8': 10000, 'ev-9': 10000, 'ev-10': 10000, 'ev-11': 10000, 'ev-12': 10000, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-22', name: 'Tunut', payments: { 'ev-1': 0, 'ev-2': 0, 'ev-3': 0, 'ev-4': 0, 'ev-5': 0, 'ev-6': 0, 'ev-7': 0, 'ev-8': 0, 'ev-9': 0, 'ev-10': 0, 'ev-11': 0, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-23', name: 'Yahman S.', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 0, 'ev-7': 0, 'ev-8': 0, 'ev-9': 0, 'ev-10': 0, 'ev-11': 0, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-24', name: 'Yogi Wardana D.', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 10000, 'ev-7': 10000, 'ev-8': 10000, 'ev-9': 10000, 'ev-10': 10000, 'ev-11': 10000, 'ev-12': 10000, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-25', name: 'Edi Kurniawan S.', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 10000, 'ev-7': 10000, 'ev-8': 10000, 'ev-9': 10000, 'ev-10': 10000, 'ev-11': 10000, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-26', name: 'Masta D', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 10000, 'ev-7': 10000, 'ev-8': 10000, 'ev-9': 10000, 'ev-10': 10000, 'ev-11': 0, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-27', name: 'Kamsino', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 10000, 'ev-7': 10000, 'ev-8': 10000, 'ev-9': 10000, 'ev-10': 10000, 'ev-11': 10000, 'ev-12': 10000, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } },
        { id: 'm-28', name: 'Taufik Simangunsong', payments: { 'ev-1': 10000, 'ev-2': 10000, 'ev-3': 10000, 'ev-4': 10000, 'ev-5': 10000, 'ev-6': 0, 'ev-7': 0, 'ev-8': 0, 'ev-9': 0, 'ev-10': 0, 'ev-11': 0, 'ev-12': 0, 'ev-13': 0, 'ev-14': 0, 'ev-15': 0, 'ev-16': 0, 'ev-17': 0 } }
    ]
};

let takziahPaymentFormState = { memberId: '', date: '' };
let takziahPaymentSaveInProgress = false;

function formatTakziahDateText(value) {
    const text = String(value || '').trim();
    const iso = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (iso) return `${iso[3]}/${iso[2]}/${iso[1]}`;
    const dmy = text.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
    return dmy ? `${dmy[1].padStart(2, '0')}/${dmy[2].padStart(2, '0')}/${dmy[3]}` : '';
}

function formatTakziahEventDate(value) {
    return formatTakziahDateText(value) || String(value || '');
}

function loadTakziahState() {
    try {
        const key = (typeof STORAGE_KEYS !== 'undefined' && STORAGE_KEYS.TAKZIAH) ? STORAGE_KEYS.TAKZIAH : 'infaqmu_takziah_data_v3';
        const raw = localStorage.getItem(key);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && Array.isArray(parsed.events) && Array.isArray(parsed.members)) {
                takziahState = parsed;
                if (!Array.isArray(takziahState.paymentTransactions)) takziahState.paymentTransactions = [];
                else takziahState.paymentTransactions = takziahState.paymentTransactions.filter(tx => tx && Array.isArray(tx.eventIds));
            }
        }
    } catch (e) {}
}

function saveTakziahState(skipCloud = false) {
    try {
        const key = (typeof STORAGE_KEYS !== 'undefined' && STORAGE_KEYS.TAKZIAH) ? STORAGE_KEYS.TAKZIAH : 'infaqmu_takziah_data_v3';
        localStorage.setItem(key, JSON.stringify(takziahState));
    } catch (e) {}
    if (!skipCloud && typeof queueSharedAppStateSave === 'function') {
        queueSharedAppStateSave('takziah_data', takziahState);
    }
}

function ensureTakziahMenuAndViewMounted() {
    const navStatsBtn = document.getElementById('nav-btn-stats');
    if (navStatsBtn && !document.getElementById('nav-btn-takziah')) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'nav-btn-takziah';
        btn.onclick = () => switchMainView('takziah');
        btn.className = 'flex items-center gap-1.5 px-3.5 py-2 rounded-full text-slate-400 hover:text-white font-semibold text-xs transition-all';
        btn.innerHTML = `
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            <span>Iuran Takziah</span>
        `;
        navStatsBtn.parentNode.insertBefore(btn, navStatsBtn.nextSibling);
    }

    const storyWaBtn = document.getElementById('story-highlight-wa');
    if (storyWaBtn && !document.getElementById('story-highlight-takziah')) {
        const storyBtn = document.createElement('button');
        storyBtn.type = 'button';
        storyBtn.id = 'story-highlight-takziah';
        storyBtn.onclick = () => switchMainView('takziah');
        storyBtn.className = 'flex flex-col items-center gap-1 shrink-0 group';
        storyBtn.innerHTML = `
            <div class="w-14 h-14 rounded-full p-0.5 bg-gradient-to-tr from-sky-500 to-indigo-600">
                <div class="w-full h-full rounded-full bg-white flex items-center justify-center text-indigo-700 font-extrabold text-[11px]">
                    Iuran
                </div>
            </div>
            <span class="text-[11px] font-medium text-slate-700 truncate max-w-[72px] text-center">Iuran Takziah</span>
        `;
        storyWaBtn.parentNode.insertBefore(storyBtn, storyWaBtn.nextSibling);
    }

    const statsView = document.getElementById('stats-view');
    if (statsView && !document.getElementById('takziah-view')) {
        const takziahDiv = document.createElement('section');
        takziahDiv.id = 'takziah-view';
        takziahDiv.className = 'hidden px-3 py-4 space-y-4 pb-24';
        statsView.parentNode.insertBefore(takziahDiv, statsView.nextSibling);
    }
}

function formatRupiahCompactNoSpace(num) {
    const val = Math.round(Number(num) || 0);
    return `Rp${formatIndoDots(val)}`;
}

function getTakziahKeteranganAndCount(tunggakan, nominal) {
    if (tunggakan <= 0) {
        return { text: 'Lunas', isLunas: true, kurangKali: 0 };
    }
    const unit = nominal > 0 ? nominal : 10000;
    const kali = Math.ceil(tunggakan / unit);
    return { text: `Kurang ${kali}x`, isLunas: false, kurangKali: kali };
}

function getTakziahMembersSortedByName() {
    return [...(takziahState.members || [])].sort((memberA, memberB) =>
        String(memberA.name || '').localeCompare(String(memberB.name || ''), 'id', { sensitivity: 'base' })
    );
}

function setupTakziahDualHorizontalScroll() {
    const topBar = document.getElementById('takziah-top-scroll-bar');
    const topInner = document.getElementById('takziah-top-scroll-inner');
    const bottomWrap = document.getElementById('takziah-bottom-table-scroll');
    const tableEl = document.getElementById('takziah-main-table');

    if (!topBar || !topInner || !bottomWrap || !tableEl) return;

    const syncWidth = () => {
        topInner.style.width = `${tableEl.scrollWidth}px`;
    };
    syncWidth();

    let isSyncingFromTop = false;
    let isSyncingFromBottom = false;

    topBar.onscroll = () => {
        if (isSyncingFromTop) return;
        isSyncingFromBottom = true;
        bottomWrap.scrollLeft = topBar.scrollLeft;
        requestAnimationFrame(() => { isSyncingFromBottom = false; });
    };

    bottomWrap.onscroll = () => {
        if (isSyncingFromBottom) return;
        isSyncingFromTop = true;
        topBar.scrollLeft = bottomWrap.scrollLeft;
        requestAnimationFrame(() => { isSyncingFromTop = false; });
    };

    window.addEventListener('resize', syncWidth);
    requestAnimationFrame(syncTakziahPinnedTable);
    if (!window.__takziahPinnedTableListeners) {
        window.addEventListener('scroll', syncTakziahPinnedTable, { passive: true });
        window.addEventListener('resize', syncTakziahPinnedTable);
        window.__takziahPinnedTableListeners = true;
    }
}

function syncTakziahPinnedTable() {
    const view = document.getElementById('takziah-view');
    const topBar = document.getElementById('takziah-top-scroll-bar')?.parentElement;
    const tableWrap = document.getElementById('takziah-bottom-table-scroll');
    const placeholder = document.getElementById('takziah-table-sticky-placeholder');
    const titleBar = document.getElementById('takziah-sticky-title');
    if (!view || !topBar || !tableWrap || !placeholder || !view.getClientRects().length) {
        if (tableWrap) {
            tableWrap.style.position = '';
            tableWrap.style.top = '';
            tableWrap.style.left = '';
            tableWrap.style.width = '';
            tableWrap.style.maxHeight = '';
            tableWrap.style.zIndex = '';
        }
        if (placeholder) placeholder.style.height = '0px';
        return;
    }

    const headerHeight = document.querySelector('#main-app header')?.getBoundingClientRect().height || 56;
    const titleHeight = titleBar?.getBoundingClientRect().height || 0;
    const stickyBarTop = Math.ceil(headerHeight + titleHeight + 4);
    const stickyBarTopValue = `${stickyBarTop}px`;
    if (topBar.style.top !== stickyBarTopValue) topBar.style.top = stickyBarTopValue;
    if (topBar.style.zIndex !== '40') topBar.style.zIndex = '40';
    const topBarRect = topBar.getBoundingClientRect();
    const tableRect = tableWrap.getBoundingClientRect();
    const pinnedTop = Math.ceil(Math.max(headerHeight, topBarRect.bottom) + 4);
    const barHasReachedStickyPosition = window.scrollY > 0 && topBarRect.top <= stickyBarTop + 1;
    const placeholderRect = placeholder.getBoundingClientRect();
    const hasFlowPlaceholder = Number.parseFloat(placeholder.style.height) > 0;
    const tableIsAtPinnedPosition = placeholderRect.top <= pinnedTop + 1;
    const tableFlowBottom = hasFlowPlaceholder ? placeholderRect.bottom : tableRect.bottom;
    const tableStillInView = tableFlowBottom > pinnedTop + 40;

    if (barHasReachedStickyPosition && tableIsAtPinnedPosition && tableStillInView) {
        if (placeholder.style.height === '0px' || !placeholder.style.height) {
            placeholder.style.height = `${Math.ceil(tableRect.height)}px`;
        }
        const pinnedPlaceholderRect = placeholder.getBoundingClientRect();
        tableWrap.style.position = 'fixed';
        tableWrap.style.top = `${pinnedTop}px`;
        tableWrap.style.left = `${pinnedPlaceholderRect.left}px`;
        tableWrap.style.width = `${pinnedPlaceholderRect.width}px`;
        tableWrap.style.maxHeight = `calc(100vh - ${pinnedTop + 12}px)`;
        tableWrap.style.zIndex = '35';
    } else {
        tableWrap.style.position = '';
        tableWrap.style.top = '';
        tableWrap.style.left = '';
        tableWrap.style.width = '';
        tableWrap.style.maxHeight = '';
        tableWrap.style.zIndex = '';
        placeholder.style.height = '0px';
    }
}

function scrollTakziahHorizontalBy(deltaX) {
    const bottomWrap = document.getElementById('takziah-bottom-table-scroll');
    const topBar = document.getElementById('takziah-top-scroll-bar');
    if (bottomWrap) {
        bottomWrap.scrollBy({ left: deltaX, behavior: 'smooth' });
    } else if (topBar) {
        topBar.scrollBy({ left: deltaX, behavior: 'smooth' });
    }
}

async function handleTakziahBatchPayment(e) {
    e.preventDefault();
    if (currentRole !== 'admin') return;
    if (takziahPaymentSaveInProgress) return;
    if (!sbCredentials?.url || !sbCredentials?.key) {
        showToast('Koneksi Supabase belum siap. Pembayaran tidak disimpan; periksa Pengaturan Admin & Cloud.', 'error');
        return;
    }

    takziahPaymentSaveInProgress = true;
    let previousTakziahState = null;
    let previousJurnalState = null;
    try {
        // Finish older queued writes first so they cannot overwrite this payment afterward.
        if (typeof sharedStateSaveQueue !== 'undefined') await sharedStateSaveQueue;

        const memberSelect = document.getElementById('takziah-pay-member-id');
        const amountInput = document.getElementById('takziah-pay-amount');
        const dateInput = document.getElementById('takziah-pay-date');
        if (!memberSelect || !amountInput) return;

        const memberId = memberSelect.value;
        const rawAmount = parseIndoNumber(amountInput.value);
        const payDate = (dateInput && dateInput.value) ? dateInput.value : new Date().toISOString().split('T')[0];
        const nominal = Number(takziahState.nominalPerMusibah) || 10000;

        if (!memberId) {
            showToast('Silakan pilih nama anggota terlebih dahulu.', 'error');
            return;
        }
        if (rawAmount <= 0 || rawAmount % nominal !== 0) {
            showToast(`Nominal pembayaran harus kelipatan ${formatRupiahCompactNoSpace(nominal)}!`, 'error');
            return;
        }

        const member = takziahState.members.find(m => m.id === memberId);
        if (!member) return;
        if (!Array.isArray(jurnalKasState)) throw new Error('Data Jurnal Kas belum siap dimuat.');
        if (!member.payments) member.payments = {};
        if (!member.paymentDates) member.paymentDates = {};

        const slotsNeeded = Math.floor(rawAmount / nominal);
        const unpaidEvents = (takziahState.events || []).filter(ev => Number(member.payments[ev.id] || 0) < nominal);

        if (unpaidEvents.length === 0) {
            showToast(`${member.name} sudah melunasi seluruh ${takziahState.events.length} iuran musibah!`, 'info');
            return;
        }
        if (slotsNeeded > unpaidEvents.length) {
            const maxAllowed = unpaidEvents.length * nominal;
            showToast(`Sisa tunggakan ${member.name} hanya ${unpaidEvents.length}x (${formatRupiahCompactNoSpace(maxAllowed)}). Masukkan maksimal ${formatRupiahCompactNoSpace(maxAllowed)}.`, 'error');
            return;
        }

        previousTakziahState = JSON.parse(JSON.stringify(takziahState));
        previousJurnalState = JSON.parse(JSON.stringify(jurnalKasState));
        takziahPaymentFormState = { memberId, date: payDate };

        const paidEvents = unpaidEvents.slice(0, slotsNeeded);
        paidEvents.forEach(event => {
            member.payments[event.id] = nominal;
            member.paymentDates[event.id] = payDate;
        });
        const paymentTransaction = {
            id: `tp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            memberId: member.id,
            eventIds: paidEvents.map(event => event.id),
            amount: rawAmount,
            date: payDate
        };
        if (!Array.isArray(takziahState.paymentTransactions)) takziahState.paymentTransactions = [];
        takziahState.paymentTransactions.push(paymentTransaction);

        const prevScrollLeft = document.getElementById('takziah-bottom-table-scroll')?.scrollLeft || 0;
        if (typeof syncTakziahPaymentsToJournal !== 'function') throw new Error('Fungsi sinkronisasi Jurnal Kas tidak tersedia.');
        syncTakziahPaymentsToJournal([{ transaction: paymentTransaction, member, events: paidEvents, createIfMissing: true }], true);
        if (!jurnalKasState.some(item => item.sourceKey === `takziah-payment:${paymentTransaction.id}`)) {
            throw new Error('Transaksi Jurnal Kas tidak berhasil dibuat.');
        }
        saveTakziahState(true);

        const cloudSaved = await saveSharedAppStatePatch({
            takziah_data: takziahState,
            jurnal_kas_data: jurnalKasState
        });
        if (!cloudSaved) throw new Error('Supabase tidak mengonfirmasi penyimpanan pembayaran dan Jurnal Kas.');

        renderTakziahView();
        const newBottomWrap = document.getElementById('takziah-bottom-table-scroll');
        const newTopBar = document.getElementById('takziah-top-scroll-bar');
        if (newBottomWrap) newBottomWrap.scrollLeft = prevScrollLeft;
        if (newTopBar) newTopBar.scrollLeft = prevScrollLeft;
        showToast(`Pembayaran ${formatRupiahCompactNoSpace(rawAmount)} (${slotsNeeded}x musibah) untuk ${member.name} berhasil disimpan ke Supabase.`, 'success');
    } catch (error) {
        if (previousTakziahState && previousJurnalState) {
            takziahState = previousTakziahState;
            jurnalKasState = previousJurnalState;
            saveTakziahState(true);
            saveJurnalKasState(true);
            try {
                const rollback = await saveSharedAppStatePatch({
                    takziah_data: previousTakziahState,
                    jurnal_kas_data: previousJurnalState
                });
                if (!rollback) {
                    updateDiagnosticBox('Pembayaran Takziah gagal tersimpan dan pemulihan Cloud tidak lengkap. Segera periksa sinkronisasi Supabase.');
                }
            } catch (rollbackError) {
                updateDiagnosticBox(`Pembayaran gagal dan pemulihan Cloud gagal: ${rollbackError.message}`);
            }
            renderTakziahView();
        }
        showToast(`Pembayaran tidak tersimpan ke Supabase: ${error.message}`, 'error');
    } finally {
        takziahPaymentSaveInProgress = false;
    }
}

function renderTakziahView() {
    ensureTakziahMenuAndViewMounted();
    const container = document.getElementById('takziah-view');
    if (!container) return;

    const isAdmin = currentRole === 'admin';
    const currentPaymentMember = document.getElementById('takziah-pay-member-id');
    const currentPaymentDate = document.getElementById('takziah-pay-date');
    if (currentPaymentMember) takziahPaymentFormState.memberId = currentPaymentMember.value;
    if (currentPaymentDate?.value) takziahPaymentFormState.date = currentPaymentDate.value;
    const nominal = Number(takziahState.nominalPerMusibah) || 10000;
    const events = takziahState.events || [];
    const members = getTakziahMembersSortedByName();
    const totalWajibPerAnggota = events.length * nominal;

    let grandTotalBayar = 0;
    let grandTotalTunggakan = 0;
    const originalEventOrder = new Map(events.map((event, eventIndex) => [event.id, eventIndex]));

    const computedRows = members.map((m, idx) => {
        let rowBayar = 0;
        events.forEach(ev => {
            const paid = Number((m.payments && m.payments[ev.id]) || 0);
            rowBayar += paid;
        });
        const rowTunggakan = Math.max(0, totalWajibPerAnggota - rowBayar);
        const ket = getTakziahKeteranganAndCount(rowTunggakan, nominal);
        const displayEvents = [...events].sort((eventA, eventB) => {
            const amountA = Number(m.payments?.[eventA.id]) || 0;
            const amountB = Number(m.payments?.[eventB.id]) || 0;
            const paidA = amountA > 0;
            const paidB = amountB > 0;
            if (paidA !== paidB) return paidA ? -1 : 1;

            if (paidA && paidB) {
                const dateA = normalizeTakziahPaymentDate(m.paymentDates?.[eventA.id]);
                const dateB = normalizeTakziahPaymentDate(m.paymentDates?.[eventB.id]);
                if (dateA && dateB && dateA !== dateB) return dateA.localeCompare(dateB);
                if (dateA && !dateB) return -1;
                if (!dateA && dateB) return 1;
            }
            return originalEventOrder.get(eventA.id) - originalEventOrder.get(eventB.id);
        });

        grandTotalBayar += rowBayar;
        grandTotalTunggakan += rowTunggakan;

        return {
            index: idx + 1,
            member: m,
            rowBayar,
            rowTunggakan,
            ket,
            displayEvents
        };
    });

    const displayedColumnTotals = events.map((_, columnIndex) => computedRows.reduce((sum, row) => {
        const event = row.displayEvents[columnIndex];
        const amount = event ? (Number(row.member.payments?.[event.id]) || 0) : 0;
        return sum + amount;
    }, 0));

    const memberSelectOptions = computedRows.map(r => {
        const sisaInfo = r.rowTunggakan > 0 ? `Sisa ${r.ket.text} (${formatRupiahCompactNoSpace(r.rowTunggakan)})` : 'LUNAS';
        return `<option value="${r.member.id}">${r.index}. ${escapeHtml(r.member.name)} — ${sisaInfo}</option>`;
    }).join('');

    const headerEventCols = events.map((ev) => `
        <th class="sticky top-0 z-20 border border-slate-800 bg-[#FDE9C9] px-2.5 py-2 text-center font-bold text-slate-900 min-w-[115px]">
            <div class="leading-tight">${escapeHtml(ev.label)}</div>
            ${isAdmin ? `
                <div class="mt-1 flex items-center justify-center gap-1">
                    <button type="button" onclick="editTakziahEvent('${ev.id}')" class="px-1.5 py-0.5 rounded bg-white/80 hover:bg-white text-[9px] font-bold text-slate-700 border border-slate-300" title="Edit Tanggal/Judul">Edit</button>
                    ${events.length > 1 ? `<button type="button" onclick="deleteTakziahEvent('${ev.id}')" class="px-1.5 py-0.5 rounded bg-rose-100 hover:bg-rose-200 text-[9px] font-bold text-rose-700" title="Hapus Musibah">×</button>` : ''}
                </div>
            ` : ''}
        </th>
    `).join('');

    const bodyRowsHtml = computedRows.map(row => {
        const m = row.member;
        const paymentCells = row.displayEvents.map(ev => {
            const val = Number((m.payments && m.payments[ev.id]) || 0);
            const isPaid = val >= nominal;
            if (isAdmin) {
                if (isPaid) {
                    const rawDate = (m.paymentDates && m.paymentDates[ev.id]) ? m.paymentDates[ev.id] : null;
                    const payDateStr = rawDate ? (rawDate.includes('-') ? formatDateIndo(rawDate) : rawDate) : '';
                    const payDateInfo = payDateStr ? ` (Tgl: ${payDateStr})` : '';
                    return `
                        <td class="border border-slate-800 px-2 py-2 text-right font-medium text-slate-900 bg-white">
                            <div class="flex items-center justify-end gap-1.5">
                                <button type="button" onclick="toggleTakziahPayment('${m.id}', '${ev.id}')"
                                    class="px-2 py-1 rounded text-[11px] font-bold transition-colors bg-emerald-50 text-emerald-800 border border-emerald-300 hover:bg-emerald-100"
                                    title="${escapeHtml(ev.label)} — Lunas ${formatRupiahCompactNoSpace(val)}${payDateInfo} - Klik untuk membatalkan ke Rp0">
                                    ${formatRupiahCompactNoSpace(val)}
                                </button>
                            </div>
                        </td>
                    `;
                }
                return `
                    <td class="border border-slate-800 px-2 py-2 text-right font-medium text-slate-900 bg-white">
                        <div class="flex items-center justify-end gap-1.5">
                            <span class="px-2 py-1 rounded text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-300 select-none"
                                title="Gunakan form Input Pembayaran Iuran Takziah di atas untuk mencatat pembayaran">
                                ${formatRupiahCompactNoSpace(val)}
                            </span>
                        </div>
                    </td>
                `;
            }
            return `
                <td class="border border-slate-800 px-2.5 py-2 text-right font-medium text-slate-900 bg-white">
                    <button type="button" onclick="showTakziahPaymentDate('${m.id}', '${ev.id}')" class="px-2 py-0.5 rounded text-[11px] font-bold cursor-pointer transition hover:ring-2 hover:ring-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 ${isPaid ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-700'}" title="Klik untuk melihat tanggal pembayaran">
                        ${formatRupiahCompactNoSpace(val)}
                    </button>
                </td>
            `;
        }).join('');

        return `
            <tr class="hover:bg-slate-50/80 transition-colors">
                <td class="border border-slate-800 px-2 py-2 text-right font-medium text-slate-900 bg-white">${row.index}</td>
                <td class="border border-slate-800 border-x-2 border-slate-900 min-w-[170px] px-2.5 py-2 text-left font-medium text-slate-900 bg-white">
                    <div class="flex items-center justify-between gap-2">
                        <span>${escapeHtml(m.name)}</span>
                        ${isAdmin ? `
                            <div class="flex items-center gap-1 shrink-0">
                                <button type="button" onclick="editTakziahMember('${m.id}')" class="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold">Edit</button>
                                <button type="button" onclick="deleteTakziahMember('${m.id}')" class="text-[10px] px-1.5 py-0.5 rounded bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold">Hapus</button>
                            </div>
                        ` : ''}
                    </div>
                </td>
                ${paymentCells}
                <td class="border border-slate-800 px-2.5 py-2 text-right font-medium text-slate-900 bg-white">
                    ${formatRupiahCompactNoSpace(row.rowBayar)}
                </td>
                <td class="border border-slate-800 px-2.5 py-2 text-right font-medium ${row.rowTunggakan > 0 ? 'text-rose-700 font-semibold' : 'text-slate-900'} bg-white">
                    ${formatRupiahCompactNoSpace(row.rowTunggakan)}
                </td>
                <td class="border border-slate-800 px-2.5 py-2 text-left font-medium ${row.ket.isLunas ? 'text-emerald-700 font-semibold' : 'text-amber-700 font-semibold'} bg-white">
                    ${escapeHtml(row.ket.text)}
                </td>
            </tr>
        `;
    }).join('');

    const footerEventTotalsHtml = events.map((_, columnIndex) => `
        <td class="border border-slate-800 px-2.5 py-2 text-right font-extrabold text-slate-950 bg-white">
            ${formatRupiahCompactNoSpace(displayedColumnTotals[columnIndex] || 0)}
        </td>
    `).join('');

    container.innerHTML = `
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-3.5 sm:p-4 space-y-4">
            <div id="takziah-sticky-title" class="sticky top-[56px] z-40 -mx-3.5 sm:-mx-4 px-3.5 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-white/95 backdrop-blur-md sm:rounded-t-2xl">
                <div>
                    <h2 class="font-display font-extrabold text-base sm:text-lg text-slate-900">Manajemen Iuran Takziah</h2>
                    <p class="text-[11px] text-slate-500">
                        Iuran wajib per kejadian musibah: <strong class="text-slate-800">${formatRupiahCompactNoSpace(nominal)}</strong> • Total ${members.length} Anggota • ${events.length} Kejadian Musibah
                    </p>
                </div>
                <div class="flex flex-wrap items-center gap-1.5">
                    ${isAdmin ? `
                        <button type="button" onclick="resetAllTakziahPayments()" class="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm">
                            Reset Pembayaran
                        </button>
                    ` : ''}
                    ${isAdmin ? `
                        <button type="button" onclick="copyTakziahWaSummary()" class="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-sm">
                            Salin Rekapan
                        </button>
                        <button type="button" onclick="exportTakziahCSV()" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold">
                            Unduh CSV
                        </button>
                    ` : ''}
                    <button type="button" onclick="printTakziahReport()" class="px-3 py-1.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-xs font-bold shadow-sm">
                        Cetak Laporan / PDF
                    </button>
                </div>
            </div>

            ${isAdmin ? `
                <div class="bg-emerald-50/90 border border-emerald-200 rounded-xl p-3 space-y-2">
                    <div class="flex flex-wrap items-center justify-between gap-1">
                        <span class="text-xs font-extrabold text-emerald-950 uppercase tracking-wide">Input Pembayaran Iuran Takziah (Kelipatan ${formatRupiahCompactNoSpace(nominal)})</span>
                        <span class="text-[10px] font-semibold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">Otomatis Ubah Merah (Rp0) → Hijau (${formatRupiahCompactNoSpace(nominal)})</span>
                    </div>
                    <form onsubmit="handleTakziahBatchPayment(event)" class="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                        <div class="sm:col-span-5">
                            <select id="takziah-pay-member-id" required class="w-full px-2.5 py-2 rounded-lg border border-emerald-300 bg-white text-xs font-bold text-slate-900 outline-none focus:border-emerald-600">
                                ${memberSelectOptions}
                            </select>
                        </div>
                        <div class="sm:col-span-3">
                            <input type="date" id="takziah-pay-date" required value="${new Date().toISOString().split('T')[0]}" title="Tanggal Pembayaran Iuran" class="w-full px-2.5 py-2 rounded-lg border border-emerald-300 bg-white text-xs font-bold text-slate-900 outline-none focus:border-emerald-600">
                        </div>
                        <div class="sm:col-span-2">
                            <div class="relative">
                                <span class="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500">Rp</span>
                                <input type="text" id="takziah-pay-amount" inputmode="numeric" required placeholder="10.000" oninput="formatMoneyInputLive(this)" class="w-full pl-8 pr-2.5 py-2 rounded-lg border border-emerald-300 bg-white font-mono text-xs font-extrabold text-emerald-950 outline-none focus:border-emerald-600">
                            </div>
                        </div>
                        <div class="sm:col-span-2">
                            <button type="submit" class="w-full py-2 px-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-sm transition-colors">
                                Bayar Iuran
                            </button>
                        </div>
                    </form>
                    <div class="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <span class="text-[10px] font-semibold text-emerald-800">Pilih Cepat:</span>
                        ${[1, 2, 3, 5].map(mult => {
                            const amt = mult * nominal;
                            return `<button type="button" onclick="document.getElementById('takziah-pay-amount').value='${formatIndoDots(amt)}'" class="px-2 py-0.5 rounded bg-white hover:bg-emerald-100 border border-emerald-300 text-[10px] font-bold text-emerald-900">${formatRupiahCompactNoSpace(amt)} (${mult}x)</button>`;
                        }).join('')}
                    </div>
                </div>

                <div class="space-y-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <form onsubmit="handleAddTakziahMember(event)" class="flex items-center gap-1.5 min-w-0">
                        <input type="text" id="takziah-new-member-name" required placeholder="Nama anggota baru..." class="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold outline-none focus:border-emerald-600">
                        <button type="submit" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-emerald-800 text-white text-xs font-bold shrink-0">
                            + Anggota
                        </button>
                    </form>
                    <form onsubmit="handleAddTakziahEvent(event)" class="flex items-center gap-1.5 min-w-0">
                        <input type="text" id="takziah-new-event-date" required maxlength="80" placeholder="Keterangan musibah (cth: Musibah #18)" class="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold outline-none focus:border-amber-600">
                        <button type="submit" class="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold shrink-0">
                            + Musibah #${events.length + 1}
                        </button>
                    </form>
                    <div class="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-200/80 text-[11px]">
                        <div class="flex items-center gap-2">
                            <span class="font-semibold text-slate-600">Tarif per Musibah:</span>
                            <input type="text" id="takziah-nominal-input" value="${formatIndoDots(nominal)}" oninput="formatMoneyInputLive(this)" class="w-24 px-2 py-1 rounded border border-slate-300 bg-white font-mono font-bold text-xs text-slate-900">
                            <button type="button" onclick="updateTakziahNominal()" class="px-2.5 py-1 rounded bg-emerald-600 text-white font-bold text-[11px]">Terapkan</button>
                        </div>
                        <span class="text-slate-500 italic">*Input pembayaran melalui form di atas; klik sel hijau (${formatRupiahCompactNoSpace(nominal)}) untuk batal ke Rp0</span>
                    </div>
                </div>
            ` : ''}

            ${typeof renderTakziahReconciliationNotice === 'function' ? renderTakziahReconciliationNotice() : ''}
            <div class="space-y-1">
                <div class="sticky z-40 flex items-center gap-1 bg-slate-100/95 p-1 rounded-lg border border-slate-300 shadow-sm backdrop-blur-md">
                    <button type="button" onclick="scrollTakziahHorizontalBy(-240)" class="w-6 h-6 flex items-center justify-center rounded bg-white hover:bg-slate-200 border border-slate-300 text-slate-600 font-bold text-[10px] shrink-0" title="Geser Kiri">◀</button>
                    <div id="takziah-top-scroll-bar" class="flex-1 overflow-x-auto overflow-y-hidden h-4">
                        <div id="takziah-top-scroll-inner" class="h-px"></div>
                    </div>
                    <button type="button" onclick="scrollTakziahHorizontalBy(240)" class="w-6 h-6 flex items-center justify-center rounded bg-white hover:bg-slate-200 border border-slate-300 text-slate-600 font-bold text-[10px] shrink-0" title="Geser Kanan">▶</button>
                </div>

                <div id="takziah-table-sticky-placeholder" aria-hidden="true" style="height:0px"></div>
                <div id="takziah-bottom-table-scroll" class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-210px)] sm:max-h-[calc(100vh-240px)] rounded-lg border border-slate-800 shadow-2xs">
                    <table id="takziah-main-table" class="w-full border-collapse text-xs sm:text-[13px] font-sans">
                        <thead class="sticky top-0 z-20 bg-[#FDE9C9]">
                            <tr>
                                <th class="sticky top-0 z-20 border border-slate-800 bg-[#FDE9C9] px-2.5 py-2 text-center font-bold text-slate-900 w-10">No</th>
                                <th class="sticky top-0 left-0 z-30 border border-slate-800 border-x-2 border-slate-900 bg-[#f5dec2] px-3 py-2 text-center font-bold text-slate-900 min-w-[170px]">Nama Anggota</th>
                                ${headerEventCols}
                                <th class="sticky top-0 z-20 border border-slate-800 bg-[#FDE9C9] px-2.5 py-2 text-center font-bold text-slate-900 min-w-[95px]">Total Bayar</th>
                                <th class="sticky top-0 z-20 border border-slate-800 bg-[#FDE9C9] px-2.5 py-2 text-center font-bold text-slate-900 min-w-[95px]">Tunggakan</th>
                                <th class="sticky top-0 z-20 border border-slate-800 bg-[#FDE9C9] px-2.5 py-2 text-center font-bold text-slate-900 min-w-[95px]">Keterangan</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${bodyRowsHtml.length > 0 ? bodyRowsHtml : `
                                <tr>
                                    <td colspan="${events.length + 5}" class="border border-slate-800 px-4 py-6 text-center text-slate-400">
                                        Belum ada data anggota iuran takziah.
                                    </td>
                                </tr>
                            `}
                        </tbody>
                        <tfoot>
                            <tr>
                                <td class="border border-slate-800 px-2.5 py-2 text-left font-extrabold text-slate-950 bg-white">Total</td>
                                <td class="border border-slate-800 px-2.5 py-2 bg-white"></td>
                                ${footerEventTotalsHtml}
                                <td class="border border-slate-800 px-2.5 py-2 text-right font-extrabold text-slate-950 bg-white">
                                    ${formatRupiahCompactNoSpace(grandTotalBayar)}
                                </td>
                                <td class="border border-slate-800 px-2.5 py-2 text-right font-extrabold text-rose-700 bg-white">
                                    ${formatRupiahCompactNoSpace(grandTotalTunggakan)}
                                </td>
                                <td class="border border-slate-800 px-2.5 py-2 bg-white"></td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
        </div>
    `;

    const paymentMemberSelect = document.getElementById('takziah-pay-member-id');
    if (paymentMemberSelect) {
        const hasRememberedMember = Array.from(paymentMemberSelect.options).some(option => option.value === takziahPaymentFormState.memberId);
        if (hasRememberedMember) paymentMemberSelect.value = takziahPaymentFormState.memberId;
        takziahPaymentFormState.memberId = paymentMemberSelect.value;
    }
    const paymentDateInput = document.getElementById('takziah-pay-date');
    if (paymentDateInput) {
        paymentDateInput.value = takziahPaymentFormState.date || paymentDateInput.value || new Date().toISOString().split('T')[0];
        takziahPaymentFormState.date = paymentDateInput.value;
    }

    setupTakziahDualHorizontalScroll();
}

async function resetAllTakziahPayments() {
    if (currentRole !== 'admin') return;
    try {
        if (typeof backupDatabaseToLocalDrive !== 'function' || backupDatabaseToLocalDrive('json') !== true) {
            throw new Error('Fungsi backup database tidak tersedia.');
        }
    } catch (error) {
        showToast(`Backup gagal; reset dibatalkan: ${error.message}`, 'error');
        return;
    }

    const paidCellCount = (takziahState.members || []).reduce((total, member) =>
        total + Object.values(member.payments || {}).filter(amount => Number(amount) > 0).length, 0);
    const linkedJournalCount = (Array.isArray(jurnalKasState) ? jurnalKasState : []).filter(item =>
        String(item.sourceKey || '').startsWith('takziah-payment:') || String(item.sourceKey || '').startsWith('takziah:')
    ).length;
    if (paidCellCount === 0 && (takziahState.paymentTransactions || []).length === 0 && linkedJournalCount === 0) {
        showToast('Semua pembayaran Takziah sudah kosong.', 'info');
        return;
    }

    const confirmed = await showInAppDialog({
        title: 'Reset Semua Pembayaran Takziah?',
        message: `Reset ${paidCellCount} pembayaran menjadi Rp0, hapus tanggal dan kelompok transaksi pembayaran, serta hapus ${linkedJournalCount} entri Jurnal Kas yang tertaut otomatis? Entri Jurnal Kas yang tidak tertaut akan tetap tersimpan.`,
        confirmText: 'Reset Semua Pembayaran',
        cancelText: 'Batal'
    });
    if (!confirmed) return;
    if (!await confirmAdminPinForDeletion('mereset pembayaran Iuran Takziah')) return;

    // Let any earlier queued saves finish before the reset writes its snapshots.
    if (typeof sharedStateSaveQueue !== 'undefined') await sharedStateSaveQueue;
    const previousTakziahState = JSON.parse(JSON.stringify(takziahState));
    const previousJurnalState = JSON.parse(JSON.stringify(jurnalKasState));
    takziahState.members.forEach(member => {
        member.payments = Object.fromEntries((takziahState.events || []).map(event => [event.id, 0]));
        member.paymentDates = {};
    });
    takziahState.paymentTransactions = [];
    jurnalKasState = jurnalKasState.filter(item =>
        !String(item.sourceKey || '').startsWith('takziah-payment:') && !String(item.sourceKey || '').startsWith('takziah:')
    );
    jurnalKasState.forEach((item, index) => { item.no = index + 1; });

    try {
        if (typeof saveSharedAppState !== 'function') throw new Error('Fungsi penyimpanan Supabase tidak tersedia.');
        const takziahSaved = await saveSharedAppState('takziah_data', takziahState);
        if (!takziahSaved) throw new Error('Data Takziah hanya tersimpan di perangkat; koneksi Supabase belum aktif.');
        const jurnalSaved = await saveSharedAppState('jurnal_kas_data', jurnalKasState);
        if (!jurnalSaved) throw new Error('Penyimpanan Jurnal Kas ke Supabase tidak berhasil.');

        saveTakziahState(true);
        saveJurnalKasState(true);
        renderTakziahView();
        if (typeof renderJurnalView === 'function' && document.getElementById('jurnal-view')) renderJurnalView();
        showToast(`${paidCellCount} pembayaran Takziah dan ${linkedJournalCount} transaksi jurnal tertaut berhasil direset.`, 'success');
    } catch (error) {
        takziahState = previousTakziahState;
        jurnalKasState = previousJurnalState;
        saveTakziahState(true);
        saveJurnalKasState(true);
        try {
            if (typeof saveSharedAppState === 'function') {
                await Promise.all([
                    saveSharedAppState('takziah_data', previousTakziahState),
                    saveSharedAppState('jurnal_kas_data', previousJurnalState)
                ]);
            }
        } catch (rollbackError) {}
        renderTakziahView();
        showToast(`Reset gagal: ${error.message}`, 'error');
    }
}

function normalizeTakziahPaymentDate(value) {
    const text = String(value || '').trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
    const dmy = text.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
    return dmy ? `${dmy[3]}-${dmy[2].padStart(2, '0')}-${dmy[1].padStart(2, '0')}` : '';
}

function showTakziahPaymentDate(memberId, eventId) {
    const member = (takziahState.members || []).find(item => String(item.id) === String(memberId));
    const event = (takziahState.events || []).find(item => String(item.id) === String(eventId));
    if (!member || !event) return;

    const amount = Number(member.payments?.[eventId]) || 0;
    const rawDate = member.paymentDates?.[eventId];
    const paymentDate = amount > 0
        ? (formatTakziahDateText(rawDate) || String(rawDate || 'Tanggal belum tercatat'))
        : 'Belum ada pembayaran';
    showInAppDialog({
        title: 'Tanggal Pembayaran Iuran',
        message: `${member.name} • ${event.label} • ${formatRupiahCompactNoSpace(amount)} • ${paymentDate}`,
        confirmText: 'Tutup',
        cancelText: 'Tutup',
        singleAction: true
    });
}

function showTakziahPaymentActions({ member, event, amount, date }) {
    return new Promise(resolve => {
        let modal = document.getElementById('takziah-payment-action-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'takziah-payment-action-modal';
            document.body.appendChild(modal);
        }
        modal.className = 'fixed inset-0 z-[80] bg-slate-950/65 backdrop-blur-sm hidden items-center justify-center p-4';
        modal.innerHTML = `
            <div class="bg-white rounded-3xl shadow-2xl max-w-md w-full p-5 space-y-4">
                <div>
                    <h3 class="font-display font-extrabold text-base text-slate-900">Kelola Pembayaran Iuran</h3>
                    <p class="mt-2 text-xs leading-relaxed text-slate-600">${escapeHtml(member.name)} — ${escapeHtml(event?.label || 'Iuran Takziah')} (${escapeHtml(formatTakziahEventDate(event?.date))})<br>Nominal: <strong>${formatRupiahCompactNoSpace(amount)}</strong></p>
                </div>
                <div>
                    <label for="takziah-payment-action-date" class="mb-1 block text-xs font-bold text-slate-700">Tanggal Pembayaran</label>
                    <input type="date" id="takziah-payment-action-date" value="${escapeHtml(date)}" class="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold outline-none focus:border-emerald-500">
                </div>
                <div class="flex flex-wrap items-center justify-end gap-2 pt-1">
                    <button type="button" data-payment-action="cancel" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs">Batal</button>
                    <button type="button" data-payment-action="delete" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs">Hapus</button>
                    <button type="button" data-payment-action="update" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md">Ubah</button>
                </div>
            </div>
        `;
        modal.classList.remove('hidden');
        modal.classList.add('flex');

        const finish = result => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            resolve(result);
        };
        modal.querySelector('[data-payment-action="cancel"]').onclick = () => finish(null);
        modal.querySelector('[data-payment-action="delete"]').onclick = () => finish({ action: 'delete' });
        modal.querySelector('[data-payment-action="update"]').onclick = () => finish({
            action: 'update',
            date: modal.querySelector('#takziah-payment-action-date').value
        });
    });
}

async function toggleTakziahPayment(memberId, eventId) {
    if (currentRole !== 'admin') return;
    const member = takziahState.members.find(m => m.id === memberId);
    if (!member) return;
    if (!member.payments) member.payments = {};
    if (!member.paymentDates) member.paymentDates = {};

    const currentVal = Number(member.payments[eventId] || 0);
    if (currentVal <= 0) {
        showToast('Input pembayaran hanya melalui kolom Input Pembayaran Iuran Takziah di atas.', 'info');
        return;
    }

    const evObj = (takziahState.events || []).find(ev => ev.id === eventId);
    const evLabel = evObj ? `${evObj.label} (${evObj.date})` : 'iuran musibah ini';
    const defaultDate = normalizeTakziahPaymentDate(member.paymentDates[eventId])
        || normalizeTakziahPaymentDate(evObj?.date)
        || new Date().toISOString().slice(0, 10);
    const action = await showTakziahPaymentActions({ member, event: evObj, amount: currentVal, date: defaultDate });
    if (!action) return;

    if (action.action === 'update') {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(action.date || '')) {
            showToast('Pilih tanggal pembayaran yang valid.', 'error');
            return;
        }
        const relatedTransactions = (takziahState.paymentTransactions || []).filter(tx => tx.memberId === memberId && (tx.eventIds || []).includes(eventId));
        if (!Array.isArray(takziahState.paymentTransactions)) takziahState.paymentTransactions = [];
        if (relatedTransactions.length === 0) {
            const transaction = {
                id: `tp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                memberId,
                eventIds: [eventId],
                amount: currentVal,
                date: action.date
            };
            takziahState.paymentTransactions.push(transaction);
            member.paymentDates[eventId] = action.date;
            if (typeof syncTakziahPaymentsToJournal === 'function') {
                syncTakziahPaymentsToJournal([
                    { legacyMemberId: memberId, legacyEventIds: [eventId] },
                    { transaction, member, events: evObj ? [evObj] : [], createIfMissing: true }
                ]);
            }
        } else {
            const legacyEventIds = new Set();
            const changes = [];
            relatedTransactions.forEach(transaction => {
                transaction.date = action.date;
                transaction.eventIds.forEach(id => {
                    member.paymentDates[id] = action.date;
                    legacyEventIds.add(id);
                });
                changes.push({
                    transaction,
                    member,
                    events: takziahState.events.filter(ev => transaction.eventIds.includes(ev.id)),
                    createIfMissing: true
                });
            });
            changes.unshift({ legacyMemberId: memberId, legacyEventIds: Array.from(legacyEventIds) });
            if (typeof syncTakziahPaymentsToJournal === 'function') syncTakziahPaymentsToJournal(changes);
        }

        saveTakziahState();
        renderTakziahView();
        showToast(`Tanggal pembayaran ${member.name} berhasil diperbarui dan disinkronkan ke Jurnal Kas.`, 'success');
        return;
    }

    if (!await confirmAdminPinForDeletion('membatalkan pembayaran Iuran Takziah')) return;

    const prevScrollLeft = document.getElementById('takziah-bottom-table-scroll')?.scrollLeft || 0;
    member.payments[eventId] = 0;
    delete member.paymentDates[eventId];

    const relatedTransactions = (takziahState.paymentTransactions || []).filter(tx => tx.memberId === memberId && (tx.eventIds || []).includes(eventId));
    const journalChanges = relatedTransactions.map(transaction => {
        transaction.eventIds = transaction.eventIds.filter(id => id !== eventId);
        transaction.amount = transaction.eventIds.reduce((sum, id) => sum + Number(member.payments[id] || 0), 0);
        return { transaction, member, events: takziahState.events.filter(ev => transaction.eventIds.includes(ev.id)), remove: transaction.eventIds.length === 0 };
    });
    takziahState.paymentTransactions = (takziahState.paymentTransactions || []).filter(tx => (tx.eventIds || []).length > 0);
    journalChanges.push({ legacyMemberId: memberId, legacyEventIds: [eventId] });
    if (typeof syncTakziahPaymentsToJournal === 'function') syncTakziahPaymentsToJournal(journalChanges);
    saveTakziahState();
    renderTakziahView();

    const newBottomWrap = document.getElementById('takziah-bottom-table-scroll');
    const newTopBar = document.getElementById('takziah-top-scroll-bar');
    if (newBottomWrap) newBottomWrap.scrollLeft = prevScrollLeft;
    if (newTopBar) newTopBar.scrollLeft = prevScrollLeft;
    showToast(`Pembayaran ${member.name} pada ${evLabel} dihapus dan jurnal terkait diperbarui.`, 'info');
}

function handleAddTakziahMember(e) {
    e.preventDefault();
    if (currentRole !== 'admin') return;
    const input = document.getElementById('takziah-new-member-name');
    const name = input ? input.value.trim() : '';
    if (!name) return;

    const payments = {};
    takziahState.events.forEach(ev => { payments[ev.id] = 0; });

    takziahState.members.push({
        id: 'm-' + Date.now(),
        name,
        payments
    });

    if (input) input.value = '';
    saveTakziahState();
    renderTakziahView();
    showToast(`Anggota "${name}" ditambahkan ke daftar Takziah.`, 'success');
}

async function editTakziahMember(memberId) {
    if (currentRole !== 'admin') return;
    const member = takziahState.members.find(m => m.id === memberId);
    if (!member) return;
    const newName = await showInAppDialog({
        title: 'Ubah Nama Anggota',
        message: 'Masukkan nama lengkap anggota iuran takziah:',
        inputDefault: member.name,
        confirmText: 'Simpan'
    });
    if (newName && newName.trim()) {
        member.name = newName.trim();
        if (typeof syncTakziahPaymentsToJournal === 'function') {
            syncTakziahPaymentsToJournal((takziahState.paymentTransactions || []).filter(tx => tx.memberId === memberId).map(transaction => ({
                transaction, member, events: takziahState.events.filter(ev => transaction.eventIds.includes(ev.id))
            })));
        }
        saveTakziahState();
        renderTakziahView();
        showToast('Nama anggota diperbarui.', 'success');
    }
}

async function deleteTakziahMember(memberId) {
    if (currentRole !== 'admin') return;
    const member = takziahState.members.find(m => m.id === memberId);
    if (!member) return;
    const ok = await showInAppDialog({
        title: 'Hapus Anggota Takziah',
        message: `Hapus "${member.name}" dari daftar Iuran Takziah?`,
        confirmText: 'Hapus'
    });
    if (!ok) return;
    if (!await confirmAdminPinForDeletion('menghapus anggota Iuran Takziah')) return;
    if (typeof syncTakziahPaymentsToJournal === 'function') {
        syncTakziahPaymentsToJournal([
            ...(takziahState.paymentTransactions || []).filter(tx => tx.memberId === memberId).map(transaction => ({ transaction, remove: true })),
            { legacyMemberId: memberId, legacyEventIds: (takziahState.events || []).map(ev => ev.id) }
        ]);
    }
    takziahState.paymentTransactions = (takziahState.paymentTransactions || []).filter(tx => tx.memberId !== memberId);
    takziahState.members = takziahState.members.filter(m => m.id !== memberId);
    saveTakziahState();
    renderTakziahView();
    showToast('Anggota dihapus.', 'info');
}

function handleAddTakziahEvent(e) {
    e.preventDefault();
    if (currentRole !== 'admin') return;
    const input = document.getElementById('takziah-new-event-date');
    const eventText = input ? input.value.trim() : '';
    if (!eventText) {
        showToast('Keterangan musibah tidak boleh kosong.', 'error');
        input?.focus();
        return;
    }

    const nextNum = takziahState.events.length + 1;
    const newId = 'ev-' + Date.now();
    takziahState.events.push({
        id: newId,
        label: `Iuran Musibah #${nextNum}`,
        date: eventText
    });

    takziahState.members.forEach(m => {
        if (!m.payments) m.payments = {};
        m.payments[newId] = 0;
    });

    if (input) input.value = '';
    saveTakziahState();
    renderTakziahView();
    showToast(`Kolom Iuran Musibah #${nextNum} (${eventText}) ditambahkan.`, 'success');
}

async function editTakziahEvent(eventId) {
    if (currentRole !== 'admin') return;
    const ev = takziahState.events.find(x => x.id === eventId);
    if (!ev) return;
    const newLabel = await showInAppDialog({
        title: 'Ubah Label Kolom Musibah',
        message: 'Contoh: Iuran Musibah #1',
        inputDefault: ev.label,
        confirmText: 'Simpan'
    });
    if (!newLabel || !newLabel.trim()) return;

    ev.label = newLabel.trim();
    if (typeof syncTakziahPaymentsToJournal === 'function') {
        syncTakziahPaymentsToJournal((takziahState.paymentTransactions || []).filter(tx => (tx.eventIds || []).includes(eventId)).map(transaction => ({
            transaction, member: takziahState.members.find(m => m.id === transaction.memberId),
            events: takziahState.events.filter(item => transaction.eventIds.includes(item.id))
        })));
    }
    saveTakziahState();
    renderTakziahView();
    showToast('Label musibah diperbarui.', 'success');
}

async function deleteTakziahEvent(eventId) {
    if (currentRole !== 'admin' || takziahState.events.length <= 1) return;
    const ev = takziahState.events.find(x => x.id === eventId);
    if (!ev) return;
    const ok = await showInAppDialog({
        title: 'Hapus Kolom Musibah',
        message: `Hapus kolom "${ev.label} (${formatTakziahEventDate(ev.date)})"?`,
        confirmText: 'Hapus'
    });
    if (!ok) return;
    if (!await confirmAdminPinForDeletion('menghapus kolom musibah')) return;

    const transactionChanges = [];
    (takziahState.paymentTransactions || []).filter(tx => (tx.eventIds || []).includes(eventId)).forEach(transaction => {
        const member = takziahState.members.find(m => m.id === transaction.memberId);
        transaction.eventIds = transaction.eventIds.filter(id => id !== eventId);
        transaction.amount = member ? transaction.eventIds.reduce((sum, id) => sum + Number(member.payments?.[id] || 0), 0) : 0;
        transactionChanges.push({ transaction, member, events: takziahState.events.filter(item => transaction.eventIds.includes(item.id)), remove: !member || !transaction.eventIds.length });
    });
    takziahState.paymentTransactions = (takziahState.paymentTransactions || []).filter(tx => (tx.eventIds || []).length > 0);
    transactionChanges.push({ legacyEventIds: [eventId] });
    if (typeof syncTakziahPaymentsToJournal === 'function') syncTakziahPaymentsToJournal(transactionChanges);
    takziahState.events = takziahState.events.filter(x => x.id !== eventId);
    takziahState.events.forEach((item, idx) => {
        if (/^Iuran Musibah #\d+$/i.test(item.label)) {
            item.label = `Iuran Musibah #${idx + 1}`;
        }
    });
    takziahState.members.forEach(m => {
        if (m.payments) delete m.payments[eventId];
        if (m.paymentDates) delete m.paymentDates[eventId];
    });

    saveTakziahState();
    renderTakziahView();
    showToast('Kolom musibah dihapus.', 'info');
}

function updateTakziahNominal() {
    if (currentRole !== 'admin') return;
    const input = document.getElementById('takziah-nominal-input');
    const val = parseIndoNumber(input ? input.value : 0);
    if (val <= 0) {
        showToast('Tarif iuran harus lebih dari Rp0.', 'error');
        return;
    }
    const oldNominal = takziahState.nominalPerMusibah;
    takziahState.nominalPerMusibah = val;
    takziahState.members.forEach(m => {
        if (!m.payments) return;
        Object.keys(m.payments).forEach(evId => {
            if (m.payments[evId] === oldNominal) {
                m.payments[evId] = val;
            }
        });
    });
    const journalChanges = (takziahState.paymentTransactions || []).map(transaction => {
        const member = takziahState.members.find(m => m.id === transaction.memberId);
        if (member) transaction.amount = transaction.eventIds.reduce((sum, id) => sum + Number(member.payments?.[id] || 0), 0);
        return { transaction, member, events: takziahState.events.filter(ev => transaction.eventIds.includes(ev.id)) };
    });
    if (typeof syncTakziahPaymentsToJournal === 'function') syncTakziahPaymentsToJournal(journalChanges);
    saveTakziahState();
    renderTakziahView();
    showToast(`Tarif iuran diperbarui menjadi ${formatRupiahCompactNoSpace(val)}.`, 'success');
}

function copyTakziahWaSummary() {
    const nominal = Number(takziahState.nominalPerMusibah) || 10000;
    const events = takziahState.events || [];
    const totalWajib = events.length * nominal;
    let totalBayarAll = 0;
    let totalTunggakanAll = 0;

    const lines = [
        `*REKAP IURAN TAKZIAH - ${appSettings.orgName.toUpperCase()}*`,
        `Tarif: ${formatRupiahCompactNoSpace(nominal)} / musibah (${events.map(e => `${e.label} ${e.date}`).join(', ')})`,
        "======================================"
    ];

    getTakziahMembersSortedByName().forEach((m, idx) => {
        const bayar = events.reduce((acc, ev) => acc + Number((m.payments && m.payments[ev.id]) || 0), 0);
        const tunggakan = Math.max(0, totalWajib - bayar);
        const ket = getTakziahKeteranganAndCount(tunggakan, nominal).text;
        totalBayarAll += bayar;
        totalTunggakanAll += tunggakan;
        lines.push(`${idx + 1}. ${m.name} | Bayar: ${formatRupiahCompactNoSpace(bayar)} | Tunggakan: ${formatRupiahCompactNoSpace(tunggakan)} (${ket})`);
    });

    lines.push("======================================");
    lines.push(`*Total Terkumpul:* ${formatRupiahCompactNoSpace(totalBayarAll)}`);
    lines.push(`*Total Tunggakan:* ${formatRupiahCompactNoSpace(totalTunggakanAll)}`);

    copyTextFallback(lines.join('\n'), 'Rekapan Iuran Takziah berhasil disalin!');
}

function exportTakziahCSV() {
    const nominal = Number(takziahState.nominalPerMusibah) || 10000;
    const events = takziahState.events || [];
    const totalWajib = events.length * nominal;

    const headers = ['No', 'Nama Anggota', ...events.map(e => `"${e.label} (${e.date})"`), 'Total Bayar', 'Tunggakan', 'Keterangan'];
    const rows = [headers.join(',')];

    getTakziahMembersSortedByName().forEach((m, idx) => {
        const evVals = events.map(ev => Number((m.payments && m.payments[ev.id]) || 0));
        const bayar = evVals.reduce((a, b) => a + b, 0);
        const tunggakan = Math.max(0, totalWajib - bayar);
        const ket = getTakziahKeteranganAndCount(tunggakan, nominal).text;
        rows.push([idx + 1, `"${m.name}"`, ...evVals, bayar, tunggakan, `"${ket}"`].join(','));
    });

    const blob = new Blob(['\uFEFF' + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'Rekap_Iuran_Takziah_INFAQMU.csv';
    a.click();
}

function printTakziahReport() {
    const nominal = Number(takziahState.nominalPerMusibah) || 10000;
    const events = takziahState.events || [];
    const members = getTakziahMembersSortedByName();
    const totalDuePerMember = events.length * nominal;
    const eventTotals = Array(events.length).fill(0);
    let grandTotalPaid = 0;
    let grandTotalDue = 0;

    const rowsHtml = members.map((member, memberIndex) => {
        const displayEvents = [...events].sort((eventA, eventB) => {
            const amountA = Number(member.payments?.[eventA.id]) || 0;
            const amountB = Number(member.payments?.[eventB.id]) || 0;
            const paidA = amountA > 0;
            const paidB = amountB > 0;
            if (paidA !== paidB) return paidA ? -1 : 1;
            if (paidA && paidB) {
                const dateA = normalizeTakziahPaymentDate(member.paymentDates?.[eventA.id]);
                const dateB = normalizeTakziahPaymentDate(member.paymentDates?.[eventB.id]);
                if (dateA && dateB && dateA !== dateB) return dateA.localeCompare(dateB);
                if (dateA && !dateB) return -1;
                if (!dateA && dateB) return 1;
            }
            return events.indexOf(eventA) - events.indexOf(eventB);
        });

        const paidTotal = events.reduce((sum, event) => sum + (Number(member.payments?.[event.id]) || 0), 0);
        const remaining = Math.max(0, totalDuePerMember - paidTotal);
        const paymentCells = displayEvents.map((event, eventIndex) => {
            const amount = Number(member.payments?.[event.id]) || 0;
            eventTotals[eventIndex] += amount;
            const rawDate = member.paymentDates?.[event.id];
            const dateText = amount > 0 && rawDate ? `<small>${escapeHtml(rawDate.includes('-') ? formatDateIndo(rawDate) : rawDate)}</small>` : '';
            return `<td class="amount">${formatRupiahCompactNoSpace(amount)}${dateText}</td>`;
        }).join('');

        grandTotalPaid += paidTotal;
        grandTotalDue += remaining;
        const status = getTakziahKeteranganAndCount(remaining, nominal).text;
        return `<tr><td>${memberIndex + 1}</td><td class="member">${escapeHtml(member.name)}</td>${paymentCells}<td class="amount total">${formatRupiahCompactNoSpace(paidTotal)}</td><td class="amount">${formatRupiahCompactNoSpace(remaining)}</td><td>${escapeHtml(status)}</td></tr>`;
    }).join('');

    const headers = events.map(event => `<th>${escapeHtml(event.label)}</th>`).join('');
    const eventTotalsHtml = eventTotals.map(total => `<td class="amount total">${formatRupiahCompactNoSpace(total)}</td>`).join('');
    const printedAt = new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date());
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
        showToast('Jendela cetak diblokir browser. Izinkan pop-up untuk membuat PDF laporan.', 'error');
        return;
    }

    printWindow.document.open();
    printWindow.document.write(`<!doctype html>
        <html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
        <title>Laporan Iuran Takziah INFAQMU</title>
        <style>
            @page { size: A3 landscape; margin: 10mm; }
            * { box-sizing: border-box; }
            body { margin: 0; color: #0f172a; font: 10px Arial, sans-serif; }
            h1 { margin: 0 0 4px; font-size: 20px; }
            .meta { margin: 0 0 12px; color: #475569; font-size: 11px; }
            table { width: 100%; border-collapse: collapse; table-layout: auto; }
            th, td { border: 1px solid #334155; padding: 5px 4px; vertical-align: middle; }
            thead { display: table-header-group; }
            th { background: #fde9c9; text-align: center; font-weight: 700; }
            td { text-align: center; }
            td.member { min-width: 130px; text-align: left; font-weight: 700; }
            td.amount { white-space: nowrap; text-align: right; }
            td.total { font-weight: 700; }
            small { display: block; margin-top: 2px; color: #475569; font-size: 8px; }
            tfoot td { background: #f1f5f9; font-weight: 700; }
            tr { break-inside: avoid; }
            @media screen { body { padding: 20px; } .toolbar { margin-bottom: 12px; } .toolbar button { padding: 8px 14px; } }
            @media print { .toolbar { display: none; } }
        </style></head><body>
        <div class="toolbar"><button onclick="window.print()">Cetak / Simpan sebagai PDF</button></div>
        <h1>Laporan Iuran Takziah Anggota</h1>
        <p class="meta">INFAQMU • Iuran per musibah: ${formatRupiahCompactNoSpace(nominal)} • ${members.length} anggota • ${events.length} kejadian musibah • Dicetak ${printedAt}</p>
        <table><thead><tr><th>No</th><th>Nama Anggota</th>${headers}<th>Total Bayar</th><th>Tunggakan</th><th>Keterangan</th></tr></thead>
        <tbody>${rowsHtml || `<tr><td colspan="${events.length + 5}">Belum ada data anggota.</td></tr>`}</tbody>
        <tfoot><tr><td colspan="2">Total</td>${eventTotalsHtml}<td class="amount">${formatRupiahCompactNoSpace(grandTotalPaid)}</td><td class="amount">${formatRupiahCompactNoSpace(grandTotalDue)}</td><td></td></tr></tfoot></table>
        </body></html>`);
    printWindow.document.close();
    printWindow.focus();
    printWindow.onafterprint = () => printWindow.close();
    printWindow.setTimeout(() => printWindow.print(), 300);
}
