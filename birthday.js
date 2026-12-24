// ==================== MIDNIGHT (00:00:00) AUTOMATIC MULTI-COLOR BIRTHDAY PNG ENGINE ====================
// File name: birthday.js (With Strict Yearly Deduplication — No Duplicate Greetings!)

const BIRTHDAY_SENT_LOG_KEY = 'ganithagedara_birthday_sent_v1';
const BIRTHDAY_THEME_PREF_KEY = 'ganithagedara_birthday_theme_v1';

const BIRTHDAY_THEMES = {
    maroon_gold: {
        name: 'රතු-දුඹුරු & රන්වන් (Signature)',
        bg0: '#881337', bg1: '#58111c', bg2: '#23060a',
        accent: '#facc15', accentSoft: 'rgba(250, 204, 21, 0.45)',
        title: '#ffffff', wish: '#fef3c7', pillBg: 'rgba(255,255,255,0.16)',
        badgeBg: '#3b0b12',
        sparkles: ['#facc15', '#fde047', '#ffffff', '#fbbf24', '#f472b6']
    },
    royal_blue: {
        name: 'රාජකීය නිල් & අහස් නිල්',
        bg0: '#1d4ed8', bg1: '#1e3a8a', bg2: '#0f172a',
        accent: '#38bdf8', accentSoft: 'rgba(56, 189, 248, 0.45)',
        title: '#ffffff', wish: '#e0f2fe', pillBg: 'rgba(255,255,255,0.16)',
        badgeBg: '#0c234d',
        sparkles: ['#38bdf8', '#fde047', '#ffffff', '#7dd3fc', '#a78bfa']
    },
    emerald_gold: {
        name: 'පච්ච කොළ & රන්වන්',
        bg0: '#047857', bg1: '#064e3b', bg2: '#022c22',
        accent: '#fbbf24', accentSoft: 'rgba(251, 191, 36, 0.45)',
        title: '#ffffff', wish: '#d1fae5', pillBg: 'rgba(255,255,255,0.16)',
        badgeBg: '#023b2c',
        sparkles: ['#fbbf24', '#34d399', '#ffffff', '#fde047', '#6ee7b7']
    },
    purple_rose: {
        name: 'දම් & රෝස-රන්වන්',
        bg0: '#7e22ce', bg1: '#4c1d95', bg2: '#1e1b4b',
        accent: '#f472b6', accentSoft: 'rgba(244, 114, 182, 0.45)',
        title: '#ffffff', wish: '#fce7f3', pillBg: 'rgba(255,255,255,0.16)',
        badgeBg: '#2e1065',
        sparkles: ['#f472b6', '#facc15', '#ffffff', '#c084fc', '#f9a8d4']
    }
};

// Strict check: has this student already been greeted this year?
function isBirthdayAlreadyGreetedThisYear(stuId) {
    const yearStr = String(new Date().getFullYear());
    const logKey = `${yearStr}|${stuId}`;
    const sentLog = loadBirthdaySentLog();
    return Boolean(sentLog[logKey] && sentLog[logKey].status === 'SENT');
}

// Mark student as greeted for the current year (prevents any duplicate)
function markBirthdayGreetedThisYear(stuId, mode = 'MANUAL', groupName = '') {
    const yearStr = String(new Date().getFullYear());
    const logKey = `${yearStr}|${stuId}`;
    const sentLog = loadBirthdaySentLog();
    sentLog[logKey] = {
        at: new Date().toISOString(),
        status: 'SENT',
        mode,
        groupName
    };
    saveBirthdaySentLog(sentLog);
}

