// =====================================================================
// MODUL REKAP LAPORAN WHATSAPP & FORM BULANAN (js/wa-report.js)
// =====================================================================

function setupStickyWaPeriodHeader() {
    const cardEl = document.getElementById('wa-period-selector-card');
    const monthEl = document.getElementById('wa-input-month');
    const targetEl = cardEl || monthEl?.closest('.grid');
    if (!targetEl) return;
    const mainHeader = document.querySelector('#main-app header');
    const updateStickyOffset = () => {
        const headerHeight = mainHeader ? mainHeader.getBoundingClientRect().height : 56;
        targetEl.style.top = `${Math.ceil(headerHeight + 12)}px`;
    };

    targetEl.classList.add(
        'sticky',
        'z-20',
        'bg-white/95',
        'backdrop-blur-md',
        'shadow-xs'
    );
    updateStickyOffset();

    const waView = document.getElementById('wa-view');
    if (waView) {
        let el = targetEl.parentElement;
        while (el && el !== waView.parentElement) {
            if (getComputedStyle(el).overflow === 'hidden' || getComputedStyle(el).overflowY === 'hidden') {
                el.style.overflow = 'visible';
            }
            el = el.parentElement;
        }
    }

    if (targetEl.dataset.stickyApplied === 'true') return;
    targetEl.dataset.stickyApplied = 'true';
    window.addEventListener('resize', updateStickyOffset, { passive: true });
    if (mainHeader && 'ResizeObserver' in window) {
        const headerObserver = new ResizeObserver(updateStickyOffset);
        headerObserver.observe(mainHeader);
    }
}

function toggleWaFormEditMode(enableEdit) {
    if (currentRole !== 'admin') return;
    isWaFormEditable = enableEdit;

    const box = document.getElementById('wa-admin-editor-box');
    const statusBadge = document.getElementById('wa-lock-status-badge');
    const btnEdit = document.getElementById('btn-toggle-wa-edit');
    const btnCancel = document.getElementById('btn-cancel-wa-edit');
    const btnPublish = document.getElementById('btn-publish-wa-to-feed');

    if (enableEdit) {
        waEditSnapshot = JSON.parse(JSON.stringify(waFormState));
        box.classList.remove('wa-form-locked');
        statusBadge.innerHTML = '<span class="text-amber-700">Mode Edit Aktif</span>';
        btnEdit.classList.add('hidden');
        btnCancel.classList.remove('hidden');
        btnPublish.disabled = false;
    } else {
        box.classList.add('wa-form-locked');
        statusBadge.innerHTML = '<span>Terkunci (Mode Baca)</span>';
        btnEdit.classList.remove('hidden');
        btnCancel.classList.add('hidden');
        btnPublish.disabled = true;
    }

    document.getElementById('btn-add-wa-income').disabled = !enableEdit;
    document.getElementById('btn-add-wa-expense').disabled = !enableEdit;
    const addRecipientButton = document.getElementById('btn-add-wa-recipient');
    if (addRecipientButton) addRecipientButton.disabled = !enableEdit;
    const openReferenceButton = document.getElementById('btn-open-wa-recipient-reference');
    if (openReferenceButton) openReferenceButton.disabled = !enableEdit;
    const referenceInput = document.getElementById('wa-recipient-reference-input');
    if (referenceInput) referenceInput.disabled = !enableEdit;
    const addReferenceButton = document.getElementById('btn-add-wa-recipient-reference');
    if (addReferenceButton) addReferenceButton.disabled = !enableEdit;
    document.getElementById('wa-prev-label').disabled = !enableEdit;
    document.getElementById('wa-prev-amount').disabled = !enableEdit;
    document.getElementById('wa-expense-group-title').disabled = !enableEdit;
    const notesEl = document.getElementById('wa-notes');
    if (notesEl) notesEl.disabled = !enableEdit;
    if (!enableEdit) closeWaRecipientReferenceForm();

    renderWaIncomeRows();
    renderWaExpenseRows();
    renderWaRecipientRows();
    renderWaRecipientReferenceRows();
    updateWaLivePreview();
    syncTopKpiCardsRealtime();
}

function cancelWaFormEdit() {
    if (waEditSnapshot) {
        waFormState = JSON.parse(JSON.stringify(waEditSnapshot));
        initWaEditorFromState();
    }
    toggleWaFormEditMode(false);
}

function renderPublishedMonthsBar() {
    const bar = document.getElementById('wa-published-months-bar');
    const keys = getWaReportMonthKeys().sort().reverse();
    if (keys.length === 0) {
        bar.innerHTML = '';
        return;
    }
    bar.innerHTML = keys.map(k => {
        const [y, m] = k.split('-');
        const label = `${MONTH_NAMES[parseInt(m, 10) - 1]} ${y}`;
        const active = waFormState.year === y && waFormState.month === m;
        return `
            <button type="button" onclick="selectPublishedMonthPill('${y}', '${m}')" class="px-3 py-1 rounded-full text-[11px] font-bold shrink-0 ${active ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-600'}">
                ${label}
            </button>
        `;
    }).join('');
}

function selectPublishedMonthPill(year, month) {
    const topMonthEl = document.getElementById('filter-month');
    const topYearEl = document.getElementById('filter-year');
    if (topMonthEl) topMonthEl.value = month;
    if (topYearEl) topYearEl.value = year;

    loadWaReportForPeriod(year, month, true);
    renderPublishedMonthsBar();
    refreshDashboard();
}

function loadWaReportForPeriod(year, month, syncTopFilter = false) {
    const key = `${year}-${month}`;
    const prevInfo = getPreviousMonthInfo(year, month);
    const ledger = computeMonthlyLedgerBreakdown(false);
    const hasEarlierPeriod = ledger.sortedKeys.some(k => k < key);
    const autoCarryBalance = getEndingBalanceBeforePeriod(year, month);

    if (waReportsStore[key]) {
        waFormState = JSON.parse(JSON.stringify(waReportsStore[key]));
        waFormState.recipients = uniqueWaRecipientNames(waFormState.recipients);
        if (typeof waFormState.isDisbursementCompleted !== 'boolean') {
            const existingExp = (waFormState.expenses || []).reduce(
                (sum, item) => sum + Math.round((Number(item.qty) || 0) * parseIndoNumber(item.price)),
                0
            );
            waFormState.isDisbursementCompleted = existingExp > 0;
        }
        if (hasEarlierPeriod) {
            waFormState.prevLabel = `Sisa saldo bulan ${prevInfo.prevMonthName}`;
            waFormState.prevAmount = autoCarryBalance;
        }
    } else {
        waFormState = {
            month,
            year,
            incomes: [{ name: 'Kaleng Infaqmu', breakdown: '0' }],
            prevLabel: `Sisa saldo bulan ${prevInfo.prevMonthName}`,
            prevAmount: autoCarryBalance,
            expenseGroupTitle: 'Belanja sembako',
            isDisbursementCompleted: false,
            notes: '',
            recipients: [],
            expenses: [{ name: 'Beras', qty: 1, unit: 'sak', price: 0 }]
        };
    }

    if (syncTopFilter) {
        const topMonthEl = document.getElementById('filter-month');
        const topYearEl = document.getElementById('filter-year');
        if (topMonthEl && topMonthEl.value !== 'all' && topMonthEl.value !== month) {
            topMonthEl.value = month;
        }
        if (topYearEl && topYearEl.value !== year) {
            topYearEl.value = year;
        }
    }

    initWaEditorFromState();
    toggleWaFormEditMode(false);
}

