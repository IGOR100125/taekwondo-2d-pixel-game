(function () {
    "use strict";

    const CANVAS_W = 480;
    const CANVAS_H = 270;
    const FLOOR_Y = 232;
    const ARENA_LEFT = 42;
    const ARENA_RIGHT = CANVAS_W - 42;

    const GRAVITY = 0.50;
    const JUMP_VELOCITY = -8.8;
    const ROUND_SECONDS = 60;
    const POINT_GAP_LIMIT = 12;
    const MAX_GAMJEOM = 5;
    const STEP_COOLDOWN_FRAMES = 74;
    const COMBO_WINDOW_FRAMES = 24;

    const PALETTE_CHUNG = {
    gearMain: "#2563eb",
    gearDark: "#1e3a8a",
    gearLight: "#60a5fa",
    accent: "#93c5fd"
    };

    const PALETTE_HONG = {
    gearMain: "#dc2626",
    gearDark: "#7f1d1d",
    gearLight: "#f87171",
    accent: "#fca5a5"
    };

    // Data 9 Jurus Taekwondo dengan tempo seimbang & biaya stamina/keseimbangan
    const MOVES = {
    jireugi: {
        key: "jireugi",
        shortLabel: "JIREUGI",
        fullLabel: "JIREUGI (Pukulan Lurus Hogu)",
        points: 1,
        zone: "mid",
        impactType: "gut_fold",
        startup: 6,
        active: 6,
        recovery: 10,
        staminaCost: 7,
        balanceDrop: 8,
        knockback: 5.4,
        launchVy: -0.6,
        hitstun: 14,
        boxOffsetX: 18,
        boxOffsetY: -74,
        boxW: 34,
        boxH: 18,
        hitstop: 3,
        shake: 2.2,
        trailColor: "#f8fafc",
        shortcut: "1 / J"
    },
    apChagi: {
        key: "apChagi",
        shortLabel: "AP CHAGI",
        fullLabel: "AP CHAGI (Tendangan Depan Hogu)",
        points: 2,
        zone: "mid",
        impactType: "gut_fold",
        startup: 8,
        active: 7,
        recovery: 12,
        staminaCost: 11,
        balanceDrop: 16,
        knockback: 8.8,
        launchVy: -1.4,
        hitstun: 17,
        boxOffsetX: 20,
        boxOffsetY: -74,
        boxW: 48,
        boxH: 20,
        hitstop: 4,
        shake: 3.2,
        trailColor: "#38bdf8",
        shortcut: "2 / K"
    },
    dollyoChagi: {
        key: "dollyoChagi",
        shortLabel: "DOLLYO",
        fullLabel: "DOLLYO CHAGI (Tendangan Melingkar Pinggul)",
        points: 2,
        zone: "mid",
        impactType: "snap_back",
        startup: 9,
        active: 7,
        recovery: 13,
        staminaCost: 13,
        balanceDrop: 20,
        knockback: 10.4,
        launchVy: -1.7,
        hitstun: 18,
        boxOffsetX: 22,
        boxOffsetY: -86,
        boxW: 54,
        boxH: 24,
        hitstop: 5,
        shake: 4.0,
        trailColor: "#60a5fa",
        shortcut: "3 / L"
    },
    yeopChagi: {
        key: "yeopChagi",
        shortLabel: "YEOP",
        fullLabel: "YEOP CHAGI (Tendangan Samping Dorong)",
        points: 2,
        zone: "mid",
        impactType: "heavy_knockback",
        startup: 10,
        active: 8,
        recovery: 15,
        staminaCost: 15,
        balanceDrop: 24,
        knockback: 18.8,
        launchVy: -3.8,
        hitstun: 21,
        boxOffsetX: 22,
        boxOffsetY: -72,
        boxW: 58,
        boxH: 20,
        hitstop: 5,
        shake: 4.8,
        trailColor: "#34d399",
        shortcut: "4 / U"
    },
    naeryeoChagi: {
        key: "naeryeoChagi",
        shortLabel: "NAERYEO",
        fullLabel: "NAERYEO CHAGI (Tendangan Kapak Kepala)",
        points: 3,
        zone: "high",
        impactType: "crush_down",
        startup: 13,
        active: 7,
        recovery: 17,
        staminaCost: 18,
        balanceDrop: 36,
        knockback: 4.5,
        launchVy: 4.2,
        hitstun: 22,
        boxOffsetX: 16,
        boxOffsetY: -118,
        boxW: 46,
        boxH: 42,
        hitstop: 6,
        shake: 5.5,
        trailColor: "#fbbf24",
        shortcut: "5 / I"
    },
    eolgulApChagi: {
        key: "eolgulApChagi",
        shortLabel: "EOLGUL AP",
        fullLabel: "EOLGUL AP CHAGI (Tendangan Depan Tinggi Kepala)",
        points: 3,
        zone: "high",
        impactType: "snap_back",
        startup: 10,
        active: 7,
        recovery: 14,
        staminaCost: 16,
        balanceDrop: 30,
        knockback: 8.5,
        launchVy: -2.3,
        hitstun: 20,
        boxOffsetX: 18,
        boxOffsetY: -116,
        boxW: 46,
        boxH: 28,
        hitstop: 5,
        shake: 4.5,
        trailColor: "#a3e635",
        shortcut: "8 / Y"
    },
    dwiChagi: {
        key: "dwiChagi",
        shortLabel: "DWI CHAGI",
        fullLabel: "DWI CHAGI (Tendangan Putar Belakang 180°)",
        points: 4,
        zone: "high",
        impactType: "spin_launch",
        startup: 14,
        active: 7,
        recovery: 18,
        staminaCost: 22,
        balanceDrop: 46,
        knockback: 16.0,
        launchVy: -3.0,
        hitstun: 23,
        boxOffsetX: 20,
        boxOffsetY: -88,
        boxW: 56,
        boxH: 28,
        hitstop: 7,
        shake: 6.2,
        trailColor: "#f472b6",
        shortcut: "6 / O"
    },
    dolgaeChagi: {
        key: "dolgaeChagi",
        shortLabel: "DOLGAE",
        fullLabel: "DOLGAE CHAGI (Tendangan Tornado 360°)",
        points: 4,
        zone: "high",
        impactType: "spin_launch",
        startup: 14,
        active: 7,
        recovery: 18,
        staminaCost: 23,
        balanceDrop: 52,
        knockback: 15.0,
        launchVy: -5.8,
        hitstun: 24,
        boxOffsetX: 20,
        boxOffsetY: -104,
        boxW: 58,
        boxH: 34,
        hitstop: 7,
        shake: 6.5,
        trailColor: "#22d3ee",
        shortcut: "7 / P"
    },
    dwiHurigi: {
        key: "dwiHurigi",
        shortLabel: "DWI HURIGI",
        fullLabel: "DWI HURIGI (Tendangan Kait Putar Kepala 5 Poin)",
        points: 5,
        zone: "high",
        impactType: "snap_back",
        startup: 15,
        active: 8,
        recovery: 19,
        staminaCost: 25,
        balanceDrop: 55,
        knockback: 14.2,
        launchVy: -3.5,
        hitstun: 25,
        boxOffsetX: 18,
        boxOffsetY: -118,
        boxW: 58,
        boxH: 32,
        hitstop: 8,
        shake: 7.2,
        trailColor: "#fb7185",
        shortcut: "9 / H"
    }
    };

    const MOVE_ORDER = [
    MOVES.jireugi,
    MOVES.apChagi,
    MOVES.dollyoChagi,
    MOVES.yeopChagi,
    MOVES.naeryeoChagi,
    MOVES.eolgulApChagi,
    MOVES.dwiChagi,
    MOVES.dolgaeChagi,
    MOVES.dwiHurigi
    ];

    // 4 Profil AI Taekwondo Prestasi dengan tempo pertandingan yang natural
    const AI_PROFILES = {
    normal: {
        key: "normal",
        label: "NORMAL",
        thinkMin: 22,
        thinkMax: 34,
        walkSpeed: 1.75,
        blockChance: 0.25,
        cutKickChance: 0.12,
        stepChance: 0.22,
        doubleStepChance: 0.15,
        comboFollowChance: 0.22,
        whiffPunishChance: 0.16,
        edgeAwareness: 0.28
    },
    hard: {
        key: "hard",
        label: "HARD",
        thinkMin: 15,
        thinkMax: 24,
        walkSpeed: 2.15,
        blockChance: 0.46,
        cutKickChance: 0.32,
        edgeAwareness: 0.96
    }, 
    legend: {
        key: "legend",
        label: "LEGEND",
        thinkMin: 1,
        thinkMax: 3,
        walkSpeed: 3.25,
        blockChance: 0.97,
        cutKickChance: 0.84,
        stepChance: 0.98,
        doubleStepChance: 0.92,
        comboFollowChance: 0.98,
        whiffPunishChance: 0.99,
        knockdownHuntChance: 0.99,
        blockCounterChance: 0.96,
        reactiveFrameChance: 0.98,
        backstepCounterChance: 0.94,
        staminaThreshold: 12,
        edgeAwareness: 1.00
    }
    };

    // Konfigurasi kewaspadaan batas matras per level AI
    const BOUNDARY_AWARENESS = {
    normal: {
        dangerMargin: 44,
        cornerMargin: 24,
        pivotStepChance: 0.35,
        counterChance: 0.30,
        jumpEscapeChance: 0.12
    },
    hard: {
        dangerMargin: 56,
        cornerMargin: 30,
        pivotStepChance: 0.62,
        counterChance: 0.55,
        jumpEscapeChance: 0.22
    },
    olympic: {
        dangerMargin: 70,
        cornerMargin: 36,
        pivotStepChance: 0.84,
        counterChance: 0.78,
        jumpEscapeChance: 0.34
    },
    legend: {
        dangerMargin: 84,
        cornerMargin: 42,
        pivotStepChance: 0.96,
        counterChance: 0.92,
        jumpEscapeChance: 0.45
    }
    };

    // Web Audio API Retro Synthesizer
    class SoundSynth {
    constructor() {
        this.ctx = null;
    }

    unlock() {
        if (!this.ctx && typeof window !== "undefined") {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
            this.ctx = new AudioCtx();
        }
        }
        if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
        }
    }

    tone(freqStart, freqEnd, duration, type, gainVal, delay) {
        this.unlock();
        if (!this.ctx) return;
        try {
        const startAt = this.ctx.currentTime + (delay || 0);
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type || "square";
        osc.frequency.setValueAtTime(freqStart, startAt);
        if (freqEnd && freqEnd > 0) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), startAt + duration);
        }
        gain.gain.setValueAtTime(gainVal || 0.07, startAt);
        gain.gain.exponentialRampToValueAtTime(0.001, startAt + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(startAt);
        osc.stop(startAt + duration);
        } catch (err) {
        // Abaikan error audio jika diblokir browser
        }
    }

    footwork(kind) {
        if (kind === "step2") {
        this.tone(240, 380, 0.06, "triangle", 0.05, 0);
        this.tone(310, 460, 0.07, "triangle", 0.05, 0.05);
        } else {
        this.tone(190, 270, 0.06, "triangle", 0.045, 0);
        }
    }

    jump() {
        this.tone(220, 480, 0.12, "triangle", 0.06, 0);
    }

    whiff(moveKey) {
        if (moveKey === "dolgaeChagi" || moveKey === "dwiHurigi") {
        this.tone(220, 560, 0.11, "triangle", 0.08, 0);
        this.tone(520, 105, 0.15, "sawtooth", 0.07, 0.08);
        } else if (moveKey === "dwiChagi" || moveKey === "naeryeoChagi" || moveKey === "eolgulApChagi") {
        this.tone(280, 80, 0.15, "triangle", 0.08, 0);
        } else {
        this.tone(240, 100, 0.09, "triangle", 0.06, 0);
        }
    }

    scoreHit(points) {
        this.tone(130, 48, 0.13, "sawtooth", 0.11, 0);
        if (points >= 5) {
        this.tone(587.33, 587.33, 0.06, "square", 0.07, 0.02);
        this.tone(783.99, 783.99, 0.06, "square", 0.07, 0.08);
        this.tone(987.77, 987.77, 0.06, "square", 0.07, 0.14);
        this.tone(1174.66, 1174.66, 0.16, "square", 0.08, 0.20);
        } else if (points === 4) {
        this.tone(587.33, 587.33, 0.07, "square", 0.07, 0.03);
        this.tone(783.99, 783.99, 0.07, "square", 0.07, 0.10);
        this.tone(1046.5, 1046.5, 0.14, "square", 0.08, 0.17);
        } else if (points === 3) {
        this.tone(523.25, 523.25, 0.07, "square", 0.07, 0.04);
        this.tone(783.99, 783.99, 0.13, "square", 0.08, 0.11);
        } else {
        this.tone(523.25, 659.25, 0.11, "square", 0.07, 0.04);
        }
    }

    knockdownThud() {
        this.tone(115, 36, 0.22, "sawtooth", 0.13, 0);
        this.tone(85, 32, 0.18, "triangle", 0.1, 0.12);
    }

    block() {
        this.tone(420, 230, 0.08, "square", 0.06, 0);
    }

    gamjeom() {
        this.tone(210, 175, 0.12, "sawtooth", 0.07, 0);
        this.tone(165, 130, 0.15, "sawtooth", 0.07, 0.11);
    }

    bell() {
        this.tone(150, 115, 0.42, "triangle", 0.1, 0);
        this.tone(300, 230, 0.34, "sine", 0.06, 0.02);
    }
    }

    const sfx = new SoundSynth();

    // DOM References
    const canvas = document.getElementById("game-canvas");
    const ctx = canvas.getContext("2d");

    const elChungScore = document.getElementById("hud-chung-score");
    const elHongScore = document.getElementById("hud-hong-score");
    const elChungGj = document.getElementById("hud-chung-gj");
    const elHongGj = document.getElementById("hud-hong-gj");
    const elChungStam = document.getElementById("hud-chung-stam");
    const elHongStam = document.getElementById("hud-hong-stam");
    const elChungBal = document.getElementById("hud-chung-bal");
    const elHongBal = document.getElementById("hud-hong-bal");
    const elChungBalText = document.getElementById("hud-chung-bal-text");
    const elHongBalText = document.getElementById("hud-hong-bal-text");

    const elChungR1 = document.getElementById("chung-r1");
    const elChungR2 = document.getElementById("chung-r2");
    const elHongR1 = document.getElementById("hong-r1");
    const elHongR2 = document.getElementById("hong-r2");
    const elRoundLabel = document.getElementById("hud-round-label");
    const elTimer = document.getElementById("hud-timer");
    const elStepStatus = document.getElementById("hud-step-status");

    const elOverlay = document.getElementById("overlay-screen");
    const elOverlayKicker = document.getElementById("overlay-kicker");
    const elOverlayTitle = document.getElementById("overlay-title");
    const elOverlayDesc = document.getElementById("overlay-desc");
    const elBtnStartMatch = document.getElementById("btn-start-match");

    const elGuideModal = document.getElementById("guide-modal");
    const elGuideGrid = document.getElementById("guide-grid-items");
    const elMovesGrid = document.getElementById("moves-grid");

    const stepButtons = [
    document.getElementById("btn-step1-back"),
    document.getElementById("btn-step1-fwd"),
    document.getElementById("btn-step2-back"),
    document.getElementById("btn-step2-fwd")
    ];

    function createFighter(id, cornerName, x, facing, palette) {
    return {
        id,
        cornerName,
        x,
        y: FLOOR_Y,
        vx: 0,
        vy: 0,
        facing,
        palette,
        state: "idle",
        stateFrame: 0,
        hasHitThisAttack: false,
        score: 0,
        gamjeom: 0,
        stamina: 100,
        balance: 100,
        knockdownBounces: 0,
        animTick: id === "chung" ? 0 : 14,
        flashFrames: 0,
        impactType: "gut_fold",
        stepCharges: 2,
        stepCooldownTimer: 0,
        stepRechargeTimer: 0,
        stepDirection: 1,
        comboWindowTimer: 0,
        isComboAttack: false
    };
    }

    const world = {
    phase: "title", // 'title' | 'ceremony' | 'fighting' | 'clinchBreak' | 'knockdownPause' | 'roundBreak' | 'matchOver'
    round: 1,
    isGoldenPoint: false,
    timerFrames: ROUND_SECONDS * 60,
    chungRounds: 0,
    hongRounds: 0,
    hitstopFrames: 0,
    shakeFrames: 0,
    shakeMag: 0,
    clinchFrames: 0,
    ceremonyTimer: 0,
    ceremonyNeedBow: false,
    clinchBreakTimer: 0,
    knockdownTimer: 0,
    fallenFighterId: null,
    referee: {
        x: CANVAS_W / 2,
        y: FLOOR_Y - 12,
        facing: 1,
        gesture: "idle",
        gestureTimer: 0,
        callout: ""
    },
    chung: createFighter("chung", "CHUNG", 160, 1, PALETTE_CHUNG),
    hong: createFighter("hong", "HONG", 320, -1, PALETTE_HONG),
    particles: [],
    popups: [],
    keys: { left: false, right: false, blockLeg: false, blockHead: false },
    touch: { left: false, right: false, blockLeg: false, blockHead: false },
    difficulty: "hard",
    ai: {
        cooldown: 16,
        action: "idle",
        actionFrames: 0,
        queuedComboMove: null,
        queuedComboDelay: 0
    }
    };

    function buildMoveUI() {
    elMovesGrid.innerHTML = "";
    elGuideGrid.innerHTML = "";

    MOVE_ORDER.forEach((m) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "move-btn pt-" + m.points;
        btn.innerHTML =
        '<span class="m-title">' +
        m.shortLabel +
        " +" +
        m.points +
        '</span><span class="m-sub">[' +
        m.shortcut +
        "]</span>";
        btn.addEventListener("click", () => {
        sfx.unlock();
        executeTechnique(world.chung, m.key);
        });
        elMovesGrid.appendChild(btn);

        const card = document.createElement("div");
        card.className = "guide-card";
        card.innerHTML =
        '<div style="font-weight:800; color:#f8fafc;">' +
        m.fullLabel +
        '</div><div style="color:#94a3b8; margin-top:2px;">Skor: <strong style="color:#facc15;">+' +
        m.points +
        " Poin</strong> • Stamina: <strong>-" +
        m.staminaCost +
        "</strong> • Tombol: <strong>" +
        m.shortcut +
        "</strong></div>";
        elGuideGrid.appendChild(card);
    });
    }

    function setDifficulty(diffKey) {
    if (!AI_PROFILES[diffKey]) return;
    world.difficulty = diffKey;
    document.querySelectorAll("[data-diff]").forEach((el) => {
        if (el.getAttribute("data-diff") === diffKey) {
        el.classList.add("active");
        } else {
        el.classList.remove("active");
        }
    });
    }

    function spawnParticles(x, y, color, count, speedScale) {
    for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
        const spd = (1.2 + Math.random() * 2.4) * (speedScale || 1);
        world.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.9,
        life: 14 + Math.floor(Math.random() * 10),
        size: Math.random() > 0.45 ? 3 : 2,
        color
        });
    }
    }

    function addPopup(x, y, text, color) {
    world.popups.push({
        x,
        y,
        text,
        color: color || "#facc15",
        life: 48
    });
    }

    function setRefereeGesture(gesture, callout, duration) {
    world.referee.gesture = gesture;
    world.referee.callout = callout;
    world.referee.gestureTimer = duration || 48;
    }

    function resetPositions() {
    world.chung.x = 160;
    world.chung.y = FLOOR_Y;
    world.chung.vx = 0;
    world.chung.vy = 0;
    world.chung.facing = 1;
    world.chung.state = "idle";
    world.chung.stateFrame = 0;
    world.chung.balance = 100;
    world.chung.knockdownBounces = 0;
    world.chung.stepCharges = 2;
    world.chung.stepCooldownTimer = 0;
    world.chung.stepRechargeTimer = 0;
    world.chung.comboWindowTimer = 0;
    world.chung.isComboAttack = false;

    world.hong.x = 320;
    world.hong.y = FLOOR_Y;
    world.hong.vx = 0;
    world.hong.vy = 0;
    world.hong.facing = -1;
    world.hong.state = "idle";
    world.hong.stateFrame = 0;
    world.hong.balance = 100;
    world.hong.knockdownBounces = 0;
    world.hong.stepCharges = 2;
    world.hong.stepCooldownTimer = 0;
    world.hong.stepRechargeTimer = 0;
    world.hong.comboWindowTimer = 0;
    world.hong.isComboAttack = false;

    world.clinchFrames = 0;
    world.referee.x = CANVAS_W / 2;
    world.referee.y = FLOOR_Y - 12;
    }

    function beginRound(roundNum, goldenPoint) {
    world.round = roundNum;
    world.isGoldenPoint = Boolean(goldenPoint);
    world.timerFrames = (goldenPoint ? 30 : ROUND_SECONDS) * 60;
    world.hitstopFrames = 0;
    world.shakeFrames = 0;

    world.chung.score = 0;
    world.chung.gamjeom = 0;
    world.chung.stamina = 100;
    world.chung.balance = 100;

    world.hong.score = 0;
    world.hong.gamjeom = 0;
    world.hong.stamina = 100;
    world.hong.balance = 100;

    resetPositions();
    elOverlay.classList.add("hidden");

    world.phase = "ceremony";
    world.ceremonyNeedBow = roundNum === 1 && !goldenPoint;
    world.ceremonyTimer = world.ceremonyNeedBow ? 132 : 66;
    setRefereeGesture(
        world.ceremonyNeedBow ? "charyeot" : "shijak",
        world.ceremonyNeedBow ? "CHARYEOT! (SIAP)" : "JOON-BI!",
        45
    );
    updateHUD();
    }

    function startNewMatch() {
    sfx.unlock();
    world.chungRounds = 0;
    world.hongRounds = 0;
    beginRound(1, false);
    }

    function finishRound(chungWon, reasonText) {
    if (
        world.phase !== "fighting" &&
        world.phase !== "clinchBreak" &&
        world.phase !== "knockdownPause"
    ) {
        return;
    }
    if (chungWon) {
        world.chungRounds += 1;
    } else {
        world.hongRounds += 1;
    }
    setRefereeGesture("keuman", "KEUMAN! (BERHENTI)", 75);
    sfx.bell();
    updateHUD();

    const roundWinnerLabel = chungWon ? "CHUNG (BIRU) MENANG RONDE" : "HONG (MERAH) MENANG RONDE";

    if (world.chungRounds >= 2 || world.hongRounds >= 2 || world.isGoldenPoint) {
        world.phase = "matchOver";
        elOverlayKicker.textContent = "PERTANDINGAN SELESAI • " + reasonText;
        elOverlayTitle.textContent = chungWon ? "CHUNG SEUNG! (BIRU JUARA)" : "HONG SEUNG! (MERAH JUARA)";
        elOverlayDesc.innerHTML =
        "Skor Akhir Ronde: <strong>CHUNG " +
        world.chungRounds +
        " - " +
        world.hongRounds +
        " HONG</strong> (" +
        reasonText +
        "). Pilih level AI atau tekan tombol di bawah untuk bertanding ulang.";
        elBtnStartMatch.textContent = "PERTANDINGAN BARU (SIJAK!)";
        elOverlay.classList.remove("hidden");
    } else {
        world.phase = "roundBreak";
        elOverlayKicker.textContent = "AKHIR RONDE " + world.round + " • " + reasonText;
        elOverlayTitle.textContent = roundWinnerLabel;
        elOverlayDesc.innerHTML =
        "Kedudukan Ronde: <strong>CHUNG " +
        world.chungRounds +
        " - " +
        world.hongRounds +
        " HONG</strong>. Bersiap untuk <strong>Ronde " +
        (world.round + 1) +
        "</strong>!";
        elBtnStartMatch.textContent = "LANJUT RONDE " + (world.round + 1) + " (SHI-JAK!)";
        elOverlay.classList.remove("hidden");
    }
    }

    function checkInstantRoundWin() {
    if (
        world.phase !== "fighting" &&
        world.phase !== "clinchBreak" &&
        world.phase !== "knockdownPause"
    ) {
        return;
    }
    const c = world.chung;
    const h = world.hong;

    if (c.gamjeom >= MAX_GAMJEOM) {
        finishRound(false, "CHUNG 5 GAM-JEOM");
        return;
    }
    if (h.gamjeom >= MAX_GAMJEOM) {
        finishRound(true, "HONG 5 GAM-JEOM");
        return;
    }

    if (world.isGoldenPoint) {
        if (c.score > 0) {
        finishRound(true, "GOLDEN POINT");
        return;
        }
        if (h.score > 0) {
        finishRound(false, "GOLDEN POINT");
        return;
        }
    } else {
        if (c.score - h.score >= POINT_GAP_LIMIT) {
        finishRound(true, "POINT GAP +12");
        return;
        }
        if (h.score - c.score >= POINT_GAP_LIMIT) {
        finishRound(false, "POINT GAP +12");
        }
    }
    }

    function performJump(fighter) {
    if (world.phase !== "fighting") return false;
    if (fighter.y < FLOOR_Y) return false;
    if (MOVES[fighter.state] || fighter.state === "hit" || fighter.state === "knockdown") return false;
    if (fighter.stamina < 8) {
        if (fighter.id === "chung") {
        addPopup(fighter.x, fighter.y - 110, "STAMINA HABIS!", "#f87171");
        }
        return false;
    }

    fighter.stamina = Math.max(0, fighter.stamina - 10);
    fighter.balance = Math.max(25, fighter.balance - 42);
    fighter.vy = JUMP_VELOCITY;
    fighter.state = "jump";
    fighter.stateFrame = 0;
    fighter.comboWindowTimer = COMBO_WINDOW_FRAMES;
    if (fighter.id === "chung") sfx.jump();
    spawnParticles(fighter.x, FLOOR_Y - 2, "#94a3b8", 7, 0.7);
    return true;
    }

    function performStep(fighter, dir, stepCount) {
    if (world.phase !== "fighting") return false;
    if (
        MOVES[fighter.state] ||
        fighter.state === "hit" ||
        fighter.state === "step" ||
        fighter.state === "knockdown"
    ) {
        return false;
    }
    if (fighter.stepCooldownTimer > 0) return false;
    if (fighter.stepCharges <= 0) return false;

    const used = Math.min(stepCount, fighter.stepCharges);
    const isDouble = used === 2;
    const stamCost = isDouble ? 13 : 7;

    if (fighter.stamina < stamCost) {
        if (fighter.id === "chung") {
        addPopup(fighter.x, fighter.y - 110, "STAMINA RENDAH!", "#f87171");
        }
        return false;
    }

    fighter.stamina = Math.max(0, fighter.stamina - stamCost);
    fighter.balance = Math.max(30, fighter.balance - (isDouble ? 34 : 18));
    fighter.state = "step";
    fighter.stateFrame = 0;
    fighter.stepDirection = dir;
    fighter.vx = dir * (isDouble ? 5.8 : 4.0);
    if (fighter.y >= FLOOR_Y) {
        fighter.vy = isDouble ? -2.0 : -1.2;
    }

    fighter.stepCharges -= used;
    fighter.stepRechargeTimer = 42;
    fighter.comboWindowTimer = COMBO_WINDOW_FRAMES;

    if (fighter.stepCharges <= 0) {
        fighter.stepCooldownTimer = STEP_COOLDOWN_FRAMES;
    }

    if (fighter.id === "chung") {
        sfx.footwork(isDouble ? "step2" : "step1");
    }
    spawnParticles(
        fighter.x - dir * 8,
        FLOOR_Y - 3,
        isDouble ? "#38bdf8" : "#cbd5e1",
        isDouble ? 8 : 5,
        0.7
    );
    return true;
    }

    function executeTechnique(fighter, moveKey) {
    if (world.phase !== "fighting") return false;
    const move = MOVES[moveKey];
    if (!move) return false;
    if (MOVES[fighter.state] || fighter.state === "hit" || fighter.state === "knockdown") return false;

    if (fighter.stamina < move.staminaCost) {
        if (fighter.id === "chung") {
        addPopup(fighter.x, fighter.y - 112, "NAPAS HABIS! (TUNGGU STAMINA)", "#fb923c");
        }
        return false;
    }

    const isCombo =
        fighter.state === "step" ||
        fighter.state === "jump" ||
        fighter.y < FLOOR_Y ||
        fighter.comboWindowTimer > 0;

    fighter.stamina = Math.max(0, fighter.stamina - move.staminaCost);
    fighter.balance = Math.max(20, fighter.balance - move.balanceDrop);

    fighter.state = move.key;
    fighter.stateFrame = 0;
    fighter.hasHitThisAttack = false;
    fighter.isComboAttack = isCombo;
    fighter.comboWindowTimer = 0;

    const slideBoost = isCombo ? 1.48 : 1.0;

    if (move.key === "jireugi") {
        fighter.vx = fighter.facing * 1.9 * slideBoost;
    } else if (move.key === "apChagi") {
        fighter.vx = fighter.facing * 2.3 * slideBoost;
    } else if (move.key === "dollyoChagi") {
        fighter.vx = fighter.facing * 2.5 * slideBoost;
    } else if (move.key === "yeopChagi") {
        fighter.vx = fighter.facing * 2.2 * slideBoost;
    } else if (move.key === "naeryeoChagi" || move.key === "eolgulApChagi") {
        fighter.vx = fighter.facing * 2.1 * slideBoost;
    } else if (move.key === "dwiChagi" || move.key === "dwiHurigi") {
        fighter.vx = fighter.facing * 2.8 * slideBoost;
    } else if (move.key === "dolgaeChagi") {
        fighter.vx = fighter.facing * 3.6 * slideBoost;
        if (fighter.y >= FLOOR_Y) {
        fighter.vy = -5.0;
        } else {
        fighter.vy = Math.min(fighter.vy, -3.0);
        }
    }

    if (fighter.id === "chung") {
        sfx.whiff(move.key);
    }
    if (isCombo) {
        spawnParticles(fighter.x, fighter.y - 38, "#fde047", 8, 0.8);
    }
    return true;
    }

    function getSmoothExtension(frame, move) {
    if (frame < move.startup) {
        const t = frame / Math.max(1, move.startup);
        return t * t * 0.35;
    }
    if (frame <= move.startup + move.active) {
        const t = (frame - move.startup) / Math.max(1, move.active);
        return 0.35 + Math.sin(t * Math.PI * 0.5) * 0.65;
    }
    const recT = (frame - move.startup - move.active) / Math.max(1, move.recovery);
    return Math.max(0, 1 - recT * recT);
    }

    function triggerKnockdown(defender, attacker, move) {
    defender.state = "knockdown";
    defender.stateFrame = 0;
    defender.knockdownBounces = 0;
    defender.balance = 0;
    defender.flashFrames = 14;
    defender.vx = attacker.facing * Math.max(6.4, move.knockback * 0.55);
    defender.vy = -5.6;

    world.phase = "knockdownPause";
    world.knockdownTimer = 86;
    world.fallenFighterId = defender.id;
    world.hitstopFrames = 7;
    world.shakeFrames = 8;
    world.shakeMag = 5.5;

    sfx.knockdownThud();
    spawnParticles(defender.x, defender.y - 30, "#facc15", 16, 1.2);
    addPopup(
        defender.x,
        defender.y - 122,
        "JATUH! (OFF-BALANCE) +1 GAM-JEOM",
        "#facc15"
    );
    }

    function resolveAttackHit(attacker, defender) {
    const move = MOVES[attacker.state];
    if (!move || attacker.hasHitThisAttack) return;

    if (
        attacker.stateFrame < move.startup ||
        attacker.stateFrame > move.startup + move.active
    ) {
        return;
    }

    const atkLeft =
        attacker.facing === 1
        ? attacker.x + move.boxOffsetX
        : attacker.x - move.boxOffsetX - move.boxW;
    const atkRight = atkLeft + move.boxW;
    const atkTop = attacker.y + move.boxOffsetY;
    const atkBottom = atkTop + move.boxH;

    const defLeft = defender.x - 14;
    const defRight = defender.x + 14;
    const defTop = defender.y - 112;
    const defBottom = defender.y - 4;

    const overlaps =
        atkRight >= defLeft &&
        atkLeft <= defRight &&
        atkBottom >= defTop &&
        atkTop <= defBottom;

    if (!overlaps) return;

    attacker.hasHitThisAttack = true;
    // Serangan yang mengenai sasaran memulihkan sebagian keseimbangan penyerang
    attacker.balance = Math.min(100, attacker.balance + 18);

    const contactX = (attacker.x + defender.x) * 0.5;
    const contactY = atkTop + move.boxH * 0.5;

    // Cek pertahanan 2 zona (Blok Kaki untuk tengah, Blok Kepala untuk atas)
    const blockedMid = move.zone === "mid" && defender.state === "block_leg";
    const blockedHigh = move.zone === "high" && defender.state === "block_head";

    if (blockedMid || blockedHigh) {
        sfx.block();
        defender.stamina = Math.max(0, defender.stamina - 6);
        defender.balance = Math.max(25, defender.balance - 12);
        defender.vx = attacker.facing * (move.knockback * 0.24);
        attacker.vx = -attacker.facing * 3.2;
        attacker.balance = Math.max(25, attacker.balance - 18);
        world.hitstopFrames = 3;
        spawnParticles(contactX, contactY, "#e2e8f0", 9, 0.8);
        addPopup(
        defender.x,
        defender.y - 115,
        blockedMid ? "BLOK KAKI!" : "BLOK KEPALA!",
        "#93c5fd"
        );
        updateHUD();
        return;
    }

    // Serangan masuk! Tambahkan poin teknik terlebih dahulu
    const pts = move.points;
    attacker.score += pts;

    sfx.scoreHit(pts);
    spawnParticles(contactX, contactY, move.trailColor, pts >= 3 ? 16 : 10, 1.1);
    if (attacker.isComboAttack) {
        spawnParticles(contactX, contactY - 8, "#fde047", 9, 1.0);
    }

    // Cek apakah defender sedang tidak seimbang (Off-balance / melayang di udara / stamina kritis)
    const isAirborne = defender.y < FLOOR_Y - 5;
    const isUnstable = defender.balance <= 46;
    const isExhaustedHit = defender.stamina <= 14 && move.points >= 2;

    if (isAirborne || isUnstable || isExhaustedHit) {
        addPopup(
        defender.x,
        defender.y - 106,
        "+" + pts + " " + move.shortLabel,
        move.trailColor
        );
        triggerKnockdown(defender, attacker, move);
        updateHUD();
        checkInstantRoundWin();
        return;
    }

    // Dampak hit normal (tidak jatuh) + kurangi balance defender
    defender.state = "hit";
    defender.stateFrame = move.hitstun;
    defender.impactType = move.impactType;
    defender.flashFrames = 10;
    defender.balance = Math.max(15, defender.balance - (14 + pts * 6));

    const comboMult = attacker.isComboAttack ? 1.15 : 1.0;
    defender.vx = attacker.facing * (move.knockback * 0.50) * comboMult;
    if (move.launchVy < 0) {
        defender.vy = move.launchVy * comboMult;
    } else if (move.launchVy > 0 && defender.y < FLOOR_Y) {
        defender.vy = move.launchVy;
    }

    world.hitstopFrames = move.hitstop;
    world.shakeFrames = move.shake >= 5 ? 7 : 4;
    world.shakeMag = move.shake * 0.65;

    addPopup(
        defender.x,
        defender.y - 118,
        "+" + pts + " " + move.shortLabel + (attacker.isComboAttack ? " ★" : ""),
        attacker.isComboAttack ? "#fde047" : move.trailColor
    );

    updateHUD();
    checkInstantRoundWin();
    }

    function pickWeightedMove(pool) {
    let total = 0;
    for (let i = 0; i < pool.length; i++) total += pool[i].w;
    let roll = Math.random() * total;
    for (let i = 0; i < pool.length; i++) {
        roll -= pool[i].w;
        if (roll <= 0) return pool[i].move;
    }
    return pool[0].move;
    }

    function updateAI() {
    const aiF = world.hong;
    const opp = world.chung;
    const prof = AI_PROFILES[world.difficulty] || AI_PROFILES.hard;
    const bAware = BOUNDARY_AWARENESS[world.difficulty] || BOUNDARY_AWARENESS.hard;
    const aiState = world.ai;

    if (MOVES[aiF.state] || aiF.state === "hit" || aiF.state === "step") return;

    // Eksekusi lanjutan Step-to-Kick Combo yang sudah diantrekan
    if (aiState.queuedComboMove) {
        aiState.queuedComboDelay -= 1;
        if (aiState.queuedComboDelay <= 0) {
        const nextMove = aiState.queuedComboMove;
        aiState.queuedComboMove = null;
        executeTechnique(aiF, nextMove);
        return;
        }
    }

    const dx = opp.x - aiF.x;
    const absDx = Math.abs(dx);
    const dirToOpp = dx >= 0 ? 1 : -1;

    // Hitung jarak ke batas kiri & kanan matras serta deteksi terpojok saat mundur
    const distLeftEdge = aiF.x - ARENA_LEFT;
    const distRightEdge = ARENA_RIGHT - aiF.x;
    const nearRightEdge = distRightEdge <= bAware.dangerMargin;
    const nearLeftEdge = distLeftEdge <= bAware.dangerMargin;
    const corneredRight = distRightEdge <= bAware.cornerMargin && opp.x < aiF.x;
    const corneredLeft = distLeftEdge <= bAware.cornerMargin && opp.x > aiF.x;
    const isCornered = corneredRight || corneredLeft;
    const dirToCenter = aiF.x < CANVAS_W * 0.5 ? 1 : -1;

    // Cegah aksi mundur langsung jika sudah dekat garis batas matras
    if (
        aiState.action === "retreat" &&
        ((aiF.vx < 0 && nearLeftEdge) || (aiF.vx > 0 && nearRightEdge))
    ) {
        aiState.action = isCornered ? "escape_pivot" : "approach";
        aiState.actionFrames = 10;
    }

    aiState.cooldown -= 1;
    if (aiState.cooldown <= 0) {
        aiState.cooldown =
        prof.thinkMin + Math.floor(Math.random() * (prof.thinkMax - prof.thinkMin + 1));

        const oppMove = MOVES[opp.state];
        const oppInRecovery =
        oppMove && opp.stateFrame > oppMove.startup + oppMove.active;

        // 0. Protokol Darurat Batas Matras (Anti Gam-jeom saat ditekan ke pinggir)
        if (isCornered || (nearRightEdge && dirToOpp < 0) || (nearLeftEdge && dirToOpp > 0)) {
        const escapeRoll = Math.random();

        // A. Step-around / pivot melewati atau memotong arah tekanan pemain ke tengah matras
        if (
            aiF.stepCooldownTimer <= 0 &&
            aiF.stepCharges > 0 &&
            escapeRoll < bAware.pivotStepChance
        ) {
            const stepDir =
            absDx < 52
                ? dirToOpp
                : corneredRight
                ? -1
                : corneredLeft
                    ? 1
                    : dirToCenter;
            const useSteps = aiF.stepCharges === 2 && absDx > 68 ? 2 : 1;
            performStep(aiF, stepDir, useSteps);

            if (absDx < 96 && Math.random() < bAware.counterChance) {
            aiState.queuedComboMove = useSteps === 2 ? "dwiChagi" : "dollyoChagi";
            aiState.queuedComboDelay = useSteps === 2 ? 9 : 6;
            }
            return;
        }

        // B. Lompat keluar tekanan di garis batas
        if (
            aiF.y >= FLOOR_Y &&
            escapeRoll < bAware.pivotStepChance + bAware.jumpEscapeChance
        ) {
            performJump(aiF);
            aiState.action = "escape_center";
            aiState.actionFrames = 14;
            return;
        }

        // C. Serangan balas / pendorong untuk mematahkan tekanan pemain di pinggir matras
        if (absDx < 92 && Math.random() < bAware.counterChance) {
            const escapeAttackPool =
            absDx < 48
                ? [
                    { move: "jireugi", w: 3 },
                    { move: "eolgulApChagi", w: 4 },
                    { move: "dollyoChagi", w: 3 }
                ]
                : [
                    { move: "yeopChagi", w: 4 },
                    { move: "dollyoChagi", w: 4 },
                    { move: "dwiChagi", w: prof.key === "normal" ? 1 : 3 },
                    { move: "dolgaeChagi", w: prof.key === "legend" ? 3 : 1 }
                ];
            executeTechnique(aiF, pickWeightedMove(escapeAttackPool));
            return;
        }

        // D. Dorong kembali ke tengah matras daripada mundur ke garis kuning
        aiState.action = "escape_center";
        aiState.actionFrames = 14;
        }

        // 1. Reaksi terhadap serangan lawan (Blok 2 zona / Cut-kick check)
        if (oppMove && absDx < 96) {
        if (Math.random() < prof.cutKickChance && absDx > 48) {
            executeTechnique(aiF, "yeopChagi");
            return;
        }
        if (Math.random() < prof.blockChance) {
            aiState.action = oppMove.zone === "high" ? "block_head" : "block_leg";
            aiState.actionFrames = 14;
            return;
        }
        }

        // 2. Whiff-punish saat tendangan pemain meleset
        if (oppInRecovery && absDx < 105 && Math.random() < prof.whiffPunishChance) {
        const counterPool =
            prof.key === "legend"
            ? [
                { move: "dwiHurigi", w: 4 },
                { move: "dolgaeChagi", w: 4 },
                { move: "dwiChagi", w: 3 },
                { move: "naeryeoChagi", w: 3 }
                ]
            : prof.key === "olympic"
                ? [
                    { move: "dwiChagi", w: 4 },
                    { move: "naeryeoChagi", w: 3 },
                    { move: "eolgulApChagi", w: 3 }
                ]
                : [
                    { move: "dollyoChagi", w: 4 },
                    { move: "apChagi", w: 3 }
                ];
        executeTechnique(aiF, pickWeightedMove(counterPool));
        return;
        }

        // 3. Hindari garis batas matras (anti Gam-jeom)
        if ((nearRightEdge || nearLeftEdge) && Math.random() < prof.edgeAwareness) {
        if (aiF.stepCooldownTimer <= 0 && aiF.stepCharges > 0) {
            const safeDir = nearRightEdge ? -1 : 1;
            performStep(aiF, safeDir, 1);
            return;
        }
        aiState.action = "escape_center";
        aiState.actionFrames = 12;
        return;
        }

        // 4. Jarak jauh (> 110px): Step-in Blitz + Combo
        if (absDx > 110) {
        if (
            aiF.stepCooldownTimer <= 0 &&
            aiF.stepCharges > 0 &&
            aiF.stamina > 30 &&
            Math.random() < prof.stepChance
        ) {
            const useDouble = aiF.stepCharges === 2 && Math.random() < prof.doubleStepChance;
            performStep(aiF, dirToOpp, useDouble ? 2 : 1);
            if (absDx < 165 && Math.random() < prof.comboFollowChance) {
            const blitzPool =
                prof.key === "legend"
                ? [
                    { move: "dwiHurigi", w: 4 },
                    { move: "dolgaeChagi", w: 4 },
                    { move: "naeryeoChagi", w: 3 }
                    ]
                : prof.key === "olympic"
                    ? [
                        { move: "naeryeoChagi", w: 4 },
                        { move: "eolgulApChagi", w: 3 },
                        { move: "dollyoChagi", w: 4 }
                    ]
                    : [
                        { move: "dollyoChagi", w: 4 },
                        { move: "apChagi", w: 3 }
                    ];
            aiState.queuedComboMove = pickWeightedMove(blitzPool);
            aiState.queuedComboDelay = useDouble ? 11 : 7;
            }
            return;
        }
        aiState.action = "approach";
        aiState.actionFrames = 14;
        }
        // 5. Jarak tendang ideal (44px - 110px)
        else if (absDx >= 44) {
        let pool;
        if (prof.key === "normal") {
            pool = [
            { move: "apChagi", w: 5 },
            { move: "dollyoChagi", w: 4 },
            { move: "jireugi", w: 3 },
            { move: "eolgulApChagi", w: 2 }
            ];
        } else if (prof.key === "hard") {
            pool = [
            { move: "dollyoChagi", w: 5 },
            { move: "yeopChagi", w: 4 },
            { move: "eolgulApChagi", w: 3 },
            { move: "naeryeoChagi", w: 2 }
            ];
        } else if (prof.key === "olympic") {
            pool = [
            { move: "dollyoChagi", w: 4 },
            { move: "naeryeoChagi", w: 4 },
            { move: "eolgulApChagi", w: 4 },
            { move: "yeopChagi", w: 3 },
            { move: "dwiChagi", w: 3 }
            ];
        } else {
            pool = [
            { move: "dwiHurigi", w: 4 },
            { move: "dolgaeChagi", w: 4 },
            { move: "dwiChagi", w: 4 },
            { move: "naeryeoChagi", w: 3 },
            { move: "eolgulApChagi", w: 3 }
            ];
        }
        executeTechnique(aiF, pickWeightedMove(pool));
        }
        // 6. Jarak sangat dekat (< 44px)
        else {
        if (Math.random() < 0.6) {
            const closePool = [
            { move: "jireugi", w: 5 },
            { move: "eolgulApChagi", w: prof.key === "normal" ? 1 : 3 },
            { move: "naeryeoChagi", w: prof.key === "normal" ? 1 : 3 }
            ];
            executeTechnique(aiF, pickWeightedMove(closePool));
        } else if (!nearLeftEdge && !nearRightEdge) {
            aiState.action = "retreat";
            aiState.actionFrames = 10;
        } else {
            aiState.action = "escape_center";
            aiState.actionFrames = 10;
        }
        }
    }

    if (aiState.actionFrames > 0) {
        aiState.actionFrames -= 1;
        if (aiState.action === "block_leg" || aiState.action === "block_head") {
        aiF.state = aiState.action;
        aiF.vx *= 0.7;
        } else if (aiState.action === "approach") {
        aiF.vx = dirToOpp * prof.walkSpeed;
        if (aiF.y >= FLOOR_Y) aiF.state = "walk";
        } else if (aiState.action === "escape_center" || aiState.action === "escape_pivot") {
        const moveDir =
            distRightEdge <= bAware.dangerMargin
            ? -1
            : distLeftEdge <= bAware.dangerMargin
                ? 1
                : dirToOpp;
        aiF.vx = moveDir * (prof.walkSpeed * 1.12);
        if (aiF.y >= FLOOR_Y) aiF.state = "walk";
        } else if (aiState.action === "retreat") {
        const desiredRetreatDir = -dirToOpp;
        const blockedByEdge =
            (desiredRetreatDir < 0 && aiF.x <= ARENA_LEFT + bAware.dangerMargin) ||
            (desiredRetreatDir > 0 && aiF.x >= ARENA_RIGHT - bAware.dangerMargin);
        if (blockedByEdge) {
            aiF.vx = dirToOpp * (prof.walkSpeed * 0.9);
        } else {
            aiF.vx = desiredRetreatDir * (prof.walkSpeed * 0.85);
        }
        if (aiF.y >= FLOOR_Y) aiF.state = "walk";
        }
    } else {
        aiF.vx *= 0.75;
        if (aiF.y >= FLOOR_Y) aiF.state = "idle";
    }
    }

    function updateFighterPhysics(f, opponent) {
    f.animTick += 1;
    if (f.flashFrames > 0) f.flashFrames -= 1;
    if (f.comboWindowTimer > 0) f.comboWindowTimer -= 1;

    // Regenerasi Stamina & Pemulihan Balance alami
    const isNeutralStance = f.state === "idle" || f.state === "walk";
    if (isNeutralStance && f.y >= FLOOR_Y) {
        const stamRegen = f.state === "idle" ? 0.24 : 0.14;
        f.stamina = Math.min(100, f.stamina + stamRegen);

        const balRegen = f.stamina < 22 ? 0.35 : 0.75;
        f.balance = Math.min(100, f.balance + balRegen);
    } else if (f.state === "block_leg" || f.state === "block_head") {
        f.stamina = Math.min(100, f.stamina + 0.08);
        f.balance = Math.min(100, f.balance + 0.5);
    }

    // Pemulihan Step Charge & Cooldown
    if (f.stepCooldownTimer > 0) {
        f.stepCooldownTimer -= 1;
        if (f.stepCooldownTimer === 0) {
        f.stepCharges = 2;
        }
    } else if (f.stepCharges < 2 && f.stepRechargeTimer > 0) {
        f.stepRechargeTimer -= 1;
        if (f.stepRechargeTimer === 0) {
        f.stepCharges = 2;
        }
    }

    if (!MOVES[f.state] && f.state !== "hit" && f.state !== "knockdown") {
        f.facing = opponent.x >= f.x ? 1 : -1;
    }

    if (f.state === "step") {
        f.stateFrame += 1;
        f.vx *= 0.89;
        if (f.stateFrame >= 12) {
        f.state = f.y < FLOOR_Y ? "jump" : "idle";
        f.stateFrame = 0;
        }
    } else if (MOVES[f.state]) {
        const move = MOVES[f.state];
        const total = move.startup + move.active + move.recovery;
        f.stateFrame += 1;
        if (f.state !== "dolgaeChagi") {
        f.vx *= 0.85;
        } else {
        f.vx *= 0.91;
        }
        if (f.stateFrame >= total) {
        f.state = f.y < FLOOR_Y ? "jump" : "idle";
        f.stateFrame = 0;
        f.isComboAttack = false;
        }
    } else if (f.state === "hit") {
        f.stateFrame -= 1;
        f.vx *= 0.87;
        if (f.stateFrame <= 0) {
        f.state = f.y < FLOOR_Y ? "jump" : "idle";
        f.stateFrame = 0;
        }
    } else if (f.state === "knockdown") {
        f.stateFrame += 1;
        f.vx *= 0.92;
    }

    f.x += f.vx;
    f.y += f.vy;

    if (f.y < FLOOR_Y) {
        f.vy += GRAVITY;
    } else {
        if (f.state === "knockdown" && f.vy > 2.2 && f.knockdownBounces < 1) {
        f.y = FLOOR_Y;
        f.vy = -f.vy * 0.36;
        f.knockdownBounces += 1;
        spawnParticles(f.x, FLOOR_Y - 2, "#cbd5e1", 10, 0.85);
        } else {
        f.y = FLOOR_Y;
        f.vy = 0;
        if (f.state === "jump") {
            f.state = "idle";
        }
        }
    }
    }

    function checkBoundaryGamjeom(fighter, opponent) {
    if (world.phase !== "fighting") return;
    if (fighter.x < ARENA_LEFT || fighter.x > ARENA_RIGHT) {
        fighter.gamjeom += 1;
        opponent.score += 1;
        setRefereeGesture("gamjeom", "GAM-JEOM! (" + fighter.cornerName + ")", 55);
        sfx.gamjeom();
        addPopup(
        fighter.x,
        fighter.y - 115,
        "GAM-JEOM! (+1 " + opponent.cornerName + ")",
        "#fbbf24"
        );
        spawnParticles(fighter.x, FLOOR_Y - 8, "#fbbf24", 14, 2.5);
        resetPositions();
        updateHUD();
        checkInstantRoundWin();
    }
    }

    function updateSpecialPhases() {
    const ref = world.referee;
    if (ref.gestureTimer > 0) {
        ref.gestureTimer -= 1;
        if (ref.gestureTimer === 0 && world.phase === "fighting") {
        ref.gesture = "idle";
        ref.callout = "";
        }
    }

    // 1. Protokol Salam Pembuka WT
    if (world.phase === "ceremony") {
        world.ceremonyTimer -= 1;
        world.chung.animTick += 1;
        world.hong.animTick += 1;
        ref.x += (CANVAS_W / 2 - ref.x) * 0.16;

        if (world.ceremonyNeedBow) {
        if (world.ceremonyTimer === 104) {
            setRefereeGesture("kyungrye", "KYUNG-RYE! (SALAM HORMAT)", 44);
            world.chung.state = "bow";
            world.hong.state = "bow";
            sfx.footwork("step1");
        } else if (world.ceremonyTimer === 60) {
            world.chung.state = "idle";
            world.hong.state = "idle";
            setRefereeGesture("shijak", "JOON-BI! (BERSIAP)", 34);
        } else if (world.ceremonyTimer === 26) {
            setRefereeGesture("shijak", "SHI-JAK! (MULAI!)", 36);
            addPopup(
            CANVAS_W / 2,
            104,
            world.isGoldenPoint
                ? "GOLDEN POINT - SHI-JAK!"
                : "ROUND " + world.round + " - SHI-JAK!",
            "#fde047"
            );
            sfx.bell();
        }
        } else if (world.ceremonyTimer === 28) {
        setRefereeGesture("shijak", "SHI-JAK! (MULAI!)", 36);
        addPopup(
            CANVAS_W / 2,
            104,
            world.isGoldenPoint
            ? "GOLDEN POINT - SHI-JAK!"
            : "ROUND " + world.round + " - SHI-JAK!",
            "#fde047"
        );
        sfx.bell();
        }

        if (world.ceremonyTimer <= 0) {
        world.chung.state = "idle";
        world.hong.state = "idle";
        world.phase = "fighting";
        }
        return true;
    }

    // 2. Pemisahan Clinch / Pelukan oleh Wasit (Kal-yeo -> Kye-sok)
    if (world.phase === "clinchBreak") {
        world.clinchBreakTimer -= 1;
        world.chung.animTick += 1;
        world.hong.animTick += 1;

        const midX = (world.chung.x + world.hong.x) * 0.5;
        ref.x += (midX - ref.x) * 0.28;

        if (world.clinchBreakTimer > 20) {
        const targetLeft = Math.max(ARENA_LEFT + 34, midX - 58);
        const targetRight = Math.min(ARENA_RIGHT - 34, midX + 58);
        world.chung.x += (targetLeft - world.chung.x) * 0.18;
        world.hong.x += (targetRight - world.hong.x) * 0.18;
        world.chung.state = "idle";
        world.hong.state = "idle";
        } else if (world.clinchBreakTimer === 20) {
        setRefereeGesture("kyesok", "KYE-SOK! (LANJUT!)", 26);
        sfx.footwork("step1");
        }

        if (world.clinchBreakTimer <= 0) {
        world.clinchFrames = 0;
        world.phase = "fighting";
        }
        return true;
    }

    // 3. Protokol Jatuh ke Matras (Knockdown -> Kal-yeo -> Gam-jeom -> Kye-sok)
    if (world.phase === "knockdownPause") {
        world.knockdownTimer -= 1;
        const fallen =
        world.fallenFighterId === "chung" ? world.chung : world.hong;
        const standing =
        world.fallenFighterId === "chung" ? world.hong : world.chung;

        updateFighterPhysics(fallen, standing);
        standing.animTick += 1;
        standing.vx *= 0.8;

        ref.x += (fallen.x - ref.x) * 0.2;

        if (world.knockdownTimer === 68) {
        setRefereeGesture("kalyeo", "KAL-YEO! (JATUH)", 26);
        } else if (world.knockdownTimer === 42) {
        fallen.gamjeom += 1;
        standing.score += 1;
        setRefereeGesture(
            "gamjeom",
            "GAM-JEOM! (" + fallen.cornerName + " JATUH)",
            32
        );
        sfx.gamjeom();
        addPopup(
            fallen.x,
            FLOOR_Y - 62,
            "GAM-JEOM! +1 " + standing.cornerName,
            "#fbbf24"
        );
        updateHUD();
        checkInstantRoundWin();
        if (world.phase !== "knockdownPause") return true;
        } else if (world.knockdownTimer === 18) {
        fallen.state = "idle";
        fallen.balance = 100;
        fallen.y = FLOOR_Y;
        fallen.vy = 0;
        fallen.vx = 0;
        fallen.x = Math.max(ARENA_LEFT + 28, Math.min(ARENA_RIGHT - 28, fallen.x));
        setRefereeGesture("kyesok", "KYE-SOK! (LANJUT!)", 24);
        sfx.footwork("step1");
        }

        if (world.knockdownTimer <= 0) {
        world.fallenFighterId = null;
        world.phase = "fighting";
        }
        return true;
    }

    return false;
    }

    function stepSimulation() {
    for (let i = world.particles.length - 1; i >= 0; i--) {
        const p = world.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.16;
        p.life -= 1;
        if (p.life <= 0) world.particles.splice(i, 1);
    }
    for (let i = world.popups.length - 1; i >= 0; i--) {
        const pop = world.popups[i];
        pop.y -= 0.55;
        pop.life -= 1;
        if (pop.life <= 0) world.popups.splice(i, 1);
    }

    if (world.shakeFrames > 0) world.shakeFrames -= 1;
    if (updateSpecialPhases()) return;
    if (world.phase !== "fighting") return;

    if (world.hitstopFrames > 0) {
        world.hitstopFrames -= 1;
        return;
    }

    // Countdown timer pertandingan
    world.timerFrames -= 1;
    if (world.timerFrames <= 0) {
        world.timerFrames = 0;
        if (world.chung.score > world.hong.score) {
        finishRound(true, "KEUNGGULAN POIN");
        return;
        }
        if (world.hong.score > world.chung.score) {
        finishRound(false, "KEUNGGULAN POIN");
        return;
        }
        if (!world.isGoldenPoint) {
        beginRound(world.round, true);
        return;
        }
        finishRound(world.chung.gamjeom <= world.hong.gamjeom, "KEPUTUSAN JURI");
        return;
    }

    // Input gerakan & blok pemain (CHUNG)
    const p = world.chung;
    if (
        !MOVES[p.state] &&
        p.state !== "hit" &&
        p.state !== "step" &&
        p.state !== "knockdown"
    ) {
        const goLeft = world.keys.left || world.touch.left;
        const goRight = world.keys.right || world.touch.right;
        const blockLeg = world.keys.blockLeg || world.touch.blockLeg;
        const blockHead = world.keys.blockHead || world.touch.blockHead;
        const speedMult = p.stamina < 22 ? 0.68 : 1.0;

        if (blockHead) {
        p.state = "block_head";
        p.vx *= 0.72;
        } else if (blockLeg) {
        p.state = "block_leg";
        p.vx *= 0.72;
        } else if (goLeft && !goRight) {
        p.vx = -2.3 * speedMult;
        if (p.y >= FLOOR_Y) p.state = "walk";
        } else if (goRight && !goLeft) {
        p.vx = 2.3 * speedMult;
        if (p.y >= FLOOR_Y) p.state = "walk";
        } else {
        p.vx *= 0.75;
        if (p.y >= FLOOR_Y && p.state !== "jump") {
            p.state = "idle";
        }
        }
    }

    updateAI();
    updateFighterPhysics(world.chung, world.hong);
    updateFighterPhysics(world.hong, world.chung);

    // Jarak aman antar petarung & deteksi Clinch / Pelukan untuk dipisahkan Wasit
    const minSeparation = 31;
    const dist = world.hong.x - world.chung.x;
    const isCloseClinch =
        Math.abs(dist) <= minSeparation + 3 &&
        Math.abs(world.hong.y - world.chung.y) < 42;

    if (Math.abs(dist) < minSeparation && Math.abs(world.hong.y - world.chung.y) < 55) {
        const push = (minSeparation - Math.abs(dist)) * 0.5;
        const dir = dist >= 0 ? 1 : -1;
        world.chung.x -= dir * push;
        world.hong.x += dir * push;
    }

    const midArenaX = (world.chung.x + world.hong.x) * 0.5;
    world.referee.x += (midArenaX - world.referee.x) * 0.08;
    world.referee.facing = world.chung.score >= world.hong.score ? -1 : 1;

    if (isCloseClinch) {
        world.clinchFrames += 1;
        if (world.clinchFrames >= 38) {
        world.phase = "clinchBreak";
        world.clinchBreakTimer = 54;
        world.chung.vx = 0;
        world.hong.vx = 0;
        world.chung.state = "idle";
        world.hong.state = "idle";
        setRefereeGesture("kalyeo", "KAL-YEO! (PISAH!)", 34);
        addPopup(midArenaX, 94, "KAL-YEO! (WASIT MEMISAHKAN)", "#facc15");
        sfx.gamjeom();
        return;
        }
    } else {
        world.clinchFrames = Math.max(0, world.clinchFrames - 2);
    }

    resolveAttackHit(world.chung, world.hong);
    resolveAttackHit(world.hong, world.chung);

    checkBoundaryGamjeom(world.chung, world.hong);
    checkBoundaryGamjeom(world.hong, world.chung);
    }

    // ======================================================================
    // PIXEL ART RENDERING HELPERS
    // ======================================================================
    function pxRect(c, x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    }

    function drawLimb(c, x1, y1, x2, y2, thickness, colorMain, colorShade) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const steps = Math.max(Math.abs(dx), Math.abs(dy), 1);
    const half = Math.floor(thickness / 2);

    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const px = Math.round(x1 + dx * t) - half;
        const py = Math.round(y1 + dy * t) - half;
        if (colorShade) {
        c.fillStyle = colorShade;
        c.fillRect(px - 1, py, thickness + 1, thickness);
        }
        c.fillStyle = colorMain;
        c.fillRect(px, py, thickness, thickness);
    }
    }

    function drawDojangArena(c) {
    const bgGrad = c.createLinearGradient(0, 0, 0, FLOOR_Y);
    bgGrad.addColorStop(0, "#060a14");
    bgGrad.addColorStop(0.6, "#0f172a");
    bgGrad.addColorStop(1, "#1e293b");
    c.fillStyle = bgGrad;
    c.fillRect(0, 0, CANVAS_W, FLOOR_Y);

    c.fillStyle = "rgba(255,255,255,0.03)";
    for (let x = 28; x < CANVAS_W; x += 68) {
        c.fillRect(x, 16, 4, FLOOR_Y - 16);
    }

    // Banner Sudut CHUNG & HONG
    pxRect(c, 22, 42, 34, 92, "#1e3a8a");
    pxRect(c, 25, 45, 28, 86, "#1d4ed8");
    c.fillStyle = "#dbeafe";
    c.font = "bold 6px monospace";
    c.textAlign = "center";
    c.fillText("CHUNG", 39, 60);
    c.fillText("청", 39, 88);
    c.fillText("KOR", 39, 120);

    pxRect(c, CANVAS_W - 56, 42, 34, 92, "#7f1d1d");
    pxRect(c, CANVAS_W - 53, 45, 28, 86, "#b91c1c");
    c.fillStyle = "#fee2e2";
    c.fillText("HONG", CANVAS_W - 39, 60);
    c.fillText("홍", CANVAS_W - 39, 88);
    c.fillText("KOR", CANVAS_W - 39, 120);

    // Logo Tengah Dojang WT
    pxRect(c, CANVAS_W / 2 - 46, 48, 92, 50, "#090d16");
    c.strokeStyle = "#334155";
    c.lineWidth = 2;
    c.strokeRect(CANVAS_W / 2 - 46, 48, 92, 50);
    pxRect(c, CANVAS_W / 2 - 12, 57, 24, 11, "#dc2626");
    pxRect(c, CANVAS_W / 2 - 12, 68, 24, 11, "#2563eb");
    c.fillStyle = "#94a3b8";
    c.font = "bold 6px monospace";
    c.fillText("WORLD TAEKWONDO", CANVAS_W / 2, 90);

    // Matras Luar Putih (Safety Zone)
    pxRect(c, 0, FLOOR_Y - 14, CANVAS_W, CANVAS_H - (FLOOR_Y - 14), "#e2e8f0");
    // Zona Peringatan Merah (Warning Zone)
    pxRect(c, ARENA_LEFT - 12, FLOOR_Y - 12, ARENA_RIGHT - ARENA_LEFT + 24, 34, "#b91c1c");
    // Zona Pertandingan Dalam Biru (Contest Area)
    pxRect(c, ARENA_LEFT, FLOOR_Y - 10, ARENA_RIGHT - ARENA_LEFT, 28, "#1d4ed8");

    c.fillStyle = "rgba(255,255,255,0.14)";
    for (let tx = ARENA_LEFT + 22; tx < ARENA_RIGHT - 8; tx += 28) {
        c.fillRect(tx, FLOOR_Y - 10, 1, 28);
    }

    // Garis Batas Kuning & Garis Tengah
    pxRect(c, ARENA_LEFT, FLOOR_Y - 12, 4, 32, "#facc15");
    pxRect(c, ARENA_RIGHT - 4, FLOOR_Y - 12, 4, 32, "#facc15");
    pxRect(c, CANVAS_W / 2 - 1, FLOOR_Y - 10, 2, 28, "rgba(255,255,255,0.45)");

    pxRect(c, 0, FLOOR_Y + 20, CANVAS_W, CANVAS_H - (FLOOR_Y + 20), "#090d16");
    }

    function drawCenterReferee(c, ref, tick) {
    const rx = Math.round(ref.x);
    const ry = Math.round(ref.y);
    const subtleWalk = Math.sin(tick * 0.14) * 1.2;

    c.save();
    c.translate(rx, ry);

    pxRect(c, -15, -2, 30, 5, "rgba(8, 12, 24, 0.42)");

    pxRect(c, -11, -4, 9, 4, "#090d16");
    pxRect(c, 3, -4, 9, 4, "#090d16");
    drawLimb(c, -5, -42, -7, -4, 8, "#1e293b", "#0f172a");
    drawLimb(c, 5, -42, 7, -4, 8, "#1e293b", "#0f172a");

    const torsoTop = -74 + Math.round(subtleWalk);
    pxRect(c, -10, torsoTop, 20, 33, "#f1f5f9");
    pxRect(c, -10, torsoTop, 3, 33, "#cbd5e1");
    pxRect(c, 7, torsoTop, 3, 33, "#cbd5e1");
    pxRect(c, -1, torsoTop + 2, 3, 18, "#0f172a");
    pxRect(c, -10, -43, 20, 4, "#090d16");

    pxRect(c, -3, torsoTop - 4, 6, 4, "#d99b72");
    pxRect(c, -7, torsoTop - 20, 14, 16, "#eab691");
    pxRect(c, -7, torsoTop - 22, 14, 5, "#1e293b");
    pxRect(c, -3, torsoTop - 13, 2, 2, "#0f172a");
    pxRect(c, 2, torsoTop - 13, 2, 2, "#0f172a");

    const sY = torsoTop + 4;
    if (ref.gesture === "kalyeo") {
        drawLimb(c, -9, sY, -14, sY + 12, 6, "#e2e8f0");
        pxRect(c, -16, sY + 11, 5, 5, "#ffffff");
        drawLimb(c, 8, sY, 14, sY - 12, 6, "#f8fafc");
        drawLimb(c, 14, sY - 12, 12, sY + 4, 6, "#ffffff");
        pxRect(c, 10, sY + 3, 5, 6, "#ffffff");
    } else if (ref.gesture === "kyungrye") {
        drawLimb(c, -9, sY, -21, sY + 6, 6, "#e2e8f0");
        pxRect(c, -25, sY + 4, 6, 5, "#ffffff");
        drawLimb(c, 9, sY, 21, sY + 6, 6, "#f8fafc");
        pxRect(c, 20, sY + 4, 6, 5, "#ffffff");
    } else if (ref.gesture === "shijak" || ref.gesture === "kyesok") {
        drawLimb(c, -9, sY, -13, sY + 14, 6, "#e2e8f0");
        pxRect(c, -15, sY + 13, 5, 5, "#ffffff");
        drawLimb(c, 8, sY, 20, sY - 4, 6, "#f8fafc");
        pxRect(c, 19, sY - 7, 6, 6, "#ffffff");
    } else if (ref.gesture === "gamjeom" || ref.gesture === "keuman") {
        drawLimb(c, -9, sY, -13, sY + 14, 6, "#e2e8f0");
        pxRect(c, -15, sY + 13, 5, 5, "#ffffff");
        drawLimb(c, 8, sY, 12, sY - 22, 6, "#f8fafc");
        pxRect(c, 9, sY - 28, 6, 7, "#ffffff");
    } else {
        drawLimb(c, -9, sY, -13, sY + 13, 6, "#e2e8f0");
        pxRect(c, -15, sY + 12, 5, 5, "#ffffff");
        drawLimb(c, 9, sY, 13, sY + 13, 6, "#f8fafc");
        pxRect(c, 11, sY + 12, 5, 5, "#ffffff");
    }

    if (ref.callout) {
        c.font = "bold 7px monospace";
        c.textAlign = "center";
        const tw = Math.max(46, ref.callout.length * 4.5 + 8);
        pxRect(c, -tw / 2, torsoTop - 35, tw, 11, "rgba(2, 6, 23, 0.88)");
        c.fillStyle = "#fde047";
        c.fillText(ref.callout, 0, torsoTop - 27);
    }

    c.restore();
    }

    function drawKyorugiFighter(c, f) {
    c.save();

    const airH = Math.max(0, FLOOR_Y - f.y);
    const shadowScale = f.state === "knockdown" ? 1.45 : Math.max(0.45, 1 - airH / 130);
    c.fillStyle = "rgba(2, 6, 23, 0.45)";
    c.beginPath();
    c.ellipse(
        Math.round(f.x),
        FLOOR_Y + 3,
        Math.round(24 * shadowScale),
        Math.round(5 * shadowScale),
        0,
        0,
        Math.PI * 2
    );
    c.fill();

    c.translate(Math.round(f.x), Math.round(f.y));
    c.scale(f.facing, 1);

    // Rotasi jatuh horizontal ke matras saat Knockdown
    if (f.state === "knockdown") {
        const fallAngle = -Math.min(Math.PI * 0.48, f.stateFrame * 0.13);
        c.translate(0, -10);
        c.rotate(fallAngle);
    }

    const isFlash = f.flashFrames > 0 && f.flashFrames % 2 === 0;
    const dobok = isFlash ? "#fef08a" : "#f8fafc";
    const dobokShade = "#cbd5e1";
    const dobokDeep = "#94a3b8";
    const skin = "#f1c29b";
    const skinShade = "#d99b6c";
    const guardPad = "#e2e8f0";
    const guardBorder = "#94a3b8";

    const gearMain = f.palette.gearMain;
    const gearDark = f.palette.gearDark;
    const gearLight = f.palette.gearLight;

    const state = f.state;
    const stateFrame = f.stateFrame;
    const animTick = f.animTick;

    let bobY = 0;
    let hipOffsetX = 0;
    let torsoLeanX = 0;
    let torsoLeanY = 0;
    let torsoWidth = 20;
    let isBackTurned = false;

    let backKnee = { x: -15, y: -25 };
    let backFoot = { x: -20, y: -4 };
    let frontKnee = { x: 13, y: -25 };
    let frontFoot = { x: 18, y: -4 };

    // Olympic Fighting Stance
    if (state === "idle") {
        const bounceSpeed = f.stamina < 22 ? 0.14 : 0.19;
        const bouncePhase = animTick * bounceSpeed;
        const hop = Math.abs(Math.sin(bouncePhase));
        const sway = Math.cos(bouncePhase * 0.5);
        const wobble = f.balance < 46 ? Math.sin(animTick * 0.45) * 3.2 : 0;
        bobY = -hop * 3.8 + (f.stamina < 22 ? 3 : 0);
        torsoLeanX = -2.5 + sway * 2.2 + wobble;
        torsoWidth = 19;

        frontFoot.x = 18 + hop * 2.8;
        frontFoot.y = -4 - (hop > 0.65 ? 1 : 0);
        frontKnee.x = frontFoot.x * 0.85 + 2;
        frontKnee.y = -25 - hop * 2.0;

        backFoot.x = -20 - hop * 2.8;
        backFoot.y = -4;
        backKnee.x = backFoot.x * 0.85;
        backKnee.y = -25 - hop * 2.0;
    } else if (state === "bow") {
        bobY = 10;
        torsoLeanX = 16;
        torsoLeanY = 8;
        frontFoot = { x: 10, y: -4 };
        frontKnee = { x: 9, y: -26 };
        backFoot = { x: -10, y: -4 };
        backKnee = { x: -9, y: -26 };
    } else if (state === "walk") {
        const stride = Math.sin(animTick * 0.25) * 10;
        bobY = -Math.abs(Math.cos(animTick * 0.25)) * 2.2;
        frontFoot = { x: 15 + stride, y: -4 - Math.max(0, stride * 0.2) };
        frontKnee = { x: 12 + stride * 0.7, y: -25 };
        backFoot = { x: -16 - stride, y: -4 - Math.max(0, -stride * 0.2) };
        backKnee = { x: -13 - stride * 0.7, y: -25 };
    } else if (state === "step") {
        const backStep = f.stepDirection * f.facing < 0;
        torsoLeanX = backStep ? -6 : 7;
        bobY = 2;
        frontFoot = { x: 24, y: -5 };
        frontKnee = { x: 18, y: -26 };
        backFoot = { x: -24, y: -6 };
        backKnee = { x: -17, y: -26 };
    } else if (state === "jump") {
        torsoLeanX = 4;
        frontFoot = { x: 14, y: -15 };
        frontKnee = { x: 16, y: -34 };
        backFoot = { x: -12, y: -13 };
        backKnee = { x: -8, y: -30 };
    } else if (state === "block_leg") {
        torsoLeanX = -5;
        backFoot = { x: -12, y: -4 };
        backKnee = { x: -10, y: -26 };
        frontKnee = { x: 15, y: -49 };
        frontFoot = { x: 13, y: -20 };
    } else if (state === "block_head") {
        torsoLeanX = -3;
        frontFoot = { x: 16, y: -4 };
        frontKnee = { x: 13, y: -26 };
        backFoot = { x: -16, y: -4 };
        backKnee = { x: -13, y: -26 };
    } else if (state === "knockdown") {
        torsoLeanX = -6;
        frontFoot = { x: 24, y: -14 };
        frontKnee = { x: 16, y: -28 };
        backFoot = { x: 18, y: -8 };
        backKnee = { x: 10, y: -22 };
    } else if (state === "hit") {
        if (f.impactType === "gut_fold") {
        hipOffsetX = -6;
        bobY = 6;
        torsoLeanX = 12;
        torsoLeanY = 5;
        } else if (f.impactType === "snap_back") {
        hipOffsetX = -8;
        torsoLeanX = -14;
        torsoLeanY = 3;
        } else if (f.impactType === "heavy_knockback") {
        hipOffsetX = -10;
        torsoLeanX = -18;
        frontFoot = { x: 26, y: -18 };
        frontKnee = { x: 18, y: -32 };
        } else if (f.impactType === "crush_down") {
        bobY = 14;
        torsoLeanX = 14;
        torsoLeanY = 8;
        frontKnee = { x: 14, y: -16 };
        backKnee = { x: -14, y: -16 };
        } else if (f.impactType === "spin_launch") {
        isBackTurned = Math.floor(stateFrame / 3) % 2 === 0;
        torsoLeanX = -12;
        }
    } else if (state === "jireugi") {
        const ext = getSmoothExtension(stateFrame, MOVES.jireugi);
        torsoLeanX = 8 * ext;
        bobY = 3 * ext;
        frontFoot = { x: 24, y: -4 };
        frontKnee = { x: 19, y: -22 };
        backFoot = { x: -22, y: -4 };
        backKnee = { x: -15, y: -24 };
    } else if (state === "apChagi") {
        const ext = getSmoothExtension(stateFrame, MOVES.apChagi);
        torsoLeanX = -6 * ext;
        backFoot = { x: -10, y: -4 };
        backKnee = { x: -9, y: -26 };
    } else if (state === "dollyoChagi") {
        const ext = getSmoothExtension(stateFrame, MOVES.dollyoChagi);
        torsoLeanX = -11 * ext;
        torsoLeanY = 3 * ext;
        backFoot = { x: -11, y: -4 };
        backKnee = { x: -10, y: -26 };
    } else if (state === "yeopChagi") {
        const ext = getSmoothExtension(stateFrame, MOVES.yeopChagi);
        torsoLeanX = -16 * ext;
        torsoLeanY = 5 * ext;
        backFoot = { x: -12, y: -4 };
        backKnee = { x: -11, y: -26 };
    } else if (state === "naeryeoChagi") {
        const ext = getSmoothExtension(stateFrame, MOVES.naeryeoChagi);
        torsoLeanX = -9 * ext;
        torsoLeanY = 3 * ext;
        backFoot = { x: -10, y: -4 };
        backKnee = { x: -9, y: -26 };
    } else if (state === "eolgulApChagi") {
        const ext = getSmoothExtension(stateFrame, MOVES.eolgulApChagi);
        torsoLeanX = -8 * ext;
        torsoLeanY = 2 * ext;
        backFoot = { x: -10, y: -4 };
        backKnee = { x: -9, y: -26 };
    } else if (state === "dwiChagi") {
        const spec = MOVES.dwiChagi;
        const ext = getSmoothExtension(stateFrame, spec);
        isBackTurned = stateFrame >= 2 && stateFrame <= spec.startup + spec.active + 3;
        torsoLeanX = -13 * ext;
        torsoLeanY = 4 * ext;
        backFoot = { x: -10, y: -4 };
        backKnee = { x: -9, y: -26 };
    } else if (state === "dolgaeChagi") {
        const spec = MOVES.dolgaeChagi;
        const ext = getSmoothExtension(stateFrame, spec);
        isBackTurned = stateFrame >= 3 && stateFrame < spec.startup + 3;
        torsoLeanX = -12 * ext;
        torsoLeanY = 4 * ext;
        backFoot = { x: -12, y: -18 };
        backKnee = { x: -10, y: -34 };
    } else if (state === "dwiHurigi") {
        const spec = MOVES.dwiHurigi;
        const ext = getSmoothExtension(stateFrame, spec);
        isBackTurned = stateFrame >= 2 && stateFrame < spec.startup + 4;
        torsoLeanX = -14 * ext;
        torsoLeanY = 5 * ext;
        torsoWidth = 19;
        backFoot = { x: -9, y: -4 };
        backKnee = { x: -9, y: -26 };
    }

    // Aura Step / Combo
    if (state === "step" || f.isComboAttack) {
        pxRect(
        c,
        -22,
        -96,
        12,
        90,
        f.isComboAttack ? "rgba(250, 204, 21, 0.24)" : "rgba(56, 189, 248, 0.22)"
        );
    }

    const hipX = hipOffsetX;
    const hipY = -48 + bobY + torsoLeanY;

    // 1. Kaki Belakang
    drawLimb(c, hipX - 4, hipY, backKnee.x, backKnee.y, 10, dobokShade, dobokDeep);
    drawLimb(c, backKnee.x, backKnee.y, backFoot.x, backFoot.y, 9, dobokShade, dobokDeep);
    pxRect(c, backFoot.x - 4, backFoot.y - 2, 13, 5, skinShade);

    // 2. Lengan Belakang (Olympic High Rear Guard)
    const shoulderCenterX = hipX + torsoLeanX;
    const shoulderY = hipY - 30;
    if (
        !isBackTurned &&
        state !== "block_leg" &&
        state !== "block_head" &&
        state !== "bow" &&
        state !== "knockdown"
    ) {
        const guardBob = state === "idle" ? Math.sin(animTick * 0.19) * 1.5 : 0;
        const bElbowX = shoulderCenterX + 4;
        const bElbowY = shoulderY + 7 + guardBob;
        const bHandX = shoulderCenterX + 10;
        const bHandY = shoulderY - 9 + guardBob;
        drawLimb(c, shoulderCenterX - 3, shoulderY + 2, bElbowX, bElbowY, 7, dobokShade);
        drawLimb(c, bElbowX, bElbowY, bHandX, bHandY, 6, guardPad, guardBorder);
        pxRect(c, bHandX - 3, bHandY - 3, 6, 6, skinShade);
    }

    // 3. Torso Dobok, Hogu, Sabuk Hitam & Headgear
    const torsoTopY = hipY - 34;
    const halfW = Math.floor(torsoWidth / 2);
    pxRect(c, shoulderCenterX - halfW, torsoTopY, torsoWidth, 35, dobok);
    pxRect(c, shoulderCenterX - halfW, torsoTopY, 4, 35, dobokShade);

    if (!isBackTurned) {
        drawLimb(c, shoulderCenterX - 3, torsoTopY, shoulderCenterX + 2, torsoTopY + 11, 2, "#090d16");
        drawLimb(c, shoulderCenterX + 7, torsoTopY, shoulderCenterX + 2, torsoTopY + 11, 2, "#090d16");

        pxRect(c, shoulderCenterX - halfW + 1, torsoTopY + 8, torsoWidth - 1, 21, gearMain);
        pxRect(c, shoulderCenterX - halfW + 1, torsoTopY + 8, 4, 21, gearDark);
        pxRect(c, shoulderCenterX + 2, torsoTopY + 10, 6, 16, gearLight);
        pxRect(c, shoulderCenterX - 6, torsoTopY, 4, 9, gearMain);
        pxRect(c, shoulderCenterX + 4, torsoTopY, 4, 9, gearMain);
    } else {
        pxRect(c, shoulderCenterX - halfW + 1, torsoTopY + 8, torsoWidth - 1, 21, gearDark);
        drawLimb(c, shoulderCenterX - 7, torsoTopY + 9, shoulderCenterX + 7, torsoTopY + 27, 2, "#f8fafc");
        drawLimb(c, shoulderCenterX + 7, torsoTopY + 9, shoulderCenterX - 7, torsoTopY + 27, 2, "#f8fafc");
    }

    // Sabuk Hitam
    pxRect(c, shoulderCenterX - halfW - 1, hipY - 5, torsoWidth + 2, 5, "#090d16");
    const beltWave = Math.sin(animTick * 0.23) * 3;
    drawLimb(c, shoulderCenterX + 3, hipY - 2, shoulderCenterX + 11, hipY + 8 + beltWave, 3, "#090d16");
    drawLimb(c, shoulderCenterX + 1, hipY - 2, shoulderCenterX + 7, hipY + 10 - beltWave, 3, "#1e293b");

    // Kepala & Headgear Kyorugi
    const headX = shoulderCenterX + 1;
    const headY = torsoTopY - 12;
    pxRect(c, shoulderCenterX - 3, torsoTopY - 4, 7, 5, skinShade);
    pxRect(c, headX - 7, headY - 7, 15, 15, skin);
    if (!isBackTurned) {
        pxRect(c, headX + 4, headY - 2, 2, 2, "#0f172a");
        pxRect(c, headX + 2, headY + 3, 4, 1, "#9a3412");
    }
    pxRect(c, headX - 9, headY - 10, 18, 5, gearMain);
    pxRect(c, headX - 9, headY - 8, 6, 16, gearDark);
    pxRect(c, headX - 5, headY - 5, 6, 9, gearMain);
    pxRect(c, headX - 3, headY - 2, 3, 4, "#090d16");
    drawLimb(c, headX - 2, headY + 7, headX + 5, headY + 8, 2, "#e2e8f0");

    // 4. Kaki Depan
    const kHipX = hipX + 3;
    const kHipY = hipY - 1;
    const kickMove = MOVES[state];

    if (kickMove && state !== "jireugi") {
        const ext = getSmoothExtension(stateFrame, kickMove);
        const isActive =
        stateFrame >= kickMove.startup &&
        stateFrame <= kickMove.startup + kickMove.active;

        if (state === "apChagi") {
        const kneeX = Math.round(kHipX + 12 + ext * 11);
        const kneeY = Math.round(kHipY - 18 + ext * 4);
        const ankleX = Math.round(kneeX + 4 + ext * 31);
        const ankleY = Math.round(kneeY + 6 - ext * 14);
        drawLimb(c, kHipX, kHipY, kneeX, kneeY, 10, dobok, dobokShade);
        drawLimb(c, kneeX, kneeY, ankleX, ankleY, 9, dobok, dobokShade);
        drawLimb(c, kneeX + 3, kneeY, ankleX - 2, ankleY, 6, guardPad, guardBorder);
        pxRect(c, ankleX, ankleY - 5, 11, 8, skin);
        if (isActive) {
            pxRect(c, ankleX + 11, ankleY - 8, 10, 2, "rgba(56, 189, 248, 0.9)");
            pxRect(c, ankleX + 13, ankleY - 1, 14, 3, "rgba(186, 230, 253, 0.95)");
        }
        } else if (state === "eolgulApChagi") {
        const kneeX = Math.round(kHipX + 12 + ext * 10);
        const kneeY = Math.round(kHipY - 22 - ext * 12);
        const ankleX = Math.round(kneeX + 4 + ext * 28);
        const ankleY = Math.round(kneeY - 8 - ext * 26);
        drawLimb(c, kHipX, kHipY, kneeX, kneeY, 10, dobok, dobokShade);
        drawLimb(c, kneeX, kneeY, ankleX, ankleY, 9, dobok, dobokShade);
        drawLimb(c, kneeX + 3, kneeY - 2, ankleX - 2, ankleY + 2, 6, guardPad, guardBorder);
        pxRect(c, ankleX, ankleY - 6, 11, 8, skin);
        if (isActive) {
            pxRect(c, ankleX + 9, ankleY - 12, 12, 3, "rgba(163, 230, 53, 0.92)");
            pxRect(c, ankleX + 12, ankleY - 5, 14, 3, "rgba(217, 249, 157, 0.95)");
        }
        } else if (state === "dollyoChagi") {
        const kneeX = Math.round(kHipX + 14 + ext * 14);
        const kneeY = Math.round(kHipY - 14 - ext * 8);
        const ankleX = Math.round(kneeX + 6 + ext * 33);
        const ankleY = Math.round(kneeY - 2 - ext * 10);
        drawLimb(c, kHipX, kHipY, kneeX, kneeY, 10, dobok, dobokShade);
        drawLimb(c, kneeX, kneeY, ankleX, ankleY, 9, dobok, dobokShade);
        drawLimb(c, kneeX + 4, kneeY - 1, ankleX - 2, ankleY - 1, 6, guardPad, guardBorder);
        pxRect(c, ankleX - 1, ankleY - 4, 13, 6, skin);
        if (isActive) {
            c.strokeStyle = "#38bdf8";
            c.lineWidth = 3;
            c.beginPath();
            c.arc(kHipX + 18, kHipY - 12, 48, -0.9, 0.25);
            c.stroke();
        }
        } else if (state === "yeopChagi") {
        const kneeX = Math.round(kHipX + 10 + ext * 16);
        const kneeY = Math.round(kHipY - 14 - ext * 4);
        const ankleX = Math.round(kneeX + 4 + ext * 36);
        const ankleY = Math.round(kneeY + 2 - ext * 6);
        drawLimb(c, kHipX, kHipY, kneeX, kneeY, 10, dobok, dobokShade);
        drawLimb(c, kneeX, kneeY, ankleX, ankleY, 9, dobok, dobokShade);
        drawLimb(c, kneeX + 4, kneeY, ankleX - 2, ankleY, 6, guardPad, guardBorder);
        pxRect(c, ankleX, ankleY - 7, 9, 12, skin);
        if (isActive) {
            pxRect(c, ankleX + 10, ankleY - 11, 5, 20, "#34d399");
            pxRect(c, ankleX + 17, ankleY - 7, 4, 12, "#a7f3d0");
        }
        } else if (state === "naeryeoChagi") {
        const isChamber = stateFrame < kickMove.startup;
        const kneeX = Math.round(kHipX + 14 + ext * 12);
        const kneeY = isChamber ? Math.round(kHipY - 26) : Math.round(kHipY - 14);
        const ankleX = isChamber ? Math.round(kneeX + 10) : Math.round(kneeX + 30);
        const ankleY = isChamber ? Math.round(kneeY - 34) : Math.round(kneeY - 8);
        drawLimb(c, kHipX, kHipY, kneeX, kneeY, 10, dobok, dobokShade);
        drawLimb(c, kneeX, kneeY, ankleX, ankleY, 9, dobok, dobokShade);
        pxRect(c, ankleX - 2, ankleY - 5, 11, 8, skin);
        if (isActive) {
            c.strokeStyle = "#fbbf24";
            c.lineWidth = 3;
            c.beginPath();
            c.arc(kHipX + 16, kHipY - 16, 52, -1.45, -0.1);
            c.stroke();
        }
        } else if (state === "dwiChagi") {
        const kneeX = Math.round(kHipX + 12 + ext * 15);
        const kneeY = Math.round(kHipY - 16 - ext * 6);
        const ankleX = Math.round(kneeX + 5 + ext * 35);
        const ankleY = Math.round(kneeY - 4 - ext * 8);
        drawLimb(c, kHipX, kHipY, kneeX, kneeY, 10, dobok, dobokShade);
        drawLimb(c, kneeX, kneeY, ankleX, ankleY, 9, dobok, dobokShade);
        pxRect(c, ankleX, ankleY - 6, 11, 10, skin);
        if (isActive) {
            c.strokeStyle = "#f472b6";
            c.lineWidth = 3;
            c.beginPath();
            c.arc(kHipX + 14, kHipY - 14, 54, -0.5, 0.65);
            c.stroke();
        }
        } else if (state === "dolgaeChagi") {
        const kneeX = Math.round(kHipX + 14 + ext * 14);
        const kneeY = Math.round(kHipY - 22 - ext * 10);
        const ankleX = Math.round(kneeX + 6 + ext * 34);
        const ankleY = Math.round(kneeY - 6 - ext * 12);
        drawLimb(c, kHipX, kHipY, kneeX, kneeY, 10, dobok, dobokShade);
        drawLimb(c, kneeX, kneeY, ankleX, ankleY, 9, dobok, dobokShade);
        pxRect(c, ankleX - 1, ankleY - 5, 12, 7, skin);
        if (isActive) {
            c.strokeStyle = "#22d3ee";
            c.lineWidth = 3;
            c.beginPath();
            c.ellipse(10, -56, 52, 15, -0.15, 0, Math.PI * 2);
            c.stroke();
            c.strokeStyle = "#fde047";
            c.lineWidth = 2;
            c.beginPath();
            c.ellipse(10, -40, 38, 10, -0.15, 0, Math.PI * 2);
            c.stroke();
        }
        } else if (state === "dwiHurigi") {
        const kneeX = Math.round(kHipX + 14 + ext * 13);
        const kneeY = Math.round(kHipY - 24 - ext * 10);
        const ankleX = Math.round(kneeX + 8 + ext * 33);
        const ankleY = Math.round(kneeY - 10 - ext * 12);
        drawLimb(c, kHipX, kHipY, kneeX, kneeY, 10, dobok, dobokShade);
        drawLimb(c, kneeX, kneeY, ankleX, ankleY, 9, dobok, dobokShade);
        drawLimb(c, kneeX + 4, kneeY - 2, ankleX - 2, ankleY + 1, 6, guardPad, guardBorder);
        pxRect(c, ankleX - 2, ankleY - 5, 13, 7, skin);
        if (isActive) {
            pxRect(c, ankleX - 8, ankleY - 18, 24, 5, "rgba(251, 113, 133, 0.95)");
            pxRect(c, ankleX + 8, ankleY - 12, 12, 16, "rgba(253, 224, 71, 0.95)");
            pxRect(c, -22, hipY - 26, 44, 4, "rgba(244, 114, 182, 0.8)");
        }
        }
    } else {
        drawLimb(c, kHipX, kHipY, frontKnee.x, frontKnee.y, 10, dobok, dobokShade);
        drawLimb(c, frontKnee.x, frontKnee.y, frontFoot.x, frontFoot.y, 9, dobok, dobokShade);
        drawLimb(
        c,
        (frontKnee.x + frontFoot.x) * 0.5,
        (frontKnee.y + frontFoot.y) * 0.5,
        frontFoot.x,
        frontFoot.y,
        6,
        guardPad,
        guardBorder
        );
        pxRect(c, frontFoot.x - 3, frontFoot.y - 2, 13, 5, skin);
    }

    // 5. Lengan Depan
    if (state === "jireugi") {
        const ext = getSmoothExtension(stateFrame, MOVES.jireugi);
        const isActive =
        stateFrame >= MOVES.jireugi.startup &&
        stateFrame <= MOVES.jireugi.startup + MOVES.jireugi.active;
        const elbowX = shoulderCenterX + 10 + ext * 12;
        const elbowY = shoulderY + 12 - ext * 8;
        const handX = shoulderCenterX + 16 + ext * 28;
        const handY = shoulderY + 10 - ext * 6;
        drawLimb(c, shoulderCenterX + 2, shoulderY + 3, elbowX, elbowY, 8, dobok, dobokShade);
        drawLimb(c, elbowX, elbowY, handX, handY, 7, guardPad, guardBorder);
        pxRect(c, handX - 2, handY - 3, 8, 7, skin);
        if (isActive) {
        pxRect(c, handX + 7, handY - 3, 14, 3, "#f8fafc");
        pxRect(c, handX + 9, handY + 2, 10, 2, "#93c5fd");
        }
    } else if (state === "block_head") {
        drawLimb(c, shoulderCenterX - 2, shoulderY + 2, shoulderCenterX + 11, shoulderY - 16, 7, dobokShade);
        drawLimb(c, shoulderCenterX + 11, shoulderY - 16, shoulderCenterX + 6, shoulderY - 26, 7, guardPad, "#a855f7");
        drawLimb(c, shoulderCenterX + 3, shoulderY + 3, shoulderCenterX + 14, shoulderY - 14, 8, dobok, dobokShade);
        drawLimb(c, shoulderCenterX + 14, shoulderY - 14, shoulderCenterX + 9, shoulderY - 24, 7, guardPad, "#c084fc");
        pxRect(c, shoulderCenterX + 6, shoulderY - 27, 7, 6, skin);
    } else if (state === "block_leg") {
        drawLimb(c, shoulderCenterX + 2, shoulderY + 3, shoulderCenterX + 11, shoulderY + 6, 8, dobok, dobokShade);
        drawLimb(c, shoulderCenterX + 11, shoulderY + 6, shoulderCenterX + 14, shoulderY - 6, 7, guardPad, "#3b82f6");
        pxRect(c, shoulderCenterX + 11, shoulderY - 9, 7, 6, skin);
    } else if (state === "bow") {
        drawLimb(c, shoulderCenterX + 2, shoulderY + 3, shoulderCenterX + 8, shoulderY + 18, 8, dobok, dobokShade);
        drawLimb(c, shoulderCenterX + 8, shoulderY + 18, shoulderCenterX + 12, shoulderY + 30, 7, guardPad, guardBorder);
        pxRect(c, shoulderCenterX + 9, shoulderY + 29, 6, 6, skin);
    } else if (!isBackTurned) {
        const armSwing =
        state === "walk"
            ? -Math.sin(animTick * 0.25) * 4
            : Math.sin(animTick * 0.19) * 2.0;
        const elbowX = shoulderCenterX + 4 + armSwing;
        const elbowY = shoulderY + 16;
        const handX = shoulderCenterX + 14 + armSwing;
        const handY = shoulderY + 13;
        drawLimb(c, shoulderCenterX + 2, shoulderY + 3, elbowX, elbowY, 8, dobok, dobokShade);
        drawLimb(c, elbowX, elbowY, handX, handY, 7, guardPad, guardBorder);
        pxRect(c, handX - 2, handY - 3, 8, 6, skin);
    }

    c.restore();
    }

    function renderScene() {
    ctx.imageSmoothingEnabled = false;
    ctx.save();

    if (world.shakeFrames > 0) {
        const sx = Math.round((Math.random() - 0.5) * 2 * world.shakeMag);
        const sy = Math.round((Math.random() - 0.5) * 2 * world.shakeMag);
        ctx.translate(sx, sy);
    }

    drawDojangArena(ctx);
    drawCenterReferee(ctx, world.referee, world.chung.animTick);

    const chungAttacking = Boolean(MOVES[world.chung.state]);
    if (chungAttacking) {
        drawKyorugiFighter(ctx, world.hong);
        drawKyorugiFighter(ctx, world.chung);
    } else {
        drawKyorugiFighter(ctx, world.chung);
        drawKyorugiFighter(ctx, world.hong);
    }

    for (let i = 0; i < world.particles.length; i++) {
        const pt = world.particles[i];
        pxRect(ctx, pt.x, pt.y, pt.size, pt.size, pt.color);
    }

    for (let i = 0; i < world.popups.length; i++) {
        const pop = world.popups[i];
        ctx.font = "bold 8px monospace";
        ctx.textAlign = "center";
        ctx.fillStyle = "#020617";
        ctx.fillText(pop.text, Math.round(pop.x) + 1, Math.round(pop.y) + 1);
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, Math.round(pop.x), Math.round(pop.y));
    }

    ctx.restore();
    }

    function updateHUD() {
    elChungScore.textContent = String(world.chung.score).padStart(2, "0");
    elHongScore.textContent = String(world.hong.score).padStart(2, "0");
    elChungGj.textContent = String(world.chung.gamjeom);
    elHongGj.textContent = String(world.hong.gamjeom);

    // Update Stamina & Balance Bars
    elChungStam.style.width = Math.round(world.chung.stamina) + "%";
    elChungStam.classList.toggle("low", world.chung.stamina < 25);
    elHongStam.style.width = Math.round(world.hong.stamina) + "%";
    elHongStam.classList.toggle("low", world.hong.stamina < 25);

    elChungBal.style.width = Math.round(world.chung.balance) + "%";
    const cUnstable = world.chung.balance <= 46 || world.chung.y < FLOOR_Y - 5;
    elChungBal.classList.toggle("unstable", cUnstable);
    elChungBalText.textContent = cUnstable ? "RAWAN JATUH" : "STABIL";
    elChungBalText.classList.toggle("unstable", cUnstable);

    elHongBal.style.width = Math.round(world.hong.balance) + "%";
    const hUnstable = world.hong.balance <= 46 || world.hong.y < FLOOR_Y - 5;
    elHongBal.classList.toggle("unstable", hUnstable);
    elHongBalText.textContent = hUnstable ? "RAWAN JATUH" : "STABIL";
    elHongBalText.classList.toggle("unstable", hUnstable);

    elChungR1.classList.toggle("won", world.chungRounds >= 1);
    elChungR2.classList.toggle("won", world.chungRounds >= 2);
    elHongR1.classList.toggle("won", world.hongRounds >= 1);
    elHongR2.classList.toggle("won", world.hongRounds >= 2);

    elRoundLabel.textContent = world.isGoldenPoint
        ? "GOLDEN POINT"
        : "ROUND " + world.round + " / 3";

    const totalSec = Math.max(0, Math.ceil(world.timerFrames / 60));
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    elTimer.textContent =
        String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
    elTimer.classList.toggle("urgent", totalSec <= 10);

    const p = world.chung;
    const locked = p.stepCooldownTimer > 0;
    stepButtons.forEach((btn) => {
        if (btn) btn.disabled = locked;
    });

    if (locked) {
        const cdSec = (p.stepCooldownTimer / 60).toFixed(1);
        elStepStatus.textContent = "JEDA STEP: " + cdSec + "s";
        elStepStatus.className = "step-status-pill cooldown";
    } else if (p.comboWindowTimer > 0) {
        elStepStatus.textContent = "STEP COMBO SIAP!";
        elStepStatus.className = "step-status-pill combo";
    } else {
        elStepStatus.textContent = "STEP: " + p.stepCharges + "/2";
        elStepStatus.className = "step-status-pill";
    }
    }

    // Keyboard & UI Event Bindings
    window.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase();
    if (
        [
        "arrowleft",
        "arrowright",
        "arrowup",
        "arrowdown",
        " ",
        "a",
        "d",
        "w",
        "s",
        "x",
        "q",
        "e",
        "z",
        "c",
        "j",
        "k",
        "l",
        "u",
        "i",
        "o",
        "p",
        "y",
        "h"
        ].includes(key)
    ) {
        e.preventDefault();
    }

    if (e.repeat) return;
    sfx.unlock();

    if (
        (world.phase === "title" || world.phase === "roundBreak" || world.phase === "matchOver") &&
        (key === "enter" || key === " ")
    ) {
        if (world.phase === "roundBreak") {
        beginRound(world.round + 1, false);
        } else {
        startNewMatch();
        }
        return;
    }

    if (key === "a" || key === "arrowleft") world.keys.left = true;
    else if (key === "d" || key === "arrowright") world.keys.right = true;
    else if (key === "s" || key === "arrowdown") world.keys.blockLeg = true;
    else if (key === "x") world.keys.blockHead = true;
    else if (key === "w" || key === "arrowup" || key === " ") performJump(world.chung);
    else if (key === "q") performStep(world.chung, -1, 1);
    else if (key === "e") performStep(world.chung, 1, 1);
    else if (key === "z") performStep(world.chung, -1, 2);
    else if (key === "c") performStep(world.chung, 1, 2);
    else if (key === "1" || key === "j") executeTechnique(world.chung, "jireugi");
    else if (key === "2" || key === "k") executeTechnique(world.chung, "apChagi");
    else if (key === "3" || key === "l") executeTechnique(world.chung, "dollyoChagi");
    else if (key === "4" || key === "u") executeTechnique(world.chung, "yeopChagi");
    else if (key === "5" || key === "i") executeTechnique(world.chung, "naeryeoChagi");
    else if (key === "6" || key === "o") executeTechnique(world.chung, "dwiChagi");
    else if (key === "7" || key === "p") executeTechnique(world.chung, "dolgaeChagi");
    else if (key === "8" || key === "y") executeTechnique(world.chung, "eolgulApChagi");
    else if (key === "9" || key === "h") executeTechnique(world.chung, "dwiHurigi");
    });

    window.addEventListener("keyup", (e) => {
    const key = e.key.toLowerCase();
    if (key === "a" || key === "arrowleft") world.keys.left = false;
    else if (key === "d" || key === "arrowright") world.keys.right = false;
    else if (key === "s" || key === "arrowdown") world.keys.blockLeg = false;
    else if (key === "x") world.keys.blockHead = false;
    });

    function bindHoldButton(el, prop) {
    if (!el) return;
    const setDown = (ev) => {
        ev.preventDefault();
        sfx.unlock();
        world.touch[prop] = true;
    };
    const setUp = (ev) => {
        ev.preventDefault();
        world.touch[prop] = false;
    };
    el.addEventListener("mousedown", setDown);
    el.addEventListener("mouseup", setUp);
    el.addEventListener("mouseleave", setUp);
    el.addEventListener("touchstart", setDown, { passive: false });
    el.addEventListener("touchend", setUp, { passive: false });
    }

    bindHoldButton(document.getElementById("btn-left"), "left");
    bindHoldButton(document.getElementById("btn-right"), "right");
    bindHoldButton(document.getElementById("btn-block-leg"), "blockLeg");
    bindHoldButton(document.getElementById("btn-block-head"), "blockHead");

    document.getElementById("btn-jump").addEventListener("click", () => {
    sfx.unlock();
    performJump(world.chung);
    });
    document.getElementById("btn-step1-back").addEventListener("click", () => {
    sfx.unlock();
    performStep(world.chung, -1, 1);
    });
    document.getElementById("btn-step1-fwd").addEventListener("click", () => {
    sfx.unlock();
    performStep(world.chung, 1, 1);
    });
    document.getElementById("btn-step2-back").addEventListener("click", () => {
    sfx.unlock();
    performStep(world.chung, -1, 2);
    });
    document.getElementById("btn-step2-fwd").addEventListener("click", () => {
    sfx.unlock();
    performStep(world.chung, 1, 2);
    });

    document.querySelectorAll("[data-diff]").forEach((btn) => {
    btn.addEventListener("click", () => {
        sfx.unlock();
        setDifficulty(btn.getAttribute("data-diff"));
    });
    });

    elBtnStartMatch.addEventListener("click", () => {
    sfx.unlock();
    if (world.phase === "roundBreak") {
        beginRound(world.round + 1, false);
    } else {
        startNewMatch();
    }
    });

    document.getElementById("btn-open-guide").addEventListener("click", () => {
    elGuideModal.classList.remove("hidden");
    });
    document.getElementById("btn-close-guide").addEventListener("click", () => {
    elGuideModal.classList.add("hidden");
    });

    buildMoveUI();
    setDifficulty("hard");
    updateHUD();

    let hudSyncCounter = 0;
    function mainLoop() {
    stepSimulation();
    renderScene();
    hudSyncCounter += 1;
    if (hudSyncCounter % 4 === 0) {
        updateHUD();
    }
    requestAnimationFrame(mainLoop);
    }

    window.onload = function () {
    requestAnimationFrame(mainLoop);
    };
})();