function loadBirthdayThemePref() {
    return localStorage.getItem(BIRTHDAY_THEME_PREF_KEY) || 'AUTO';
}
function saveBirthdayThemePref(val) {
    localStorage.setItem(BIRTHDAY_THEME_PREF_KEY, val);
    renderBirthdayThemeGallery();
    if (typeof showToast === 'function') {
        showToast(val === 'AUTO' ? 'උපන්දින PNG වර්ණ ස්වයංක්‍රීයව මාරු වන ලෙස සකසන ලදී!' : `උපන්දින PNG වර්ණය "${BIRTHDAY_THEMES[val]?.name || val}" ලෙස සකසන ලදී!`, 'success');
    }
}
function pickBirthdayTheme(stu, forcedTheme = null) {
    if (forcedTheme && BIRTHDAY_THEMES[forcedTheme]) return BIRTHDAY_THEMES[forcedTheme];
    const pref = loadBirthdayThemePref();
    if (pref !== 'AUTO' && BIRTHDAY_THEMES[pref]) return BIRTHDAY_THEMES[pref];
    const keys = Object.keys(BIRTHDAY_THEMES);
    const seed = String((stu && stu.id) || '').split('').reduce((a, c) => a + c.charCodeAt(0), new Date().getDate());
    return BIRTHDAY_THEMES[keys[seed % keys.length]];
}

function loadBirthdaySentLog() {
    try { return JSON.parse(localStorage.getItem(BIRTHDAY_SENT_LOG_KEY) || '{}') || {}; }
    catch (e) { return {}; }
}
function saveBirthdaySentLog(obj) {
    localStorage.setItem(BIRTHDAY_SENT_LOG_KEY, JSON.stringify(obj));
}

function loadImageFromUrl(src) {
    return new Promise((resolve) => {
        if (!src) { resolve(null); return; }
        let done = false;
        const finish = (val) => { if (!done) { done = true; resolve(val); } };
        const timer = setTimeout(() => finish(null), 1000);
        try {
            const img = new Image();
            if (!String(src).startsWith('data:')) img.crossOrigin = 'anonymous';
            img.onload = () => { clearTimeout(timer); finish(img); };
            img.onerror = () => { clearTimeout(timer); finish(null); };
            img.src = src;
        } catch (e) {
            clearTimeout(timer);
            finish(null);
        }
    });
}