function onWaPeriodSelectChange() {
    const m = document.getElementById('wa-input-month').value;
    const y = document.getElementById('wa-input-year').value || '2026';

    const topMonthEl = document.getElementById('filter-month');
    const topYearEl = document.getElementById('filter-year');
    if (topMonthEl) topMonthEl.value = m;
    if (topYearEl) topYearEl.value = y;

    loadWaReportForPeriod(y, m, true);
    renderPublishedMonthsBar();
    refreshDashboard();
}

function loadOctoberSampleTemplate() {
    waFormState = getDefaultWaReports()['2026-10'];
    const topMonthEl = document.getElementById('filter-month');
    const topYearEl = document.getElementById('filter-year');
    if (topMonthEl) topMonthEl.value = '10';
    if (topYearEl) topYearEl.value = '2026';

    initWaEditorFromState();
    toggleWaFormEditMode(false);
    refreshDashboard();
    showToast('Contoh laporan Oktober 2026 dimuat.', 'info');
}

function initWaEditorFromState() {
    waFormState.recipients = uniqueWaRecipientNames(waFormState.recipients)
        .map((name, originalIndex) => ({ name, originalIndex, priority: Boolean(name) && isWaRecipientPrioritized(name) }))
        .sort((a, b) => Number(b.priority) - Number(a.priority) || a.originalIndex - b.originalIndex)
        .map(item => item.name);
    document.getElementById('wa-input-month').value = waFormState.month;
    document.getElementById('wa-input-year').value = waFormState.year;
    document.getElementById('wa-prev-label').value = waFormState.prevLabel;
    document.getElementById('wa-prev-amount').value = formatIndoDots(waFormState.prevAmount);
    document.getElementById('wa-expense-group-title').value = waFormState.expenseGroupTitle;
    const notesEl = document.getElementById('wa-notes');
    if (notesEl) notesEl.value = waFormState.notes || '';

    renderWaIncomeRows();
    renderWaExpenseRows();
    renderWaRecipientRows();
    renderWaRecipientReferenceRows();
    updateWaLivePreview();
}

function renderWaIncomeRows() {
    const container = document.getElementById('wa-income-rows-container');
    const disAttr = isWaFormEditable ? '' : 'disabled';

    container.innerHTML = waFormState.incomes.map((item, idx) => {
        const formattedBreakdown = formatBreakdownExpression(item.breakdown);
        const { total } = parseSumExpression(formattedBreakdown);
        return `
            <div class="p-2.5 rounded-xl bg-white border border-emerald-200 space-y-1.5">
                <div class="flex items-center gap-1.5">
                    <input type="text" ${disAttr} value="${escapeHtml(item.name)}" oninput="updateWaIncomeField(${idx}, 'name', this.value)" class="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold outline-none">
                    ${isWaFormEditable && waFormState.incomes.length > 1 ? `<button type="button" onclick="removeWaIncomeRow(${idx})" class="px-2 py-1 text-xs font-bold text-rose-600">Hapus</button>` : ''}
                </div>
                <input type="text" ${disAttr} inputmode="tel" value="${escapeHtml(formattedBreakdown)}" oninput="handleWaIncomeBreakdownInput(${idx}, this)" placeholder="Contoh: 686.500 + 807.500" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 font-mono text-xs font-bold text-emerald-900 outline-none">
                <div id="wa-inc-subtotal-${idx}" class="text-[10px] font-bold text-emerald-700 text-right">Subtotal Pos: Rp ${formatIndoDots(total)},-</div>
            </div>
        `;
    }).join('');
}

function handleWaIncomeBreakdownInput(idx, inputEl) {
    if (!waFormState.incomes[idx]) return;
    const formatted = formatBreakdownExpression(inputEl.value);
    inputEl.value = formatted;
    waFormState.incomes[idx].breakdown = formatted;

    const { total } = parseSumExpression(formatted);
    const subEl = document.getElementById(`wa-inc-subtotal-${idx}`);
    if (subEl) {
        subEl.textContent = `Subtotal Pos: Rp ${formatIndoDots(total)},-`;
    }
    updateWaLivePreview();
}

function addWaIncomeRow() {
    if (!isWaFormEditable) return;
    waFormState.incomes.push({ name: 'Donatur / Kotak Infaq', breakdown: '0' });
    renderWaIncomeRows();
    updateWaLivePreview();
}

function removeWaIncomeRow(idx) {
    if (!isWaFormEditable) return;
    waFormState.incomes.splice(idx, 1);
    renderWaIncomeRows();
    updateWaLivePreview();
}

function updateWaIncomeField(idx, field, val) {
    if (!waFormState.incomes[idx]) return;
    waFormState.incomes[idx][field] = val;
    updateWaLivePreview();
}

function renderWaExpenseRows() {
    const container = document.getElementById('wa-expense-rows-container');
    const disAttr = isWaFormEditable ? '' : 'disabled';

    container.innerHTML = waFormState.expenses.map((item, idx) => {
        const sub = (item.subtotal !== undefined && item.subtotal !== null)
            ? parseIndoNumber(item.subtotal)
            : Math.round((Number(item.qty) || 0) * parseIndoNumber(item.price));
        return `
            <div class="p-2.5 rounded-xl bg-white border border-amber-200 space-y-1.5">
                <div class="flex items-center gap-1.5">
                    <input type="text" ${disAttr} value="${escapeHtml(item.name)}" oninput="updateWaExpenseField(${idx}, 'name', this.value)" placeholder="Nama barang" class="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold outline-none">
                    ${isWaFormEditable && waFormState.expenses.length > 1 ? `<button type="button" onclick="removeWaExpenseRow(${idx})" class="px-2 py-1 text-xs font-bold text-rose-600">Hapus</button>` : ''}
                </div>
                <div class="grid grid-cols-3 gap-1.5">
                    <input type="number" ${disAttr} value="${item.qty}" oninput="updateWaExpenseField(${idx}, 'qty', this.value)" class="px-2 py-1.5 rounded-lg border border-slate-200 text-xs font-bold outline-none">
                    <input type="text" ${disAttr} value="${escapeHtml(item.unit)}" oninput="updateWaExpenseField(${idx}, 'unit', this.value)" class="px-2 py-1.5 rounded-lg border border-slate-200 text-xs outline-none">
                    <input type="text" ${disAttr} inputmode="numeric" value="${formatIndoDots(item.price)}" oninput="handleWaExpensePriceInput(${idx}, this)" onblur="formatMoneyInputOnBlur(this)" class="px-2 py-1.5 rounded-lg border border-slate-200 font-mono text-xs font-bold text-amber-950 outline-none">
                </div>
                <div id="wa-exp-subtotal-${idx}" class="text-[10px] font-bold text-amber-800 text-right">Subtotal: Rp ${formatIndoDots(sub)},-</div>
            </div>
        `;
    }).join('');

    const checkedAttr = waFormState.isDisbursementCompleted ? 'checked' : '';
    container.innerHTML += `
        <label class="mt-2 flex items-center gap-2 p-2.5 rounded-xl bg-amber-50/80 border border-amber-200 cursor-pointer select-none">
            <input type="checkbox" id="wa-disbursement-completed" ${disAttr} ${checkedAttr}
                onchange="waFormState.isDisbursementCompleted = this.checked"
                class="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500">
            <span class="text-xs font-semibold text-amber-950">
                Pengeluaran &amp; penyaluran bulan ini sudah selesai (Terbitkan berita otomatis ke Feed)
            </span>
        </label>
    `;
}

