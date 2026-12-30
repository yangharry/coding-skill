// 모터 위치 제어 계산: 전압 지연 0.05초, 속도 지연 0.2초, 1V에 1rad/s
(() => {
  const TM = 0.2, TA = 0.05, REF = Math.PI / 6, DEG = 180 / Math.PI;
  const $ = id => document.getElementById(id);
  const lab = $('lab');

  // 0.05*0.2 s^3 + 0.25 s^2 + (1+D) s + K = 0 의 근 (Durand-Kerner)
  function poles(K, D) {
    const c = [(TM + TA) / (TM * TA), (1 + D) / (TM * TA), K / (TM * TA)];
    const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
    const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
    const div = (a, b) => { const m = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / m, (a[1] * b[0] - a[0] * b[1]) / m]; };
    let r = [[4, 9], [-8, 14], [-26, -5]];
    for (let n = 0; n < 200; n++) {
      r = r.map((x, i) => {
        let p = [x[0] + c[0], x[1]];
        p = mul(p, x); p[0] += c[1];
        p = mul(p, x); p[0] += c[2];
        let q = [1, 0];
        r.forEach((y, j) => { if (j !== i) q = mul(q, sub(x, y)); });
        return sub(x, div(p, q));
      });
    }
    return r;
  }

  // 4차 룽게-쿠타, 1ms 간격. 각도(도) 배열을 돌려준다
  function simulate(K, D, vmax, sec) {
    const h = 0.001, out = [0];
    const f = ([a, w, v]) => {
      let u = K * (REF - a) - D * w;
      u = Math.max(-vmax, Math.min(vmax, u));
      return [w, (v - w) / TM, (u - v) / TA];
    };
    const add = (x, k, s) => x.map((n, i) => n + k[i] * s);
    let x = [0, 0, 0];
    for (let i = 0; i < sec * 1000; i++) {
      const a = f(x), b = f(add(x, a, h / 2)), c = f(add(x, b, h / 2)), d = f(add(x, c, h));
      x = x.map((n, j) => n + h / 6 * (a[j] + 2 * b[j] + 2 * c[j] + d[j]));
      out.push(x[0] * DEG);
    }
    return out;
  }

  const line = (x1, y1, x2, y2, cls) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}"/>`;
  const text = (x, y, s, anchor = 'start') => `<text x="${x}" y="${y}" text-anchor="${anchor}">${s}</text>`;

  function drawTime(y) {
    const X = t => 44 + t * 71, Y = v => 200 - (Math.max(-50, Math.min(110, v)) + 50) * 1.18;
    let s = '';
    for (const v of [-30, 0, 30, 60, 90]) s += line(44, Y(v), 328, Y(v), v === 30 ? 'goal' : 'grid') + text(38, Y(v) + 4, v + '°', 'end');
    for (const t of [1, 2, 3, 4]) s += text(X(t), 220, t + '초', 'middle');
    let d = '';
    for (let i = 0; i <= 4000; i += 10) d += (i ? 'L' : 'M') + X(i / 1000).toFixed(1) + ' ' + Y(y[i]).toFixed(1);
    $('lab-t').innerHTML = s + `<path d="${d}" class="curve"/>`;
  }

  function drawPoles(ps) {
    const X = r => 24 + (r + 12) * 18.5, Y = m => 104 - m * 4.4;
    let s = `<rect x="${X(0)}" y="8" width="${328 - X(0)}" height="192" class="bad"/>`;
    s += line(24, Y(0), 328, Y(0), 'grid') + line(X(0), 8, X(0), 200, 'axis');
    s += text(30, 24, '왼쪽: 줄어듦') + text(324, 24, '오른쪽: 커짐', 'end');
    for (const r of [-10, -5, 0]) s += text(X(r), 220, r, 'middle');
    for (const [r, m] of ps) {
      if (r < -12) continue;
      const x = X(r), y = Y(m);
      s += line(x - 7, y - 7, x + 7, y + 7, 'pole') + line(x - 7, y + 7, x + 7, y - 7, 'pole');
    }
    $('lab-p').innerHTML = s;
  }

  function update() {
    const K = +$('lab-k').value, D = +$('lab-d').value, sat = $('lab-v').checked;
    $('lab-kv').textContent = K;
    $('lab-dv').textContent = D;
    const ps = poles(K, D), right = Math.max(...ps.map(p => p[0]));
    const y = simulate(K, D, sat ? 24 : Infinity, 20);
    drawTime(y);
    drawPoles(ps);

    const limit = (1 / TM + 1 / TA) * (1 + D);
    let last = 0;
    y.forEach((v, i) => { if (Math.abs(v - 30) > 1.5) last = i; });
    const over = Math.max(0, Math.max(...y.slice(0, 4001)) - 30);
    let msg;
    if (right > 0.001) msg = sat ? '흔들림이 커지다가 <strong>전압 한계에 걸려 큰 폭으로 계속 흔들린다.</strong>' : '흔들릴 때마다 <strong>폭이 커진다.</strong> 발산이다.';
    else if (right > -0.001) msg = '같은 폭으로 <strong>계속 흔들린다.</strong>';
    else if (last >= 20000) msg = '흔들림이 줄긴 하지만 <strong>20초가 지나도 안 멈춘다.</strong>';
    else msg = (over < 0.5 ? '목표를 지나치지 않고 ' : `목표를 ${over.toFixed(0)}도 지나쳤다가 `) + `<strong>${((last + 1) / 1000).toFixed(1)}초 만에 멈춘다.</strong>`;
    $('lab-out').innerHTML = `${msg} <span>한계 게인 ${limit}</span>`;
  }

  lab.hidden = false;
  lab.addEventListener('input', update);
  update();
})();
