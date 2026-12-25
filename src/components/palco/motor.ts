/**
 * Motor do palco: tudo é função da rolagem (`cur`, 0 a 1) e do tempo.
 * Voltar a rolagem desfaz a cena. Mexe só em transform, opacity e clip-path.
 */
type Quadro = [p: number, x: number, y: number, s: number, r: number, lado: number];

const lim = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const trecho = (p: number, a: number, b: number) => lim((p - a) / (b - a));
const suave = (u: number) => u * u * (3 - 2 * u);
const mix = (a: number, b: number, u: number) => a + (b - a) * u;

/** Marcos da história, na fração da rolagem do palco. */
export const MARCOS = {
  cozinha: 0.17,
  banho: 0.35,
  obra: 0.52,
  sala: 0.68,
  casa: 0.89,
} as const;

function interpolar(q: Quadro[], p: number) {
  if (p <= q[0][0]) return q[0];
  for (let i = 1; i < q.length; i++) {
    if (p <= q[i][0]) {
      const u = suave(trecho(p, q[i - 1][0], q[i][0]));
      return q[i].map((v, k) => mix(q[i - 1][k], v, u)) as unknown as Quadro;
    }
  }
  return q[q.length - 1];
}

const CORES = ['#fcbf1d', '#f28a24', '#d0231f'];
type Tipo = 'brasa' | 'gota' | 'caco' | 'tinta' | 'estrela';

/** Sprites prontos: um canvas por tipo e cor, nítido e borrado. */
function criarSprites() {
  const faz = (tipo: Tipo, cor: string, borrado: boolean) => {
    const c = document.createElement('canvas');
    c.width = c.height = 96;
    const g = c.getContext('2d')!;
    if (borrado) g.filter = 'blur(5px)';
    g.translate(48, 48);
    g.fillStyle = cor;
    g.beginPath();
    if (tipo === 'brasa') {
      g.moveTo(0, -30);
      g.bezierCurveTo(14, -10, 18, 0, 18, 11);
      g.arc(0, 11, 18, 0, Math.PI);
      g.bezierCurveTo(-18, 0, -14, -10, 0, -30);
    } else if (tipo === 'gota') {
      g.moveTo(0, -28);
      g.bezierCurveTo(12, -8, 16, 0, 16, 10);
      g.arc(0, 10, 16, 0, Math.PI);
      g.bezierCurveTo(-16, 0, -12, -8, 0, -28);
    } else if (tipo === 'caco') {
      g.moveTo(-20, -16);
      g.lineTo(18, -22);
      g.lineTo(23, 12);
      g.lineTo(-10, 22);
    } else if (tipo === 'tinta') {
      g.arc(0, 0, 18, 0, 7);
    } else {
      g.arc(0, 0, 5, 0, 7);
    }
    g.fill();
    if (tipo === 'gota') {
      g.fillStyle = 'rgba(255,255,255,.7)';
      g.beginPath();
      g.arc(-6, 9, 5, 0, 7);
      g.fill();
    }
    return c;
  };
  const par = (t: Tipo, cores: string[]) =>
    cores.map((c) => [faz(t, c, false), faz(t, c, true)] as const);
  return {
    brasa: par('brasa', CORES),
    gota: par('gota', ['#8fb8ff', '#dbe8ff', '#ffffff']),
    caco: par('caco', ['#fff7e8', '#1f2f68', '#fcbf1d']),
    tinta: par('tinta', ['#fcbf1d', '#fff7e8', '#d0231f']),
    estrela: par('estrela', ['#fff7e8', '#fcbf1d', '#ffffff']),
  };
}