function renderWaRecipientRows() {
    const container = document.getElementById('wa-recipient-rows-container');
    if (!container) return;
    waFormState.recipients = uniqueWaRecipientNames(waFormState.recipients);
    const disAttr = isWaFormEditable ? '' : 'disabled';
    const referenceNames = getWaRecipientReferenceNames();
    if (waFormState.recipients.length === 0) {
        container.innerHTML = '<p class="rounded-xl border border-dashed border-sky-200 bg-white/70 px-3 py-3 text-center text-[10px] text-sky-700">Belum ada nama penerima yang ditambahkan.</p>';
        return;
    }
    const useColumns = waFormState.recipients.length >= 10;
    const columnCount = Math.max(2, Math.ceil(waFormState.recipients.length / 10));
    container.classList.toggle('grid', useColumns);
    container.classList.toggle('grid-cols-2', useColumns);
    container.classList.toggle('gap-1', useColumns);
    container.classList.toggle('space-y-1', !useColumns);
    if (useColumns) {
        container.style.gridTemplateColumns = `repeat(${columnCount}, minmax(0, 1fr))`;
        container.style.gridTemplateRows = 'repeat(10, minmax(0, auto))';
        container.style.gridAutoFlow = 'column';
    } else {
        container.style.removeProperty('grid-template-columns');
        container.style.removeProperty('grid-template-rows');
        container.style.removeProperty('grid-auto-flow');
    }
    container.innerHTML = waFormState.recipients.map((name, index) => {
        const currentName = String(name || '');
        const normalizedCurrentName = normalizeWaRecipientName(currentName);
        const isInReference = referenceNames.some(item => normalizeWaRecipientName(item) === normalizedCurrentName);
        const options = [
            '<option value="">Pilih nama penerima</option>',
            ...referenceNames.map(item => {
                const isCurrent = normalizeWaRecipientName(item) === normalizedCurrentName;
                const alreadySelected = waFormState.recipients.some((selectedName, selectedIndex) => selectedIndex !== index && normalizeWaRecipientName(selectedName) === normalizeWaRecipientName(item));
                return `<option value="${escapeHtml(item)}" ${isCurrent ? 'selected' : ''} ${alreadySelected && !isCurrent ? 'disabled' : ''}>${escapeHtml(item)}</option>`;
            }),
            ...(!isInReference && currentName ? [`<option value="${escapeHtml(currentName)}" selected>${escapeHtml(currentName)} (nama lama)</option>`] : [])
        ].join('');
        return `
        <div class="flex items-center ${useColumns ? 'gap-1' : 'gap-2'} rounded-xl border border-sky-100 bg-white p-1">
            <span class="${useColumns ? 'w-4 text-[9px]' : 'w-6 text-[10px]'} shrink-0 text-center font-bold text-sky-700">${index + 1}.</span>
            <select ${disAttr} onchange="updateWaRecipient(${index}, this.value)" aria-label="Pilih nama penerima bantuan ${index + 1}" class="min-w-0 flex-1 px-2 py-1 rounded-lg border border-sky-100 bg-white ${useColumns ? 'text-[10px]' : 'text-xs'} font-semibold text-slate-800 outline-none focus:border-sky-500 disabled:bg-slate-50">${options}</select>
            ${isWaFormEditable ? `<button type="button" onclick="removeWaRecipient(${index})" aria-label="Hapus penerima ${index + 1}" class="shrink-0 rounded-lg bg-rose-50 ${useColumns ? 'px-1.5 py-0.5 text-[9px]' : 'px-2.5 py-1.5 text-[10px]'} font-bold text-rose-700 hover:bg-rose-100">Hapus</button>` : ''}
        </div>
    `;
    }).join('');
}

function addWaRecipient() {
    if (!isWaFormEditable) return;
    if (getWaRecipientReferenceNames().length === 0) {
        showToast('Tambahkan nama ke Tabel Referensi Nama terlebih dahulu.', 'info');
        return;
    }
    if (!Array.isArray(waFormState.recipients)) waFormState.recipients = [];
    waFormState.recipients.push('');
    renderWaRecipientRows();
    updateWaLivePreview();
    const selects = document.querySelectorAll('#wa-recipient-rows-container select');
    selects[selects.length - 1]?.focus();
}

function removeWaRecipient(index) {
    if (!isWaFormEditable || !Array.isArray(waFormState.recipients)) return;
    waFormState.recipients.splice(index, 1);
    renderWaRecipientRows();
    updateWaLivePreview();
}

function updateWaRecipient(index, value) {
    if (!isWaFormEditable || !Array.isArray(waFormState.recipients) || index < 0 || index >= waFormState.recipients.length) return;
    const normalizedValue = normalizeWaRecipientName(value);
    const duplicate = normalizedValue && waFormState.recipients.some((name, otherIndex) => otherIndex !== index && normalizeWaRecipientName(name) === normalizedValue);
    if (duplicate) {
        showToast('Nama penerima tersebut sudah dipilih.', 'info');
        renderWaRecipientRows();
        return;
    }
    waFormState.recipients[index] = value;
    renderWaRecipientRows();
    updateWaLivePreview();
}

function normalizeWaRecipientName(name) {
    return String(name || '').trim().replace(/\s+/g, ' ').toLocaleLowerCase('id-ID');
}

function uniqueWaRecipientNames(recipients) {
    const seen = new Set();
    return (Array.isArray(recipients) ? recipients : []).map(name => String(name || '').trim()).filter(name => {
        if (!name) return true;
        const normalized = normalizeWaRecipientName(name);
        if (seen.has(normalized)) return false;
        seen.add(normalized);
        return true;
    });
}

function cleanWaRecipientNames(recipients) {
    return uniqueWaRecipientNames(recipients).filter(Boolean);
}

const WA_RECIPIENT_REFERENCE_KEY = '__recipient_names__';
const WA_RECIPIENT_PRIORITY_KEY = '__recipient_priority__';

function getWaRecipientReferenceNames() {
    const names = waReportsStore?.[WA_RECIPIENT_REFERENCE_KEY];
    if (!Array.isArray(names)) return [];
    const uniqueNames = new Map();
    names.map(name => String(name || '').trim()).filter(Boolean).forEach(name => {
        const normalized = normalizeWaRecipientName(name);
        if (!uniqueNames.has(normalized)) uniqueNames.set(normalized, name);
    });
    const prioritized = new Set((Array.isArray(waReportsStore?.[WA_RECIPIENT_PRIORITY_KEY]) ? waReportsStore[WA_RECIPIENT_PRIORITY_KEY] : []).map(normalizeWaRecipientName));
    return [...uniqueNames.values()].sort((a, b) => {
        const aPriority = prioritized.has(normalizeWaRecipientName(a));
        const bPriority = prioritized.has(normalizeWaRecipientName(b));
        if (aPriority !== bPriority) return aPriority ? -1 : 1;
        return a.localeCompare(b, 'id', { sensitivity: 'base' });
    });
}

function isWaRecipientPrioritized(name) {
    const priorities = waReportsStore?.[WA_RECIPIENT_PRIORITY_KEY];
    return Array.isArray(priorities) && priorities.some(item => normalizeWaRecipientName(item) === normalizeWaRecipientName(name));
}

function getWaReportMonthKeys() {
    return Object.keys(waReportsStore || {}).filter(key => /^\d{4}-(0[1-9]|1[0-2])$/.test(key));
}

