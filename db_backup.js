// ==================== Ganithagedara Modular DB Backup & Restore (Auto-UI) ====================
// File name: db_backup.js

function ggDownloadJson(obj, fileName) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
}

function exportModularDB(type) {
    const today = new Date().toISOString().slice(0, 10);
    let payload = {};
    let fileName = '';

    if (type === 'students') {
        fileName = `db_students_${today}.json`;
        payload = {
            dbType: 'STUDENT_DATA',
            exportedAt: new Date().toISOString(),
            count: students.length,
            records: students.map(s => ({
                id: s.id,
                name: s.name,
                subject: typeof getStuSubject === 'function' ? getStuSubject(s) : (s.subject || 'ගණිතය'),
                grade: String(s.grade),
                phone: s.phone || '',
                phone2: s.phone2 || '',
                dob: s.dob || '',
                waGroupLink: s.waGroupLink || '',
                monthlyFee: Number(s.monthlyFee || 0),
                isFreeCard: Boolean(s.isFreeCard),
                photo: s.photo || '',
                examMarks: Array.isArray(s.examMarks) ? s.examMarks : []
            }))
        };
    } else if (type === 'attendance') {
        fileName = `db_attendance_${today}.json`;
        payload = {
            dbType: 'ATTENDANCE_DATA',
            exportedAt: new Date().toISOString(),
            count: students.length,
            records: students.map(s => {
                const subjGradeAttendance = {};
                if (s.subjGradeData && typeof s.subjGradeData === 'object') {
                    Object.entries(s.subjGradeData).forEach(([k, b]) => {
                        subjGradeAttendance[k] = {
                            weeklyAttendance: b.weeklyAttendance || {},
                            lastScanDate: b.lastScanDate || '',
                            attendanceToday: b.attendanceToday || '',
                            checkOutToday: b.checkOutToday || ''
                        };
                    });
                }
                return {
                    id: s.id,
                    name: s.name,
                    weeklyAttendance: s.weeklyAttendance || {},
                    lastScanDate: s.lastScanDate || '',
                    attendanceToday: s.attendanceToday || '',
                    checkOutToday: s.checkOutToday || '',
                    subjGradeAttendance
                };
            })
        };
    } else if (type === 'payments') {
        fileName = `db_payments_${today}.json`;
        payload = {
            dbType: 'PAYMENTS_DATA',
            exportedAt: new Date().toISOString(),
            classFees: classFees || {},
            expenses: Array.isArray(expenses) ? expenses : [],
            records: students.map(s => {
                const subjGradePayments = {};
                if (s.subjGradeData && typeof s.subjGradeData === 'object') {
                    Object.entries(s.subjGradeData).forEach(([k, b]) => {
                        subjGradePayments[k] = {
                            paidMonths: Array.isArray(b.paidMonths) ? b.paidMonths : [],
                            broughtForwardArrears: Number(b.broughtForwardArrears || 0),
                            monthlyFee: Number(b.monthlyFee || 0)
                        };
                    });
                }
                return {
                    id: s.id,
                    name: s.name,
                    monthlyFee: Number(s.monthlyFee || 0),
                    isFreeCard: Boolean(s.isFreeCard),
                    paidMonths: Array.isArray(s.paidMonths) ? s.paidMonths : [],
                    broughtForwardArrears: Number(s.broughtForwardArrears || 0),
                    subjGradePayments
                };
            })
        };
    } else if (type === 'schedule') {
        fileName = `db_schedule_${today}.json`;
        payload = {
            dbType: 'SCHEDULE_DATA',
            exportedAt: new Date().toISOString(),
            classTimetable: classTimetable || {},
            extraClasses: Array.isArray(extraClasses) ? extraClasses : []
        };
    } else if (type === 'materials') {
        fileName = `db_materials_${today}.json`;
        payload = {
            dbType: 'MATERIALS_DATA',
            exportedAt: new Date().toISOString(),
            studyMaterials: Array.isArray(studyMaterials) ? studyMaterials : []
        };
    } else if (type === 'settings') {
        fileName = `db_settings_${today}.json`;
        payload = {
            dbType: 'SETTINGS_DATA',
            exportedAt: new Date().toISOString(),
            holidayTemplates: Array.isArray(holidayTemplates) ? holidayTemplates : [],
            lastPromotedYear: localStorage.getItem('ganithagedara_last_promoted_year') || '',
            waDailySentLog: JSON.parse(localStorage.getItem('ganithagedara_wa_daily_sent_v1') || '{}'),
            birthdayTheme: localStorage.getItem('ganithagedara_birthday_theme_v1') || 'AUTO'
        };
    }

    ggDownloadJson(payload, fileName);
    if (typeof showToast === 'function') showToast(`${fileName} Download විය!`, 'success');
}

