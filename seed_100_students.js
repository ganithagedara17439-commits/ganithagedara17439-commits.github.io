// ==================== 100-STUDENT SEEDER (STU001 - STU100) ====================
(function () {
    const ROSTER_100 = [
        [
                "STU001",
                "සෙනුරි තත්සරණි",
                "ගණිතය",
                "3",
                1000,
                "Paid",
                1,
                "1999-06-08"
        ],
        [
                "STU002",
                "තරුෂ මාරඹගේ",
                "ගණිතය",
                "4",
                1000,
                "Unpaid",
                2,
                "2000-11-15"
        ],
        [
                "STU003",
                "නෙතුමි රත්නායක",
                "ගණිතය",
                "5",
                1000,
                "Arrears",
                3,
                "2001-04-22"
        ],
        [
                "STU004",
                "දිනුක නෙත්මිණ",
                "ගණිතය",
                "6",
                1500,
                "FIFO Due",
                4,
                "2002-09-02"
        ],
        [
                "STU005",
                "සහන් පෙරේරා",
                "ගණිතය",
                "7",
                1500,
                "Paid",
                0,
                "2003-02-09"
        ],
        [
                "STU006",
                "මලිති ජයසිංහ",
                "ගණිතය",
                "8",
                1500,
                "Unpaid",
                1,
                "2004-07-16"
        ],
        [
                "STU007",
                "චමෝද් දිල්හාරා",
                "ගණිතය",
                "9",
                1500,
                "Arrears",
                2,
                "2011-12-25"
        ],
        [
                "STU008",
                "අයේෂා චමෝද්",
                "ගණිතය",
                "10",
                1700,
                "FIFO Due",
                3,
                "2006-05-03"
        ],
        [
                "STU009",
                "රවිඳු වික්‍රමසිංහ",
                "ගණිතය",
                "11",
                1700,
                "Paid",
                4,
                "2007-10-10"
        ],
        [
                "STU010",
                "නිපුනි සංකල්ප",
                "ගණිතය",
                "12",
                2500,
                "Unpaid",
                0,
                "2008-03-17"
        ],
        [
                "STU011",
                "තිසර තත්සරණි",
                "ගණිතය",
                "13",
                2500,
                "Arrears",
                1,
                "2009-08-24"
        ],
        [
                "STU012",
                "හසිනි මාරඹගේ",
                "ගණිතය",
                "3",
                1000,
                "FIFO Due",
                2,
                "2010-01-04"
        ],
        [
                "STU013",
                "ප්‍රමෝද් රත්නායක",
                "ගණිතය",
                "4",
                1000,
                "Paid",
                3,
                "2011-06-11"
        ],
        [
                "STU014",
                "කෞෂල්‍යා නෙත්මිණ",
                "ගණිතය",
                "5",
                1000,
                "Unpaid",
                4,
                "1998-11-18"
        ],
        [
                "STU015",
                "ඉසුරු පෙරේරා",
                "ගණිතය",
                "6",
                0,
                "Free Card",
                0,
                "1999-04-25"
        ],
        [
                "STU016",
                "දිලිනි ජයසිංහ",
                "ගණිතය",
                "7",
                1500,
                "FIFO Due",
                1,
                "2000-09-05"
        ],
        [
                "STU017",
                "සඳුන් දිල්හාරා",
                "ගණිතය",
                "8",
                1500,
                "Paid",
                2,
                "2001-02-12"
        ],
        [
                "STU018",
                "ඔෂානි චමෝද්",
                "ගණිතය",
                "9",
                1500,
                "Unpaid",
                3,
                "2002-07-19"
        ],
        [
                "STU019",
                "මනුල වික්‍රමසිංහ",
                "ගණිතය",
                "10",
                1700,
                "Arrears",
                4,
                "2003-12-26"
        ],
        [
                "STU020",
                "කවිඳු සංකල්ප",
                "ගණිතය",
                "11",
                1700,
                "FIFO Due",
                0,
                "2004-05-06"
        ],
        [
                "STU021",
                "සෙනුරි තත්සරණි",
                "ගණිතය",
                "12",
                2500,
                "Paid",
                1,
                "2005-10-13"
        ],
        [
                "STU022",
                "තරුෂ මාරඹගේ",
                "ගණිතය",
                "13",
                2500,
                "Unpaid",
                2,
                "2006-03-20"
        ],
        [
                "STU023",
                "නෙතුමි රත්නායක",
                "ගණිතය",
                "3",
                1000,
                "Arrears",
                3,
                "2007-08-27"
        ],
        [
                "STU024",
                "දිනුක නෙත්මිණ",
                "ගණිතය",
                "4",
                1000,
                "FIFO Due",
                4,
                "2013-12-25"
        ],
        [
                "STU025",
                "සහන් පෙරේරා",
                "ගණිතය",
                "5",
                1000,
                "Paid",
                0,
                "2009-06-14"
        ],
        [
                "STU026",
                "මලිති ජයසිංහ",
                "ගණිතය",
                "6",
                1500,
                "Unpaid",
                1,
                "2010-11-21"
        ],
        [
                "STU027",
                "චමෝද් දිල්හාරා",
                "ගණිතය",
                "7",
                1500,
                "Arrears",
                2,
                "2011-04-01"
        ],
        [
                "STU028",
                "අයේෂා චමෝද්",
                "ගණිතය",
                "8",
                1500,
                "FIFO Due",
                3,
                "1998-09-08"
        ],
        [
                "STU029",
                "රවිඳු වික්‍රමසිංහ",
                "ගණිතය",
                "9",
                1500,
                "Paid",
                4,
                "1999-02-15"
        ],
        [
                "STU030",
                "නිපුනි සංකල්ප",
                "ගණිතය",
                "10",
                0,
                "Free Card",
                0,
                "2000-07-22"
        ],
        [
                "STU031",
                "තිසර තත්සරණි",
                "ගණිතය",
                "11",
                1700,
                "Arrears",
                1,
                "2001-12-02"
        ],
        [
                "STU032",
                "හසිනි මාරඹගේ",
                "ගණිතය",
                "12",
                2500,
                "FIFO Due",
                2,
                "2002-05-09"
        ],
        [
                "STU033",
                "ප්‍රමෝද් රත්නායක",
                "ගණිතය",
                "13",
                2500,
                "Paid",
                3,
                "2003-10-16"
        ],
        [
                "STU034",
                "කෞෂල්‍යා නෙත්මිණ",
                "ගණිතය",
                "3",
                1000,
                "Unpaid",
                4,
                "2004-03-23"
        ],
        [
                "STU035",
                "ඉසුරු පෙරේරා",
                "ගණිතය",
                "4",
                1000,
                "Arrears",
                0,
                "2005-08-03"
        ],
        [
                "STU036",
                "දිලිනි ජයසිංහ",
                "ගණිතය",
                "5",
                1000,
                "FIFO Due",
                1,
                "2006-01-10"
        ],
        [
                "STU037",
                "සඳුන් දිල්හාරා",
                "ගණිතය",
                "6",
                1500,
                "Paid",
                2,
                "2007-06-17"
        ],
        [
                "STU038",
                "ඔෂානි චමෝද්",
                "ගණිතය",
                "7",
                1500,
                "Unpaid",
                3,
                "2008-11-24"
        ],
        [
                "STU039",
                "මනුල වික්‍රමසිංහ",
                "ගණිතය",
                "8",
                1500,
                "Arrears",
                4,
                "2009-04-04"
        ],
        [
                "STU040",
                "කවිඳු සංකල්ප",
                "ගණිතය",
                "9",
                1500,
                "FIFO Due",
                0,
                "2010-09-11"
        ],
        [
                "STU041",
                "සෙනුරි තත්සරණි",
                "ගණිතය",
                "10",
                1700,
                "Paid",
                1,
                "2011-02-18"
        ],
        [
                "STU042",
                "තරුෂ මාරඹගේ",
                "ගණිතය",
                "11",
                1700,
                "Unpaid",
                2,
                "1998-07-25"
        ],
        [
                "STU043",
                "නෙතුමි රත්නායක",
                "ගණිතය",
                "12",
                2500,
                "Arrears",
                3,
                "1999-12-05"
        ],
        [
                "STU044",
                "දිනුක නෙත්මිණ",
                "ගණිතය",
                "13",
                2500,
                "FIFO Due",
                4,
                "2000-05-12"
        ],
        [
                "STU045",
                "සහන් පෙරේරා",
                "ගණිතය",
                "3",
                0,
                "Free Card",
                0,
                "2001-10-19"
        ],
        [
                "STU046",
                "මලිති ජයසිංහ",
                "ගණිතය",
                "4",
                1000,
                "Unpaid",
                1,
                "2002-03-26"
        ],
        [
                "STU047",
                "චමෝද් දිල්හාරා",
                "ගණිතය",
                "5",
                1000,
                "Arrears",
                2,
                "2003-08-06"
        ],
        [
                "STU048",
                "අයේෂා චමෝද්",
                "ගණිතය",
                "6",
                1500,
                "FIFO Due",
                3,
                "2004-01-13"
        ],
        [
                "STU049",
                "රවිඳු වික්‍රමසිංහ",
                "ගණිතය",
                "7",
                1500,
                "Paid",
                4,
                "2005-06-20"
        ],
        [
                "STU050",
                "නිපුනි සංකල්ප",
                "ගණිතය",
                "8",
                1500,
                "Unpaid",
                0,
                "2006-11-27"
        ],
        [
                "STU051",
                "තිසර තත්සරණි",
                "ගණිතය",
                "9",
                1500,
                "Arrears",
                1,
                "2007-04-07"
        ],
        [
                "STU052",
                "හසිනි මාරඹගේ",
                "ගණිතය",
                "10",
                1700,
                "FIFO Due",
                2,
                "2008-09-14"
        ],
        [
                "STU053",
                "ප්‍රමෝද් රත්නායක",
                "ගණිතය",
                "11",
                1700,
                "Paid",
                3,
                "2012-12-25"
        ],
        [
                "STU054",
                "කෞෂල්‍යා නෙත්මිණ",
                "ගණිතය",
                "12",
                2500,
                "Unpaid",
                4,
                "2010-07-01"
        ],
        [
                "STU055",
                "ඉසුරු පෙරේරා",
                "ගණිතය",
                "13",
                2500,
                "Arrears",
                0,
                "2011-12-08"
        ],
        [
                "STU056",
                "දිලිනි ජයසිංහ",
                "ගණිතය",
                "3",
                1000,
                "FIFO Due",
                1,
                "1998-05-15"
        ],
        [
                "STU057",
                "සඳුන් දිල්හාරා",
                "ගණිතය",
                "4",
                1000,
                "Paid",
                2,
                "1999-10-22"
        ],
        [
                "STU058",
                "ඔෂානි චමෝද්",
                "ගණිතය",
                "5",
                1000,
                "Unpaid",
                3,
                "2000-03-02"
        ],
        [
                "STU059",
                "මනුල වික්‍රමසිංහ",
                "ගණිතය",
                "6",
                1500,
                "Arrears",
                4,
                "2001-08-09"
        ],
        [
                "STU060",
                "කවිඳු සංකල්ප",
                "ගණිතය",
                "7",
                0,
                "Free Card",
                0,
                "2002-01-16"
        ],
        [
                "STU061",
                "සෙනුරි තත්සරණි",
                "ගණිතය",
                "8",
                1500,
                "Paid",
                1,
                "2003-06-23"
        ],
        [
                "STU062",
                "තරුෂ මාරඹගේ",
                "විද්‍යාව",
                "9",
                1500,
                "Unpaid",
                2,
                "2004-11-03"
        ],
        [
                "STU063",
                "නෙතුමි රත්නායක",
                "ICT",
                "10",
                1700,
                "Arrears",
                3,
                "2005-04-10"
        ],
        [
                "STU064",
                "දිනුක නෙත්මිණ",
                "සංගීතය",
                "11",
                1700,
                "FIFO Due",
                4,
                "2006-09-17"
        ],
        [
                "STU065",
                "සහන් පෙරේරා",
                "ඉංග්‍රීසි",
                "12",
                2500,
                "Paid",
                0,
                "2007-02-24"
        ],
        [
                "STU066",
                "මලිති ජයසිංහ",
                "ගණිතය",
                "13",
                2500,
                "Unpaid",
                1,
                "2008-07-04"
        ],
        [
                "STU067",
                "චමෝද් දිල්හාරා",
                "විද්‍යාව",
                "3",
                1000,
                "Arrears",
                2,
                "2009-12-11"
        ],
        [
                "STU068",
                "අයේෂා චමෝද්",
                "ICT",
                "4",
                1000,
                "FIFO Due",
                3,
                "2010-05-18"
        ],
        [
                "STU069",
                "රවිඳු වික්‍රමසිංහ",
                "සංගීතය",
                "5",
                1000,
                "Paid",
                4,
                "2011-10-25"
        ],
        [
                "STU070",
                "නිපුනි සංකල්ප",
                "ඉංග්‍රීසි",
                "6",
                1500,
                "Unpaid",
                0,
                "1998-03-05"
        ],
        [
                "STU071",
                "තිසර තත්සරණි",
                "ගණිතය",
                "7",
                1500,
                "Arrears",
                1,
                "1999-08-12"
        ],
        [
                "STU072",
                "හසිනි මාරඹගේ",
                "විද්‍යාව",
                "8",
                1500,
                "FIFO Due",
                2,
                "2000-01-19"
        ],
        [
                "STU073",
                "ප්‍රමෝද් රත්නායක",
                "ICT",
                "9",
                1500,
                "Paid",
                3,
                "2001-06-26"
        ],
        [
                "STU074",
                "කෞෂල්‍යා නෙත්මිණ",
                "සංගීතය",
                "10",
                1700,
                "Unpaid",
                4,
                "2002-11-06"
        ],
        [
                "STU075",
                "ඉසුරු පෙරේරා",
                "ඉංග්‍රීසි",
                "11",
                0,
                "Free Card",
                0,
                "2003-04-13"
        ],
        [
                "STU076",
                "දිලිනි ජයසිංහ",
                "ගණිතය",
                "12",
                2500,
                "FIFO Due",
                1,
                "2004-09-20"
        ],
        [
                "STU077",
                "සඳුන් දිල්හාරා",
                "විද්‍යාව",
                "13",
                2500,
                "Paid",
                2,
                "2005-02-27"
        ],
        [
                "STU078",
                "ඔෂානි චමෝද්",
                "ICT",
                "3",
                1000,
                "Unpaid",
                3,
                "2006-07-07"
        ],
        [
                "STU079",
                "මනුල වික්‍රමසිංහ",
                "සංගීතය",
                "4",
                1000,
                "Arrears",
                4,
                "2007-12-14"
        ],
        [
                "STU080",
                "කවිඳු සංකල්ප",
                "ඉංග්‍රීසි",
                "5",
                1000,
                "FIFO Due",
                0,
                "2008-05-21"
        ],
        [
                "STU081",
                "සෙනුරි තත්සරණි",
                "ගණිතය",
                "6",
                1500,
                "Paid",
                1,
                "2009-10-01"
        ],
        [
                "STU082",
                "තරුෂ මාරඹගේ",
                "විද්‍යාව",
                "7",
                1500,
                "Unpaid",
                2,
                "2010-03-08"
        ],
        [
                "STU083",
                "නෙතුමි රත්නායක",
                "ICT",
                "8",
                1500,
                "Arrears",
                3,
                "2011-08-15"
        ],
        [
                "STU084",
                "දිනුක නෙත්මිණ",
                "සංගීතය",
                "9",
                1500,
                "FIFO Due",
                4,
                "1998-01-22"
        ],
        [
                "STU085",
                "සහන් පෙරේරා",
                "ඉංග්‍රීසි",
                "10",
                1700,
                "Paid",
                0,
                "1999-06-02"
        ],
        [
                "STU086",
                "මලිති ජයසිංහ",
                "ගණිතය",
                "11",
                1700,
                "Unpaid",
                1,
                "2000-11-09"
        ],
        [
                "STU087",
                "චමෝද් දිල්හාරා",
                "විද්‍යාව",
                "12",
                2500,
                "Arrears",
                2,
                "2001-04-16"
        ],
        [
                "STU088",
                "අයේෂා චමෝද්",
                "ICT",
                "13",
                2500,
                "FIFO Due",
                3,
                "2002-09-23"
        ],
        [
                "STU089",
                "රවිඳු වික්‍රමසිංහ",
                "සංගීතය",
                "3",
                1000,
                "Paid",
                4,
                "2003-02-03"
        ],
        [
                "STU090",
                "නිපුනි සංකල්ප",
                "ඉංග්‍රීසි",
                "4",
                0,
                "Free Card",
                0,
                "2004-07-10"
        ],
        [
                "STU091",
                "තිසර තත්සරණි",
                "ගණිතය",
                "5",
                1000,
                "Arrears",
                1,
                "2005-12-17"
        ],
        [
                "STU092",
                "හසිනි මාරඹගේ",
                "විද්‍යාව",
                "6",
                1500,
                "FIFO Due",
                2,
                "2006-05-24"
        ],
        [
                "STU093",
                "ප්‍රමෝද් රත්නායක",
                "ICT",
                "7",
                1500,
                "Paid",
                3,
                "2007-10-04"
        ],
        [
                "STU094",
                "කෞෂල්‍යා නෙත්මිණ",
                "සංගීතය",
                "8",
                1500,
                "Unpaid",
                4,
                "2008-03-11"
        ],
        [
                "STU095",
                "ඉසුරු පෙරේරා",
                "ඉංග්‍රීසි",
                "9",
                1500,
                "Arrears",
                0,
                "2009-08-18"
        ],
        [
                "STU096",
                "දිලිනි ජයසිංහ",
                "ගණිතය",
                "10",
                1700,
                "FIFO Due",
                1,
                "2010-01-25"
        ],
        [
                "STU097",
                "සඳුන් දිල්හාරා",
                "විද්‍යාව",
                "11",
                1700,
                "Paid",
                2,
                "2011-06-05"
        ],
        [
                "STU098",
                "ඔෂානි චමෝද්",
                "ICT",
                "12",
                2500,
                "Unpaid",
                3,
                "1998-11-12"
        ],
        [
                "STU099",
                "මනුල වික්‍රමසිංහ",
                "සංගීතය",
                "13",
                2500,
                "Arrears",
                4,
                "1999-04-19"
        ],
        [
                "STU100",
                "කවිඳු සංකල්ප",
                "ඉංග්‍රීසි",
                "3",
                1000,
                "FIFO Due",
                0,
                "2000-09-26"
        ]
];

    const FLAG = 'ganithagedara_seed_100_done_v1';
    const BACKUP = 'ganithagedara_pre_seed_backup_v1';

    function runSeed(force = false) {
        if (!force && localStorage.getItem(FLAG) === '1') return;

        if (Array.isArray(window.students) && !localStorage.getItem(BACKUP)) {
            localStorage.setItem(BACKUP, JSON.stringify(window.students));
        }

        const curMonth = (typeof window.currentMonth === 'string' && window.currentMonth) ? window.currentMonth : '2026-12';
        const [y, m] = curMonth.split('-').map(Number);
        const prev1 = `${new Date(y, m - 2, 1).getFullYear()}-${String(new Date(y, m - 2, 1).getMonth() + 1).padStart(2, '0')}`;
        const prev2 = `${new Date(y, m - 3, 1).getFullYear()}-${String(new Date(y, m - 3, 1).getMonth() + 1).padStart(2, '0')}`;
        let datesMap = {};
        try { datesMap = JSON.parse(localStorage.getItem('ganithagedara_fee_paid_dates_v1') || '{}') || {}; } catch (_) {}

        const seeded = ROSTER_100.map(([id, name, subject, grade, fee, status, att, dob], i) => {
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

        window.students = seeded;
        localStorage.setItem('ganithagedara_students_v3', JSON.stringify(seeded));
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
        localStorage.setItem('ganithagedara_students_v3', raw);
        localStorage.removeItem(FLAG);
        if (typeof persistData === 'function') persistData();
        if (typeof refreshAllUI === 'function') refreshAllUI();
    };

    const start = () => setTimeout(() => runSeed(true), 500);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
})();