function renderWaRecipientReferenceRows() {
    const tbody = document.getElementById('wa-recipient-reference-rows');
    if (!tbody) return;
    const names = getWaRecipientReferenceNames();
    if (!names.length) {
        tbody.innerHTML = '<tr><td colspan="4" class="px-3 py-3 text-center text-slate-400">Belum ada nama referensi.</td></tr>';
        return;
    }
    const query = (document.getElementById('wa-recipient-reference-search')?.value || '').trim().toLocaleLowerCase('id-ID');
    const visibleNames = names
        .map((name, index) => ({ name, index }))
        .filter(item => !query || item.name.toLocaleLowerCase('id-ID').includes(query));
    if (!visibleNames.length) {
        tbody.innerHTML = '<tr><td colspan="4" class="px-3 py-3 text-center text-slate-400">Nama penerima tidak ditemukan.</td></tr>';
        return;
    }
    tbody.innerHTML = visibleNames.map(({ name, index }) => `
        <tr>
            <td class="px-2.5 py-2 text-sky-800">${index + 1}</td>
            <td class="px-2.5 py-2 font-semibold text-slate-700">${escapeHtml(name)}</td>
            <td class="px-2.5 py-2 text-center"><input type="checkbox" aria-label="Prioritaskan ${escapeHtml(name)} di daftar penerima" onchange="toggleWaRecipientPriority(${index}, this.checked)" ${isWaRecipientPrioritized(name) ? 'checked' : ''} ${isWaFormEditable ? '' : 'disabled'} class="h-4 w-4 cursor-pointer accent-sky-700 disabled:cursor-not-allowed"></td>
            <td class="px-2.5 py-2 text-right"><div class="inline-flex items-center justify-end gap-1"><button type="button" onclick="editWaRecipientReference(${index})" ${isWaFormEditable ? '' : 'disabled'} class="rounded-md bg-sky-50 px-2 py-1 text-[9px] font-bold text-sky-800 hover:bg-sky-100 disabled:opacity-40">Edit</button><button type="button" onclick="removeWaRecipientReference(${index})" ${isWaFormEditable ? '' : 'disabled'} class="rounded-md bg-rose-50 px-2 py-1 text-[9px] font-bold text-rose-700 hover:bg-rose-100 disabled:opacity-40">Hapus</button></div></td>
        </tr>
    `).join('');
}

async function toggleWaRecipientPriority(index, isChecked) {
    if (currentRole !== 'admin' || !isWaFormEditable) return;
    const name = getWaRecipientReferenceNames()[index];
    if (!name) return;
    const priorities = Array.isArray(waReportsStore[WA_RECIPIENT_PRIORITY_KEY]) ? [...waReportsStore[WA_RECIPIENT_PRIORITY_KEY]] : [];
    const normalizedName = normalizeWaRecipientName(name);
    const filtered = priorities.filter(item => normalizeWaRecipientName(item) !== normalizedName);
    if (isChecked) filtered.push(name);
    waReportsStore[WA_RECIPIENT_PRIORITY_KEY] = filtered;
    await persistWaRecipientReferenceNames();
    updateWaLivePreview();
}

function openWaRecipientReferenceForm() {
    if (currentRole !== 'admin' || !isWaFormEditable) return;
    const modal = document.getElementById('wa-recipient-reference-modal');
    if (!modal) return;
    renderWaRecipientReferenceRows();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.getElementById('wa-recipient-reference-input')?.focus();
}

function closeWaRecipientReferenceForm() {
    const modal = document.getElementById('wa-recipient-reference-modal');
    modal?.classList.add('hidden');
    modal?.classList.remove('flex');
}

async function persistWaRecipientReferenceNames() {
    const sortedNames = getWaRecipientReferenceNames();
    waReportsStore[WA_RECIPIENT_REFERENCE_KEY] = sortedNames;
    const validNames = new Set(sortedNames.map(normalizeWaRecipientName));
    waReportsStore[WA_RECIPIENT_PRIORITY_KEY] = (Array.isArray(waReportsStore[WA_RECIPIENT_PRIORITY_KEY]) ? waReportsStore[WA_RECIPIENT_PRIORITY_KEY] : [])
        .filter(name => validNames.has(normalizeWaRecipientName(name)));
    saveLocalCache();
    renderWaRecipientReferenceRows();
    renderWaRecipientRows();
    if (sbCredentials?.url && sbCredentials?.key) {
        try {
            await saveSharedAppState('wa_reports_data', waReportsStore);
            showToast('Tabel referensi penerima berhasil disimpan ke Cloud.', 'success');
        } catch (error) {
            showToast(`Referensi tersimpan di perangkat ini, tetapi gagal disimpan ke Cloud: ${error.message}`, 'error');
        }
    } else {
        showToast('Referensi tersimpan di perangkat ini. Cloud belum terhubung.', 'info');
    }
}

async function addWaRecipientReference() {
    if (currentRole !== 'admin' || !isWaFormEditable) return;
    const input = document.getElementById('wa-recipient-reference-input');
    const name = input?.value.trim() || '';
    if (!name) {
        showToast('Isi nama penerima terlebih dahulu.', 'info');
        input?.focus();
        return;
    }
    const names = getWaRecipientReferenceNames();
    if (names.some(item => normalizeWaRecipientName(item) === normalizeWaRecipientName(name))) {
        showToast('Nama tersebut sudah ada di tabel referensi.', 'info');
        return;
    }
    names.push(name);
    waReportsStore[WA_RECIPIENT_REFERENCE_KEY] = names;
    if (input) input.value = '';
    await persistWaRecipientReferenceNames();
}

async function editWaRecipientReference(index) {
    if (currentRole !== 'admin' || !isWaFormEditable) return;
    const names = getWaRecipientReferenceNames();
    if (!Number.isInteger(index) || index < 0 || index >= names.length) return;

    const oldName = names[index];
    const enteredName = await showInAppDialog({
        title: 'Edit Nama Penerima',
        message: 'Ubah nama pada tabel referensi penerima.',
        inputDefault: oldName,
        confirmText: 'Simpan',
        cancelText: 'Batal'
    });
    if (enteredName === null || enteredName === false) return;

    const newName = String(enteredName).trim().replace(/\s+/g, ' ');
    if (!newName) {
        showToast('Nama penerima tidak boleh kosong.', 'info');
        return;
    }
    const normalizedNewName = normalizeWaRecipientName(newName);
    if (names.some((name, nameIndex) => nameIndex !== index && normalizeWaRecipientName(name) === normalizedNewName)) {
        showToast('Nama tersebut sudah ada di tabel referensi.', 'info');
        return;
    }

    const normalizedOldName = normalizeWaRecipientName(oldName);
    names[index] = newName;
    waReportsStore[WA_RECIPIENT_REFERENCE_KEY] = names;
    waReportsStore[WA_RECIPIENT_PRIORITY_KEY] = (Array.isArray(waReportsStore[WA_RECIPIENT_PRIORITY_KEY]) ? waReportsStore[WA_RECIPIENT_PRIORITY_KEY] : [])
        .map(name => normalizeWaRecipientName(name) === normalizedOldName ? newName : name);
    waFormState.recipients = cleanWaRecipientNames((waFormState.recipients || []).map(name =>
        normalizeWaRecipientName(name) === normalizedOldName ? newName : name
    ));

    await persistWaRecipientReferenceNames();
    updateWaLivePreview();
}

async function removeWaRecipientReference(index) {
    if (currentRole !== 'admin' || !isWaFormEditable) return;
    const names = getWaRecipientReferenceNames();
    if (!Number.isInteger(index) || index < 0 || index >= names.length) return;
    names.splice(index, 1);
    waReportsStore[WA_RECIPIENT_REFERENCE_KEY] = names;
    await persistWaRecipientReferenceNames();
}

