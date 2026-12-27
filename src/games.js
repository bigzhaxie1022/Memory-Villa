;(function (global) {
  'use strict';

  var DATA = (global.AlbumMinigamesData && global.AlbumMinigamesData.rhythm) || {};

  var LANE_ORDER = ['up', 'down', 'left', 'right'];
  var KEY_TO_LANE = {
    ArrowUp: 'up',
    ArrowDown: 'down',
    ArrowLeft: 'left',
    ArrowRight: 'right',
  };
  var LANE_META = {
    up:    { get label(){return localText('上','Up')}, arrow: '↑', color: '#e6b45c', freq: 660, dir: { x: 0, y: -1 } },
    down:  { get label(){return localText('下','Down')}, arrow: '↓', color: '#79b45e', freq: 494, dir: { x: 0, y: 1 } },
    left:  { get label(){return localText('左','Left')}, arrow: '←', color: '#6fa8c8', freq: 587, dir: { x: -1, y: 0 } },
    right: { get label(){return localText('右','Right')}, arrow: '→', color: '#cf7a56', freq: 523, dir: { x: 1, y: 0 } },
  };

  // —— 注入作用域样式（只注入一次）——
  var styleInjected = false;
  function injectStyles() {
    if (styleInjected) return;
    styleInjected = true;
    var style = document.createElement('style');
    style.textContent = [
      '.amg-root{position:relative;width:100%;height:100%;min-height:460px;overflow:hidden;',
      'font-family:"Microsoft YaHei UI","PingFang SC",sans-serif;color:#3d2f23;',
      'background:radial-gradient(120% 90% at 50% 0%,#f8f1e3 0%,#f0e4cd 55%,#e6d6b8 100%);',
      '-webkit-user-select:none;user-select:none;}',
      '.amg-root [hidden]{display:none!important;}',
      '.amg-stage{position:absolute;inset:0;}',
      '.amg-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;}',
      '.amg-progress{position:absolute;top:16px;left:16px;font-size:13px;color:#7a6a58;',
      'background:rgba(247,240,225,.9);padding:6px 11px;border-radius:999px;box-shadow:0 2px 8px rgba(60,40,20,.14);}',
      '.amg-combo{position:absolute;top:14px;left:50%;transform:translateX(-50%);',
      'font-family:"Songti SC","SimSun",serif;font-size:36px;font-weight:700;color:#7a5636;',
      'text-shadow:0 2px 0 rgba(255,248,236,.8);pointer-events:none;}',
      '.amg-combo.pop{animation:amg-pop .18s ease-out;}',
      '@keyframes amg-pop{0%{transform:translateX(-50%) scale(1.55);}100%{transform:translateX(-50%) scale(1);}}',
      '.amg-exit{position:absolute;top:12px;right:12px;font:inherit;font-size:13px;color:#7a6a58;',
      'border:0;border-radius:10px;background:rgba(247,240,225,.9);padding:7px 12px;cursor:pointer;',
      'box-shadow:0 2px 8px rgba(60,40,20,.14);}',
      '.amg-exit:hover{background:#e8dcc4;}',
      '.amg-overlay{position:absolute;inset:0;display:grid;place-items:center;',
      'background:rgba(38,24,12,.42);backdrop-filter:blur(3px);padding:16px;z-index:5;}',
      '.amg-card{background:#f7f0e1;border:1px solid #dcc9a3;border-radius:22px;padding:26px 28px;',
      'box-shadow:0 16px 50px rgba(30,18,8,.4);text-align:center;',
      'max-width:min(460px,calc(100% - 32px));max-height:100%;overflow:auto;}',
      '.amg-card h2{margin:0 0 8px;font-family:"Songti SC","SimSun",serif;font-weight:normal;',
      'font-size:30px;letter-spacing:.06em;color:#4a3420;}',
      '.amg-card .amg-sub{margin:0 0 18px;font-size:14px;color:#8a7a64;}',
      '.amg-card p.hint{margin:14px 0 0;font-size:13px;color:#8a7a64;line-height:1.6;}',
      '.amg-keypad{display:grid;grid-template-columns:repeat(3,58px);grid-template-rows:repeat(2,54px);gap:6px;justify-content:center;margin:0 0 6px;}',
      '.amg-key{display:flex;flex-direction:column;align-items:center;justify-content:center;',
      'border-radius:12px;border:1px solid #dcc9a3;background:#efe3cd;font-size:22px;font-weight:700;line-height:1;}',
      '.amg-key span{font-size:11px;color:#8a7a64;margin-top:3px;font-weight:400;}',
      '.amg-key.k-up{grid-column:2;grid-row:1;}',
      '.amg-key.k-left{grid-column:1;grid-row:2;}',
      '.amg-key.k-down{grid-column:2;grid-row:2;}',
      '.amg-key.k-right{grid-column:3;grid-row:2;}',
      '.amg-btn{font:inherit;font-size:15px;border-radius:12px;padding:11px 18px;cursor:pointer;',
      'border:1px solid transparent;}',
      '.amg-btn.primary{color:#fbf5e9;background:#7a5636;}',
      '.amg-btn.primary:hover{background:#5f4026;}',
      '.amg-btn.ghost{color:#7a5636;background:#fffdf6;border-color:#dcc9a3;}',
      '.amg-btn.ghost:hover{background:#f0e4cd;}',
      '.amg-actions{display:flex;gap:10px;justify-content:center;margin-top:18px;}',
      '.amg-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:14px 0;}',
      '.amg-stat{background:#efe3cd;border-radius:12px;padding:10px 6px;}',
      '.amg-stat .v{display:block;font-size:22px;font-weight:700;color:#7a5636;}',
      '.amg-stat .l{display:block;font-size:12px;color:#8a7a64;margin-top:2px;}',
      '.amg-verdict{margin:10px 0 0;font-size:15px;color:#7a5636;line-height:1.5;}',
      '.amg-verdict.no{color:#b0564a;}',
      '.amg-verdict .tag{display:inline-block;margin-top:6px;font-size:12px;color:#6a4a20;',
      'background:#e6d4a8;border-radius:999px;padding:3px 10px;}',
      '.amg-countdown{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;z-index:4;}',
      '.amg-countdown .n{font-family:"Songti SC","SimSun",serif;font-size:130px;font-weight:700;color:#c9a35f;',
      'text-shadow:0 4px 26px rgba(30,18,8,.5);animation:amg-cnt .9s ease-out;}',
      '@keyframes amg-cnt{0%{transform:scale(1.6);opacity:0;}100%{transform:scale(1);opacity:1;}}',
    ].join('\n');
    document.head.appendChild(style);
  }

  function open(opts) {
    opts = opts || {};
    var container = opts.container;
    if (!container) throw new Error(localText('AlbumMinigames.open: 缺少 container','AlbumMinigames.open: missing container'));
    var gameId = opts.gameId || 'rhythm';
    if (gameId === 'surf') return openSurf(opts);
    if (gameId === 'maze') return openMaze(opts);
    injectStyles();
    var onClose = typeof opts.onClose === 'function' ? opts.onClose : function () {};

    // —— 关卡参数（来自样例数据，缺省回退）——
    var bpm = DATA.bpm || 120;
    var approachMs = DATA.approachMs || 1600;
    var judgeWindowMs = DATA.judgeWindowMs || 200;
    var perfectWindowMs = DATA.perfectWindowMs || 100;
    var passScore = DATA.passScore;
    var wrongPenalty = DATA.wrongPenalty != null ? DATA.wrongPenalty : 1;
    var bgmUrl = opts.bgmUrl || DATA.bgmUrl || '';
    var bgmStartSeconds = DATA.bgmStartSeconds || 0;
    var noteOffsetMs = DATA.noteOffsetMs || 0;
    var COUNTDOWN_MS = 3000;
    var beatMs = 60000 / bpm;

    // —— DOM ——
    var root = document.createElement('div');
    root.className = 'amg-root';
    container.appendChild(root);

    var stage = document.createElement('div');
    stage.className = 'amg-stage';
    root.appendChild(stage);

    var canvas = document.createElement('canvas');
    canvas.className = 'amg-canvas';
    stage.appendChild(canvas);
    var ctx = canvas.getContext('2d',{willReadFrequently:true});

    var hudEl = document.createElement('div');
    hudEl.hidden = true;
    var progressEl = document.createElement('div');
    progressEl.className = 'amg-progress';
    var comboEl = document.createElement('div');
    comboEl.className = 'amg-combo';
    comboEl.hidden = true;
    hudEl.appendChild(progressEl);
    hudEl.appendChild(comboEl);
    root.appendChild(hudEl);

    var exitBtn = document.createElement('button');
    exitBtn.className = 'amg-exit';
    exitBtn.type = 'button';
    exitBtn.textContent = localText('退出','Exit');
    exitBtn.hidden = true;
    root.appendChild(exitBtn);

    // —— 开始界面 ——
    var holdCount = DATA.notes.filter(n => n.dur > 0).length;
    var instructions = holdCount
      ? localText('倒数三声后，圆点到达按键时按下方向键。带尾巴的长音要按住，直到尾巴收完。','After three beeps, press the matching arrow as each dot lands. Hold notes with tails until the tail disappears.')
      : localText('倒数三声后，跟着音乐按方向键。箭头到达按键时按下，共 ','After three beeps, tap the matching arrow keys as the notes reach their targets. ') + DATA.notes.length + localText(' 个单键音符。',' notes.');
    var menuOverlay = document.createElement('div');
    menuOverlay.className = 'amg-overlay';
    menuOverlay.innerHTML =
      '<div class="amg-card">' +
        '<h2>'+localText('四键节奏','Four-key rhythm')+'</h2>' +
        '<p class="amg-sub">' + (gift.ktv ? localText('KTV · 点亮三块屏幕','Karaoke · Light up three screens') :
          localText('《等你回家》 · 约 ','Waiting for You · ') + Math.round(DATA.durationMs/1000) +
          localText(' 秒 · ',' s · ') + holdCount + localText(' 个长音',' holds')) + '</p>' +
        '<div class="amg-keypad">' +
          buildKeypad() +
        '</div>' +
        '<p class="hint">' + instructions +
        '<br>'+localText('得分达 ','Score ') + passScore + localText(' 即过关（全对 100 分，按错扣分）。',' out of 100 to pass. Wrong keys cost points.')+'</p>' +
        '<div class="amg-actions">' +
          '<button type="button" class="amg-btn primary amg-start">'+localText('开始','Start')+'</button>' +
        '</div>' +
      '</div>';
    root.appendChild(menuOverlay);

    // —— 结算界面 ——
    var resultOverlay = document.createElement('div');
    resultOverlay.className = 'amg-overlay';
    resultOverlay.hidden = true;
    resultOverlay.innerHTML =
      '<div class="amg-card">' +
        '<h2 class="amg-rtitle"></h2>' +
        '<div class="amg-stats">' +
          '<div class="amg-stat"><span class="v amg-hit"></span><span class="l">'+localText('命中','Hits')+'</span></div>' +
          '<div class="amg-stat"><span class="v amg-perfect"></span><span class="l">Perfect</span></div>' +
          '<div class="amg-stat"><span class="v amg-good"></span><span class="l">Good</span></div>' +
          '<div class="amg-stat"><span class="v amg-miss"></span><span class="l">'+localText('漏打','Misses')+'</span></div>' +
          '<div class="amg-stat"><span class="v amg-wrong"></span><span class="l">'+localText('按错','Wrong')+'</span></div>' +
          '<div class="amg-stat"><span class="v amg-rate"></span><span class="l">'+localText('命中率','Accuracy')+'</span></div>' +
          '<div class="amg-stat"><span class="v amg-maxcombo"></span><span class="l">'+localText('最大连击','Best streak')+'</span></div>' +
          '<div class="amg-stat"><span class="v amg-score"></span><span class="l">'+localText('得分','Score')+'</span></div>' +
        '</div>' +
        '<p class="amg-verdict"><span class="amg-verdict-text"></span><br><span class="tag amg-tag"></span></p>' +
        '<div class="amg-actions">' +
          '<button type="button" class="amg-btn ghost amg-retry">'+localText('再试一次','Try again')+'</button>' +
          '<button type="button" class="amg-btn primary amg-return">'+localText('返回','Back')+'</button>' +
        '</div>' +
      '</div>';
    root.appendChild(resultOverlay);

    var countdownOverlay = document.createElement('div');
    countdownOverlay.className = 'amg-countdown';
    countdownOverlay.innerHTML = '<span class="n">3</span>';
    countdownOverlay.hidden = true;
    root.appendChild(countdownOverlay);
    var countdownEl = countdownOverlay.querySelector('.n');

    function buildKeypad() {
      var cls = { up: 'k-up', down: 'k-down', left: 'k-left', right: 'k-right' };
      return LANE_ORDER.map(function (lane) {
        var m = LANE_META[lane];
        return '<div class="amg-key ' + cls[lane] + '" style="color:' + m.color + '">' +
          m.arrow + '<span>' + m.label + '</span></div>';
      }).join('');
    }

    // —— 运行状态 ——
    var disposed = false;
    var closed = false;
    var cleanedUp = false;
    var state = 'menu'; // menu | playing | result
    var loopId = null;
    var audioCtx = null;
    var masterGain = null;
    var bgm = null;
    var chart = null;
    var stats = null;
    var particles = [];
    var labels = [];
    var songStartPerf = 0;
    var lastTimeMs = 0;

    // —— 谱面 ——
    function loadChart() {
      var raw = DATA.notes || [];
      var notes = raw.map(function (n) {
        var timeSec = (n.time != null) ? n.time : (n.beat * beatMs / 1000);
        return {
          lane: LANE_ORDER.indexOf(n.lane) >= 0 ? n.lane : 'up',
          timeMs: timeSec * 1000 + noteOffsetMs,
          durMs: n.dur ? n.dur * 1000 : 0,
          held: false,
          holdPerfect: false,
          judged: false,
          result: null,
        };
      });
      lastTimeMs = notes.length ? Math.max.apply(null, notes.map(function (n) { return n.timeMs + n.durMs; })) : 0;
      return notes;
    }
    function songEndMs() { return DATA.durationMs || lastTimeMs + 2000; }

    function resetStats() {
      stats = { hits: 0, perfect: 0, good: 0, misses: 0, wrong: 0, combo: 0, maxCombo: 0 };
    }

    // Use the media clock after the count-in, even if the MP3 needs time to seek.
    function nowMs() {
      if (state === 'playing' && bgm) {
        if (bgm.ended) return songEndMs();
        return Math.max(0, (bgm.currentTime - bgmStartSeconds) * 1000);
      }
      return performance.now() - songStartPerf;
    }

    // Count-in and key feedback use short Web Audio cues.
    function ensureAudio() {
      if (audioCtx) {
        if (audioCtx.state === 'suspended') audioCtx.resume();
        return true;
      }
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return false;
      audioCtx = new AC();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.55;
      masterGain.connect(audioCtx.destination);
      return true;
    }
    function beep() {
      if (!audioCtx) return;
      var t = audioCtx.currentTime;
      var tone = audioCtx.createOscillator();
      var volume = audioCtx.createGain();
      tone.type = 'sine';
      tone.frequency.value = 880;
      volume.gain.setValueAtTime(0, t);
      volume.gain.linearRampToValueAtTime(0.36, t + 0.006);
      volume.gain.setValueAtTime(0.36, t + 0.075);
      volume.gain.exponentialRampToValueAtTime(0.0001, t + 0.145);
      tone.connect(volume);
      volume.connect(masterGain);
      tone.start(t);
      tone.stop(t + 0.15);
    }
    function showCount(num) {
      countdownEl.textContent = num;
      countdownEl.style.animation = 'none';
      void countdownEl.offsetWidth;
      countdownEl.style.animation = '';
      beep();
    }
    function setupBgm() {
      if (bgm || !bgmUrl) return;
      bgm = new Audio(bgmUrl);
      bgm.loop = false;
      bgm.volume = 0.7;
      bgm.preload = 'auto';
    }
    function playbackError() {
      if (cleanedUp || state !== 'playing') return;
      state = 'menu';
      bgm.pause();
      music95.foreground(root, false);
      exitBtn.hidden = hudEl.hidden = true;
      menuOverlay.querySelector('.hint').textContent = localText('歌曲播放失败，请再点一次开始，或返回影音室。','Playback failed. Press Start again or return to the room.');
      menuOverlay.hidden = false;
    }
    function startBgm() {
      if (!bgm) setupBgm();
      try {
        bgm.onerror = playbackError;
        var p = bgm.play();
        if (p && p.catch) p.catch(playbackError);
      } catch (e) {
        playbackError();
      }
    }
    function playHit(lane, perfect) {
      if (!audioCtx) return;
      var t = audioCtx.currentTime;
      var o = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      o.type = 'triangle';
      o.frequency.value = LANE_META[lane].freq;
      g.gain.setValueAtTime(perfect ? 0.5 : 0.34, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      o.connect(g);
      g.connect(masterGain);
      o.start(t);
      o.stop(t + 0.14);
    }
    function playMiss() {
      if (!audioCtx) return;
      var t = audioCtx.currentTime;
      var o = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(180, t);
      o.frequency.exponentialRampToValueAtTime(90, t + 0.12);
      g.gain.setValueAtTime(0.3, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      o.connect(g);
      g.connect(masterGain);
      o.start(t);
      o.stop(t + 0.14);
    }
    function playWrong() {
      if (!audioCtx) return;
      var t = audioCtx.currentTime;
      var o = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      o.type = 'square';
      o.frequency.value = 120;
      g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      o.connect(g);
      g.connect(masterGain);
      o.start(t);
      o.stop(t + 0.09);
    }

    // —— 布局与绘制 ——
    function layout() {
      var w = canvas.clientWidth || stage.clientWidth || 640;
      var h = canvas.clientHeight || stage.clientHeight || 460;
      var cx = w / 2;
      var gap = Math.max(56, Math.min(110, w * 0.18));
      var keySize = Math.max(48, Math.min(72, w * 0.13));
      var downY = h * 0.5 + keySize * 0.5 + 2;
      var upY = downY - keySize - 4;
      return {
        w: w, h: h, keySize: keySize,
        travelV: Math.max(w, h) * 0.7,
        travelH: Math.max(w, h) * 0.7,
        up:    { x: cx, y: upY },
        down:  { x: cx, y: downY },
        left:  { x: cx - gap, y: downY },
        right: { x: cx + gap, y: downY },
      };
    }
    function receptorPos(L, lane) { return L[lane]; }
    function rrect(x, y, w, h, r) {
      r = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function draw() {
      var dpr = Math.min(global.devicePixelRatio || 1,1.5,1600/Math.max(1,stage.clientWidth));
      var L = layout();
      var w = L.w, h = L.h;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      drawBackdrop(L);
      for (var k = 0; k < 4; k++) drawReceptor(L, LANE_ORDER[k]);

      if (chart && (state === 'playing' || state === 'countdown')) {
        var now = nowMs();
        for (var n = 0; n < chart.length; n++) drawNote(L, chart[n], now);
      }

      drawParticles();
      drawLabels();
    }

    function drawBackdrop(L) {
      var cx = L.up.x;
      var cy = (L.up.y + L.down.y) / 2;
      var R = Math.max(L.w, L.h) * 0.44;
      // 唱片阴影
      ctx.fillStyle = 'rgba(40,24,10,.20)';
      ctx.beginPath(); ctx.arc(cx + 5, cy + 7, R, 0, Math.PI * 2); ctx.fill();
      // 唱片本体
      var g = ctx.createRadialGradient(cx - R * 0.2, cy - R * 0.2, R * 0.1, cx, cy, R);
      g.addColorStop(0, '#23252c');
      g.addColorStop(0.7, '#1a1b20');
      g.addColorStop(1, '#121318');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
      // 唱片纹路
      ctx.strokeStyle = 'rgba(255,255,255,.045)';
      ctx.lineWidth = 1;
      var grooves = 20;
      for (var i = 0; i < grooves; i++) {
        var rr = R * 0.20 + (R * 0.72) * i / grooves;
        ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.stroke();
      }
      // 高光带（唱片反光）
      ctx.fillStyle = 'rgba(255,255,255,.05)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, R, -0.55, 0.35);
      ctx.closePath();
      ctx.fill();
      // 中心标签
      ctx.fillStyle = '#e8d9bd';
      ctx.beginPath(); ctx.arc(cx, cy, R * 0.18, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#c9a35f';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, R * 0.18, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, R * 0.13, 0, Math.PI * 2); ctx.stroke();
      // 中心孔
      ctx.fillStyle = '#0e0f12';
      ctx.beginPath(); ctx.arc(cx, cy, R * 0.04, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#c9a35f';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(cx, cy, R * 0.04, 0, Math.PI * 2); ctx.stroke();
    }

    function drawReceptor(L, lane) {
      var m = LANE_META[lane];
      var p = L[lane];
      var s = L.keySize;
      var near = isLaneNear(lane);
      // 按键阴影
      ctx.fillStyle = 'rgba(0,0,0,.28)';
      rrect(p.x - s / 2 + 2, p.y - s / 2 + 4, s, s, s * 0.24);
      ctx.fill();
      // 按键本体（lane 色）
      ctx.fillStyle = m.color;
      rrect(p.x - s / 2, p.y - s / 2, s, s, s * 0.24);
      ctx.fill();
      // 顶部高光
      ctx.fillStyle = 'rgba(255,255,255,.28)';
      rrect(p.x - s / 2, p.y - s / 2, s, s * 0.42, s * 0.24);
      ctx.fill();
      // 边框（奶油色）
      ctx.strokeStyle = 'rgba(255,246,230,.9)';
      ctx.lineWidth = near ? 3 : 2;
      rrect(p.x - s / 2, p.y - s / 2, s, s, s * 0.24);
      ctx.stroke();
      // 近键光环
      if (near) {
        ctx.globalAlpha = 0.4;
        ctx.strokeStyle = m.color;
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(p.x, p.y, s * 0.74, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = 1;
      }
      // 箭头
      ctx.fillStyle = '#fff8ec';
      ctx.font = '700 ' + Math.round(s * 0.46) + 'px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(m.arrow, p.x, p.y + 1);
    }

    function isLaneNear(lane) {
      if (!chart || state !== 'playing') return false;
      var now = nowMs();
      for (var i = 0; i < chart.length; i++) {
        var n = chart[i];
        if (n.judged || n.lane !== lane) continue;
        if (n.held) return true;
        if (Math.abs(n.timeMs - now) < 260) return true;
      }
      return false;
    }

    function drawNote(L, note, now) {
      if (note.judged) return;
      var dy = note.timeMs - now;
      var durMs = note.durMs || 0;
      if (dy > approachMs || dy < -durMs - judgeWindowMs) return;
      var headP = note.held ? 0 : Math.max(0, Math.min(1, dy / approachMs));
      var m = LANE_META[note.lane];
      var dir = m.dir;
      var rp = L[note.lane];
      var travel = dir.x !== 0 ? L.travelH : L.travelV;
      var nx = rp.x + dir.x * travel * headP;
      var ny = rp.y + dir.y * travel * headP;
      var r = L.keySize * 0.34;
      if (durMs > 0) {
        var remain = Math.max(0, Math.min(durMs, durMs + dy));
        var tailP = headP + remain / approachMs;
        var tx = rp.x + dir.x * travel * tailP;
        var ty = rp.y + dir.y * travel * tailP;
        ctx.strokeStyle = m.color;
        ctx.globalAlpha = note.held ? .98 : .75;
        ctx.lineWidth = r * 1.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(nx, ny);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = '#fff2c9';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(tx, ty, r * .52, 0, Math.PI * 2);
        ctx.stroke();
        if (note.held) {
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.arc(nx, ny, r * 1.58, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * remain / durMs);
          ctx.stroke();
        }
      }
      ctx.fillStyle = m.color;
      ctx.beginPath();
      ctx.arc(nx, ny, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,248,236,.75)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(nx, ny, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.45)';
      ctx.beginPath();
      if (note.held) {
        ctx.fillStyle = '#fffdf0';
        ctx.font = 'bold ' + Math.round(r*1.25) + 'px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(m.arrow,nx,ny);
        return;
      }
      ctx.arc(nx, ny, r * 0.45, 0, Math.PI * 2);
      ctx.fill();
    }

    // —— 反馈粒子与浮字 ——
    function spawnParticles(x, y, color) {
      for (var i = 0; i < 12; i++) {
        var a = Math.random() * Math.PI * 2;
        var sp = 1.5 + Math.random() * 3.5;
        particles.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1, life: 1, color: color });
      }
    }
    function addLabel(text, color, x, y) {
      labels.push({ text: text, color: color, x: x, y: y, life: 1 });
    }
    function updateEffects() {
      var i;
      for (i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12;
        p.life -= 0.03;
      }
      particles = particles.filter(function (p) { return p.life > 0; });
      for (i = 0; i < labels.length; i++) {
        labels[i].y -= 1.1;
        labels[i].life -= 0.022;
      }
      labels = labels.filter(function (l) { return l.life > 0; });
    }
    function drawParticles() {
      ctx.globalAlpha = 1;
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    function drawLabels() {
      for (var i = 0; i < labels.length; i++) {
        var l = labels[i];
        ctx.globalAlpha = Math.max(0, l.life);
        ctx.fillStyle = l.color;
        ctx.font = '700 20px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = 'rgba(32,25,23,.85)';
        ctx.strokeText(l.text, l.x, l.y);
        ctx.fillText(l.text, l.x, l.y);
      }
      ctx.globalAlpha = 1;
    }

    // —— 判定 ——
    function missNote(n) {
      n.judged = true;
      n.result = 'miss';
      stats.misses++;
      stats.combo = 0;
      playMiss();
      var L = layout();
      var rp = receptorPos(L, n.lane);
      addLabel('MISS', '#c26a5a', rp.x, rp.y - L.keySize * 0.9);
      updateHud();
    }
    function completeHold(n) {
      n.judged = true;
      n.result = n.holdPerfect ? 'perfect' : 'good';
      if (n.holdPerfect) stats.perfect++; else stats.good++;
      stats.hits++;
      stats.combo++;
      if (stats.combo > stats.maxCombo) stats.maxCombo = stats.combo;
      var L = layout();
      var rp = receptorPos(L, n.lane);
      addLabel(n.holdPerfect ? 'PERFECT' : 'GOOD', n.holdPerfect ? '#d9a441' : '#5f9e6e', rp.x, rp.y - L.keySize * 0.9);
      updateHud();
    }

    function judgeLane(lane) {
      var now = nowMs();
      var best = null, bestDelta = Infinity;
      for (var i = 0; i < chart.length; i++) {
        var n = chart[i];
        if (n.judged || n.held || n.lane !== lane) continue;
        var d = Math.abs(n.timeMs - now);
        if (d <= judgeWindowMs && d < bestDelta) { best = n; bestDelta = d; }
      }
      var L = layout();
      var rp = receptorPos(L, lane);
      if (!best) {
        stats.wrong++;
        playWrong();
        addLabel(localText('按错','Wrong'), '#c26a5a', rp.x, rp.y - L.keySize * 0.9);
        updateHud();
        return;
      }
      var perfect = bestDelta <= perfectWindowMs;
      if (best.durMs > 0) {
        best.held = true;
        best.holdPerfect = perfect;
        playHit(lane, perfect);
        spawnParticles(rp.x, rp.y, LANE_META[lane].color);
        addLabel(localText('按住','HOLD'), '#ffedbc', rp.x, rp.y - L.keySize * 0.9);
        return;
      }
      best.judged = true;
      best.result = perfect ? 'perfect' : 'good';
      if (perfect) stats.perfect++; else stats.good++;
      stats.hits++;
      stats.combo++;
      if (stats.combo > stats.maxCombo) stats.maxCombo = stats.combo;
      playHit(lane, perfect);
      spawnParticles(rp.x, rp.y, LANE_META[lane].color);
      addLabel(perfect ? 'PERFECT' : 'GOOD', perfect ? '#d9a441' : '#5f9e6e', rp.x, rp.y - L.keySize * 0.9);
      updateHud();
    }

    function updateNotes(now) {
      for (var i = 0; i < chart.length; i++) {
        var n = chart[i];
        if (n.judged) continue;
        if (n.durMs > 0) {
          if (n.held) {
            if (now >= n.timeMs + n.durMs) completeHold(n);
          } else if (now > n.timeMs + judgeWindowMs) {
            missNote(n);
          }
        } else if (now > n.timeMs + judgeWindowMs) {
          missNote(n);
        }
      }
      var leftMs = songEndMs() - now;
      if (DATA.fadeMs && leftMs < DATA.fadeMs) {
        bgm.volume = .7 * Math.max(0, leftMs / DATA.fadeMs);
      }
      if (leftMs <= 0) finish();
    }

    function updateHud() {
      if (state !== 'playing') return;
      var judged = stats.hits + stats.misses;
      progressEl.textContent = judged + ' / ' + chart.length;
      if (stats.combo >= 2) {
        comboEl.textContent = '×' + stats.combo;
        comboEl.hidden = false;
        comboEl.classList.remove('pop');
        void comboEl.offsetWidth;
        comboEl.classList.add('pop');
      } else {
        comboEl.hidden = true;
      }
    }

    // —— 流程控制 ——
    function beginPlay() {
      ensureAudio();
      setupBgm();
      // Hold the room track from the first beep until this attempt ends.
      music95.foreground(root, true);
      bgm.volume = .7;
      bgm.currentTime = bgmStartSeconds;
      chart = loadChart();
      resetStats();
      particles = [];
      labels = [];
      state = 'countdown';
      songStartPerf = performance.now() + COUNTDOWN_MS;
      menuOverlay.hidden = true;
      resultOverlay.hidden = true;
      hudEl.hidden = true;
      exitBtn.hidden = true;
      countdownOverlay.hidden = false;
      showCount('3');
    }

    function start() {
      if (state !== 'menu') return;
      beginPlay();
    }

    function finish() {
      if (state !== 'playing') return;
      state = 'result';
      if (audioCtx) audioCtx.suspend().catch(function () {});
      if (bgm) bgm.pause();
      music95.foreground(root, false);
      var total = chart.length;
      var hitRate = total ? stats.hits / total : 0;
      var score = Math.max(0, Math.round(hitRate * 100) - stats.wrong * wrongPenalty);
      var passed = score >= passScore; if(passed)opts.onWin();
      var fullCombo = stats.misses === 0 && total > 0;

      var rtitle = resultOverlay.querySelector('.amg-rtitle');
      rtitle.textContent = passed ? localText('过关！','You did it!') : localText('差一点','So close!');
      rtitle.style.color = passed ? '#2f654f' : '#b0564a';
      resultOverlay.querySelector('.amg-hit').textContent = stats.hits;
      resultOverlay.querySelector('.amg-perfect').textContent = stats.perfect;
      resultOverlay.querySelector('.amg-good').textContent = stats.good;
      resultOverlay.querySelector('.amg-miss').textContent = stats.misses;
      resultOverlay.querySelector('.amg-wrong').textContent = stats.wrong;
      resultOverlay.querySelector('.amg-rate').textContent = Math.round(hitRate * 100) + '%';
      resultOverlay.querySelector('.amg-maxcombo').textContent = stats.maxCombo;
      resultOverlay.querySelector('.amg-score').textContent = score;

      var verdictEl = resultOverlay.querySelector('.amg-verdict');
      var verdictText = resultOverlay.querySelector('.amg-verdict-text');
      var tagEl = resultOverlay.querySelector('.amg-tag');
      if (passed) {
        verdictText.textContent = localText('得分 ','Score ') + score + localText('，达到过关标准（','. You needed ') + passScore + localText(' 分）。',' to pass.');
        if (fullCombo) {
          tagEl.textContent = localText('挑战达成：全连','Full combo!');
          verdictEl.className = 'amg-verdict';
        } else {
          tagEl.textContent = localText('挑战目标：全连（未达成）','Full combo still to go');
          verdictEl.className = 'amg-verdict';
        }
      } else {
        verdictText.textContent = localText('得分 ','Score ') + score + localText('，未达 ','. You need ') + passScore + localText(' 分。可重试。',' to pass. Try again!');
        tagEl.textContent = '';
        verdictEl.className = 'amg-verdict no';
      }

      hudEl.hidden = true;
      exitBtn.hidden = true;
      resultOverlay.hidden = false;
    }

    function buildResult(status) {
      var total = chart ? chart.length : 0;
      var hitRate = (total && stats) ? stats.hits / total : 0;
      var passed = status === 'passed';
      var fullCombo = passed && stats && stats.misses === 0 && total > 0;
      var score = Math.max(0, Math.round(hitRate * 100) - (stats ? stats.wrong * wrongPenalty : 0));
      return {
        gameId: gameId,
        status: status,
        challengeCompleted: fullCombo,
        score: score,
      };
    }

    function exitGame() {
      if (state !== 'playing' && state !== 'countdown') return;
      close(buildResult('exited'));
    }

    function retry() {
      if (state !== 'result') return;
      beginPlay();
    }

    function returnFromResult() {
      if (state !== 'result') return;
      var hitRate = chart && chart.length ? stats.hits / chart.length : 0;
      var score = Math.max(0, Math.round(hitRate * 100) - (stats ? stats.wrong * wrongPenalty : 0));
      close(buildResult(score >= passScore ? 'passed' : 'exited'));
    }

    function showUnsupported() {
      state = 'result';
      menuOverlay.hidden = true;
      hudEl.hidden = true;
      exitBtn.hidden = true;
      resultOverlay.hidden = false;
      resultOverlay.querySelector('.amg-rtitle').textContent = localText('关卡尚未接入','Game unavailable');
      resultOverlay.querySelector('.amg-rtitle').style.color = '#b0564a';
      resultOverlay.querySelector('.amg-stats').hidden = true;
      resultOverlay.querySelector('.amg-verdict').hidden = true;
      resultOverlay.querySelector('.amg-retry').hidden = true;
      resultOverlay.querySelector('.amg-return').textContent = localText('返回','Back');
    }

    function close(result) {
      if (closed) return;
      closed = true;
      cleanup();
      onClose(result);
    }

    function cleanup() {
      if (cleanedUp) return;
      cleanedUp = true;
      if (loopId) clearInterval(loopId);
      global.removeEventListener('keydown', onKeyDown, true);
      global.removeEventListener('keyup', onKeyUp, true);
      global.removeEventListener('resize', onResize);
      if (ro) ro.disconnect();
      if (audioCtx) { audioCtx.close().catch(function () {}); audioCtx = null; }
      if (bgm) { bgm.onerror = null; bgm.pause(); bgm.removeAttribute('src'); bgm.load(); bgm = null; }
      music95.foreground(root, false);
      if (root.parentNode) root.parentNode.removeChild(root);
    }

    function dispose() {
      cleanup();
    }

    // —— 事件 ——
    function onKeyDown(e) {
      if (disposed) return;
      if (e.key === 'Escape') {
        if(state==='result'){e.preventDefault();e.stopPropagation();return returnFromResult()}
        if (state === 'playing' || state === 'countdown') { e.preventDefault(); e.stopPropagation(); exitGame(); }
        return;
      }
      if (state === 'menu') {
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); start(); }
        return;
      }
      if (state !== 'playing' || e.repeat) return;
      var lane = KEY_TO_LANE[e.key];
      if (lane) {
        e.preventDefault();
        e.stopPropagation();
        judgeLane(lane);
      }
    }

    function onKeyUp(e) {
      if (disposed || state !== 'playing') return;
      var lane = KEY_TO_LANE[e.key];
      if (!lane) return;
      var now = nowMs();
      var tol = 150;
      for (var i = 0; i < chart.length; i++) {
        var n = chart[i];
        if (n.judged || !n.held || n.lane !== lane || n.durMs <= 0) continue;
        if (now >= n.timeMs + n.durMs - tol) completeHold(n);
        else missNote(n);
      }
    }

    function onResize() { draw(); }

    // —— 主循环：用 setInterval 驱动（rAF 在后台标签会被暂停，节奏关不能只靠它）。
    //    每帧和按键判定共用 nowMs()。 ——
    function frame() {
      if (disposed) return;
      updateEffects();
      if (state === 'playing') {
        updateNotes(nowMs());
      } else if (state === 'countdown') {
        var nm = nowMs();
        if (nm >= 0) {
          state = 'playing';
          hudEl.hidden = false;
          exitBtn.hidden = false;
          countdownOverlay.hidden = true;
          startBgm();
          updateHud();
        } else {
          var num = String(Math.ceil(-nm / 1000));
          if (countdownEl.textContent !== num) showCount(num);
        }
      }
      draw();
    }

    // —— 事件绑定 ——
    exitBtn.addEventListener('click', exitGame);
    menuOverlay.querySelector('.amg-start').addEventListener('click', start);
    resultOverlay.querySelector('.amg-retry').addEventListener('click', retry);
    resultOverlay.querySelector('.amg-return').addEventListener('click', returnFromResult);
    global.addEventListener('keydown', onKeyDown, true);
    global.addEventListener('keyup', onKeyUp, true);
    global.addEventListener('resize', onResize);

    var ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(function () { draw(); });
      ro.observe(stage);
    }

    if (gameId !== 'rhythm') showUnsupported();
    else setupBgm();

    loopId = setInterval(frame, 16);

    return { dispose: dispose };
  }

  // ===== 三道冲浪（surf）=====
  var surfStyleInjected = false;
  function injectSurfStyles() {
    if (surfStyleInjected) return;
    surfStyleInjected = true;
    var style = document.createElement('style');
    style.textContent = [
      '.asurf-root{position:relative;width:100%;height:100%;min-height:460px;overflow:hidden;',
      'font-family:"Microsoft YaHei UI","PingFang SC",sans-serif;color:#1e3a4a;',
      'background:linear-gradient(#6fb8d9 0%,#3a8cc0 55%,#1e5a86 100%);',
      '-webkit-user-select:none;user-select:none;}',
      '.asurf-root [hidden]{display:none!important;}',
      '.asurf-stage{position:absolute;inset:0;}',
      '.asurf-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;}',
      '.asurf-hud{position:absolute;top:14px;left:14px;right:14px;display:flex;justify-content:space-between;align-items:flex-start;pointer-events:none;}',
      '.asurf-score{font-size:26px;font-weight:700;color:#fff;text-shadow:0 2px 8px rgba(0,40,70,.45);}',
      '.asurf-castle{font-size:17px;font-weight:700;color:#ffd970;text-shadow:0 2px 8px rgba(0,40,70,.45);}',
      '.asurf-time{font-size:20px;font-weight:700;color:#fff;text-shadow:0 2px 8px rgba(0,40,70,.45);}',
      '.asurf-exit{position:absolute;top:12px;right:12px;font:inherit;font-size:13px;color:#fff;',
      'border:0;border-radius:10px;background:rgba(20,60,90,.5);padding:7px 12px;cursor:pointer;}',
      '.asurf-exit:hover{background:rgba(20,60,90,.7);}',
      '.asurf-overlay{position:absolute;inset:0;display:grid;place-items:center;',
      'background:rgba(10,40,60,.4);backdrop-filter:blur(3px);padding:16px;z-index:5;}',
      '.asurf-card{background:#f7f4ea;border:1px solid #cfc6b0;border-radius:22px;padding:26px 28px;',
      'box-shadow:0 16px 50px rgba(10,30,45,.4);text-align:center;',
      'max-width:min(460px,calc(100% - 32px));max-height:100%;overflow:auto;}',
      '.asurf-card h2{margin:0 0 8px;font-family:"Songti SC","SimSun",serif;font-weight:normal;',
      'font-size:30px;letter-spacing:.06em;color:#1e4a66;}',
      '.asurf-card .asurf-sub{margin:0 0 16px;font-size:14px;color:#6a8ba0;}',
      '.asurf-card p.hint{margin:14px 0 0;font-size:13px;color:#6a8ba0;line-height:1.8;}',
      '.asurf-btn{font:inherit;font-size:15px;border-radius:12px;padding:11px 18px;cursor:pointer;border:1px solid transparent;}',
      '.asurf-btn.primary{color:#fff;background:#2a8cc0;}',
      '.asurf-btn.primary:hover{background:#1f6f9c;}',
      '.asurf-btn.ghost{color:#2a8cc0;background:#fff;border-color:#b8d4e4;}',
      '.asurf-btn.ghost:hover{background:#e8f2f8;}',
      '.asurf-actions{display:flex;gap:10px;justify-content:center;margin-top:18px;}',
      '.asurf-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0;}',
      '.asurf-stat{background:#eef4f7;border-radius:12px;padding:10px 6px;}',
      '.asurf-stat .v{display:block;font-size:22px;font-weight:700;color:#2a8cc0;}',
      '.asurf-stat .l{display:block;font-size:12px;color:#6a8ba0;margin-top:2px;}',
      '.asurf-verdict{margin:10px 0 0;font-size:15px;color:#2a8cc0;line-height:1.5;}',
      '.asurf-verdict.no{color:#c0534a;}',
      '.asurf-verdict .tag{display:inline-block;margin-top:6px;font-size:12px;color:#8a5a20;',
      'background:#f2e0b8;border-radius:999px;padding:3px 10px;}',
    ].join('\n');
    document.head.appendChild(style);
  }

  function openSurf(opts) {
    var container = opts.container;
    var onClose = typeof opts.onClose === 'function' ? opts.onClose : function () {};
    injectSurfStyles();

    var DURATION_MS = 30000;
    var CASTLE_GOAL = 14;

    // DOM
    var root = document.createElement('div');
    root.className = 'asurf-root';
    container.appendChild(root);

    var stage = document.createElement('div');
    stage.className = 'asurf-stage';
    root.appendChild(stage);

    var canvas = document.createElement('canvas');
    canvas.className = 'asurf-canvas';
    stage.appendChild(canvas);
    var ctx = canvas.getContext('2d',{willReadFrequently:true});

    var hud = document.createElement('div');
    hud.className = 'asurf-hud';
    hud.hidden = true;
    var scoreEl = document.createElement('div');
    scoreEl.className = 'asurf-score';
    var castleEl = document.createElement('div');
    castleEl.className = 'asurf-castle';
    var timeEl = document.createElement('div');
    timeEl.className = 'asurf-time';
    hud.appendChild(scoreEl);
    hud.appendChild(castleEl);
    hud.appendChild(timeEl);
    root.appendChild(hud);

    var exitBtn = document.createElement('button');
    exitBtn.className = 'asurf-exit';
    exitBtn.type = 'button';
    exitBtn.textContent = localText('退出','Exit');
    exitBtn.hidden = true;
    root.appendChild(exitBtn);

    var menuOverlay = document.createElement('div');
    menuOverlay.className = 'asurf-overlay';
    menuOverlay.innerHTML =
      '<div class="asurf-card">' +
        '<h2>'+localText('三道冲浪','Three-lane surf')+'</h2>' +
        '<p class="asurf-sub">'+localText('风铃岛啤酒屋 · 赢一杯冰啤酒','Windbell Pub · Win a cold beer')+'</p>' +
        '<p class="hint">'+localText('冲浪板自动前进，用 ','Use ')+'<b>← →</b>'+localText(' 换道避障、捡金币。',' to switch lanes, dodge rocks and collect coins.')+'<br>' +
        localText('遇到沙堡按 ','Press ')+'<b>'+localText('空格','Space')+'</b>'+localText(' 击打（标 1–3 次）打掉。',' to break each sandcastle in 1–3 hits.')+'<br>' +
        localText('撞上礁石或没打掉的沙堡即失败；打掉 ','A collision ends your run. Finish the course and break ') + CASTLE_GOAL + localText(' 个沙堡才能过关。',' sandcastles to win.')+'</p>' +
        '<div class="asurf-actions"><button type="button" class="asurf-btn primary asurf-start">'+localText('开始','Start')+'</button></div>' +
      '</div>';
    root.appendChild(menuOverlay);

    var resultOverlay = document.createElement('div');
    resultOverlay.className = 'asurf-overlay';
    resultOverlay.hidden = true;
    resultOverlay.innerHTML =
      '<div class="asurf-card">' +
        '<h2 class="asurf-rtitle"></h2>' +
        '<div class="asurf-stats">' +
          '<div class="asurf-stat"><span class="v asurf-score-v"></span><span class="l">'+localText('得分','Score')+'</span></div>' +
          '<div class="asurf-stat"><span class="v asurf-coin-v"></span><span class="l">'+localText('金币','Coins')+'</span></div>' +
          '<div class="asurf-stat"><span class="v asurf-castle-v"></span><span class="l">'+localText('沙堡','Castles')+'</span></div>' +
        '</div>' +
        '<p class="asurf-verdict"><span class="asurf-verdict-text"></span><br><span class="tag asurf-tag"></span></p>' +
        '<div class="asurf-actions">' +
          '<button type="button" class="asurf-btn ghost asurf-retry">'+localText('再试一次','Try again')+'</button>' +
          '<button type="button" class="asurf-btn primary asurf-return">'+localText('返回','Back')+'</button>' +
        '</div>' +
      '</div>';
    root.appendChild(resultOverlay);

    // 状态
    var disposed = false;
    var closed = false;
    var cleanedUp = false;
    var state = 'menu';
    var lane = 1;
    var objects = [];
    var particles = [];
    var projectiles = [];
    var score = 0;
    var coinCount = 0;
    var castleCount = 0;
    var startPerf = 0;
    var lastSpawn = 0;
    var lastFrameTime = 0;
    var lastPassed = false;
    var loopId = null;

    function layout() {
      var w = canvas.clientWidth || stage.clientWidth || 640;
      var h = canvas.clientHeight || stage.clientHeight || 460;
      var laneAreaW = w * 0.50;
      var laneL = (w - laneAreaW) / 2;
      return { w: w, h: h, laneW: laneAreaW / 3, laneL: laneL, surferY: h * 0.80 };
    }
    function laneX(L, ln) { return L.laneL + L.laneW * ln + L.laneW / 2; }
    function rrect(x, y, w, h, r) {
      r = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    var bag=[];
    function spawnObject() {
      if(!bag.length)bag=[.2,.2,.2,.52,.52,.52,.52,.52,.93,.93];
      var r=bag.splice(Math.floor(Math.random()*bag.length),1)[0];
      var obj = { lane: Math.floor(Math.random() * 3), y: -40 };
      if (r < 0.35) obj.type = 'coin';
      else if (r < 0.80) { obj.type = 'castle'; obj.hp = 1 + Math.floor(Math.random() * 3); }
      else obj.type = 'rock';
      objects.push(obj);
    }

    function spawnParticles(x, y, color, n) {
      for (var i = 0; i < n; i++) {
        var a = Math.random() * Math.PI * 2;
        var sp = 1.5 + Math.random() * 3;
        particles.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1, life: 1, color: color });
      }
    }

    function beginPlay() {
      lane = 1;
      objects = [];
      particles = [];
      projectiles = [];
      score = 0;
      coinCount = 0;
      castleCount = 0;
      startPerf = performance.now();
      lastSpawn = 0;bag=[];
      lastFrameTime = 0;
      state = 'playing';
      menuOverlay.hidden = true;
      resultOverlay.hidden = true;
      hud.hidden = false;
      exitBtn.hidden = false;
      updateHud();
    }

    function updateHud() {
      var remain = Math.max(0, (DURATION_MS - (performance.now() - startPerf)) / 1000);
      scoreEl.textContent = score + localText(' 分',' pts');
      castleEl.textContent = localText('沙堡 ','Castles ') + castleCount + '/' + CASTLE_GOAL;
      timeEl.textContent = remain.toFixed(1) + 's';
    }

    function finish(passed, reason) {
      state = 'result';
      lastPassed = passed; if(passed)opts.onWin();
      hud.hidden = true;
      exitBtn.hidden = true;
      var rtitle = resultOverlay.querySelector('.asurf-rtitle');
      rtitle.textContent = passed ? localText('到岸！','Back on shore!') : localText('差一点','So close!');
      rtitle.style.color = passed ? '#2a8cc0' : '#c0534a';
      resultOverlay.querySelector('.asurf-score-v').textContent = score;
      resultOverlay.querySelector('.asurf-coin-v').textContent = coinCount;
      resultOverlay.querySelector('.asurf-castle-v').textContent = castleCount;
      var verdictText = resultOverlay.querySelector('.asurf-verdict-text');
      var tagEl = resultOverlay.querySelector('.asurf-tag');
      var verdictEl = resultOverlay.querySelector('.asurf-verdict');
      if (passed) {
        verdictText.textContent = localText('顺利冲完这段浪。','You rode the wave all the way in.');
        tagEl.textContent = localText('挑战达成：无撞','No collisions!');
        verdictEl.className = 'asurf-verdict';
      } else if (reason === 'castle') {
        verdictText.textContent = localText('沙堡打得不够（需 ','Break more sandcastles to win (target ') + CASTLE_GOAL + localText(' 个）。',').');
        tagEl.textContent = '';
        verdictEl.className = 'asurf-verdict no';
      } else {
        verdictText.textContent = localText('撞上障碍了，再来一次。','You hit an obstacle. Give it another go!');
        tagEl.textContent = '';
        verdictEl.className = 'asurf-verdict no';
      }
      resultOverlay.hidden = false;
    }

    function buildResult(status) {
      return { gameId: 'surf', status: status, challengeCompleted: status === 'passed', score: score };
    }

    function close(result) {
      if (closed) return;
      closed = true;
      cleanup();
      onClose(result);
    }

    function exitGame() {
      if (state !== 'playing') return;
      close(buildResult('exited'));
    }

    function retry() {
      if (state !== 'result') return;
      beginPlay();
    }

    function returnFromResult() {
      if (state !== 'result') return;
      close(buildResult(lastPassed ? 'passed' : 'exited'));
    }

    function attack() {
      if (state !== 'playing') return;
      var L = layout();
      var target = null;
      for (var i = 0; i < objects.length; i++) {
        var o = objects[i];
        if (o.type !== 'castle' || o.lane !== lane) continue;
        if (!target || o.y > target.y) target = o;
      }
      if (!target) return;
      fireProjectile(target);
    }
    function fireProjectile(target) {
      var L = layout();
      projectiles.push({ x: laneX(L, lane), y: L.surferY - 22, target: target, speed: 1800 });
    }
    function hitCastle(o) {
      o.hp--;
      spawnParticles(laneX(layout(), o.lane), o.y, '#e0c088', 8);
      if (o.hp <= 0) {
        score += 20;
        castleCount++;
        objects.splice(objects.indexOf(o), 1);
        updateHud();
      }
    }
    function updateProjectiles(dt) {
      var L = layout();
      for (var i = projectiles.length - 1; i >= 0; i--) {
        var p = projectiles[i];
        if (objects.indexOf(p.target) === -1) {
          projectiles.splice(i, 1);
          continue;
        }
        var tx = laneX(L, p.target.lane);
        var ty = p.target.y;
        var dx = tx - p.x, dy = ty - p.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 14) {
          hitCastle(p.target);
          projectiles.splice(i, 1);
          continue;
        }
        var step = p.speed * dt / 1000;
        if (step >= dist) step = dist;
        p.x += dx / dist * step;
        p.y += dy / dist * step;
      }
    }
    function drawProjectiles() {
      for (var i = 0; i < projectiles.length; i++) {
        var p = projectiles[i];
        // 光晕
        ctx.fillStyle = 'rgba(255,240,180,.35)';
        ctx.beginPath(); ctx.arc(p.x, p.y, 12, 0, Math.PI * 2); ctx.fill();
        // 球体
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(p.x, p.y, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffd970';
        ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI * 2); ctx.fill();
      }
    }

    function update(nowMs, dt) {
      var L = layout();
      // 生成
      if (nowMs - lastSpawn > 550 + Math.random() * 300) {
        lastSpawn = nowMs;
        spawnObject();
      }
      // 移动 + 判定
      var scroll = L.h / 1650 * dt;
      for (var i = objects.length - 1; i >= 0; i--) {
        var o = objects[i];
        var prevY=o.y; o.y += scroll;
        if (o.lane === lane && o.y >= L.surferY - 8 && prevY <= L.surferY + 8) {
          if (o.type === 'coin') {
            score += 10;
            coinCount++;
            spawnParticles(laneX(L, o.lane), L.surferY, '#f2c14e', 10);
            objects.splice(i, 1);
            updateHud();
          } else {
            // 撞上礁石/未打掉的沙堡
            objects.splice(i, 1);
            finish(false);
            return;
          }
        } else if (o.y > L.surferY + 30) {
          // 已经到人身后：不算撞，移除
          objects.splice(i, 1);
        }
      }
      // 过关：撑满时间且打掉足够沙堡
      if (nowMs - startPerf >= DURATION_MS) {
        finish(castleCount >= CASTLE_GOAL, castleCount >= CASTLE_GOAL ? '' : 'castle');
        return;
      }
      updateHud();
    }

    function drawCoin(x, y, lw) {
      var r = lw * 0.20;
      ctx.fillStyle = '#c98f1e';
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f2c14e';
      ctx.beginPath(); ctx.arc(x, y, r * 0.82, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.65)';
      ctx.beginPath(); ctx.arc(x - r * 0.28, y - r * 0.32, r * 0.26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffe9a8';
      ctx.beginPath(); ctx.arc(x, y, r * 0.4, 0, Math.PI * 2); ctx.fill();
    }
    function drawCastle(x, y, hp, lw) {
      var s = lw * 0.26;
      // 主体
      ctx.fillStyle = '#d9a05b';
      rrect(x - s, y - s * 0.55, s * 2, s * 1.55, s * 0.3);
      ctx.fill();
      // 城墙垛
      ctx.fillStyle = '#d9a05b';
      ctx.fillRect(x - s * 0.85, y - s * 0.95, s * 0.5, s * 0.5);
      ctx.fillRect(x - s * 0.25, y - s * 1.15, s * 0.5, s * 0.5);
      ctx.fillRect(x + s * 0.35, y - s * 0.95, s * 0.5, s * 0.5);
      // 门
      ctx.fillStyle = '#a06a2e';
      ctx.beginPath();
      ctx.moveTo(x - s * 0.28, y + s * 0.55);
      ctx.lineTo(x - s * 0.28, y + s * 0.12);
      ctx.arc(x, y + s * 0.12, s * 0.28, Math.PI, 0);
      ctx.lineTo(x + s * 0.28, y + s * 0.55);
      ctx.closePath();
      ctx.fill();
      // 描边
      ctx.strokeStyle = '#b87f3e';
      ctx.lineWidth = 2;
      rrect(x - s, y - s * 0.55, s * 2, s * 1.55, s * 0.3);
      ctx.stroke();
      // 血量数字
      ctx.fillStyle = '#fff';
      ctx.font = '700 ' + Math.round(s * 1.5) + 'px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(hp), x, y + 1);
    }
    function drawRock(x, y, lw) {
      var w2 = lw * 0.26;
      var grad = ctx.createLinearGradient(x, y - w2, x, y + w2);
      grad.addColorStop(0, '#9a9aa4');
      grad.addColorStop(1, '#6e6e78');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(x - w2, y + w2 * 0.6);
      ctx.quadraticCurveTo(x - w2 * 0.88, y - w2 * 0.75, x, y - w2 * 0.75);
      ctx.quadraticCurveTo(x + w2 * 0.88, y - w2 * 0.75, x + w2, y + w2 * 0.6);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.22)';
      ctx.beginPath(); ctx.arc(x - w2 * 0.3, y - w2 * 0.28, w2 * 0.26, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,.18)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x + w2 * 0.05, y - w2 * 0.5);
      ctx.lineTo(x + w2 * 0.3, y - w2 * 0.1);
      ctx.lineTo(x + w2 * 0.12, y + w2 * 0.28);
      ctx.stroke();
    }
    function drawSurfer(L, ln) {
      var x = laneX(L, ln);
      var y = L.surferY;
      var bw = L.laneW * 0.62;
      // 冲浪板
      ctx.fillStyle = '#ff8c5a';
      rrect(x - bw / 2, y - 5, bw, 11, 5);
      ctx.fill();
      ctx.fillStyle = '#e5744a';
      rrect(x - bw / 2, y + 1, bw, 4, 2);
      ctx.fill();
      ctx.fillStyle = '#ffe0b0';
      ctx.fillRect(x - 3, y - 5, 6, 11);
      // 手臂
      ctx.strokeStyle = '#f2c9a0';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - 8, y - 8); ctx.lineTo(x - 17, y - 14);
      ctx.moveTo(x + 8, y - 8); ctx.lineTo(x + 17, y - 14);
      ctx.stroke();
      // 身体
      ctx.fillStyle = '#3a8cc0';
      rrect(x - 10, y - 12, 20, 14, 6);
      ctx.fill();
      // 头
      ctx.fillStyle = '#f2c9a0';
      ctx.beginPath(); ctx.arc(x, y - 22, 9, 0, Math.PI * 2); ctx.fill();
      // 头发
      ctx.fillStyle = '#6a4a2e';
      ctx.beginPath(); ctx.arc(x, y - 23, 9, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
    }

    function drawFish(x, y, color, t) {
      var bob = Math.sin(t * 0.002 + x) * 4;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(x, y + bob, 15, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x - 13, y + bob);
      ctx.lineTo(x - 23, y + bob - 8);
      ctx.lineTo(x - 23, y + bob + 8);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(x + 7, y + bob - 2, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1e3a4a';
      ctx.beginPath(); ctx.arc(x + 8, y + bob - 2, 1.4, 0, Math.PI * 2); ctx.fill();
    }
    function drawSeaweed(x, baseY, hh, t) {
      ctx.strokeStyle = '#2f8a5e';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, baseY);
      ctx.quadraticCurveTo(x - 9, baseY - hh * 0.5, x + Math.sin(t * 0.001 + x) * 5, baseY - hh);
      ctx.stroke();
    }
    function drawBubble(x, y, r) {
      ctx.strokeStyle = 'rgba(255,255,255,.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    }
    function drawMarineLife(L) {
      var t = performance.now();
      var w = L.w, h = L.h;
      drawFish(w * 0.13, h * 0.30, '#f7a86a', t);
      drawFish(w * 0.10, h * 0.64, '#5aa0c8', t + 900);
      drawFish(w * 0.87, h * 0.46, '#f2c14e', t + 500);
      drawFish(w * 0.90, h * 0.74, '#e77e9a', t + 1400);
      drawSeaweed(w * 0.07, h, h * 0.20, t);
      drawSeaweed(w * 0.16, h, h * 0.13, t + 700);
      drawSeaweed(w * 0.84, h, h * 0.18, t + 300);
      drawSeaweed(w * 0.93, h, h * 0.12, t + 900);
      for (var i = 0; i < 6; i++) {
        var bx = (i % 2 === 0 ? w * 0.10 : w * 0.90) + Math.sin(i * 2.1) * 18;
        var by = h - ((t * 0.045 + i * 300) % (h + 50));
        drawBubble(bx, by, 2.5 + (i % 3) * 1.5);
      }
    }

    function draw() {
      var dpr = Math.min(global.devicePixelRatio || 1,1.5,1600/Math.max(1,stage.clientWidth));
      var L = layout();
      var w = L.w, h = L.h;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // 海面 + 沙滩
      var g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#6fb8d9');
      g.addColorStop(0.5, '#3a8cc0');
      g.addColorStop(1, '#1e5a86');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      drawMarineLife(L);

      // 海浪线（向下滚动，营造前进感）
      ctx.strokeStyle = 'rgba(255,255,255,.22)';
      ctx.lineWidth = 3;
      var spacing = h * 0.16;
      var drift = (performance.now() * 0.03) % spacing;
      for (var i = 0; i < 8; i++) {
        var baseY = -spacing + i * spacing + drift;
        ctx.beginPath();
        for (var xx = 0; xx <= w; xx += 24) {
          var yy = baseY + Math.sin(xx * 0.02 + i * 1.7) * 5;
          if (xx === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
        }
        ctx.stroke();
      }

      // 三道分隔
      ctx.strokeStyle = 'rgba(255,255,255,.38)';
      ctx.lineWidth = 3;
      for (var ln = 0; ln <= 3; ln++) {
        var dx = L.laneL + ln * L.laneW;
        ctx.beginPath();
        ctx.moveTo(dx, 0);
        ctx.lineTo(dx, h);
        ctx.stroke();
      }

      // 物体
      for (var i = 0; i < objects.length; i++) {
        var o = objects[i];
        var ox = laneX(L, o.lane);
        if (o.type === 'coin') drawCoin(ox, o.y, L.laneW);
        else if (o.type === 'castle') drawCastle(ox, o.y, o.hp, L.laneW);
        else drawRock(ox, o.y, L.laneW);
      }

      // 子弹
      drawProjectiles();

      // 冲浪者
      drawSurfer(L, lane);

      // 粒子
      for (var p = 0; p < particles.length; p++) {
        var pt = particles[p];
        ctx.globalAlpha = Math.max(0, pt.life);
        ctx.fillStyle = pt.color;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function updateEffects() {
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12;
        p.life -= 0.04;
      }
      particles = particles.filter(function (p) { return p.life > 0; });
    }

    function onKeyDown(e) {
      if (disposed) return;
      if (e.key === 'Escape') {
        if(state==='result'){e.preventDefault();e.stopPropagation();return returnFromResult()}
        if (state === 'playing') { e.preventDefault(); e.stopPropagation(); exitGame(); }
        return;
      }
      if (state === 'menu') {
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); beginPlay(); }
        return;
      }
      if (state !== 'playing' || e.repeat) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault(); e.stopPropagation();
        lane = Math.max(0, lane - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault(); e.stopPropagation();
        lane = Math.min(2, lane + 1);
      } else if (e.key === ' ') {
        e.preventDefault(); e.stopPropagation();
        attack();
      }
    }

    function frame() {
      if (disposed) return;
      var now = performance.now();
      var dt = lastFrameTime ? now - lastFrameTime : 16;
      lastFrameTime = now;
      updateEffects();
      if (state === 'playing') {
        update(now, dt);
        updateProjectiles(dt);
      }
      draw();
    }

    function cleanup() {
      if (cleanedUp) return;
      cleanedUp = true;
      if (loopId) clearInterval(loopId);
      global.removeEventListener('keydown', onKeyDown, true);
      global.removeEventListener('resize', onResize);
      if (root.parentNode) root.parentNode.removeChild(root);
    }
    function dispose() { cleanup(); }
    function onResize() { draw(); }

    exitBtn.addEventListener('click', exitGame);
    menuOverlay.querySelector('.asurf-start').addEventListener('click', beginPlay);
    resultOverlay.querySelector('.asurf-retry').addEventListener('click', retry);
    resultOverlay.querySelector('.asurf-return').addEventListener('click', returnFromResult);
    global.addEventListener('keydown', onKeyDown, true);
    global.addEventListener('resize', onResize);

    loopId = setInterval(frame, 16);

    return { dispose: dispose };
  }

  // ===== 追捕迷宫（maze）=====

  var mazeStyleInjected = false;
  function injectMazeStyles() {
    if (mazeStyleInjected) return;
    mazeStyleInjected = true;
    var style = document.createElement('style');
    style.textContent = [
      '.amz-root{position:relative;width:100%;height:100%;min-height:460px;overflow:hidden;',
      'font-family:"Microsoft YaHei UI","PingFang SC",sans-serif;color:#e8f0e0;',
      'background:linear-gradient(#274a2a 0%,#1a2e1a 100%);',
      '-webkit-user-select:none;user-select:none;}',
      '.amz-root [hidden]{display:none!important;}',
      '.amz-stage{position:absolute;inset:0;}',
      '.amz-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;}',
      '.amz-hud{position:absolute;top:14px;left:14px;right:14px;display:flex;justify-content:space-between;align-items:flex-start;pointer-events:none;}',
      '.amz-time{font-size:22px;font-weight:700;color:#ffd970;text-shadow:0 2px 8px rgba(0,0,0,.5);}',
      '.amz-exit{position:absolute;top:12px;right:12px;font:inherit;font-size:13px;color:#e8f0e0;',
      'border:0;border-radius:10px;background:rgba(0,0,0,.35);padding:7px 12px;cursor:pointer;}',
      '.amz-exit:hover{background:rgba(0,0,0,.55);}',
      '.amz-overlay{position:absolute;inset:0;display:grid;place-items:center;',
      'background:rgba(10,20,10,.5);backdrop-filter:blur(3px);padding:16px;z-index:5;}',
      '.amz-card{background:#f7f4ea;border:1px solid #cfc6b0;border-radius:22px;padding:26px 28px;',
      'box-shadow:0 16px 50px rgba(0,10,0,.5);text-align:center;',
      'max-width:min(460px,calc(100% - 32px));max-height:100%;overflow:auto;}',
      '.amz-card h2{margin:0 0 8px;font-family:"Songti SC","SimSun",serif;font-weight:normal;',
      'font-size:30px;letter-spacing:.06em;color:#274a2a;}',
      '.amz-card .amz-sub{margin:0 0 16px;font-size:14px;color:#6a8a70;}',
      '.amz-card p.hint{margin:14px 0 0;font-size:13px;color:#6a8a70;line-height:1.8;}',
      '.amz-btn{font:inherit;font-size:15px;border-radius:12px;padding:11px 18px;cursor:pointer;border:1px solid transparent;}',
      '.amz-btn.primary{color:#fff;background:#3a7a3a;}',
      '.amz-btn.primary:hover{background:#2f6330;}',
      '.amz-btn.ghost{color:#3a7a3a;background:#fff;border-color:#b8d4b8;}',
      '.amz-btn.ghost:hover{background:#e8f2e8;}',
      '.amz-actions{display:flex;gap:10px;justify-content:center;margin-top:18px;}',
      '.amz-verdict{margin:10px 0 0;font-size:15px;color:#3a7a3a;line-height:1.5;}',
      '.amz-verdict.no{color:#c0534a;}',
      '.amz-verdict .tag{display:inline-block;margin-top:6px;font-size:12px;color:#6a4a20;',
      'background:#e6d4a8;border-radius:999px;padding:3px 10px;}',
      '.amz-countdown{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;z-index:4;}',
      '.amz-countdown .n{font-family:"Songti SC","SimSun",serif;font-size:130px;font-weight:700;color:#ffd970;',
      'text-shadow:0 4px 26px rgba(0,10,0,.6);animation:amz-cnt .9s ease-out;}',
      '@keyframes amz-cnt{0%{transform:scale(1.6);opacity:0;}100%{transform:scale(1);opacity:1;}}',
    ].join('\n');
    document.head.appendChild(style);
  }

  function openMaze(opts) {
    var container = opts.container;
    var onClose = typeof opts.onClose === 'function' ? opts.onClose : function () {};
    injectMazeStyles();

    var COLS = 15;
    var ROWS = 15;
    var TIME_LIMIT_MS = 35000;

    var CHASER_INTERVAL = 500;
    var EXIT_R = ROWS - 1;
    var EXIT_C = COLS - 1;
    var MAZE_SEED = 25;

    function makeRng(seed) {
      var s = seed >>> 0;
      return function () {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
    }

    // DOM
    var root = document.createElement('div');
    root.className = 'amz-root';
    container.appendChild(root);

    var stage = document.createElement('div');
    stage.className = 'amz-stage';
    root.appendChild(stage);

    var canvas = document.createElement('canvas');
    canvas.className = 'amz-canvas';
    stage.appendChild(canvas);
    var ctx = canvas.getContext('2d');

    var hud = document.createElement('div');
    hud.className = 'amz-hud';
    hud.hidden = true;
    var timeEl = document.createElement('div');
    timeEl.className = 'amz-time';
    hud.appendChild(timeEl);
    root.appendChild(hud);

    var exitBtn = document.createElement('button');
    exitBtn.className = 'amz-exit';
    exitBtn.type = 'button';
    exitBtn.textContent = localText('退出','Exit');
    exitBtn.hidden = true;
    root.appendChild(exitBtn);

    var menuOverlay = document.createElement('div');
    menuOverlay.className = 'amz-overlay';
    menuOverlay.innerHTML =
      '<div class="amz-card">' +
        '<div class="ticketLine">WINDBELL FERRY　07<span>'+localText('单程船票','One way')+'</span></div>' +
        '<h2>'+localText('寻找回家的航线','Find your way home')+'</h2>' +
        '<p class="amz-sub">'+localText('风铃岛渡口　·　七号码头','Windbell Ferry · Pier 7')+'</p>' +
        '<p class="hint">'+localText('用 ','Use ')+'<b>↑↓←→</b>'+localText(' 走到右下的出口（绿点）。',' to reach the green exit at the bottom right.')+'<br>' +
        localText('两个红点会在正确路径与支路间来回巡逻，碰到就失败；限时 ','Avoid both red patrols. Time limit ') + Math.round(TIME_LIMIT_MS / 1000) + localText(' 秒。',' seconds.')+'</p>' +
        '<div class="amz-actions"><button type="button" class="amz-btn primary amz-start">'+localText('进入迷宫','Enter maze')+'</button></div>' +
      '</div>';
    root.appendChild(menuOverlay);
    const cancel9=document.createElement('button');cancel9.className='amz-btn ghost';cancel9.textContent=localText('回到走廊','Back to hall');
    menuOverlay.querySelector('.amz-actions').prepend(cancel9);cancel9.onclick=exitGame;

    var resultOverlay = document.createElement('div');
    resultOverlay.className = 'amz-overlay';
    resultOverlay.hidden = true;
    resultOverlay.innerHTML =
      '<div class="amz-card">' +
        '<h2 class="amz-rtitle"></h2>' +
        '<p class="amz-verdict"><span class="amz-verdict-text"></span><br><span class="tag amz-tag"></span></p>' +
        '<div class="amz-actions">' +
          '<button type="button" class="amz-btn ghost amz-retry">'+localText('再试一次','Try again')+'</button>' +
          '<button type="button" class="amz-btn primary amz-return">'+localText('返回','Back')+'</button>' +
        '</div>' +
      '</div>';
    root.appendChild(resultOverlay);

    var countdownOverlay = document.createElement('div');
    countdownOverlay.className = 'amz-countdown';
    countdownOverlay.innerHTML = '<span class="n">3</span>';
    countdownOverlay.hidden = true;
    root.appendChild(countdownOverlay);
    var countdownEl = countdownOverlay.querySelector('.n');

    // 状态
    var disposed = false;
    var closed = false;
    var cleanedUp = false;
    var state = 'menu';
    var hWalls = [], vWalls = [];
    var playerR = 0, playerC = 0;
    var chasers = [];
    var startPerf = 0;
    var lastFrameTime = 0;
    var chaserTimer = 0;
    var lastPassed = false, finishMs=Infinity;
    var loopId = null;

    function layout() {
      var w = canvas.clientWidth || stage.clientWidth || 640;
      var h = canvas.clientHeight || stage.clientHeight || 460;
      var cellSize = Math.min(w, h) / (COLS + 2);
      var ox = (w - COLS * cellSize) / 2;
      var oy = (h - ROWS * cellSize) / 2;
      return { w: w, h: h, cellSize: cellSize, ox: ox, oy: oy };
    }
    function cellCenter(L, r, c) {
      return { x: L.ox + c * L.cellSize + L.cellSize / 2, y: L.oy + r * L.cellSize + L.cellSize / 2 };
    }

    function generateMaze() {
      hWalls = [];
      vWalls = [];
      var rng = makeRng(MAZE_SEED);
      var r, c;
      for (r = 0; r < ROWS; r++) {
        hWalls[r] = [];
        vWalls[r] = [];
        for (c = 0; c < COLS; c++) {
          hWalls[r][c] = true;
          vWalls[r][c] = true;
        }
      }
      var visited = [];
      for (r = 0; r < ROWS; r++) {
        visited[r] = [];
        for (c = 0; c < COLS; c++) visited[r][c] = false;
      }
      var stack = [[0, 0]];
      visited[0][0] = true;
      var dirs = [[0, 1, 'right'], [0, -1, 'left'], [1, 0, 'down'], [-1, 0, 'up']];
      while (stack.length) {
        var cur = stack[stack.length - 1];
        var cr = cur[0], cc = cur[1];
        var neighbors = [];
        for (var i = 0; i < 4; i++) {
          var nr = cr + dirs[i][0], nc = cc + dirs[i][1];
          if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && !visited[nr][nc]) {
            neighbors.push([nr, nc, dirs[i][2]]);
          }
        }
        if (neighbors.length === 0) { stack.pop(); continue; }
        var nxt = neighbors[Math.floor(rng() * neighbors.length)];
        var nr = nxt[0], nc = nxt[1], dir = nxt[2];
        if (dir === 'right') hWalls[cr][cc] = false;
        else if (dir === 'left') hWalls[nr][nc] = false;
        else if (dir === 'down') vWalls[cr][cc] = false;
        else if (dir === 'up') vWalls[nr][nc] = false;
        visited[nr][nc] = true;
        stack.push([nr, nc]);
      }
    }

    function canMove(r, c, nr, nc) {
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) return false;
      if (nr === r + 1) return !vWalls[r][c];
      if (nr === r - 1) return !vWalls[nr][c];
      if (nc === c + 1) return !hWalls[r][c];
      if (nc === c - 1) return !hWalls[r][nc];
      return false;
    }

    function findSolutionPath() {
      var key = function (r, c) { return r + ',' + c; };
      var queue = [[0, 0]];
      var prev = {};
      var visited = {};
      visited[key(0, 0)] = true;
      while (queue.length) {
        var cur = queue.shift();
        var r = cur[0], c = cur[1];
        if (r === EXIT_R && c === EXIT_C) break;
        var dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        for (var i = 0; i < 4; i++) {
          var nr = r + dirs[i][0], nc = c + dirs[i][1];
          if (canMove(r, c, nr, nc) && !visited[key(nr, nc)]) {
            visited[key(nr, nc)] = true;
            prev[key(nr, nc)] = [r, c];
            queue.push([nr, nc]);
          }
        }
      }
      var path = [];
      var r = EXIT_R, c = EXIT_C;
      while (!(r === 0 && c === 0)) {
        path.unshift([r, c]);
        var p = prev[key(r, c)];
        r = p[0]; c = p[1];
      }
      path.unshift([0, 0]);
      return path;
    }

    function findBranch(junctionR, junctionC, solSet) {
      var dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (var i = 0; i < 4; i++) {
        var nr = junctionR + dirs[i][0], nc = junctionC + dirs[i][1];
        if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
        if (!canMove(junctionR, junctionC, nr, nc)) continue;
        if (solSet[nr + ',' + nc]) continue;
        var branch = [[nr, nc]];
        var r = nr, c = nc;
        var prevR = junctionR, prevC = junctionC;
        while (true) {
          var next = [];
          for (var j = 0; j < 4; j++) {
            var mr = r + dirs[j][0], mc = c + dirs[j][1];
            if (mr < 0 || mr >= ROWS || mc < 0 || mc >= COLS) continue;
            if (!canMove(r, c, mr, mc)) continue;
            if (mr === prevR && mc === prevC) continue;
            next.push([mr, mc]);
          }
          if (next.length === 0) break;
          var n = next[0];
          prevR = r; prevC = c;
          r = n[0]; c = n[1];
          branch.push([r, c]);
        }
        return branch;
      }
      return null;
    }

    function movePlayer(dr, dc) {
      if(performance.now()-startPerf>TIME_LIMIT_MS){finish(false,'time');return}
      var nr = playerR + dr, nc = playerC + dc;
      if (!canMove(playerR, playerC, nr, nc)) return;
      playerR = nr; playerC = nc;
      if (playerR === EXIT_R && playerC === EXIT_C) { finish(true); return; }
      if (caught()) finish(false, 'caught');
    }
    function caught() {
      for (var i = 0; i < chasers.length; i++) {
        if (chasers[i].r === playerR && chasers[i].c === playerC) return true;
      }
      return false;
    }

    function drawCrab(x, y, cs, t) {
      var s = cs * 0.34;
      var claw = Math.sin(t * 0.008) * 0.35 + 0.4;
      // 腿（左右各三条，摆动）
      ctx.strokeStyle = '#c04535';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      for (var side = -1; side <= 1; side += 2) {
        for (var l = 0; l < 3; l++) {
          var wig = Math.sin(t * 0.01 + l + side * 1.5) * s * 0.08;
          ctx.beginPath();
          ctx.moveTo(x + side * s * 0.5, y + s * 0.25);
          ctx.lineTo(x + side * (s * 0.8 + l * s * 0.12), y + s * 0.35 + l * s * 0.18 + wig);
          ctx.stroke();
        }
      }
      // 身体（椭圆壳）
      ctx.fillStyle = '#e05a4a';
      ctx.beginPath();
      ctx.ellipse(x, y, s * 1.05, s * 0.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,.15)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(x, y, s * 0.62, s * 0.45, 0, 0, Math.PI * 2);
      ctx.stroke();
      // 眼睛（眼柄 + 眼珠）
      for (var e = -1; e <= 1; e += 2) {
        ctx.strokeStyle = '#c04535';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + e * s * 0.28, y - s * 0.65);
        ctx.lineTo(x + e * s * 0.28, y - s * 0.95);
        ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(x + e * s * 0.28, y - s * 0.98, s * 0.13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1a0a08';
        ctx.beginPath(); ctx.arc(x + e * s * 0.28, y - s * 0.98, s * 0.055, 0, Math.PI * 2); ctx.fill();
      }
      // 大钳子（两个，开合）
      for (var c = -1; c <= 1; c += 2) {
        ctx.strokeStyle = '#e05a4a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x + c * s * 0.55, y - s * 0.1);
        ctx.lineTo(x + c * s * 1.15, y - s * 0.35);
        ctx.stroke();
        var cxp = x + c * s * 1.15, cyp = y - s * 0.35;
        var gap = s * (0.14 + claw * 0.3);
        ctx.fillStyle = '#d04a3a';
        ctx.beginPath(); ctx.arc(cxp, cyp - gap, s * 0.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cxp, cyp + gap, s * 0.2, 0, Math.PI * 2); ctx.fill();
      }
    }

    function drawTree(x, y, t) {
      var sway = Math.sin(t * 0.001 + x) * 2;
      ctx.fillStyle = '#6a4a2e';
      ctx.fillRect(x - 4, y - 8, 8, 16);
      ctx.fillStyle = '#2f6a3a';
      ctx.beginPath(); ctx.arc(x + sway, y - 16, 15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#3f8a4a';
      ctx.beginPath(); ctx.arc(x + sway - 4, y - 20, 9, 0, Math.PI * 2); ctx.fill();
    }

    function drawScenery(L) {
      var t = performance.now();
      var w = L.w, h = L.h;
      drawTree(w * 0.05, h * 0.10, t);
      drawTree(w * 0.95, h * 0.08, t + 500);
      drawTree(w * 0.04, h * 0.93, t + 1000);
      drawTree(w * 0.96, h * 0.94, t + 1500);
      // 底部草丛
      ctx.strokeStyle = '#3f8a4a';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      for (var i = 0; i < 14; i++) {
        var gx = (i + 1) * w / 15;
        var gy = h - 8 - (i % 3) * 3;
        var sway = Math.sin(t * 0.002 + i) * 2;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx - 2 + sway, gy - 6 - (i % 3) * 2);
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx + 2 + sway, gy - 6 - (i % 3) * 2);
        ctx.stroke();
      }
    }

    function beginPlay() {
      generateMaze();
      playerR = 0; playerC = 0;
      var sol = findSolutionPath();
      var solSet = {};
      for (var i = 0; i < sol.length; i++) solSet[sol[i][0] + ',' + sol[i][1]] = true;
      var junctions = [];
      for (var i = 0; i < sol.length; i++) {
        var b = findBranch(sol[i][0], sol[i][1], solSet);
        if (b && b.length >= 3) junctions.push({ idx: i, branch: b });
      }
      var ON_PATH_LEN = 8;
      var picks = junctions.length >= 2 ? [junctions[0], junctions[junctions.length - 1]] : junctions.slice(0, 1);
      chasers = [];
      for (var g = 0; g < picks.length; g++) {
        var j = picks[g];
        var patrol = sol.slice(Math.max(0, j.idx - ON_PATH_LEN), j.idx + 1).concat(j.branch.slice(0, 5));
        chasers.push({ path: patrol, idx: 0, dir: 1, r: patrol[0][0], c: patrol[0][1] });
      }
      if (chasers.length === 0) {
        var fb = sol.slice(Math.floor(sol.length * 0.30), Math.floor(sol.length * 0.60) + 1);
        chasers = [{ path: fb, idx: 0, dir: 1, r: fb[0][0], c: fb[0][1] }];
      }
      startPerf = performance.now();
      chaserTimer = 0;
      lastFrameTime = 0;
      state = 'countdown';
      menuOverlay.hidden = true;
      resultOverlay.hidden = true;
      hud.hidden = true;
      exitBtn.hidden = true;
      countdownOverlay.hidden = false;
      countdownEl.textContent = '3';
    }

    function updateChasers() {
      for (var i = 0; i < chasers.length; i++) {
        var ch = chasers[i];
        var nextIdx = ch.idx + ch.dir;
        if (nextIdx < 0 || nextIdx >= ch.path.length) {
          ch.dir = -ch.dir;
          nextIdx = ch.idx + ch.dir;
        }
        ch.idx = nextIdx;
        ch.r = ch.path[ch.idx][0];
        ch.c = ch.path[ch.idx][1];
      }
      if (caught()) finish(false, 'caught');
    }

    function updateHud() {
      var remain = Math.max(0, (TIME_LIMIT_MS - (performance.now() - startPerf)) / 1000);
      timeEl.textContent = localText('剩余 ','Time left ') + remain.toFixed(1) + 's';
    }

    function finish(passed, reason) {
      state = 'result';
      lastPassed = passed;
      const elapsed=finishMs=performance.now()-startPerf
      if(elapsed>TIME_LIMIT_MS){passed=false;reason='time'}
      lastPassed=passed
      if(passed && opts.onPassed)opts.onPassed();
      hud.hidden = true;
      exitBtn.hidden = true;

      var rtitle = resultOverlay.querySelector('.amz-rtitle');
      rtitle.textContent = passed ? localText('抵达七号码头！','Welcome to Pier 7!') : localText('航线中断','Off course');
      rtitle.style.color = passed ? '#3a7a3a' : '#c0534a';
      var verdictText = resultOverlay.querySelector('.amz-verdict-text');
      var tagEl = resultOverlay.querySelector('.amz-tag');
      var verdictEl = resultOverlay.querySelector('.amz-verdict');
      verdictEl.dataset.passed=String(passed);
      if (passed) {
        verdictText.textContent = localText('顺利穿过迷宫，用时 ','You made it in ') + (elapsed / 1000).toFixed(1) + localText(' 秒。',' seconds.');
        tagEl.textContent = localText('书房已解锁','Study unlocked');
        verdictEl.className = 'amz-verdict';
      } else if (reason === 'time') {
        verdictText.textContent = localText('时间到了，再试一次吧。','Time’s up. Try again!');
        tagEl.textContent = '';
        verdictEl.className = 'amz-verdict no';
      } else {
        verdictText.textContent = localText('被追上了，再来一次。','Caught! Give it another go.');
        tagEl.textContent = '';
        verdictEl.className = 'amz-verdict no';
      }
      resultOverlay.hidden = false;
    }

    function buildResult(status) {
      return {
        gameId: 'maze',
        status: status,
        challengeCompleted: status === 'passed',
        score: 0,
      };
    }

    function close(result) {
      if (closed) return;
      closed = true;
      cleanup();
      onClose(result);
    }
    function exitGame() {
      if (state === 'result') return returnFromResult();
      close(buildResult('exited'));
    }
    function retry() {
      if (state !== 'result') return;
      beginPlay();
    }
    function returnFromResult() {
      if (state !== 'result') return;
      close(buildResult(lastPassed ? 'passed' : 'exited'));
    }

    function onKeyDown(e) {
      if (disposed) return;
      if (e.key === 'Escape') {
        e.preventDefault(); e.stopPropagation(); exitGame();
        return;
      }
      if (state === 'menu') {
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); beginPlay(); }
        return;
      }
      if (state !== 'playing' || e.repeat) return;
      var handled = true;
      if (e.key === 'ArrowUp') movePlayer(-1, 0);
      else if (e.key === 'ArrowDown') movePlayer(1, 0);
      else if (e.key === 'ArrowLeft') movePlayer(0, -1);
      else if (e.key === 'ArrowRight') movePlayer(0, 1);
      else handled = false;
      if (handled) { e.preventDefault(); e.stopPropagation(); }
    }

    function draw() {
      var dpr = global.devicePixelRatio || 1;
      var L = layout();
      var w = L.w, h = L.h;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      drawScenery(L);
      if(!hWalls.length)return;
      var cs = L.cellSize, ox = L.ox, oy = L.oy;
      // 网格点（点线风）
      ctx.fillStyle = 'rgba(255,255,255,.18)';
      for (var r = 0; r <= ROWS; r++) {
        for (var c = 0; c <= COLS; c++) {
          ctx.beginPath();
          ctx.arc(ox + c * cs, oy + r * cs, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // 墙
      ctx.strokeStyle = '#a8845a';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.strokeRect(ox, oy, COLS * cs, ROWS * cs);
      for (r = 0; r < ROWS; r++) {
        for (c = 0; c < COLS; c++) {
          if (hWalls[r][c]) {
            ctx.beginPath();
            ctx.moveTo(ox + (c + 1) * cs, oy + r * cs);
            ctx.lineTo(ox + (c + 1) * cs, oy + (r + 1) * cs);
            ctx.stroke();
          }
          if (vWalls[r][c]) {
            ctx.beginPath();
            ctx.moveTo(ox + c * cs, oy + (r + 1) * cs);
            ctx.lineTo(ox + (c + 1) * cs, oy + (r + 1) * cs);
            ctx.stroke();
          }
        }
      }
      // 萤火虫（装饰）
      var ft = performance.now();
      for (var fi = 0; fi < 7; fi++) {
        var fx = ox + ((fi * 211 + ft * 0.01) % (COLS * cs));
        var fy = oy + ((fi * 137 + Math.sin(ft * 0.0006 + fi) * 14 + ft * 0.007) % (ROWS * cs));
        ctx.fillStyle = 'rgba(255,240,150,.45)';
        ctx.beginPath(); ctx.arc(fx, fy, 2.5, 0, Math.PI * 2); ctx.fill();
      }
      // 出口（发光 + 脉冲 + 星号）
      var exitC = cellCenter(L, EXIT_R, EXIT_C);
      var pulse = 1 + Math.sin(performance.now() * 0.004) * 0.15;
      ctx.fillStyle = 'rgba(90,220,120,.3)';
      ctx.beginPath(); ctx.arc(exitC.x, exitC.y, cs * 0.55 * pulse, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#5adc78';
      ctx.beginPath(); ctx.arc(exitC.x, exitC.y, cs * 0.32, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.7)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(exitC.x, exitC.y, cs * 0.32, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.font = '700 ' + Math.round(cs * 0.42) + 'px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('★', exitC.x, exitC.y + 1);
      // 追捕者（小岚）
      for (var i = 0; i < chasers.length; i++) {
        var cp = cellCenter(L, chasers[i].r, chasers[i].c);
        drawCrab(cp.x, cp.y, cs, performance.now() + i * 1000);
      }
      // 玩家（发光 + 笑脸）
      var pp = cellCenter(L, playerR, playerC);
      ctx.fillStyle = 'rgba(255,217,112,.25)';
      ctx.beginPath(); ctx.arc(pp.x, pp.y, cs * 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd970';
      ctx.beginPath(); ctx.arc(pp.x, pp.y, cs * 0.32, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(pp.x, pp.y, cs * 0.32, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#5a4020';
      ctx.beginPath(); ctx.arc(pp.x - cs * 0.1, pp.y - cs * 0.04, cs * 0.045, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(pp.x + cs * 0.1, pp.y - cs * 0.04, cs * 0.045, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#5a4020';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(pp.x, pp.y + cs * 0.04, cs * 0.08, 0.15, Math.PI - 0.15); ctx.stroke();
    }

    function frame() {
      if (disposed) return;
      var now = performance.now();
      var dt = lastFrameTime ? now - lastFrameTime : 16;
      lastFrameTime = now;
      if (state === 'countdown') {
        var nm = now - startPerf;
        if (nm >= 0) {
          state = 'playing';
          hud.hidden = false;
          exitBtn.hidden = false;
          countdownOverlay.hidden = true;
          startPerf=now;chaserTimer = 0;
          updateHud();
        } else {
          var num = String(Math.ceil(-nm / 1000));
          if (countdownEl.textContent !== num) {
            countdownEl.textContent = num;
            countdownEl.style.animation = 'none';
            void countdownEl.offsetWidth;
            countdownEl.style.animation = '';
          }
        }
      } else if (state === 'playing') {
        chaserTimer += dt;
        if (chaserTimer >= CHASER_INTERVAL) {
          chaserTimer -= CHASER_INTERVAL;
          updateChasers();
          if (state !== 'playing') { draw(); return; }
        }
        if (now - startPerf > TIME_LIMIT_MS) {
          finish(false, 'time');
        } else {
          updateHud();
        }
      }
      draw();
    }

    function cleanup() {
      if (cleanedUp) return;
      cleanedUp = true;
      if (loopId) clearInterval(loopId);
      global.removeEventListener('keydown', onKeyDown, true);
      global.removeEventListener('resize', onResize);
      if (root.parentNode) root.parentNode.removeChild(root);
    }
    function dispose() { cleanup(); }
    function onResize() { draw(); }

    exitBtn.addEventListener('click', exitGame);
    menuOverlay.querySelector('.amz-start').addEventListener('click', beginPlay);
    resultOverlay.querySelector('.amz-retry').addEventListener('click', retry);
    resultOverlay.querySelector('.amz-return').addEventListener('click', returnFromResult);
    global.addEventListener('keydown', onKeyDown, true);
    global.addEventListener('resize', onResize);

    loopId = setInterval(frame, 16);

    return { dispose: dispose };
  }


global.AlbumMinigames={open};})(window);
