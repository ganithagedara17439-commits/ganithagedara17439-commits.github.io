// ==================== Ganithagedara Modular DB Backup & Restore ====================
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