function handleWaExpensePriceInput(idx, inputEl) {
    if (!waFormState.expenses[idx]) return;
    const rawDigits = String(inputEl.value).replace(/\D/g, '');
    const numericVal = rawDigits ? Number(rawDigits) : 0;
    inputEl.value = rawDigits ? formatIndoDots(numericVal) : '';

    waFormState.expenses[idx].price = numericVal;
    const item = waFormState.expenses[idx];
    const subEl = document.getElementById(`wa-exp-subtotal-${idx}`);
    if (subEl) {
        const sub = Math.round((Number(item.qty) || 0) * numericVal);
        subEl.textContent = `Subtotal: Rp ${formatIndoDots(sub)},-`;
    }
    updateWaLivePreview();
}

function addWaExpenseRow() {
    if (!isWaFormEditable) return;
    waFormState.expenses.push({ name: 'Barang Baru', qty: 1, unit: 'pcs', price: 0 });
    renderWaExpenseRows();
    updateWaLivePreview();
}

function removeWaExpenseRow(idx) {
    if (!isWaFormEditable) return;
    waFormState.expenses.splice(idx, 1);
    renderWaExpenseRows();
    updateWaLivePreview();
}

function updateWaExpenseField(idx, field, val) {
    if (!waFormState.expenses[idx]) return;
    if (field === 'qty') waFormState.expenses[idx].qty = Number(val) || 0;
    else if (field === 'price') waFormState.expenses[idx].price = parseIndoNumber(val);
    else waFormState.expenses[idx][field] = val;

    const item = waFormState.expenses[idx];
    const subEl = document.getElementById(`wa-exp-subtotal-${idx}`);
    if (subEl) {
        const sub = Math.round((Number(item.qty) || 0) * parseIndoNumber(item.price));
        subEl.textContent = `Subtotal: Rp ${formatIndoDots(sub)},-`;
    }
    updateWaLivePreview();
}

function parseSumExpression(exprStr) {
    if (!exprStr) return { parts: [], total: 0 };
    const parts = String(exprStr)
        .split('+')
        .map(s => parseIndoNumber(s))
        .filter(n => n > 0);
    const total = parts.reduce((acc, n) => acc + n, 0);
    return { parts, total };
}

function buildWaReportCalculationFromState(reportObj) {
    const monthName = MONTH_NAMES[parseInt(reportObj.month, 10) - 1] || 'Oktober';
    const yearStr = String(reportObj.year || '2026');
    const packageCount = getWaReportSembakoPackageCount(reportObj);

    let totalNewIncome = 0;
    const incomeLines = (reportObj.incomes || []).map(item => {
        const { parts, total } = parseSumExpression(item.breakdown);
        totalNewIncome += total;
        if (parts.length > 1) {
            return `- ${item.name} = ${parts.map(p => `Rp. ${formatIndoDots(p)}`).join(' + ')} = Rp. ${formatIndoDots(total)},-`;
        }
        return `- ${item.name} = Rp. ${formatIndoDots(total)},-`;
    });

    const prevAmt = parseIndoNumber(reportObj.prevAmount);
    const totalIncomeAll = totalNewIncome + prevAmt;

    let totalExpenseAll = 0;
    const expenseLines = (reportObj.expenses || []).map(item => {
        const qty = Number(item.qty) || 0;
        const price = parseIndoNumber(item.price);
        const subtotal = (item.subtotal !== undefined && item.subtotal !== null)
            ? parseIndoNumber(item.subtotal)
            : Math.round(qty * price);
        totalExpenseAll += subtotal;
        const unitStr = item.unit ? ` ${item.unit}` : '';
        return `- ${item.name} ${qty}${unitStr} x Rp. ${formatIndoDots(price)} = Rp. ${formatIndoDots(subtotal)},-`;
    });

    const endingBalance = totalIncomeAll - totalExpenseAll;
    const notesText = (reportObj.notes || '').trim();
    const recipientNames = cleanWaRecipientNames(reportObj.recipients);
    const recipientLines = recipientNames.map((name, index) => `${index + 1}. ${name}`);

    const waText = [
        "Assalamu'alaikum warohmatullahi wabarokatuh",
        "",
        `*LAPORAN INFAQMU BULAN ${monthName.toUpperCase()} ${yearStr}*`,
        "======================================",
        "#Penerimaan :",
        ...incomeLines,
        `- ${reportObj.prevLabel || 'Sisa saldo bulan sebelumnya'} = Rp. ${formatIndoDots(prevAmt)},-`,
        `Total penerimaan = Rp. ${formatIndoDots(totalIncomeAll)},-`,
        "",
        "#Pengeluaran :",
        `- ${reportObj.expenseGroupTitle || 'Belanja sembako'} :`,
        ...expenseLines,
        `Total pengeluaran = Rp. ${formatIndoDots(totalExpenseAll)},-`,
        ...(recipientNames.length ? ['', 'Daftar Penerima:', ...recipientLines] : []),
        "",
        `Saldo Infaqmu bulan ${monthName} = Rp. ${formatIndoDots(totalIncomeAll)} - Rp. ${formatIndoDots(totalExpenseAll)} = Rp. ${formatIndoDots(endingBalance)},-`,
        ...(notesText ? ["", "*Catatan / Keterangan:*", notesText] : []),
        "",
        "_Wassalamu'alaikum warohmatullahi wabarokatuh._ 🙏"
    ].join('\n');

    return { monthName, yearStr, packageCount, totalNewIncome, totalIncomeAll, prevAmt, totalExpenseAll, endingBalance, incomeLines, expenseLines, waText, notesText };
}

function getWaReportSembakoPackageCount(reportObj) {
    const expenses = Array.isArray(reportObj?.expenses) ? reportObj.expenses : [];
    const candidates = expenses.map(item => ({
        item,
        qty: Math.max(0, Math.floor(Number(item?.qty) || 0)),
        text: `${item?.name || ''} ${item?.unit || ''}`.toLocaleLowerCase('id-ID')
    })).filter(entry => entry.qty > 0);
    if (!candidates.length) return 0;

    const explicitPackages = candidates.filter(entry => {
        const describesSembakoPackage = /paket|parsel/.test(entry.text) && !/sumbangan|kemalangan|santunan/.test(entry.text);
        return describesSembakoPackage || /keluarga|penerima/.test(entry.text);
    });
    const countable = explicitPackages.length ? explicitPackages : candidates.filter(entry => !/butir|telur|botol|liter|kilogram|\bkg\b|gram|\bml\b|susu|madu|multivitamin/.test(entry.text));
    const counts = new Map();
    countable.forEach(entry => counts.set(entry.qty, (counts.get(entry.qty) || 0) + 1));
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || b[0] - a[0])[0]?.[0] || candidates[0].qty;
}

function getPublishedSembakoPackageCount(reportObj, transaction) {
    const reportCount = getWaReportSembakoPackageCount(reportObj);
    if (reportCount > 0) return reportCount;
    const sourceText = `${transaction?.title || ''} ${transaction?.description || ''}`;
    const match = sourceText.match(/\b(\d+)\s*(?:paket|parsel|keluarga|penerima|dhuafa|anak)\b/i);
    return match ? Number(match[1]) : 0;
}

function buildMonthlySembakoNewsTitle(monthName, yearStr, packageCount) {
    return `Laporan Penerimaan & Penyaluran ${packageCount} Paket Sembako ${monthName} ${yearStr}.`;
}

