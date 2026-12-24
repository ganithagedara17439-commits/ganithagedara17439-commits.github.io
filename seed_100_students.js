// ==================== 100-STUDENT SEEDER (STU001 - STU100) ====================
(function () {
    const ROSTER_100 = [
        ['STU001','සෙනුරි මාරඹගේ','ගණිතය','3',1000,'Paid',1,'2003-06-08'],
        ['STU002','තරුෂ වික්‍රමසිංහ','ගණිතය','4',1000,'Paid',2,'2004-11-15'],
        ['STU003','නෙතුමි රත්නායක','ගණිතය','5',1000,'Unpaid',3,'2005-04-22'],
        ['STU004','දිනුක සංකල්ප','ගණිතය','6',1500,'Arrears',4,'2006-09-01'],
        ['STU005','සහන් නෙත්මිණ','ගණිතය','7',1500,'FIFO Due',0,'2007-02-08'],
        ['STU006','මලිති පෙරේරා','ගණිතය','8',1500,'Paid',1,'2008-07-15'],
        ['STU007','චමෝද් ජයසිංහ','ගණිතය','9',1500,'Paid',2,'2014-12-25'],
        ['STU008','අයේෂා දිල්හාරා','ගණිතය','10',1700,'Unpaid',3,'2010-05-01'],
        ['STU009','රවිඳු තත්සරණි','ගණිතය','11',1700,'Arrears',4,'2011-10-08'],
        ['STU010','නිපුනි චමෝද්','ගණිතය','12',2500,'FIFO Due',0,'1998-03-15'],
        ['STU011','තිසර මාරඹගේ','ගණිතය','13',2500,'Paid',1,'1999-08-22'],
        ['STU012','හසිනි වික්‍රමසිංහ','ගණිතය','3',1000,'Paid',2,'2000-01-01'],
        ['STU013','ප්‍රමෝද් රත්නායක','ගණිතය','4',1000,'Unpaid',3,'2001-06-08'],
        ['STU014','කෞෂල්‍යා සංකල්ප','ගණිතය','5',1000,'Arrears',4,'2002-11-15'],
        ['STU015','ඉසුරු නෙත්මිණ','ගණිතය','6',0,'Free Card',0,'2003-04-22'],
        ['STU016','දිලිනි පෙරේරා','ගණිතය','7',1500,'Paid',1,'2004-09-01'],
        ['STU017','සඳුන් ජයසිංහ','ගණිතය','8',1500,'Paid',2,'2005-02-08'],
        ['STU018','ඔෂානි දිල්හාරා','ගණිතය','9',1500,'Unpaid',3,'2006-07-15'],
        ['STU019','මනුල තත්සරණි','ගණිතය','10',1700,'Arrears',4,'2007-12-22'],
        ['STU020','කවිඳු චමෝද්','ගණිතය','11',1700,'FIFO Due',0,'2008-05-01'],
        ['STU021','සෙනුරි මාරඹගේ','ගණිතය','12',2500,'Paid',1,'2009-10-08'],
        ['STU022','තරුෂ වික්‍රමසිංහ','ගණිතය','13',2500,'Paid',2,'2010-03-15'],
        ['STU023','නෙතුමි රත්නායක','ගණිතය','3',1000,'Unpaid',3,'2011-08-22'],
        ['STU024','දිනුක සංකල්ප','ගණිතය','4',1000,'Arrears',4,'2012-12-25'],
        ['STU025','සහන් නෙත්මිණ','ගණිතය','5',1000,'FIFO Due',0,'1999-06-08'],
        ['STU026','මලිති පෙරේරා','ගණිතය','6',1500,'Paid',1,'2000-11-15'],
        ['STU027','චමෝද් ජයසිංහ','ගණිතය','7',1500,'Paid',2,'2001-04-22'],
        ['STU028','අයේෂා දිල්හාරා','ගණිතය','8',1500,'Unpaid',3,'2002-09-01'],
        ['STU029','රවිඳු තත්සරණි','ගණිතය','9',1500,'Arrears',4,'2003-02-08'],
        ['STU030','නිපුනි චමෝද්','ගණිතය','10',0,'Free Card',0,'2004-07-15'],
        ['STU031','තිසර මාරඹගේ','ගණිතය','11',1700,'Paid',1,'2005-12-22'],
        ['STU032','හසිනි වික්‍රමසිංහ','ගණිතය','12',2500,'Paid',2,'2006-05-01'],
        ['STU033','ප්‍රමෝද් රත්නායක','ගණිතය','13',2500,'Unpaid',3,'2007-10-08'],
        ['STU034','කෞෂල්‍යා සංකල්ප','ගණිතය','3',1000,'Arrears',4,'2008-03-15'],
        ['STU035','ඉසුරු නෙත්මිණ','ගණිතය','4',1000,'FIFO Due',0,'2009-08-22'],
        ['STU036','දිලිනි පෙරේරා','ගණිතය','5',1000,'Paid',1,'2010-01-01'],
        ['STU037','සඳුන් ජයසිංහ','ගණිතය','6',1500,'Paid',2,'2011-06-08'],
        ['STU038','ඔෂානි දිල්හාරා','ගණිතය','7',1500,'Unpaid',3,'1998-11-15'],
        ['STU039','මනුල තත්සරණි','ගණිතය','8',1500,'Arrears',4,'1999-04-22'],
        ['STU040','කවිඳු චමෝද්','ගණිතය','9',1500,'FIFO Due',0,'2000-09-01'],
        ['STU041','සෙනුරි මාරඹගේ','ගණිතය','10',1700,'Paid',1,'2001-02-08'],
        ['STU042','තරුෂ වික්‍රමසිංහ','ගණිතය','11',1700,'Paid',2,'2002-07-15'],
        ['STU043','නෙතුමි රත්නායක','ගණිතය','12',2500,'Unpaid',3,'2003-12-22'],
        ['STU044','දිනුක සංකල්ප','ගණිතය','13',2500,'Arrears',4,'2004-05-01'],
        ['STU045','සහන් නෙත්මිණ','ගණිතය','3',0,'Free Card',0,'2005-10-08'],
        ['STU046','මලිති පෙරේරා','ගණිතය','4',1000,'Paid',1,'2006-03-15'],
        ['STU047','චමෝද් ජයසිංහ','ගණිතය','5',1000,'Paid',2,'2007-08-22'],
        ['STU048','අයේෂා දිල්හාරා','ගණිතය','6',1500,'Unpaid',3,'2008-01-01'],
        ['STU049','රවිඳු තත්සරණි','ගණිතය','7',1500,'Arrears',4,'2009-06-08'],
        ['STU050','නිපුනි චමෝද්','ගණිතය','8',1500,'FIFO Due',0,'2010-11-15'],
        ['STU051','තිසර මාරඹගේ','ගණිතය','9',1500,'Paid',1,'2011-04-22'],
        ['STU052','හසිනි වික්‍රමසිංහ','ගණිතය','10',1700,'Paid',2,'1998-09-01'],
        ['STU053','ප්‍රමෝද් රත්නායක','ගණිතය','11',1700,'Unpaid',3,'2013-12-25'],
        ['STU054','කෞෂල්‍යා සංකල්ප','ගණිතය','12',2500,'Arrears',4,'2000-02-08'],
        ['STU055','ඉසුරු නෙත්මිණ','ගණිතය','13',2500,'FIFO Due',0,'2001-07-15'],
        ['STU056','දිලිනි පෙරේරා','ගණිතය','3',1000,'Paid',1,'2002-12-22'],
        ['STU057','සඳුන් ජයසිංහ','ගණිතය','4',1000,'Paid',2,'2003-05-01'],
        ['STU058','ඔෂානි දිල්හාරා','ගණිතය','5',1000,'Unpaid',3,'2004-10-08'],
        ['STU059','මනුල තත්සරණි','ගණිතය','6',1500,'Arrears',4,'2005-03-15'],
        ['STU060','කවිඳු චමෝද්','ගණිතය','7',0,'Free Card',0,'2006-08-22'],
        ['STU061','සෙනුරි මාරඹගේ','විද්‍යාව','8',1500,'Paid',1,'2007-01-01'],
        ['STU062','තරුෂ වික්‍රමසිංහ','ICT','9',1500,'Paid',2,'2008-06-08'],
        ['STU063','නෙතුමි රත්නායක','සංගීතය','10',1700,'Unpaid',3,'2009-11-15'],
        ['STU064','දිනුක සංකල්ප','ඉංග්‍රීසි','11',1700,'Arrears',4,'2010-04-22'],
        ['STU065','සහන් නෙත්මිණ','ගණිතය','12',2500,'FIFO Due',0,'2011-09-01'],
        ['STU066','මලිති පෙරේරා','විද්‍යාව','13',2500,'Paid',1,'1998-02-08'],
        ['STU067','චමෝද් ජයසිංහ','ICT','3',1000,'Paid',2,'1999-07-15'],
        ['STU068','අයේෂා දිල්හාරා','සංගීතය','4',1000,'Unpaid',3,'2000-12-22'],
        ['STU069','රවිඳු තත්සරණි','ඉංග්‍රීසි','5',1000,'Arrears',4,'2001-05-01'],
        ['STU070','නිපුනි චමෝද්','ගණිතය','6',0,'Free Card',0,'2002-10-08'],
        ['STU071','තිසර මාරඹගේ','විද්‍යාව','7',1500,'Paid',1,'2003-03-15'],
        ['STU072','හසිනි වික්‍රමසිංහ','ICT','8',1500,'Paid',2,'2004-08-22'],
        ['STU073','ප්‍රමෝද් රත්නායක','සංගීතය','9',1500,'Unpaid',3,'2005-01-01'],
        ['STU074','කෞෂල්‍යා සංකල්ප','ඉංග්‍රීසි','10',1700,'Arrears',4,'2006-06-08'],
        ['STU075','ඉසුරු නෙත්මිණ','ගණිතය','11',0,'Free Card',0,'2007-11-15'],
        ['STU076','දිලිනි පෙරේරා','විද්‍යාව','12',2500,'Paid',1,'2008-04-22'],
        ['STU077','සඳුන් ජයසිංහ','ICT','13',2500,'Paid',2,'2009-09-01'],
        ['STU078','ඔෂානි දිල්හාරා','සංගීතය','3',1000,'Unpaid',3,'2010-02-08'],
        ['STU079','මනුල තත්සරණි','ඉංග්‍රීසි','4',1000,'Arrears',4,'2011-07-15'],
        ['STU080','කවිඳු චමෝද්','ගණිතය','5',1000,'FIFO Due',0,'1998-12-22'],
        ['STU081','සෙනුරි මාරඹගේ','විද්‍යාව','6',1500,'Paid',1,'1999-05-01'],
        ['STU082','තරුෂ වික්‍රමසිංහ','ICT','7',1500,'Paid',2,'2000-10-08'],
        ['STU083','නෙතුමි රත්නායක','සංගීතය',8,1500,'Unpaid',3,'2001-03-15'],
        ['STU084','දිනුක සංකල්ප','ඉංග්‍රීසි','9',1500,'Arrears',4,'2002-08-22'],
        ['STU085','සහන් නෙත්මිණ','ගණිතය','10',1700,'FIFO Due',0,'2003-01-01'],
        ['STU086','මලිති පෙරේරා','විද්‍යාව','11',1700,'Paid',1,'2004-06-08'],
        ['STU087','චමෝද් ජයසිංහ','ICT','12',2500,'Paid',2,'2005-11-15'],
        ['STU088','අයේෂා දිල්හාරා','සංගීතය','13',2500,'Unpaid',3,'2006-04-22'],
        ['STU089','රවිඳු තත්සරණි','ඉංග්‍රීසි','3',1000,'Arrears',4,'2007-09-01'],
        ['STU090','නිපුනි චමෝද්','ගණිතය','4',0,'Free Card',0,'2008-02-08'],
        ['STU091','තිසර මාරඹගේ','විද්‍යාව','5',1000,'Paid',1,'2009-07-15'],
        ['STU092','හසිනි වික්‍රමසිංහ','ICT','6',1500,'Paid',2,'2010-12-22'],
        ['STU093','ප්‍රමෝද් රත්නායක','සංගීතය','7',1500,'Unpaid',3,'2011-05-01'],
        ['STU094','කෞෂල්‍යා සංකල්ප','ඉංග්‍රීසි','8',1500,'Arrears',4,'1998-10-08'],
        ['STU095','ඉසුරු නෙත්මිණ','ගණිතය','9',1500,'FIFO Due',0,'1999-03-15'],
        ['STU096','දිලිනි පෙරේරා','විද්‍යාව','10',1700,'Paid',1,'2000-08-22'],
        ['STU097','සඳුන් ජයසිංහ','ICT','11',1700,'Paid',2,'2001-01-01'],
        ['STU098','ඔෂානි දිල්හාරා','සංගීතය','12',2500,'Unpaid',3,'2002-06-08'],
        ['STU099','මනුල තත්සරණි','ඉංග්‍රීසි','13',2500,'Arrears',4,'2003-11-15'],
        ['STU100','කවිඳු චමෝද්','ගණිතය','3',1000,'FIFO Due',0,'2004-04-22']
    ];

    const FLAG = 'ganithagedara_seed_100_done_v1';
    const BACKUP = 'ganithagedara_pre_seed_backup_v1';

    function runSeed(force = false) {
        if (!Array.isArray(window.students)) return;
        if (!force && localStorage.getItem(FLAG) === '1') return;

        if (!localStorage.getItem(BACKUP)) {
            localStorage.setItem(BACKUP, JSON.stringify(window.students));
        }

        const curMonth = (typeof window.currentMonth === 'string' && window.currentMonth) ? window.currentMonth : '2026-12';
        const [y, m] = curMonth.split('-').map(Number);
        const prev1 = `${new Date(y, m - 2, 1).getFullYear()}-${String(new Date(y, m - 2, 1).getMonth() + 1).padStart(2, '0')}`;
        const prev2 = `${new Date(y, m - 3, 1).getFullYear()}-${String(new Date(y, m - 3, 1).getMonth() + 1).padStart(2, '0')}`;
        const datesMap = JSON.parse(localStorage.getItem('ganithagedara_fee_paid_dates_v1') || '{}');

        window.students = ROSTER_100.map(([id, name, subject, grade, fee, status, att, dob], i) => {
            const isFreeCard = status === 'Free Card';
            const monthlyFee = isFreeCard ? 0 : Number(fee);
            let paidMonths = [];
            let broughtForwardArrears = 0;

            if (!isFreeCard) {
                if (status === 'Paid') paidMonths = [prev2, prev1, curMonth];
                else if (status === 'Unpaid') paidMonths = [prev2, prev1];
                else if (status === 'Arrears') { paidMonths = [curMonth]; broughtForwardArrears = monthlyFee; }
            }

            paidMonths.forEach((mk, idx) => {
                const d = `${mk}-${String(Math.min(28, 3 + ((i + idx * 4) % 24))).padStart(2, '0')}`;
                datesMap[`${id}|${subject}|${grade}|${mk}`] = d;
                datesMap[`${id}|${mk}`] = d;
            });

            return {
                id,
                name,
                subject,
                grade: String(grade),
                phone: '9477' + String(1000000 + ((i + 1) * 7919) % 8999999),
                phone2: (i + 1) % 4 === 0 ? ('9471' + String(1000000 + ((i + 1) * 3571) % 8999999)) : '',
                dob,
                waGroupLink: 'https://chat.whatsapp.com/GanithaGedaraTestGroup',
                monthlyFee,
                broughtForwardArrears,
                isFreeCard,
                photo: '',
                paidMonths,
                weeklyAttendance: { [curMonth]: [att >= 1, att >= 2, att >= 3, att >= 4, false] },
                attendanceToday: (i + 1) % 3 === 0 ? '08:25 AM' : '',
                checkOutToday: (i + 1) % 9 === 0 ? '10:30 AM' : '',
                lastScanDate: (i + 1) % 3 === 0 ? new Date().toISOString().slice(0, 10) : '',
                examMarks: [
                    { exam: '1 වාර පරීක්ෂණය', score: 45 + ((i + 1) % 52) },
                    { exam: '2 වාර පරීක්ෂණය', score: 50 + (((i + 1) * 3) % 48) }
                ]
            };
        });

        localStorage.setItem('ganithagedara_fee_paid_dates_v1', JSON.stringify(datesMap));
        localStorage.setItem(FLAG, '1');

        if (typeof persistData === 'function') persistData();
        if (typeof refreshAllUI === 'function') refreshAllUI();
        if (typeof renderMonthlyAttendanceSummary === 'function') renderMonthlyAttendanceSummary();
        if (typeof updateTodayBirthdayBadge === 'function') updateTodayBirthdayBadge();
        if (typeof syncTodayBirthdaysToQueue === 'function') syncTodayBirthdaysToQueue();
    }

    window.applySeeded100Students = (force = true) => runSeed(force);
    window.resetSeeded100Students = () => {
        const raw = localStorage.getItem(BACKUP);
        if (!raw) return;
        window.students = JSON.parse(raw);
        localStorage.removeItem(FLAG);
        if (typeof persistData === 'function') persistData();
        if (typeof refreshAllUI === 'function') refreshAllUI();
    };

    const start = () => setTimeout(() => runSeed(false), 400);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
})();