async function generateBirthdayGreetingImageDataUrl(stu, forcedTheme = null, skipLogo = false) {
    const t = pickBirthdayTheme(stu, forcedTheme);
    const width = 1080;
    const height = 1080;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    const bgGrad = ctx.createRadialGradient(width / 2, 320, 80, width / 2, height / 2, 760);
    bgGrad.addColorStop(0, t.bg0);
    bgGrad.addColorStop(0.55, t.bg1);
    bgGrad.addColorStop(1, t.bg2);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = t.accent;
    ctx.lineWidth = 10;
    ctx.strokeRect(32, 32, width - 64, height - 64);
    ctx.strokeStyle = t.accentSoft;
    ctx.lineWidth = 3;
    ctx.strokeRect(48, 48, width - 96, height - 96);

    const sparklePts = [
        [120, 140, 11], [960, 160, 13], [160, 320, 8], [920, 300, 9],
        [130, 820, 12], [940, 800, 11], [210, 210, 7], [870, 220, 8],
        [190, 680, 7], [890, 690, 9], [280, 120, 6], [800, 115, 7],
        [115, 520, 6], [965, 540, 6]
    ];
    sparklePts.forEach(([x, y, r], i) => {
        ctx.fillStyle = t.sparkles[i % t.sparkles.length];
        ctx.globalAlpha = 0.78;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.globalAlpha = 1;

    const logoImg = (!skipLogo && typeof loadGGLogoAsImage === 'function') ? await loadGGLogoAsImage('#ffffff') : null;
    if (logoImg) {
        const lw = 225;
        const lh = lw * (1076 / 2069);
        ctx.drawImage(logoImg, (width - lw) / 2, 74, lw, lh);
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = t.accent;
    ctx.font = 'bold 34px "Noto Sans Sinhala", "Inter", sans-serif';
    ctx.fillText("වල්ගම ගණිතගෙදරින් සු'පැතුම්", width / 2, 238);

    ctx.fillStyle = t.title;
    ctx.font = 'bold 62px "Noto Sans Sinhala", "Inter", sans-serif';
    ctx.fillText('සුභ උපන්දිනයක් වේවා...', width / 2, 336);

    const centerY = 485;
    const radius = 105;
    ctx.save();
    ctx.beginPath();
    ctx.arc(width / 2, centerY, radius + 8, 0, Math.PI * 2);
    ctx.fillStyle = t.accent;
    ctx.fill();
    ctx.closePath();

    const photoImg = stu && stu.photo ? await loadImageFromUrl(stu.photo) : null;
    if (photoImg) {
        ctx.beginPath();
        ctx.arc(width / 2, centerY, radius, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(photoImg, width / 2 - radius, centerY - radius, radius * 2, radius * 2);
    } else {
        ctx.beginPath();
        ctx.arc(width / 2, centerY, radius, 0, Math.PI * 2);
        ctx.fillStyle = t.badgeBg;
        ctx.fill();
        ctx.fillStyle = t.accent;
        ctx.font = 'bold 88px sans-serif';
        ctx.fillText('🎂', width / 2, centerY + 30);
    }
    ctx.restore();

    const subj = stu ? getStuSubject(stu) : DEFAULT_SUBJECT;
    const stuName = (stu && stu.name) ? stu.name : 'කවිඳු සංකල්ප';
    const stuId = (stu && stu.id) ? stu.id : 'STU001';
    const stuGrade = (stu && stu.grade) ? stu.grade : '11';

    ctx.fillStyle = t.accent;
    ctx.font = 'bold 54px "Noto Sans Sinhala", "Inter", sans-serif';
    ctx.fillText(String(stuName), width / 2, 668);

    ctx.fillStyle = t.pillBg;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(width / 2 - 270, 694, 540, 56, 28);
    } else {
        ctx.rect(width / 2 - 270, 694, 540, 56);
    }
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 26px "Noto Sans Sinhala", "Inter", sans-serif';
    ctx.fillText(`${stuId}  •  ${subj}  •  ${stuGrade} ශ්‍රේණිය`, width / 2, 731);

    ctx.fillStyle = t.wish;
    ctx.font = '600 28px "Noto Sans Sinhala", "Inter", sans-serif';
    ctx.fillText('"ඔබ උත්සාහවන්තයෙක් නම් කිසිඳු වර්ෂයක් අසුභ නොවේ"', width / 2, 836);

    ctx.fillStyle = t.accent;
    ctx.fillRect(140, 908, width - 280, 3);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 34px "Noto Sans Sinhala", "Inter", sans-serif';
    ctx.fillText('රොෂාන් මාරඹගේ', width / 2, 962);
    ctx.fillStyle = t.accent;
    ctx.font = 'bold 24px "Inter", "Noto Sans Sinhala", sans-serif';
    ctx.fillText('වල්ගම - ගණිතගෙදර - 077 33 89 479', width / 2, 1004);

    return canvas.toDataURL('image/png');
}

async function downloadBirthdaySamplePng(themeKey) {
    const stu = (students && students[0]) || { id: 'STU001', name: 'කවිඳු සංකල්ප', subject: DEFAULT_SUBJECT, grade: '11' };
    const url = await generateBirthdayGreetingImageDataUrl(stu, themeKey);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GanithaGedara_Birthday_${themeKey}.png`;
    a.click();
    if (typeof showToast === 'function') showToast(`${BIRTHDAY_THEMES[themeKey]?.name || themeKey} PNG බාගත විය!`, 'success');
}

async function renderBirthdayThemeGallery() {
    const wrap = document.getElementById('bday-theme-gallery-grid');
    const sel = document.getElementById('bday-theme-select');
    if (sel) sel.value = loadBirthdayThemePref();
    if (!wrap) return;
    const stu = (students && students[0]) || { id: 'STU001', name: 'කවිඳු සංකල්ප', subject: DEFAULT_SUBJECT, grade: '11' };
    const keys = Object.keys(BIRTHDAY_THEMES);
    const pref = loadBirthdayThemePref();
    const cards = await Promise.all(keys.map(async (k) => {
        const url = await generateBirthdayGreetingImageDataUrl(stu, k);
        const active = pref === k ? 'ring-2 ring-yellow-400 border-yellow-400' : 'border-slate-700';
        return `
            <div class="rounded-2xl bg-slate-950/90 border ${active} p-2 space-y-1.5">
                <img src="${url}" alt="${BIRTHDAY_THEMES[k].name}" class="w-full rounded-xl shadow">
                <div class="text-[10px] font-bold text-slate-200 text-center truncate">${BIRTHDAY_THEMES[k].name}</div>
                <div class="grid grid-cols-2 gap-1">
                    <button type="button" onclick="saveBirthdayThemePref('${k}')" class="py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-yellow-300 font-bold text-[10px] cursor-pointer">තෝරන්න</button>
                    <button type="button" onclick="downloadBirthdaySamplePng('${k}')" class="py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] cursor-pointer">PNG</button>
                </div>
            </div>
        `;
    }));
    wrap.innerHTML = cards.join('');
}

async function dispatchStudentBirthdayToGroup(stu, isManualTest = false, forcedTheme = null) {
    if (!stu) return false;

    // BLOCK DUPLICATE GREETING FOR THE SAME STUDENT IN THE SAME YEAR
    if (!isManualTest && isBirthdayAlreadyGreetedThisYear(stu.id)) {
        if (typeof showToast === 'function') {
            showToast(`අවහිර කෙරිණි: ${stu.name} (${stu.id}) ගේ මෙම වසරේ උපන්දින සුභ පැතුම දැනටමත් යවා ඇත!`, 'info');
        }
        return false;
    }

    const cfg = (typeof loadMonthlyAutoConfig === 'function') ? loadMonthlyAutoConfig() : { webhookUrl: '', apiToken: '', groupConfigs: {} };
    const subj = getStuSubject(stu);
    const grd = String(stu.grade);
    const grp = (typeof getClassGroupInfo === 'function') ? getClassGroupInfo(subj, grd, stu) : { groupName: `වල්ගම ගණිතගෙදර - ${subj} (${grd})`, groupLink: '' };
    const key = makeSubjGradeKey(subj, grd);
    const groupId = (cfg.groupConfigs && cfg.groupConfigs[key] && cfg.groupConfigs[key].groupId) || '';

    const imageBase64 = await generateBirthdayGreetingImageDataUrl(stu, forcedTheme);
    const caption = [
        `🎉 *වල්ගම ගණිතගෙදරින් සු'පැතුම්*\n🎂 *සුභ උපන්දිනයක් වේවා... ${stu.name}!*`,
        ``,
        `"ඔබ උත්සාහවන්තයෙක් නම් කිසිඳු වර්ෂයක් අසුභ නොවේ"\n(${stu.id} • ${subj} • ${grd} ශ්‍රේණිය)`,
        ``,
        `*රොෂාන් මාරඹගේ*`,
        `වල්ගම - ගණිතගෙදර - 077 33 89 479`
    ].join('\n');

    if (!cfg.webhookUrl) {
        if (typeof openBirthdayInstantModal === 'function') {
            openBirthdayInstantModal(stu, imageBase64, caption, grp);
        } else if (isManualTest) {
            const a = document.createElement('a');
            a.href = imageBase64;
            a.download = `Birthday_${stu.id}.png`;
            a.click();
        }
        return false;
    }

    try {
        const headers = { 'Content-Type': 'application/json' };
        if (cfg.apiToken) headers['Authorization'] = `Bearer ${cfg.apiToken}`;
        const resp = await fetch(cfg.webhookUrl, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                event: 'STUDENT_BIRTHDAY_GREETING',
                format: 'PNG',
                silentAutoDispatch: true,
                isManualTest,
                studentId: stu.id,
                studentName: stu.name,
                dob: stu.dob || '',
                subject: subj,
                grade: grd,
                groupName: grp.groupName,
                groupId,
                waGroupLink: grp.groupLink,
                caption,
                imageBase64,
                sentAt: new Date().toISOString()
            })
        });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        if (!isManualTest) {
            markBirthdayGreetedThisYear(stu.id, 'WEBHOOK', grp.groupName);
        }
        return true;
    } catch (err) {
        const yearKey = `${new Date().getFullYear()}|${stu.id}`;
        const sentLog = loadBirthdaySentLog();
        sentLog[yearKey] = { at: new Date().toISOString(), status: 'FAILED', error: String(err.message || err) };
        saveBirthdaySentLog(sentLog);
        return false;
    }
}