let monthlyNewsTitleMigrationPromise = null;

async function migrateExistingMonthlyNewsTitles() {
    if (currentRole !== 'admin') return 0;
    if (monthlyNewsTitleMigrationPromise) return monthlyNewsTitleMigrationPromise;

    monthlyNewsTitleMigrationPromise = (async () => {
        const reportNews = transactions.filter(tx => {
            if (tx.type !== 'news' || !tx.tx_date || tx.tx_date.length < 7) return false;
            const category = String(tx.category || '').trim().toLocaleLowerCase('id-ID');
            return category === 'laporan keuangan bulanan' || String(tx.id).startsWith('local-news-auto-');
        });
        let updatedCount = 0;
        const failures = [];

        for (const tx of reportNews) {
            const periodKey = tx.tx_date.substring(0, 7);
            const [yearStr, month] = periodKey.split('-');
            const monthName = MONTH_NAMES[Number(month) - 1];
            if (!monthName) continue;
            const report = waReportsStore?.[periodKey];
            const packageCount = getPublishedSembakoPackageCount(report, tx);
            const title = buildMonthlySembakoNewsTitle(monthName, yearStr, packageCount);
            if (tx.title === title) continue;

            if (sbCredentials?.url && sbCredentials?.key && !String(tx.id).startsWith('local-')) {
                try {
                    const saved = await supabaseRestFetch(`infaq_transactions?id=eq.${encodeURIComponent(tx.id)}`, {
                        method: 'PATCH',
                        timeout: 12000,
                        headers: { Prefer: 'return=representation' },
                        body: { title }
                    });
                    if (!Array.isArray(saved) || !saved.length) throw new Error('Supabase tidak mengonfirmasi perubahan judul.');
                } catch (error) {
                    failures.push(`${periodKey}: ${error.message}`);
                    continue;
                }
            }
            tx.title = title;
            updatedCount += 1;
        }

        if (updatedCount) {
            saveLocalCache();
            refreshDashboard();
            showToast(`Judul ${updatedCount} berita laporan bulanan diperbarui.`, 'success');
        }
        if (failures.length) {
            showToast(`${failures.length} judul berita belum berhasil diperbarui di Cloud.`, 'error');
            console.warn('Gagal memperbarui judul laporan bulanan:', failures);
        }
        return updatedCount;
    })();

    try {
        return await monthlyNewsTitleMigrationPromise;
    } finally {
        monthlyNewsTitleMigrationPromise = null;
    }
}

function buildWaReportCalculationAndText() {
    if (currentRole === 'admin' && isWaFormEditable) {
        waFormState.month = document.getElementById('wa-input-month').value;
        waFormState.year = document.getElementById('wa-input-year').value || '2026';
        waFormState.prevLabel = document.getElementById('wa-prev-label').value.trim() || 'Sisa saldo bulan sebelumnya';
        waFormState.prevAmount = parseIndoNumber(document.getElementById('wa-prev-amount').value);
        waFormState.expenseGroupTitle = document.getElementById('wa-expense-group-title').value.trim() || 'Belanja sembako';
        const notesEl = document.getElementById('wa-notes');
        if (notesEl) waFormState.notes = notesEl.value.trim();
    }
    return buildWaReportCalculationFromState(waFormState);
}

function getWaPreviewTextForPost(tx) {
    let targetYm = '';
    if (tx && tx.tx_date && tx.tx_date.length >= 7) {
        targetYm = tx.tx_date.substring(0, 7);
    } else {
        const filterMonthEl = document.getElementById('filter-month');
        const filterYearEl = document.getElementById('filter-year');
        const selectedMonth = filterMonthEl ? filterMonthEl.value : 'all';
        const selectedYear = filterYearEl ? filterYearEl.value : '2026';
        targetYm = (selectedMonth && selectedMonth !== 'all')
            ? `${selectedYear}-${selectedMonth}`
            : `${waFormState.year}-${waFormState.month}`;
    }

    const [y, m] = targetYm.split('-');
    const ledger = computeMonthlyLedgerBreakdown(false);
    const prevInfo = getPreviousMonthInfo(y, m);
    const hasEarlierPeriod = ledger.sortedKeys.some(k => k < targetYm);
    const autoCarryBalance = getEndingBalanceBeforePeriod(y, m);

    let reportData = null;
    if (currentMainView === 'wa' && waFormState && `${waFormState.year}-${waFormState.month}` === targetYm) {
        reportData = JSON.parse(JSON.stringify(waFormState));
    } else if (waReportsStore[targetYm]) {
        reportData = JSON.parse(JSON.stringify(waReportsStore[targetYm]));
        if (hasEarlierPeriod) {
            reportData.prevLabel = `Sisa saldo bulan ${prevInfo.prevMonthName}`;
            reportData.prevAmount = autoCarryBalance;
        }
    } else {
        const monthInTxs = transactions.filter(t => t.type === 'in' && t.tx_date && t.tx_date.startsWith(targetYm));
        const monthOutTxs = transactions.filter(t => t.type === 'out' && t.tx_date && t.tx_date.startsWith(targetYm));
        const mSummary = ledger.monthlyMap[targetYm];
        const openingBal = mSummary ? mSummary.openingBalance : autoCarryBalance;

        const incomes = monthInTxs.length > 0
            ? monthInTxs.map(t => {
                const parsed = extractCarryOverAndPureIncome(t);
                return { name: t.category || 'Kaleng Infaqmu', breakdown: formatIndoDots(parsed.pureIn) };
            })
            : [{ name: 'Kaleng Infaqmu', breakdown: '0' }];

        const expenses = monthOutTxs.length > 0
            ? monthOutTxs.map(t => ({
                name: t.title || t.category || 'Penyaluran',
                qty: 1,
                unit: 'paket',
                price: Number(t.amount) || 0
            }))
            : [{ name: 'Belum ada pengeluaran tercatat', qty: 0, unit: '', price: 0 }];

        reportData = {
            month: m,
            year: y,
            incomes,
            prevLabel: `Sisa saldo bulan ${prevInfo.prevMonthName}`,
            prevAmount: openingBal,
            expenseGroupTitle: monthOutTxs[0]?.category || 'Belanja sembako',
            expenses
        };
    }

    return buildWaReportCalculationFromState(reportData).waText;
}

function updateWaLivePreview() {
    const calc = buildWaReportCalculationAndText();
    document.getElementById('wa-preview-period-tag').textContent = `${calc.monthName} ${calc.yearStr}`;
    const previewEl = document.getElementById('wa-generated-text');
    previewEl.dataset.fullText = calc.waText;
    const recipientHeading = 'Daftar Penerima:';
    const recipientStart = calc.waText.indexOf(recipientHeading);
    const recipientEnd = recipientStart >= 0 ? calc.waText.indexOf('\n\nSaldo Infaqmu bulan ', recipientStart) : -1;
    if (currentRole !== 'admin' && recipientStart >= 0 && recipientEnd > recipientStart) {
        const prefix = calc.waText.slice(0, recipientStart + recipientHeading.length);
        const suffix = calc.waText.slice(recipientEnd);
        const recipientLines = cleanWaRecipientNames(waFormState.recipients)
            .map((name, index) => `${index + 1}. ${name}`)
            .join('\n');
        previewEl.innerHTML = `${escapeHtml(prefix)} <button type="button" onclick="toggleWaPreviewRecipients(this)" aria-expanded="false" aria-controls="wa-preview-recipient-list" class="cursor-pointer border-0 bg-transparent p-0 font-semibold text-sky-800 underline decoration-sky-500 underline-offset-2">Lihat</button><span id="wa-preview-recipient-list" class="hidden">\n${escapeHtml(recipientLines)}</span>${escapeHtml(suffix)}`;
    } else {
        previewEl.textContent = calc.waText;
    }
    syncTopKpiCardsRealtime();
}