function exportAllModularDBs() {
    ['students', 'attendance', 'payments', 'schedule', 'materials', 'settings'].forEach((type, i) => {
        setTimeout(() => exportModularDB(type), i * 350);
    });
}

function importModularDB(event, type) {
    const file = event?.target?.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const parsed = JSON.parse(String(e.target.result || '{}'));

            if (type === 'students' && Array.isArray(parsed.records)) {
                parsed.records.forEach(rec => {
                    const ex = students.find(s => s.id === rec.id);
                    if (ex) Object.assign(ex, rec);
                    else students.push({ ...rec, paidMonths: [], weeklyAttendance: {}, attendanceToday: '', checkOutToday: '', broughtForwardArrears: 0 });
                });
            } else if (type === 'attendance' && Array.isArray(parsed.records)) {
                parsed.records.forEach(rec => {
                    const stu = students.find(s => s.id === rec.id);
                    if (!stu) return;
                    stu.weeklyAttendance = rec.weeklyAttendance || {};
                    stu.lastScanDate = rec.lastScanDate || '';
                    stu.attendanceToday = rec.attendanceToday || '';
                    stu.checkOutToday = rec.checkOutToday || '';
                    if (rec.subjGradeAttendance) {
                        if (!stu.subjGradeData) stu.subjGradeData = {};
                        Object.entries(rec.subjGradeAttendance).forEach(([k, val]) => {
                            if (!stu.subjGradeData[k]) stu.subjGradeData[k] = {};
                            Object.assign(stu.subjGradeData[k], val);
                        });
                    }
                });
            } else if (type === 'payments' && Array.isArray(parsed.records)) {
                if (parsed.classFees) classFees = { ...classFees, ...parsed.classFees };
                if (Array.isArray(parsed.expenses)) expenses = parsed.expenses;
                parsed.records.forEach(rec => {
                    const stu = students.find(s => s.id === rec.id);
                    if (!stu) return;
                    stu.monthlyFee = Number(rec.monthlyFee ?? stu.monthlyFee);
                    stu.isFreeCard = Boolean(rec.isFreeCard ?? stu.isFreeCard);
                    stu.paidMonths = Array.isArray(rec.paidMonths) ? rec.paidMonths : [];
                    stu.broughtForwardArrears = Number(rec.broughtForwardArrears || 0);
                    if (rec.subjGradePayments) {
                        if (!stu.subjGradeData) stu.subjGradeData = {};
                        Object.entries(rec.subjGradePayments).forEach(([k, val]) => {
                            if (!stu.subjGradeData[k]) stu.subjGradeData[k] = {};
                            Object.assign(stu.subjGradeData[k], val);
                        });
                    }
                });
            } else if (type === 'schedule') {
                if (parsed.classTimetable) classTimetable = { ...classTimetable, ...parsed.classTimetable };
                if (Array.isArray(parsed.extraClasses)) extraClasses = parsed.extraClasses;
            } else if (type === 'materials') {
                if (Array.isArray(parsed.studyMaterials)) studyMaterials = parsed.studyMaterials;
            } else if (type === 'settings') {
                if (Array.isArray(parsed.holidayTemplates)) holidayTemplates = parsed.holidayTemplates;
                if (parsed.lastPromotedYear) localStorage.setItem('ganithagedara_last_promoted_year', parsed.lastPromotedYear);
                if (parsed.waDailySentLog) localStorage.setItem('ganithagedara_wa_daily_sent_v1', JSON.stringify(parsed.waDailySentLog));
                if (parsed.birthdayTheme) localStorage.setItem('ganithagedara_birthday_theme_v1', parsed.birthdayTheme);
            } else {
                throw new Error('වැරදි JSON ගොනුවකි!');
            }

            if (typeof persistData === 'function') persistData();
            if (typeof refreshAllUI === 'function') refreshAllUI();
            if (typeof showToast === 'function') showToast(`✅ ${type.toUpperCase()} Restore කළා!`, 'success');
        } catch (err) {
            if (typeof showToast === 'function') showToast(`❌ දෝෂයකි: ${err.message}`, 'error');
            else alert('Restore failed: ' + err.message);
        }
    };
    reader.readAsText(file);
    event.target.value = '';
}