const _bdayPromptedThisSession = new Set();

function isAdminDashboardVisible() {
    const app = document.getElementById('app-container');
    return Boolean(app && !app.classList.contains('hidden'));
}

function updateTodayBirthdayBadge() {
    const badge = document.getElementById('today-bday-count-badge');
    const btn = document.getElementById('btn-today-birthdays');
    // Only count students who have NOT been greeted yet this year
    const count = (typeof getTodayBirthdayStudents === 'function')
        ? getTodayBirthdayStudents().filter(s => !isBirthdayAlreadyGreetedThisYear(s.id)).length
        : 0;
    if (badge) badge.textContent = String(count);
    if (btn) {
        btn.classList.toggle('animate-pulse', count > 0);
        btn.classList.toggle('ring-2', count > 0);
        btn.classList.toggle('ring-pink-400', count > 0);
    }
}

function openTodayBirthdaysManually() {
    updateTodayBirthdayBadge();
    const todayAll = getTodayBirthdayStudents();
    const dueOnly = todayAll.filter(s => !isBirthdayAlreadyGreetedThisYear(s.id));

    if (!todayAll.length) {
        const nowD = new Date();
        const mmdd = `${String(nowD.getMonth() + 1).padStart(2, '0')}-${String(nowD.getDate()).padStart(2, '0')}`;
        if (typeof showToast === 'function') {
            showToast(`අද (${mmdd}) උපන්දිනය යෙදී ඇති ලියාපදිංචි සිසුන් නොමැත. "Test කාඩ්පත" බොත්තමෙන් කාඩ්පත පරීක්ෂා කළ හැක.`, 'info');
        }
        return;
    }
    if (!dueOnly.length) {
        if (typeof showToast === 'function') {
            showToast(`අද උපන්දින ඇති සියලුම සිසුන්ට මෙම වසරේ සුභ පැතුම් දැනටමත් යවා ඇත!`, 'success');
        }
        return;
    }
    openBirthdayApprovalModalForStudents(dueOnly);
}