async function requestAuthorizedPinToViewRecipients() {
    const inputEl = document.getElementById('inapp-dialog-input');
    if (!inputEl) return false;
    const oldType = inputEl.type;
    const oldInputMode = inputEl.getAttribute('inputmode');
    const oldMaxLength = inputEl.getAttribute('maxlength');
    inputEl.type = 'password';
    inputEl.setAttribute('inputmode', 'numeric');
    inputEl.setAttribute('maxlength', '6');

    let enteredPin = null;
    try {
        enteredPin = await showInAppDialog({
            title: 'Verifikasi PIN Akses',
            message: 'Masukkan PIN Anggota atau Admin untuk melihat daftar penerima.',
            inputDefault: '',
            confirmText: 'Tampilkan',
            cancelText: 'Batal'
        });
    } finally {
        inputEl.value = '';
        inputEl.type = oldType;
        if (oldInputMode === null) inputEl.removeAttribute('inputmode');
        else inputEl.setAttribute('inputmode', oldInputMode);
        if (oldMaxLength === null) inputEl.removeAttribute('maxlength');
        else inputEl.setAttribute('maxlength', oldMaxLength);
    }

    if (enteredPin === null || enteredPin === false) return false;
    const pin = String(enteredPin).trim();
    const isAuthorized = pin === String(appSettings.adminPin) || pin === String(appSettings.memberPin);
    if (!isAuthorized) {
        showToast('PIN Anggota atau Admin salah. Daftar penerima tidak ditampilkan.', 'error');
        return false;
    }
    return true;
}

async function toggleWaPreviewRecipients(button) {
    const recipientList = document.getElementById('wa-preview-recipient-list');
    if (!button || !recipientList) return;
    const isCurrentlyHidden = recipientList.classList.contains('hidden');
    if (isCurrentlyHidden) {
        button.disabled = true;
        const verified = await requestAuthorizedPinToViewRecipients();
        button.disabled = false;
        if (!verified) return;
        recipientList.classList.remove('hidden');
    } else {
        recipientList.classList.add('hidden');
    }
    const isExpanded = !recipientList.classList.contains('hidden');
    button.textContent = isExpanded ? 'Sembunyikan' : 'Lihat';
    button.setAttribute('aria-expanded', String(isExpanded));
}

async function saveAndPublishWaReport() {
    if (currentRole !== 'admin') return;
    const calc = buildWaReportCalculationAndText();
    waFormState.recipients = cleanWaRecipientNames(waFormState.recipients);
    const periodKey = `${waFormState.year}-${waFormState.month}`;

    const checkboxEl = document.getElementById('wa-disbursement-completed');
    const isMarkedDone = checkboxEl ? checkboxEl.checked : Boolean(waFormState.isDisbursementCompleted);
    const hasDisbursement = Number(calc.totalExpenseAll) > 0;
    const shouldPublishNews = hasDisbursement && isMarkedDone;

    waFormState.isDisbursementCompleted = shouldPublishNews;
    waReportsStore[periodKey] = JSON.parse(JSON.stringify(waFormState));

    // Perintah User: Hanya simpan ke database bulan yang diinput saja (tidak memodifikasi bulan lain)
    const txDateStr = `${waFormState.year}-${waFormState.month}-25`;
    const ymPrefix = `${waFormState.year}-${waFormState.month}`;

    transactions = transactions.filter(t => !(t.tx_date && t.tx_date.startsWith(ymPrefix) && (t.type === 'in' || t.type === 'out')));

    const newRows = [
        {
            id: 'local-in-' + Date.now(),
            type: 'in',
            category: waFormState.incomes[0]?.name || 'Kaleng Infaqmu',
            title: `Penerimaan Infaq Bulan ${calc.monthName} ${calc.yearStr}`,
            description: `${calc.incomeLines.join(' ')} ${waFormState.prevLabel} = Rp ${formatIndoDots(calc.prevAmt)},- (Total Penerimaan: Rp ${formatIndoDots(calc.totalIncomeAll)},-).`,
            amount: calc.totalIncomeAll,
            tx_date: txDateStr,
            theme: 'emerald',
            aamiin_count: 1
        }
    ];

    if (hasDisbursement) {
        newRows.push({
            id: 'local-out-' + (Date.now() + 1),
            type: 'out',
            category: waFormState.expenseGroupTitle || 'Belanja Sembako',
            title: `${waFormState.expenseGroupTitle} (${calc.monthName} ${calc.yearStr})`,
            description: `Rincian ${waFormState.expenseGroupTitle}: ${calc.expenseLines.join(' ')} (Total Pengeluaran: Rp ${formatIndoDots(calc.totalExpenseAll)},- | Saldo Akhir: Rp ${formatIndoDots(calc.endingBalance)},-).`,
            amount: calc.totalExpenseAll,
            tx_date: txDateStr,
            theme: 'amber',
            aamiin_count: 1
        });
    }

    const autoNewsId = `local-news-auto-${ymPrefix}`;
    transactions = transactions.filter(t => String(t.id) !== autoNewsId);

    if (shouldPublishNews) {
        newRows.push({
            id: autoNewsId,
            type: 'news',
            category: 'Penyaluran',
            title: buildMonthlySembakoNewsTitle(calc.monthName, calc.yearStr, calc.packageCount),
            description: `Alhamdulillah, telah terlaksana ${waFormState.expenseGroupTitle} untuk bulan ${calc.monthName} ${calc.yearStr}. Rincian: ${calc.expenseLines.join(' ')} Total tersalurkan Rp ${formatIndoDots(calc.totalExpenseAll)},- dengan saldo akhir kas Rp ${formatIndoDots(calc.endingBalance)},-.` + (calc.notesText ? ` Catatan: ${calc.notesText}` : ''),
            amount: calc.totalExpenseAll,
            tx_date: txDateStr,
            theme: 'emerald',
            aamiin_count: 1
        });
    }

    transactions.push(...newRows);
    saveLocalCache();
    toggleWaFormEditMode(false);
    renderPublishedMonthsBar();
    refreshDashboard();

    const statusMsg = shouldPublishNews
        ? `Laporan bulan ${calc.monthName} ${calc.yearStr} berhasil disimpan ke database!`
        : `Rekap kas bulan ${calc.monthName} ${calc.yearStr} berhasil disimpan ke database.`;

    if (sbCredentials.url && sbCredentials.key) {
        try {
            const nextMonthDate = new Date(Number(waFormState.year), Number(waFormState.month), 1);
            nextMonthDate.setMonth(nextMonthDate.getMonth() + 1);
            const nextMonth = `${nextMonthDate.getFullYear()}-${String(nextMonthDate.getMonth() + 1).padStart(2, '0')}-01`;

            // Hapus hanya baris kas bulan ini. Tanggal batas memakai awal bulan berikutnya,
            // sehingga aman untuk Februari dan tidak menghapus berita kegiatan.
            const monthFilter = `tx_date=gte.${ymPrefix}-01&tx_date=lt.${nextMonth}&type=in.(in,out)`;
            const oldRows = await supabaseRestFetch(`infaq_transactions?${monthFilter}&select=id`, { timeout: 10000 });
            if (!Array.isArray(oldRows)) throw new Error('Tidak dapat memastikan data lama di Supabase.');
            if (oldRows.length > 0) {
                const deletedRows = await supabaseRestFetch(`infaq_transactions?${monthFilter}`, {
                    method: 'DELETE',
                    timeout: 10000,
                    headers: { Prefer: 'return=representation' }
                });
                if (!Array.isArray(deletedRows) || deletedRows.length !== oldRows.length) {
                    throw new Error('Tidak semua transaksi lama berhasil diganti. Periksa izin baca dan hapus Supabase.');
                }
            }

            // Kirim hanya transaksi bulan ini ke Supabase
            const insertedRows = await supabaseRestFetch('infaq_transactions', {
                method: 'POST',
                timeout: 15000,
                headers: { 'Prefer': 'return=representation' },
                body: newRows.map(({ id, ...rest }) => rest)
            });
            if (!Array.isArray(insertedRows) || insertedRows.length !== newRows.length) {
                throw new Error('Supabase tidak mengonfirmasi seluruh transaksi baru.');
            }
            let reportStateError = null;
            try {
                await saveSharedAppState('wa_reports_data', waReportsStore);
            } catch (err) {
                reportStateError = err;
            }
            isCloudConnected = true;
            updateSyncStatusUI('cloud');
            await syncInitialData(false);
            if (reportStateError) {
                showToast(`Transaksi tersimpan, tetapi rincian formulir gagal disimpan: ${reportStateError.message}`, 'error');
            } else {
                showToast(statusMsg, 'success');
            }
        } catch (e) {
            isCloudConnected = false;
            updateSyncStatusUI('local');
            showToast(`Gagal menyimpan ke Supabase. Data masih tersimpan di perangkat ini: ${e.message}`, 'error');
        }
    } else {
        updateSyncStatusUI('local');
        showToast('Supabase belum dikonfigurasi. Data hanya tersimpan di perangkat ini.', 'error');
    }
}

