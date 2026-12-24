// ==================== QR ID PARSER, SINHALA GUARD & EDIT/RESCAN HOOKS ====================
// File name: qr_guard.js

(function () {
    const SINHALA_UNICODE_REGEX = /[\u0D80-\u0DFF]/;
    let __qrGuardStream = null;
    let __qrGuardRafId = null;

    function hasSinhalaUnicode(value) {
        return SINHALA_UNICODE_REGEX.test(String(value || ''));
    }

    function rejectSinhalaInput(rawValue, contextLabel = 'ශිෂ්‍ය අංකය') {
        if (!hasSinhalaUnicode(rawValue)) return false;
        if (typeof playBeep === 'function') playBeep('error');
        if (typeof showToast === 'function') {
            showToast(
                `සිංහල Unicode අකුරු හඳුනාගැනිණි! ${contextLabel} සඳහා English/ඉලක්කම් පමණක් භාවිතා කරන්න.`,
                'error'
            );
        }
        return true;
    }

    function extractStudentNumberFromQr(rawValue) {
        const raw = String(rawValue || '').trim();
        if (!raw) return '';

        if (rejectSinhalaInput(raw, 'QR කේතය')) return null;

        let cleaned = raw.toUpperCase();
        if (cleaned.length >= 6 && cleaned.length % 2 === 0) {
            const half = cleaned.slice(0, cleaned.length / 2);
            if (cleaned === half + half) cleaned = half;
        }
        if (cleaned.startsWith('STU')) cleaned = cleaned.slice(3);

        if (!/^\d+$/.test(cleaned)) {
            if (typeof playBeep === 'function') playBeep('error');
            if (typeof showToast === 'function') {
                showToast(`වලංගු නොවන QR/ID අගයකි: "${raw}". අංක පමණක් අපේක්ෂා කෙරේ.`, 'error');
            }
            return null;
        }

        return cleaned.padStart(3, '0');
    }

    function ensureQrScannerModal() {
        if (document.getElementById('modal-qr-scanner')) return;
        const wrap = document.createElement('div');
        wrap.id = 'modal-qr-scanner';
        wrap.className = 'fixed inset-0 z-[140] hidden items-center justify-center p-4 bg-black/85 backdrop-blur-sm';
        wrap.innerHTML = `
            <div class="glass-panel w-full max-w-sm rounded-3xl p-5 border border-purple-400/50 space-y-4 text-center">
                <div class="flex items-center justify-between border-b border-slate-800 pb-2.5">
                    <h4 class="text-sm font-black text-white"><i class="fa-solid fa-qrcode text-purple-400 mr-1.5"></i> QR කේතය Scan කරන්න</h4>
                    <button type="button" id="btn-close-qr-guard" class="text-slate-400 hover:text-white cursor-pointer"><i class="fa-solid fa-xmark"></i></button>
                </div>
                <video id="modal-qr-video" class="w-full aspect-square rounded-2xl bg-slate-950 border border-slate-700 object-cover" playsinline muted></video>
                <p id="modal-qr-status" class="text-xs text-slate-300">කැමරාව සූදානම් කරමින්...</p>
                <button type="button" id="btn-cancel-qr-guard" class="w-full py-2.5 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold cursor-pointer">වසන්න</button>
            </div>
        `;
        document.body.appendChild(wrap);
        wrap.querySelector('#btn-close-qr-guard')?.addEventListener('click', closeModalQrScanner);
        wrap.querySelector('#btn-cancel-qr-guard')?.addEventListener('click', closeModalQrScanner);
    }

    function attachQrButtonToStudentIdInput() {
        const stuIdInput = document.getElementById('stu-id');
        if (!stuIdInput) return;

        const container = stuIdInput.parentElement;
        if (container && !container.querySelector('[data-qr-rescan-btn="1"]')) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.dataset.qrRescanBtn = '1';
            btn.title = 'කැමරාවෙන් QR Scan කර ID ලබාගන්න';
            btn.className = 'px-3 py-2.5 bg-purple-600/30 hover:bg-purple-600/50 border-l border-slate-700 text-purple-200 text-xs font-bold cursor-pointer shrink-0';
            btn.innerHTML = '<i class="fa-solid fa-qrcode"></i>';
            btn.addEventListener('click', openModalQrScanner);
            container.appendChild(btn);
        }

        if (stuIdInput.dataset.sinhalaGuardBound !== '1') {
            stuIdInput.dataset.sinhalaGuardBound = '1';
            stuIdInput.addEventListener('input', () => {
                if (rejectSinhalaInput(stuIdInput.value, 'සිසු ID අංකය')) {
                    stuIdInput.value = stuIdInput.value.replace(/[\u0D80-\u0DFF]/g, '');
                }
            });
        }
    }

    async function openModalQrScanner() {
        ensureQrScannerModal();
        const overlay = document.getElementById('modal-qr-scanner');
        const video = document.getElementById('modal-qr-video');
        const status = document.getElementById('modal-qr-status');
        overlay.classList.remove('hidden');
        overlay.classList.add('flex');

        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            status.textContent = 'මෙම browser එකේ කැමරා QR scan සහාය නොමැත. අංකය අතින් ඇතුළත් කරන්න.';
            return;
        }

        try {
            __qrGuardStream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: { ideal: 'environment' } }
            });
            video.srcObject = __qrGuardStream;
            await video.play();

            if ('BarcodeDetector' in window) {
                const detector = new BarcodeDetector({ formats: ['qr_code'] });
                status.textContent = 'QR කේතය කැමරාව ඉදිරියෙන් තබන්න...';

                const tick = async () => {
                    if (!__qrGuardStream) return;
                    try {
                        const codes = await detector.detect(video);
                        if (codes && codes.length > 0) {
                            const numOnly = extractStudentNumberFromQr(codes[0].rawValue);
                            if (!numOnly) {
                                status.textContent = 'සිංහල අකුරු හෝ වැරදි QR කේතයකි! නැවත scan කරන්න.';
                            } else {
                                const stuIdInput = document.getElementById('stu-id');
                                if (stuIdInput) {
                                    stuIdInput.value = numOnly;
                                    stuIdInput.dispatchEvent(new Event('input', { bubbles: true }));
                                }
                                if (typeof showToast === 'function') {
                                    showToast(`QR Scan සාර්ථකයි: ${numOnly} (STU${numOnly})`, 'success');
                                }
                                closeModalQrScanner();
                                return;
                            }
                        }
                    } catch (_) {}
                    __qrGuardRafId = requestAnimationFrame(tick);
                };
                __qrGuardRafId = requestAnimationFrame(tick);
            } else {
                status.textContent = 'BarcodeDetector සහාය නැත; USB scanner හෝ keyboard භාවිත කර ID වෙනස් කරන්න.';
            }
        } catch (err) {
            status.textContent = 'කැමරාව විවෘත කළ නොහැක: ' + err.message;
        }
    }

    function closeModalQrScanner() {
        if (__qrGuardRafId) {
            cancelAnimationFrame(__qrGuardRafId);
            __qrGuardRafId = null;
        }
        if (__qrGuardStream) {
            __qrGuardStream.getTracks().forEach(t => t.stop());
            __qrGuardStream = null;
        }
        const video = document.getElementById('modal-qr-video');
        if (video) video.srcObject = null;
        const overlay = document.getElementById('modal-qr-scanner');
        if (overlay) {
            overlay.classList.add('hidden');
            overlay.classList.remove('flex');
        }
    }

    function installHooks() {
        attachQrButtonToStudentIdInput();

        const origOpenStudentModal = window.openStudentModal;
        if (typeof origOpenStudentModal === 'function' && !origOpenStudentModal.__qrGuarded) {
            const wrappedOpen = function (editId = null) {
                const res = origOpenStudentModal.apply(this, arguments);
                const idInput = document.getElementById('stu-id');
                if (idInput) idInput.readOnly = false;
                attachQrButtonToStudentIdInput();
                return res;
            };
            wrappedOpen.__qrGuarded = true;
            window.openStudentModal = wrappedOpen;
        }

        const origNormalizeStuId = window.normalizeStuId;
        if (typeof origNormalizeStuId === 'function' && !origNormalizeStuId.__qrGuarded) {
            const wrappedNorm = function (raw) {
                const numOnly = extractStudentNumberFromQr(raw);
                return numOnly ? 'STU' + numOnly : '';
            };
            wrappedNorm.__qrGuarded = true;
            window.normalizeStuId = wrappedNorm;
        }

        const origStripStuPrefix = window.stripStuPrefix;
        if (typeof origStripStuPrefix === 'function' && !origStripStuPrefix.__qrGuarded) {
            const wrappedStrip = function (id) {
                return extractStudentNumberFromQr(id) || '';
            };
            wrappedStrip.__qrGuarded = true;
            window.stripStuPrefix = wrappedStrip;
        }

        const origProcessScan = window.processScan;
        if (typeof origProcessScan === 'function' && !origProcessScan.__qrGuarded) {
            const wrappedScan = function () {
                const inputEl = document.getElementById('scanner-input');
                if (inputEl) {
                    const raw = inputEl.value.trim();
                    if (!raw) return;
                    const numOnly = extractStudentNumberFromQr(raw);
                    if (!numOnly) {
                        inputEl.value = '';
                        inputEl.focus();
                        return;
                    }
                    inputEl.value = numOnly;
                }
                return origProcessScan.apply(this, arguments);
            };
            wrappedScan.__qrGuarded = true;
            window.processScan = wrappedScan;
        }

        const origSaveStudentForm = window.saveStudentForm;
        if (typeof origSaveStudentForm === 'function' && !origSaveStudentForm.__qrGuarded) {
            const wrappedSave = function (e) {
                const idInput = document.getElementById('stu-id');
                const editId = document.getElementById('edit-mode-id')?.value || '';
                const rawVal = idInput ? idInput.value.trim() : '';
                const numOnly = extractStudentNumberFromQr(rawVal);

                if (!numOnly) {
                    if (e && typeof e.preventDefault === 'function') e.preventDefault();
                    idInput?.focus();
                    return;
                }

                const newId = 'STU' + numOnly;
                if (editId && newId !== editId) {
                    if (typeof students !== 'undefined' && students.some(s => s.id.toUpperCase() === newId && s.id !== editId)) {
                        if (e && typeof e.preventDefault === 'function') e.preventDefault();
                        if (typeof playBeep === 'function') playBeep('error');
                        if (typeof showToast === 'function') showToast(`මෙම ID අංකය (${newId}) දැනටමත් පවතී!`, 'error');
                        return;
                    }
                    if (typeof firestoreDb !== 'undefined' && firestoreDb) {
                        firestoreDb.collection('ganithagedara_students').doc(editId).delete().catch(() => {});
                    }
                    if (typeof pendingWaQueue !== 'undefined' && Array.isArray(pendingWaQueue)) {
                        pendingWaQueue.forEach(q => { if (q.stuId === editId) q.stuId = newId; });
                    }
                    if (typeof students !== 'undefined') {
                        const idx = students.findIndex(s => s.id === editId);
                        if (idx !== -1) students[idx].id = newId;
                    }
                    const editHidden = document.getElementById('edit-mode-id');
                    if (editHidden) editHidden.value = newId;
                }

                if (idInput) idInput.value = numOnly;
                return origSaveStudentForm.apply(this, arguments);
            };
            wrappedSave.__qrGuarded = true;
            window.saveStudentForm = wrappedSave;
        }
    }

    window.extractStudentNumberFromQr = extractStudentNumberFromQr;
    window.openModalQrScanner = openModalQrScanner;
    window.closeModalQrScanner = closeModalQrScanner;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', installHooks);
    } else {
        installHooks();
    }
})();