function openBirthdayTestPreview() {
    const sample = (students && students.length >= 2)
        ? [students[0], students[1]]
        : [(students && students[0]) || { id: 'STU001', name: 'කවිඳු සංකල්ප', subject: DEFAULT_SUBJECT, grade: '11', dob: getTodayDateKey() }];
    openBirthdayApprovalModalForStudents(sample);
}

async function checkAndDispatchTodayBirthdays() {
    updateTodayBirthdayBadge();
    const cfg = (typeof loadMonthlyAutoConfig === 'function') ? loadMonthlyAutoConfig() : { webhookUrl: '' };
    const now = new Date();
    const mmdd = `${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const yearStr = String(now.getFullYear());
    const themeKeys = Object.keys(BIRTHDAY_THEMES);

    const dueToday = (students || []).filter(stu => {
        if (!stu || !stu.dob || !/^\d{4}-\d{2}-\d{2}$/.test(stu.dob)) return false;
        if (stu.dob.slice(5, 10) !== mmdd) return false;
        return !isBirthdayAlreadyGreetedThisYear(stu.id);
    });

    if (!dueToday.length) return;

    if (!cfg.webhookUrl) {
        if (!isAdminDashboardVisible()) return;
        const unprompted = dueToday.filter(s => !_bdayPromptedThisSession.has(`${yearStr}|${mmdd}|${s.id}`));
        if (!unprompted.length) return;
        dueToday.forEach(s => _bdayPromptedThisSession.add(`${yearStr}|${mmdd}|${s.id}`));
        await openBirthdayApprovalModalForStudents(dueToday);
        return;
    }

    for (let i = 0; i < dueToday.length; i++) {
        const stu = dueToday[i];
        const forcedTheme = dueToday.length >= 2 ? themeKeys[i % themeKeys.length] : null;
        await dispatchStudentBirthdayToGroup(stu, false, forcedTheme);
    }
}

function maybeTriggerInstantBirthdayOnEnroll(stu) {
    if (!stu || !stu.dob || !/^\d{4}-\d{2}-\d{2}$/.test(stu.dob)) return false;
    const nowD = new Date();
    const todayMmDd = `${String(nowD.getMonth() + 1).padStart(2, '0')}-${String(nowD.getDate()).padStart(2, '0')}`;
    if (stu.dob.slice(5, 10) !== todayMmDd) return false;
    if (isBirthdayAlreadyGreetedThisYear(stu.id)) return false;
    setTimeout(() => {
        dispatchStudentBirthdayToGroup(stu, false).then(ok => {
            if (typeof showToast === 'function') {
                if (ok) {
                    showToast(`🎂 ${stu.name} ගේ උපන්දිනය අදයි! සුභ පැතුම් PNG එක WhatsApp කණ්ඩායමට ස්වයංක්‍රීයව යවන ලදී!`, 'success');
                } else {
                    showToast(`🎂 ${stu.name} ගේ උපන්දිනය අදයි! (Webhook URL නොමැති නම් WhatsApp Hub හි PNG බාගත හැක)`, 'info');
                }
            }
        });
    }, 220);
    return true;
}

function scheduleNextMidnightBirthdayCheck() {
    const now = new Date();
    const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 500);
    const msUntilMidnight = Math.max(1000, nextMidnight.getTime() - now.getTime());
    setTimeout(async () => {
        await checkAndDispatchTodayBirthdays();
        scheduleNextMidnightBirthdayCheck();
    }, msUntilMidnight);
}

// Wrap Copy / Share / Download actions so manual sends are ALSO locked for this year!
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const origCopy = window.copyAndOpenSingleBirthdayGroup;
        if (typeof origCopy === 'function') {
            window.copyAndOpenSingleBirthdayGroup = async function(idx) {
                const it = (typeof pendingBirthdayApprovalItems !== 'undefined') ? pendingBirthdayApprovalItems[idx] : null;
                if (it && it.stu) {
                    markBirthdayGreetedThisYear(it.stu.id, 'MANUAL_COPY', it.grp?.groupName || '');
                    updateTodayBirthdayBadge();
                }
                return origCopy.apply(this, arguments);
            };
        }
        const origShare = window.shareSingleBirthdayItem;
        if (typeof origShare === 'function') {
            window.shareSingleBirthdayItem = async function(idx) {
                const it = (typeof pendingBirthdayApprovalItems !== 'undefined') ? pendingBirthdayApprovalItems[idx] : null;
                if (it && it.stu) {
                    markBirthdayGreetedThisYear(it.stu.id, 'MANUAL_SHARE', it.grp?.groupName || '');
                    updateTodayBirthdayBadge();
                }
                return origShare.apply(this, arguments);
            };
        }
        renderBirthdayThemeGallery();
        checkAndDispatchTodayBirthdays();
        scheduleNextMidnightBirthdayCheck();
    }, 1000);
    setInterval(checkAndDispatchTodayBirthdays, 30000);
});