async function saveAllMonthsToDatabase() {
    if (currentRole !== 'admin') {
        showToast('Hanya admin yang dapat menyimpan seluruh data ke database.', 'error');
        return;
    }

    const confirmed = await showInAppDialog({
        title: 'Simpan Seluruh Data ke Database?',
        message: 'Aksi ini akan menyinkronkan seluruh rekapan bulanan dan transaksi infaq ke database (lokal & Cloud). Lanjutkan?',
        confirmText: 'Ya, Simpan Semua',
        cancelText: 'Batal'
    });
    if (!confirmed) return;

    showToast('Memproses penyimpanan seluruh data ke database...', 'info');

    // 1. Jika form sedang dalam mode edit, simpan perubahan bulan aktif terlebih dahulu
    if (isWaFormEditable) {
        buildWaReportCalculationAndText();
        waFormState.recipients = cleanWaRecipientNames(waFormState.recipients);
        const curKey = `${waFormState.year}-${waFormState.month}`;
        waReportsStore[curKey] = JSON.parse(JSON.stringify(waFormState));
        toggleWaFormEditMode(false);
    }

    // 2. Harmonisasi seluruh transaksi dari semua bulan di waReportsStore
    const allMonths = getWaReportMonthKeys().sort();
    allMonths.forEach(ym => {
        const report = waReportsStore[ym];
        if (!report) return;
        const [y, m] = ym.split('-');
        const calc = buildWaReportCalculationFromState(report);
        const txDateStr = `${y}-${m}-25`;
        const ymPrefix = ym;

        // Bersihkan transaksi in & out bulan tersebut
        transactions = transactions.filter(t => !(t.tx_date && t.tx_date.startsWith(ymPrefix) && (t.type === 'in' || t.type === 'out')));

        const inRow = {
            id: 'local-in-' + ym.replace('-', '') + '-' + Date.now(),
            type: 'in',
            category: report.incomes?.[0]?.name || 'Kaleng Infaqmu',
            title: `Penerimaan Infaq Bulan ${calc.monthName} ${calc.yearStr}`,
            description: `${calc.incomeLines.join(' ')} ${report.prevLabel || 'Sisa saldo sebelumnya'} = Rp ${formatIndoDots(calc.prevAmt)},- (Total: Rp ${formatIndoDots(calc.totalIncomeAll)},-).`,
            amount: calc.totalIncomeAll,
            tx_date: txDateStr,
            theme: 'emerald',
            aamiin_count: 1
        };
        transactions.push(inRow);

        const hasDisbursement = Number(calc.totalExpenseAll) > 0;
        if (hasDisbursement) {
            const outRow = {
                id: 'local-out-' + ym.replace('-', '') + '-' + (Date.now() + 1),
                type: 'out',
                category: report.expenseGroupTitle || 'Belanja Sembako',
                title: `${report.expenseGroupTitle || 'Penyaluran'} (${calc.monthName} ${calc.yearStr})`,
                description: `Rincian: ${calc.expenseLines.join(' ')} (Total Pengeluaran: Rp ${formatIndoDots(calc.totalExpenseAll)},- | Saldo Akhir: Rp ${formatIndoDots(calc.endingBalance)},-).`,
                amount: calc.totalExpenseAll,
                tx_date: txDateStr,
                theme: 'amber',
                aamiin_count: 1
            };
            transactions.push(outRow);
        }

        const autoNewsId = `local-news-auto-${ymPrefix}`;
        transactions = transactions.filter(t => String(t.id) !== autoNewsId);
        if (hasDisbursement && report.isDisbursementCompleted) {
            transactions.push({
                id: autoNewsId,
                type: 'news',
                category: 'Penyaluran',
                title: buildMonthlySembakoNewsTitle(calc.monthName, calc.yearStr, calc.packageCount),
                description: `Alhamdulillah, telah terlaksana ${report.expenseGroupTitle || 'Penyaluran'} untuk bulan ${calc.monthName} ${calc.yearStr}. Rincian: ${calc.expenseLines.join(' ')} Total tersalurkan Rp ${formatIndoDots(calc.totalExpenseAll)},- dengan saldo akhir kas Rp ${formatIndoDots(calc.endingBalance)},-.` + (report.notes ? ` Catatan: ${report.notes}` : ''),
                amount: calc.totalExpenseAll,
                tx_date: txDateStr,
                theme: 'emerald',
                aamiin_count: 1
            });
        }
    });

    deduplicateMonthlyLedgerRecords();
    saveLocalCache();
    renderPublishedMonthsBar();
    refreshDashboard();

    // 3. Jika Cloud terhubung, unggah seluruh data lokal ke Supabase
    if (sbCredentials.url && sbCredentials.key) {
        try {
            await pushLocalDataToCloud();
            isCloudConnected = true;
            updateSyncStatusUI('cloud');
            showToast(`Seluruh data (${allMonths.length} bulan) berhasil disimpan & disinkronkan ke Cloud!`, 'success');
        } catch (err) {
            showToast(`Gagal mengunggah seluruh data ke Supabase: ${err.message}. Salinan lokal tetap ada di perangkat ini.`, 'error');
        }
    } else {
        showToast(`Supabase belum dikonfigurasi. Rekap ${allMonths.length} bulan hanya tersimpan di perangkat ini.`, 'error');
    }
}

function copyWaReportText() {
    const previewEl = document.getElementById('wa-generated-text');
    copyTextFallback(previewEl.dataset.fullText || previewEl.textContent, 'Teks laporan berhasil disalin!');
}

function shareDirectToWhatsApp() {
    const previewEl = document.getElementById('wa-generated-text');
    const text = previewEl.dataset.fullText || previewEl.textContent;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
}