// Automatically inject the 6-part Backup UI into the Cloud & Backup tab (tab-security)
(function injectModularBackupUI() {
    function mount() {
        if (document.getElementById('gg-modular-backup-card')) return;
        const sec = document.getElementById('tab-security');
        if (!sec) return;
        const card = document.createElement('div');
        card.id = 'gg-modular-backup-card';
        card.className = 'glass-panel rounded-3xl p-6 space-y-4 border-2 border-yellow-500/40 lg:col-span-2';
        card.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2.5">
                    <div class="w-10 h-10 rounded-xl bg-yellow-500/20 text-yellow-400 flex items-center justify-center text-lg">
                        <i class="fa-solid fa-database"></i>
                    </div>
                    <div>
                        <h3 class="text-base font-black text-white">වෙනම Database Backup & Restore (කොටස් 6)</h3>
                        <p class="text-xs text-slate-400">App එක update කරන්න කලින් සියලුම ගතික දත්ත වෙන වෙනම JSON ගොනු ලෙස සුරකින්න.</p>
                    </div>
                </div>
                <button type="button" onclick="exportAllModularDBs()" class="px-4 py-2 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black text-xs cursor-pointer">
                    <i class="fa-solid fa-download mr-1"></i> 6ම එකවර Download කරන්න
                </button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div class="p-4 rounded-2xl bg-slate-950/80 border border-blue-500/40 space-y-2.5">
                    <div class="text-xs font-black text-blue-300"><i class="fa-solid fa-user-graduate mr-1"></i> 1. Student Data</div>
                    <div class="flex flex-col gap-1.5">
                        <button type="button" onclick="exportModularDB('students')" class="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs cursor-pointer">Download Students</button>
                        <label class="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-blue-400/40 text-blue-200 font-bold text-xs text-center cursor-pointer">Restore Students<input type="file" accept=".json" onchange="importModularDB(event, 'students')" class="hidden"></label>
                    </div>
                </div>
                <div class="p-4 rounded-2xl bg-slate-950/80 border border-emerald-500/40 space-y-2.5">
                    <div class="text-xs font-black text-emerald-300"><i class="fa-solid fa-calendar-check mr-1"></i> 2. Attendance</div>
                    <div class="flex flex-col gap-1.5">
                        <button type="button" onclick="exportModularDB('attendance')" class="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs cursor-pointer">Download Attendance</button>
                        <label class="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-emerald-400/40 text-emerald-200 font-bold text-xs text-center cursor-pointer">Restore Attendance<input type="file" accept=".json" onchange="importModularDB(event, 'attendance')" class="hidden"></label>
                    </div>
                </div>
                <div class="p-4 rounded-2xl bg-slate-950/80 border border-amber-500/40 space-y-2.5">
                    <div class="text-xs font-black text-amber-300"><i class="fa-solid fa-sack-dollar mr-1"></i> 3. Payments & Fees</div>
                    <div class="flex flex-col gap-1.5">
                        <button type="button" onclick="exportModularDB('payments')" class="w-full py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer">Download Payments</button>
                        <label class="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-amber-400/40 text-amber-200 font-bold text-xs text-center cursor-pointer">Restore Payments<input type="file" accept=".json" onchange="importModularDB(event, 'payments')" class="hidden"></label>
                    </div>
                </div>
                <div class="p-4 rounded-2xl bg-slate-950/80 border border-purple-500/40 space-y-2.5">
                    <div class="text-xs font-black text-purple-300"><i class="fa-solid fa-clock mr-1"></i> 4. Timetable & Extra</div>
                    <div class="flex flex-col gap-1.5">
                        <button type="button" onclick="exportModularDB('schedule')" class="w-full py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-black text-xs cursor-pointer">Download Schedule</button>
                        <label class="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-purple-400/40 text-purple-200 font-bold text-xs text-center cursor-pointer">Restore Schedule<input type="file" accept=".json" onchange="importModularDB(event, 'schedule')" class="hidden"></label>
                    </div>
                </div>
                <div class="p-4 rounded-2xl bg-slate-950/80 border border-sky-500/40 space-y-2.5">
                    <div class="text-xs font-black text-sky-300"><i class="fa-solid fa-book-open mr-1"></i> 5. Study Materials</div>
                    <div class="flex flex-col gap-1.5">
                        <button type="button" onclick="exportModularDB('materials')" class="w-full py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-black text-xs cursor-pointer">Download Materials</button>
                        <label class="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-sky-400/40 text-sky-200 font-bold text-xs text-center cursor-pointer">Restore Materials<input type="file" accept=".json" onchange="importModularDB(event, 'materials')" class="hidden"></label>
                    </div>
                </div>
                <div class="p-4 rounded-2xl bg-slate-950/80 border border-pink-500/40 space-y-2.5">
                    <div class="text-xs font-black text-pink-300"><i class="fa-solid fa-sliders mr-1"></i> 6. Settings & Logs</div>
                    <div class="flex flex-col gap-1.5">
                        <button type="button" onclick="exportModularDB('settings')" class="w-full py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-black text-xs cursor-pointer">Download Settings</button>
                        <label class="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-pink-400/40 text-pink-200 font-bold text-xs text-center cursor-pointer">Restore Settings<input type="file" accept=".json" onchange="importModularDB(event, 'settings')" class="hidden"></label>
                    </div>
                </div>
            </div>
        `;
        sec.appendChild(card);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
    else mount();
})();
