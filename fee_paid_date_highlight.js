// ==================== FEE PAID DATE TRACKER & RED HIGHLIGHT IN SUMMARY ====================
// File name: fee_paid_date_highlight.js

(function () {
    const FEE_DATES_KEY = 'ganithagedara_fee_paid_dates_v1';

    function loadFeePaidDates() {
        try { return JSON.parse(localStorage.getItem(FEE_DATES_KEY) || '{}') || {}; }
        catch (e) { return {}; }
    }

    function saveFeePaidDates(map) {
        try { localStorage.setItem(FEE_DATES_KEY, JSON.stringify(map)); } catch (_) {}
    }

    function getTodayIsoDate() {
        const d = new Date();
        const p = n => String(n).padStart(2, '0');
        return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
    }

    function recordFeePaidDate(stuId, monthKey, subject = '', grade = '', dateStr = '') {
        if (!stuId || !monthKey) return;
        const map = loadFeePaidDates();
        const cleanId = String(stuId).trim().toUpperCase();
        const subj = subject || 'ගණිතය';
        const grd = String(grade || '');
        const dt = dateStr || getTodayIsoDate();

        map[`${cleanId}|${subj}|${grd}|${monthKey}`] = dt;
        map[`${cleanId}|${monthKey}`] = dt;
        saveFeePaidDates(map);
    }

    function getFeePaidDate(stu, monthKey, subject = 'ALL', grade = 'ALL') {
        if (!stu || !monthKey) return '';
        const map = loadFeePaidDates();
        const cleanId = String(stu.id || '').trim().toUpperCase();
        const subj = (subject && subject !== 'ALL') ? subject : (typeof getStuSubject === 'function' ? getStuSubject(stu) : 'ගණිතය');
        const grd = (grade && grade !== 'ALL') ? String(grade) : String(stu.grade || '');

        return (
            map[`${cleanId}|${subj}|${grd}|${monthKey}`] ||
            map[`${cleanId}|${monthKey}`] ||
            (stu.feePaymentDates && (stu.feePaymentDates[`${subj}|${grd}|${monthKey}`] || stu.feePaymentDates[monthKey])) ||
            ''
        );
    }

    function captureCurrentPaidDatesFromStudents() {
        if (!Array.isArray(window.students)) return;
        const today = getTodayIsoDate();
        const map = loadFeePaidDates();
        let changed = false;

        window.students.forEach(stu => {
            if (!stu || stu.isFreeCard) return;
            const defaultSubj = typeof getStuSubject === 'function' ? getStuSubject(stu) : (stu.subject || 'ගණිතය');
            const defaultGrd = String(stu.grade || '');

            (stu.paidMonths || []).forEach(mk => {
                const k1 = `${stu.id}|${defaultSubj}|${defaultGrd}|${mk}`;
                const k2 = `${stu.id}|${mk}`;
                if (!map[k1]) { map[k1] = today; changed = true; }
                if (!map[k2]) { map[k2] = today; changed = true; }
            });

            if (stu.subjGradeData && typeof stu.subjGradeData === 'object') {
                Object.values(stu.subjGradeData).forEach(b => {
                    const bSubj = b.subject || defaultSubj;
                    const bGrd = String(b.grade || defaultGrd);
                    (b.paidMonths || []).forEach(mk => {
                        const k1 = `${stu.id}|${bSubj}|${bGrd}|${mk}`;
                        if (!map[k1]) { map[k1] = today; changed = true; }
                    });
                });
            }
        });

        if (changed) saveFeePaidDates(map);
    }

    function hookFeePaymentTracking() {
        const origPersist = window.persistData;
        if (typeof origPersist === 'function' && !origPersist.__feeDateTracked) {
            const wrappedPersist = function () {
                captureCurrentPaidDatesFromStudents();
                return origPersist.apply(this, arguments);
            };
            wrappedPersist.__feeDateTracked = true;
            window.persistData = wrappedPersist;
        }

        const origToggleMonth = window.toggleStudentMonthPaid;
        if (typeof origToggleMonth === 'function' && !origToggleMonth.__feeDateTracked) {
            const wrappedToggle = function (stuId, subj, grd, mk) {
                const res = origToggleMonth.apply(this, arguments);
                const stu = (window.students || []).find(s => s.id === stuId);
                const bucket = stu?.subjGradeData?.[`${subj}|${grd}`];
                const paidArr = bucket ? (bucket.paidMonths || []) : (stu?.paidMonths || []);
                if (paidArr.includes(mk)) {
                    recordFeePaidDate(stuId, mk, subj, grd, getTodayIsoDate());
                }
                return res;
            };
            wrappedToggle.__feeDateTracked = true;
            window.toggleStudentMonthPaid = wrappedToggle;
        }
    }

    function enhanceSummaryTextWithRedPaidDates() {
        const previewEl = document.getElementById('wa-att-preview');
        const subj = document.getElementById('wa-att-subject')?.value || 'ALL';
        const grd = document.getElementById('wa-att-grade')?.value || 'ALL';
        const monthKey = window.currentMonth || '2026-12';
        if (!previewEl || !Array.isArray(window.students)) return;

        const matching = window.students.filter(s =>
            typeof getStudentMatchesSubjGrade === 'function' ? getStudentMatchesSubjGrade(s, subj, grd) : true
        );
        if (!matching.length) return;

        const rowsHtml = matching.map(s => {
            const w = typeof getStudentAttendanceWeeksForSubjGrade === 'function'
                ? getStudentAttendanceWeeksForSubjGrade(s, subj, grd, monthKey)
                : [false, false, false, false, false];
            const attended = w.filter(Boolean).length;
            const pct = Math.min(100, Math.round((attended / 4) * 100));
            const paidDate = getFeePaidDate(s, monthKey, subj, grd);
            const feeTag = s.isFreeCard
                ? `<span class="text-indigo-300 font-bold">FREE</span>`
                : (paidDate
                    ? `<span class="text-red-400 font-black">ගෙවූ දිනය: ${paidDate}</span>`
                    : `<span class="text-slate-400">ගෙවූ දිනය සටහන් නැත</span>`);
            return `<div class="flex flex-wrap items-center justify-between gap-2 py-1 border-b border-slate-800/80 last:border-b-0">
                <span>• <strong>${s.id}</strong> ${s.name}: ${attended}/4 (${pct}%)</span>
                <span>${feeTag}</span>
            </div>`;
        }).join('');

        let legend = document.getElementById('wa-att-paid-dates-panel');
        if (!legend) {
            legend = document.createElement('div');
            legend.id = 'wa-att-paid-dates-panel';
            legend.className = 'p-3 rounded-2xl bg-slate-950 border border-red-500/40 text-xs text-slate-200 space-y-1';
            previewEl.insertAdjacentElement('afterend', legend);
        }
        legend.innerHTML = `<div class="text-[11px] font-black text-red-400 mb-1">🔴 ${monthKey} පන්ති ගාස්තු ගෙවූ දින</div>${rowsHtml}`;
    }

    function hookMonthlySummaryCanvas() {
        const origGen = window.generateMonthlySummaryImageDataUrl;
        if (typeof origGen !== 'function' || origGen.__redPaidDateHooked) return;

        window.generateMonthlySummaryImageDataUrl = async function (subject, grade, monthKey, idOnly = false) {
            const dataUrl = await origGen.apply(this, arguments);
            if (!dataUrl) return dataUrl;

            const effSubj = subject || 'ALL';
            const effGrd = grade || 'ALL';
            const list = (window.students || []).filter(s =>
                typeof getStudentMatchesSubjGrade === 'function' ? getStudentMatchesSubjGrade(s, effSubj, effGrd) : true
            );
            if (!list.length) return dataUrl;

            const baseImg = await new Promise(resolve => {
                const img = new Image();
                img.onload = () => resolve(img);
                img.onerror = () => resolve(null);
                img.src = dataUrl;
            });
            if (!baseImg) return dataUrl;

            const width = baseImg.width;
            const footerH = 95;
            const extraRowH = 38;
            const extraPad = 68 + (list.length * extraRowH);
            const height = baseImg.height + extraPad;

            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');

            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, 0, width, height);

            const bodyHeight = Math.max(0, baseImg.height - footerH);
            ctx.drawImage(baseImg, 0, 0, width, bodyHeight, 0, 0, width, bodyHeight);

            const secY = bodyHeight + 14;
            ctx.fillStyle = '#450a0a';
            ctx.beginPath();
            if (typeof ctx.roundRect === 'function') ctx.roundRect(44, secY, width - 88, 44, 10);
            else ctx.rect(44, secY, width - 88, 44);
            ctx.fill();

            ctx.fillStyle = '#f87171';
            ctx.font = 'bold 22px "Noto Sans Sinhala", "Inter", sans-serif';
            ctx.fillText(`පන්ති ගාස්තු ගෙවූ දින (${monthKey})`, 66, secY + 29);

            list.forEach((stu, idx) => {
                const ry = secY + 54 + (idx * extraRowH);
                ctx.fillStyle = idx % 2 === 0 ? '#18181b' : '#1e1b1b';
                ctx.fillRect(44, ry, width - 88, extraRowH - 4);

                ctx.fillStyle = '#f8fafc';
                ctx.font = '600 20px "Noto Sans Sinhala", "Inter", sans-serif';
                ctx.fillText(`${stu.id}  ${idOnly ? '' : stu.name}`, 66, ry + 24);

                const paidDate = getFeePaidDate(stu, monthKey, effSubj, effGrd);
                ctx.textAlign = 'right';
                if (stu.isFreeCard) {
                    ctx.fillStyle = '#93c5fd';
                    ctx.font = 'bold 20px "Noto Sans Sinhala", "Inter", sans-serif';
                    ctx.fillText('FREE CARD', width - 66, ry + 24);
                } else if (paidDate) {
                    ctx.fillStyle = '#ef4444';
                    ctx.font = 'bold 21px "Inter", "Noto Sans Sinhala", sans-serif';
                    ctx.fillText(`ගෙවූ දිනය: ${paidDate}`, width - 66, ry + 24);
                } else {
                    ctx.fillStyle = '#94a3b8';
                    ctx.font = '600 19px "Noto Sans Sinhala", "Inter", sans-serif';
                    ctx.fillText('ගෙවූ දිනය සටහන් නැත', width - 66, ry + 24);
                }
                ctx.textAlign = 'left';
            });

            const fY = height - footerH;
            ctx.drawImage(baseImg, 0, bodyHeight, width, footerH, 0, fY, width, footerH);

            return canvas.toDataURL('image/png');
        };
        window.generateMonthlySummaryImageDataUrl.__redPaidDateHooked = true;
    }

    function install() {
        captureCurrentPaidDatesFromStudents();
        hookFeePaymentTracking();
        hookMonthlySummaryCanvas();

        const origRender = window.renderMonthlyAttendanceSummary;
        if (typeof origRender === 'function' && !origRender.__redPaidDateHooked) {
            const wrappedRender = function () {
                const res = origRender.apply(this, arguments);
                enhanceSummaryTextWithRedPaidDates();
                return res;
            };
            wrappedRender.__redPaidDateHooked = true;
            window.renderMonthlyAttendanceSummary = wrappedRender;
        }
        enhanceSummaryTextWithRedPaidDates();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(install, 350));
    } else {
        setTimeout(install, 350);
    }
})();