export function iniciarPalco(raiz: HTMLElement): () => void {
  const $ = <T extends Element = HTMLElement>(s: string) => raiz.querySelector<T & HTMLElement>(s)!;
  const $$ = (s: string) => [...raiz.querySelectorAll<HTMLElement>(s)];
  const tela = $('.palco-tela');
  const recorte = $('.mundo-recorte');
  const mundo = $('.mundo');
  const ator = $('.falcao-ator');
  const asas = [...ator.querySelectorAll<SVGGElement>('.asa')];
  const heroTitulo = $('.hero-titulo');
  const heroBase = $('.hero-base');
  const final = $('.palco-final');
  const artes = $$('.comodo-arte');
  const cenas = $$('[data-cena]');
  const fogos = $$('[data-fogo]');
  const brilho = $('[data-brilho]');
  const ponteiro = $('[data-ponteiro]');
  const agua = $('[data-agua]');
  const fuga = $('[data-fuga]');
  const remendo = $('[data-remendo]');
  const espuma = $('[data-espuma]');
  const pato = $('[data-pato]');
  const azulejos = $$('[data-azulejo]');
  const tinta = $('.sala-tinta');
  const rolo = $('.sala-rolo');
  const vapor = $('[data-vapor]');
  const canvas = $$('canvas') as unknown as HTMLCanvasElement[];
  const g = canvas.map((c) => c.getContext('2d')!);
  const sprites = criarSprites();

  let W = 0, H = 0, gx = 0, gy = 0, borda = 0, telhado = 0, u = 1, base = 1, dpr = 1;
  let topo = 0, curso = 1;
  let retrato = false;
  let cur = 0, alvo = 0, visivel = true, raf = 0, antes = 0, vel = 0, fase = 0;
  let nasceu = 0;
  const rastro: { x: number; y: number; vx: number; vy: number; v: number; s: number; r: number; t: Tipo; k: number }[] = [];

  const medir = () => {
    W = tela.clientWidth;
    H = tela.clientHeight;
    retrato = W / H < 0.85;
    gx = $('.parede-v').offsetWidth;
    gy = $('.laje').offsetHeight;
    borda = -$('.casca').offsetLeft;
    telhado = $('.telhado').offsetHeight;
    u = (parseFloat(getComputedStyle(artes[0]).height) || H * 0.58) / 560;
    base = retrato ? W * 0.98 : Math.min(W * 0.46, H * 0.86);
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.forEach((c) => {
      c.width = W * dpr;
      c.height = H * dpr;
    });
    topo = raiz.getBoundingClientRect().top + window.scrollY;
    curso = Math.max(1, raiz.offsetHeight - H);
    ator.style.width = `${base}px`;
    ator.style.marginLeft = `${-base / 2}px`;
    ator.style.marginTop = `${(-base * 1192) / 1612 / 2}px`;
  };

  const heroPos = (): [number, number, number, number] =>
    retrato ? [0, -0.02, 0.9, -5] : [0.2, -0.04, 1, -5];

  const caminho = (): Quadro[] => {
    const [hx, hy, hs, hr] = heroPos();
    const boca = (84 * u) / W; // boca acesa do fogão
    const yBoca = (H - (560 - 250) * u) / H - 0.5; // logo acima da chama
    const cano = Math.max(-0.34, (-346 * u) / W); // onde está a fuga
    return [
      [0, hx, hy, hs, hr, 1],
      [0.07, hx, hy, hs, hr, 1],
      [0.13, -0.12, -0.02, 0.62, 12, 1],
      [0.18, boca - 0.03, yBoca - 0.07, 0.36, 26, 1],
      [0.205, boca + 0.13, yBoca - 0.05, 0.36, -14, 1],
      [0.25, retrato ? 0.1 : 0.27, -0.02, 0.4, -8, 1],
      [0.28, retrato ? 0.1 : 0.25, -0.03, 0.4, -4, 1],
      [0.35, -0.1, 0.0, 0.42, 6, 1],
      [0.38, cano + 0.06, 0.03, 0.36, 14, 1],
      [0.41, cano + 0.08, 0.0, 0.36, 4, 1],
      [0.445, 0.14, -0.03, 0.42, -6, 1],
      [0.49, 0.06, 0.04, 0.44, 42, 1],
      [0.53, -0.26, 0.06, 0.38, 8, 1],
      [0.6, 0.24, -0.02, 0.38, -8, 1],
      [0.625, 0.26, -0.03, 0.4, -4, 1],
      [0.64, 0.2, -0.03, 0.42, 4, -1],
      [0.69, 0.3, -0.1, 0.42, 4, -1],
      [0.82, -0.3, -0.05, 0.42, -4, 1],
      [0.87, 0.02, -0.02, 0.34, -16, 1],
      [MARCOS.casa + 0.02, 0, 0, 0.26, -4, 1],
      [1, 0, 0, 0.26, -4, 1],
    ];
  };
  let quadros: Quadro[] = [];

  /** Câmera em cada ponto da rolagem: centro (px do mundo) e zoom. */
  const camera = (p: number) => {
    const cx0 = W / 2, cx1 = W * 1.5 + gx, cy0 = H / 2, cy1 = H * 1.5 + gy;
    const larg = 2 * W + gx + 2 * borda;
    const alt = 2 * H + gy + telhado + borda;
    const zc = Math.min((W * 0.88) / larg, (H * (retrato ? 0.64 : 0.66)) / alt);
    const meioCasa = (2 * H + gy + borda - telhado) / 2;
    const cyc = meioCasa - (H * (retrato ? 0.13 : 0.15)) / zc;
    const k: [number, number, number, number][] = [
      [0.28, cx0, cy0, 1],
      [MARCOS.banho, cx1, cy0, 1],
      [0.45, cx1, cy0, 1],
      [MARCOS.obra, cx1, cy1, 1],
      [0.62, cx1, cy1, 1],
      [MARCOS.sala, cx0, cy1, 1],
      [0.82, cx0, cy1, 1],
      [MARCOS.casa, (2 * W + gx) / 2, cyc, zc],
    ];
    if (p <= k[0][0]) return { x: k[0][1], y: k[0][2], z: 1, zc };
    for (let i = 1; i < k.length; i++) {
      if (p <= k[i][0]) {
        const t = suave(trecho(p, k[i - 1][0], k[i][0]));
        const ultimo = i === k.length - 1;
        // No recuo final o zoom é exponencial: a casa se afasta em ritmo constante.
        const anda = k[i][1] !== k[i - 1][1] || k[i][2] !== k[i - 1][2];
        const z = ultimo ? Math.exp(mix(0, Math.log(zc), t)) : anda ? 1 - 0.1 * Math.sin(Math.PI * t) : 1;
        const tt = ultimo ? (1 / z - 1) / (1 / zc - 1) : t;
        return { x: mix(k[i - 1][1], k[i][1], tt), y: mix(k[i - 1][2], k[i][2], tt), z, zc };
      }
    }
    const f = k[k.length - 1];
    return { x: f[1], y: f[2], z: f[3], zc };
  };

  const tipoEm = (p: number): Tipo =>
    p < 0.32 ? 'brasa' : p < 0.485 ? 'gota' : p < 0.65 ? 'caco' : p < 0.84 ? 'tinta' : 'estrela';
  const trocas = [0.32, 0.485, 0.65, 0.84];

  const desenhar = (t: number, dt: number) => {
    // entrada: 0 -> 1 depois que o falcão se desenha no centro
    const entrada = suave(trecho(t - nasceu, 1050, 1900));
    const p = cur;

    // --- sol que cresce e vira a parede da cozinha
    const [hx, hy] = heroPos();
    const abre = trecho(p, 0.08, 0.165);
    const r0 = (retrato ? W * 0.42 : Math.min(W * 0.25, H * 0.43)) * entrada * (1 + 0.012 * Math.sin(t / 900));
    const sx = W * (0.5 + hx * (retrato ? 1 : 0.95));
    const sy = H * (0.5 + hy);
    const cheio = Math.hypot(Math.max(sx, W - sx), Math.max(sy, H - sy)) + 10;
    recorte.style.clipPath = abre >= 1 ? 'none' : `circle(${mix(r0, cheio, abre * abre * abre)}px at ${sx}px ${sy}px)`;

    const sai = trecho(p, 0.055, 0.115);
    heroTitulo.style.transform = `translate3d(0,${-sai * H * 0.5}px,0)`;
    heroTitulo.style.opacity = String(1 - trecho(p, 0.09, 0.115));
    heroBase.style.transform = `translate3d(0,${sai * H * 0.35}px,0)`;
    heroBase.style.opacity = String(1 - trecho(p, 0.05, 0.09));
    heroBase.style.visibility = p > 0.1 ? 'hidden' : '';
    heroTitulo.style.visibility = p > 0.13 ? 'hidden' : '';

    // --- câmera
    const c = camera(p);
    mundo.style.transform = `translate3d(${W / 2 - c.x * c.z}px,${H / 2 - c.y * c.z}px,0) scale(${c.z})`;
    const longe = trecho(p, 0.82, 0.86);
    cenas.forEach((el) => {
      const de = +el.dataset.de!, ate = +el.dataset.ate!;
      el.classList.toggle('ligada', p >= de && p <= ate);
    });
    mundo.style.setProperty('--longe', longe.toFixed(3));

    // --- cozinha
    artes[0].style.transform = `translate3d(-50%,${(1 - suave(trecho(p, 0.1, 0.165))) * 105}%,0)`;
    const fogo = trecho(p, 0.185, 0.215);
    const treme = 1 + 0.05 * Math.sin(t / 70) + 0.03 * Math.sin(t / 43);
    fogos.forEach((el, i) => {
      el.style.transform = `scale(${lim(fogo * 1.15)},${fogo * (fogo < 1 ? 1.25 - 0.25 * fogo : 1) * (treme + i * 0.01)})`;
    });
    brilho.style.opacity = String(0.12 + 0.88 * fogo * (0.93 + 0.07 * Math.sin(t / 160)));
    ponteiro.style.transform = `rotate(${mix(-70, 8, suave(fogo)) + 2 * Math.sin(t / 300)}deg)`;
    vapor.style.opacity = String(trecho(p, 0.215, 0.25) * 0.85);
    vapor.style.transform = `translateY(${-6 + 6 * Math.sin(t / 500)}px)`;

    // --- banheiro
    const conserto = trecho(p, 0.385, 0.4);
    fuga.style.opacity = String(1 - conserto);
    fuga.style.strokeDashoffset = String(-t / 14);
    remendo.style.transform = `scale(${conserto ? 1 + 0.35 * Math.sin(Math.PI * conserto) * (1 - conserto) : 0})`;
    const jorro = trecho(p, 0.4, 0.42);
    agua.style.opacity = String(jorro);
    agua.style.strokeDashoffset = String(-t / 6);
    espuma.style.transform = `translateY(${(1 - suave(trecho(p, 0.4, 0.44))) * 46}px)`;
    pato.style.transform = `translateY(${(1 - suave(trecho(p, 0.405, 0.44))) * 80 + 3 * Math.sin(t / 380)}px) rotate(${3 * Math.sin(t / 520)}deg)`;

    // --- obra: azulejos entram na ordem em que o falcão passa
    const n = azulejos.length;
    const obra = trecho(p, 0.525, 0.61) * (n + 5);
    azulejos.forEach((el, i) => {
      const ord = (i % 7) * 4 + Math.floor(i / 7);
      const v = lim((obra - ord) / 5);
      const e = v <= 0 ? 0 : 1 + 2.7 * (v - 1) ** 3 + 1.7 * (v - 1) ** 2;
      el.style.transform = `scale(${e}) rotate(${(1 - v) * -35}deg)`;
    });

    // --- sala: três passadas de rolo, em zigue-zague
    const q = trecho(p, 0.69, 0.805) * 3;
    const us = [0, 1, 2].map((i) => suave(lim(q - i)));
    const L = [1 - us[0], 0, 1 - us[2]].map((v) => v * 100);
    const R = [1, us[1], 1].map((v) => v * 100);
    const a = 100 / 3, b = 200 / 3;
    tinta.style.clipPath = `polygon(${L[0]}% 0,${L[0]}% ${a}%,${L[1]}% ${a}%,${L[1]}% ${b}%,${L[2]}% ${b}%,${L[2]}% 100%,${R[2]}% 100%,${R[2]}% ${b}%,${R[1]}% ${b}%,${R[1]}% ${a}%,${R[0]}% ${a}%,${R[0]}% 0)`;
    const linha = Math.min(2, Math.floor(q));
    const frente = linha === 1 ? us[1] : 1 - us[linha];
    const rx = frente * W, ry = ((0.5 + suave(trecho(q, 0.93, 1.07)) + suave(trecho(q, 1.93, 2.07))) * H) / 3;
    const lado = linha === 1 ? 1 : -1;
    rolo.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%) scaleX(${lado})`;
    rolo.style.opacity = String(q > 0 && q < 3 ? 1 : 0);

    // --- fim: a casa toda
    const fim = trecho(p, 0.865, 0.9);
    final.classList.toggle('ligada', fim > 0.5);

    // --- falcão
    let [, fx, fy, fs, fr, fl] = interpolar(quadros, p);
    const preso = trecho(p, 0.688, 0.7) * (1 - trecho(p, 0.795, 0.812));
    if (preso > 0) {
      const alvoX = lim(rx / W - 0.5 + lado * (retrato ? 0.2 : 0.13), -0.62, 0.62);
      const alvoY = lim(ry / H - 0.5, -0.24, 0.2);
      fx = mix(fx, alvoX, preso);
      fy = mix(fy, alvoY, preso);
      fl = mix(fl, lado, preso);
      fr = mix(fr, -4, preso);
    }
    // pousa na cumeeira do telhado
    const pousa = suave(trecho(p, 0.84, MARCOS.casa + 0.005));
    if (pousa > 0) {
      const tx = (W + gx / 2 - c.x) * c.z;
      const ty = (-telhado - c.y) * c.z;
      const alt = base * 0.26 * 0.74;
      fx = mix(fx, tx / W, pousa);
      fy = mix(fy, (ty - alt * 0.44) / H, pousa);
    }
    // entrada: nasce no centro e voa até o lugar
    const cx = mix(0, fx, entrada), cy = mix(-0.02, fy, entrada), cs = mix(0.52, fs, entrada);
    const flutua = Math.sin(t / 780) * 0.009;
    const anda = lim(Math.abs(vel) * 14) + (entrada > 0 && entrada < 1 ? 1 : 0) + preso * 0.5;
    const giro = fr + Math.sin(t / 1100) * 1.6 - (entrada > 0 && entrada < 1 ? Math.sin(Math.PI * entrada) * 16 : 0);
    ator.style.transform = `translate3d(${(cx * W).toFixed(2)}px,${((cy + flutua) * H).toFixed(2)}px,0) scale(${(cs * fl).toFixed(4)},${cs.toFixed(4)}) rotate(${giro.toFixed(2)}deg)`;

    // batida: calma em repouso, forte quando voa
    const amp = lim(0.3 + anda * 0.9) * trecho(t - nasceu, 700, 1100);
    fase += dt * mix(3.4, 13, lim(anda));
    const onda = 0.5 - 0.5 * Math.cos(fase + 0.5 * Math.sin(fase));
    const f = mix(1, -0.62, amp * onda);
    const tr = `skewX(${(8 * amp * Math.sin(fase)).toFixed(2)}deg) scaleY(${f.toFixed(3)})`;
    asas.forEach((el) => (el.style.transform = tr));

    // --- partículas
    g.forEach((k) => {
      k.setTransform(dpr, 0, 0, dpr, 0, 0);
      k.clearRect(0, 0, W, H);
    });
    const tipo = tipoEm(p);
    let troca = 1;
    trocas.forEach((m) => (troca = Math.min(troca, lim(Math.abs(p - m) / 0.018))));
    const N = retrato ? 26 : 54;
    const lista = sprites[tipo];
    const sobe = tipo === 'gota' || tipo === 'caco' || tipo === 'tinta' ? -1 : 1;
    const parado = tipo === 'estrela' ? 0.04 : 1;
    for (let i = 0; i < N; i++) {
      const z = 0.25 + ((i * 0.618) % 1) * 1.15;
      const perto = z > 1.18;
      const px = ((i * 0.7548 + 0.03 * Math.sin(t / 1700 + i)) % 1) * W;
      const anda2 = ((i * 0.5698 + sobe * ((t / 21000) * z * parado + p * 2.2 * z)) % 1 + 1) % 1;
      const py = (1.1 - anda2 * 1.2) * H;
      const tam = (perto ? 74 : 15 + z * 17) * (retrato ? 0.72 : 1);
      const k = perto ? g[1] : g[0];
      k.globalAlpha = troca * entrada * (tipo === 'estrela' ? 0.9 : perto ? 0.7 : 0.42 + z * 0.45);
      const s = lista[i % 3][perto ? 1 : 0];
      k.save();
      k.translate(px, py);
      if (tipo !== 'gota') k.rotate(Math.sin(t / 900 + i) * 0.5 + (tipo === 'caco' ? t / 1500 + i : 0));
      k.drawImage(s, -tam / 2, -tam / 2, tam, tam);
      k.restore();
    }
    // rastro do falcão
    if (entrada > 0.02 && Math.random() < dt * (8 + anda * 60)) {
      const comp = base * cs;
      rastro.push({
        x: W * (0.5 + cx) - Math.sign(fl) * comp * (0.18 + Math.random() * 0.2),
        y: H * (0.5 + cy) + comp * (0.05 + Math.random() * 0.2),
        vx: -Math.sign(fl) * (30 + Math.random() * 90) * (0.4 + anda),
        vy: -20 - Math.random() * 50,
        v: 1,
        s: (14 + Math.random() * 20) * (0.5 + cs * 0.7),
        r: Math.random() * 6,
        t: 'brasa',
        k: (Math.random() * 3) | 0,
      });
      if (rastro.length > 70) rastro.shift();
    }
    for (let i = rastro.length - 1; i >= 0; i--) {
      const b2 = rastro[i];
      b2.v -= dt * 1.1;
      if (b2.v <= 0) {
        rastro.splice(i, 1);
        continue;
      }
      b2.x += b2.vx * dt;
      b2.y += b2.vy * dt;
      const k = g[0];
      k.globalAlpha = b2.v;
      k.save();
      k.translate(b2.x, b2.y);
      k.rotate(Math.sin(b2.r + b2.v * 4) * 0.5);
      const tam = b2.s * (0.4 + 0.6 * b2.v) * 1.6;
      k.drawImage(sprites.brasa[b2.k][0], -tam / 2, -tam / 2, tam, tam);
      k.restore();
    }
  };

  const ler = () => {
    alvo = lim((window.scrollY - topo) / curso);
  };
  const passo = (t: number) => {
    raf = 0;
    const dt = Math.min(0.05, (t - antes) / 1000 || 0.016);
    antes = t;
    if (!nasceu) nasceu = rapido ? t - 1000 : t;
    const ant = cur;
    cur += (alvo - cur) * (1 - Math.exp(-dt * 7));
    if (Math.abs(alvo - cur) < 0.00005) cur = alvo;
    vel += ((cur - ant) / dt - vel) * 0.18;
    desenhar(t, dt);
    if (visivel) raf = requestAnimationFrame(passo);
  };

  // `?p=0.42` pula para um ponto do palco (útil para conferir as cenas).
  const pulo = new URLSearchParams(window.location.search).get('p');
  medir();
  quadros = caminho();
  if (pulo) {
    history.scrollRestoration = 'manual';
    window.scrollTo({ top: topo + lim(parseFloat(pulo)) * curso, behavior: 'instant' as ScrollBehavior });
  }
  ler();
  cur = alvo;
  // Quem já desceu a página não espera a abertura.
  const rapido = cur > 0.02;
  if (rapido) raiz.classList.add('sem-abertura');
  raiz.classList.add('pronto');
  document.documentElement.classList.add('palco-pronto');

  const aoRolar = () => ler();
  const aoMedir = () => {
    medir();
    quadros = caminho();
    ler();
  };
  window.addEventListener('scroll', aoRolar, { passive: true });
  const ro = new ResizeObserver(aoMedir);
  ro.observe(tela);
  const io = new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting;
    if (visivel && !raf) {
      antes = performance.now();
      raf = requestAnimationFrame(passo);
    }
  });
  io.observe(raiz);
  raf = requestAnimationFrame(passo);

  return () => {
    cancelAnimationFrame(raf);
    visivel = false;
    window.removeEventListener('scroll', aoRolar);
    ro.disconnect();
    io.disconnect();
  };
}
