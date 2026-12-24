// ==================== 100-STUDENT TEST DATA SEEDER (GRADES 3-13) ====================
// File name: seed_100_students.js

(function () {
    const SEED_FLAG_KEY = 'ganithagedara_seed_100_applied_v1';
    const SEED_BACKUP_KEY = 'ganithagedara_pre_seed_students_v1';
    const SEED_DATES_KEY = 'ganithagedara_fee_paid_dates_v1';

    const FIRST_NAMES = [
        'කවිඳු', 'සෙනුරි', 'තරුෂ', 'නෙතුමි', 'දිනුක', 'සහන්', 'මලිති', 'චමෝද්', 'අයේෂා', 'රවිඳු',
        'නිපුනි', 'තිසර', 'හසිනි', 'ප්‍රමෝද්', 'කෞෂල්‍යා', 'ඉසුරු', 'දිලිනි', 'සඳුන්', 'ඔෂානි', 'මනුල'
    ];
    const LAST_NAMES = [
        'සංකල්ප', 'දිල්හාරා', 'නෙත්මිණ', 'තත්සරණි', 'චමෝද්', 'පෙරේරා', 'මාරඹගේ', 'වික්‍රමසිංහ', 'ජයසිංහ', 'රත්නායක'
    ];
    const SUBJECTS = ['ගණිතය', 'විද්‍යාව', 'ICT', 'සංගීතය', 'ඉංග්‍රීසි'];
    const GRADES = ['3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13'];
    const GRADE_FEES = {
        '3': 1000, '4': 1000, '5': 1000,
        '6': 1500, '7': 1500, '8': 1500, '9': 1500,
        '10': 1700, '11': 1700,
        '12': 2500, '13': 2500
    };

    function build100StudentsDataset() {
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth() + 1;
        const mmddToday = `${String(month).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
        const curMonthKey = `${year}-${String(month).padStart(2, '0')}`;
        const prevMonthDate = new Date(year, month - 2, 1);
        const prev2MonthDate = new Date(year, month - 3, 1);
        const mPrev1 = `${prevMonthDate.getFullYear()}-${String(prevMonthDate.getMonth() + 1).padStart(2, '0')}`;
        const mPrev2 = `${prev2MonthDate.getFullYear()}-${String(prev2MonthDate.getMonth() + 1).padStart(2, '0')}`;

        const list = [];
        const paidDatesMap = {};

        for (let i = 1; i <= 100; i++) {
            const id = 'STU' + String(i).padStart(3, '0');
            const grade = GRADES[(i - 1) % GRADES.length];
            const subject = i <= 60 ? 'ගණිතය' : SUBJECTS[(i - 1) % SUBJECTS.length];
            const name = `${FIRST_NAMES[i % FIRST_NAMES.length]} ${LAST_NAMES[(i * 3) % LAST_NAMES.length]}`;
            const phone = '9477' + String(1000000 + (i * 7919) % 8999999);
            const phone2 = (i % 4 === 0) ? ('9471' + String(1000000 + (i * 3571) % 8999999)) : '';

            const isFreeCard = (i % 15 === 0); // Free card test cases
            const monthlyFee = isFreeCard ? 0 : GRADE_FEES[grade];

            // Birthday test cases: 3 students have today's birthday (STU007, STU024, STU053)
            let dob = `${1998 + (i % 14)}-${String(((i * 5) % 12) + 1).padStart(2, '0')}-${String(((i * 7) % 27) + 1).padStart(2, '0')}`;
            if (i === 7 || i === 24 || i === 53) {
                dob = `${2009 + (i % 5)}-${mmddToday}`;
            }

            // Payment scenarios for testing Paid, Current Unpaid, Previous Arrears, Multi-month FIFO
            let paidMonths = [];
            let broughtForwardArrears = 0;
            if (!isFreeCard) {
                const mode = i % 5;
                if (mode === 1 || mode === 2) {
                    paidMonths = [mPrev2, mPrev1, curMonthKey];
                } else if (mode === 3) {
                    paidMonths = [mPrev2, mPrev1]; // Current month unpaid
                } else if (mode === 4) {
                    paidMonths = [curMonthKey]; // Past arrears test
                    broughtForwardArrears = monthlyFee;
                } else {
                    paidMonths = []; // Multi-month arrears FIFO test
                }
            }

            // Weekly attendance scenarios (4/4, 3/4, 2/4, 1/4, 0/4)
            const attCount = i % 5;
            const weeks = [
                attCount >= 1,
                attCount >= 2,
                attCount >= 3,
                attCount >= 4,
                false
            ];
            const attendedToday = (i % 3 === 0);
            const attendanceToday = attendedToday ? `${String(8 + (i % 3)).padStart(2, '0')}:${String(10 + (i % 45)).padStart(2, '0')} AM` : '';
            const checkOutToday = (i % 9 === 0) ? '10:30 AM' : '';

            // Record red-highlighted paid dates for paid months
            const dayNum = String(Math.min(28, 2 + (i % 24))).padStart(2, '0');
            paidMonths.forEach(mk => {
                const dtStr = `${mk}-${dayNum}`;
                paidDatesMap[`${id}|${subject}|${grade}|${mk}`] = dtStr;
                paidDatesMap[`${id}|${mk}`] = dtStr;
            });

            list.push({
                id,
                name,
                subject,
                grade,
                phone,
                phone2,
                dob,
                waGroupLink: 'https://chat.whatsapp.com/GanithaGedaraTestGroup',
                monthlyFee,
                broughtForwardArrears,
                isFreeCard,
                photo: '',
                paidMonths,
                weeklyAttendance: { [curMonthKey]: weeks },
                attendanceToday,
                checkOutToday,
                lastScanDate: attendedToday ? now.toISOString().slice(0, 10) : '',
                examMarks: [
                    { exam: '1 වාර පරීක්ෂණය', score: 45 + (i % 52) },
                    { exam: '2 වාර පරීක්ෂණය', score: 50 + ((i * 3) % 48) }
                ]
            });
        }

        return { list, paidDatesMap };
    }

    function applySeeded100Students(force = false) {
        if (!Array.isArray(window.students)) return;
        if (!force && localStorage.getItem(SEED_FLAG_KEY) === '1') return;

        if (!localStorage.getItem(SEED_BACKUP_KEY)) {
            localStorage.setItem(SEED_BACKUP_KEY, JSON.stringify(window.students));
        }

        const { list, paidDatesMap } = build100StudentsDataset();
        window.students = list;

        const existingDates = JSON.parse(localStorage.getItem(SEED_DATES_KEY) || '{}');
        localStorage.setItem(SEED_DATES_KEY, JSON.stringify({ ...existingDates, ...paidDatesMap }));
        localStorage.setItem(SEED_FLAG_KEY, '1');

        if (typeof persistData === 'function') persistData();
        if (typeof refreshAllUI === 'function') refreshAllUI();
        if (typeof renderMonthlyAttendanceSummary === 'function') renderMonthlyAttendanceSummary();
        if (typeof updateTodayBirthdayBadge === 'function') updateTodayBirthdayBadge();
        if (typeof showToast === 'function') {
            showToast('Test සිසුන් 100ක් (STU001–STU100) සාර්ථකව ඇතුළත් කරන ලදී!', 'success');
        }
    }

    window.applySeeded100Students = applySeeded100Students;
    window.resetSeeded100Students = function () {
        const backupRaw = localStorage.getItem(SEED_BACKUP_KEY);
        if (!backupRaw) return;
        window.students = JSON.parse(backupRaw);
        localStorage.removeItem(SEED_FLAG_KEY);
        if (typeof persistData === 'function') persistData();
        if (typeof refreshAllUI === 'function') refreshAllUI();
        if (typeof showToast === 'function') showToast('පෙර සිසු ලැයිස්තුව ප්‍රතිස්ථාපනය විය.', 'info');
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(() => applySeeded100Students(false), 250));
    } else {
        setTimeout(() => applySeeded100Students(false), 250);
    }
})();
