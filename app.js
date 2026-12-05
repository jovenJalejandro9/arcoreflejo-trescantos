// Arco Reflejo · la figura que se ilumina donde duele, y la cita
(() => {
  const TEL = '34911424928';
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Solo lo que anuncian (vinilos de la puerta, su web, su cartel). Coordenadas en % de cada figura (lienzo 1:2).
  // r = radio de la luz en % del ancho; e = alargamiento vertical.
  const ZONAS = [
    { id: 'cuello', foto: 'espalda', vista: 'espalda', x: 50, y: 16.5, r: 13, e: 1, nombre: 'Cuello', texto: 'el cuello', cta: 'Pedir cita por el cuello',
      como: 'Cervicalgia y dolor de cabeza que baja del cuello: soltamos la zona con terapia manual y te enseñamos ejercicios para que no vuelva.',
      cita: ['Me curó un dolor y malestar crónico cervical y de espalda de seis meses.', 'Miguel F.'] },
    { id: 'hombro', foto: 'hombro', vista: 'frente', x: 67, y: 22, r: 15, e: 1, nombre: 'Hombro', texto: 'el hombro', cta: 'Pedir cita por el hombro',
      como: 'Hombro doloroso y tendinitis: terapia manual y ejercicio terapéutico en nuestra sala, con ejercicios para seguir en casa.',
      cita: ['Llevaba varios meses con dolor en un hombro y después de las sesiones en Arco Reflejo (gracias Fran) estoy muchísimo mejor.', 'Esther S.'] },
    { id: 'espalda', foto: 'masaje', vista: 'espalda', x: 41, y: 26, r: 18, e: 1, nombre: 'Espalda', texto: 'la espalda', cta: 'Pedir cita por la espalda',
      como: 'Contracturas y dolor de espalda: masaje y terapia manual, y ejercicios para corregir lo que lo provoca.',
      cita: ['[…] a mi fisio Marcos, gracias por cuidar tan bien de mi espalda.', 'Nora G.'] },
    { id: 'lumbar', foto: 'pelota', vista: 'espalda', x: 50, y: 40, r: 20, e: 0.8, nombre: 'Zona lumbar', texto: 'la zona lumbar', cta: 'Pedir cita por la zona lumbar',
      como: 'Lumbalgias: primero vemos de dónde viene el dolor. Después, terapia manual y ejercicio terapéutico, y te llevas ejercicios para casa.',
      cita: ['Fui con la espalda bastante regular y me han repuesto de todas mis dolencias.', 'Mar G.'] },
    { id: 'brazo', foto: 'codo', vista: 'frente', x: 73, y: 38, r: 11, e: 1.4, nombre: 'Codo y muñeca', texto: 'el codo o la muñeca', cta: 'Pedir cita por el codo o la muñeca',
      como: 'Tendinitis, esguinces y artrosis de codo, muñeca o mano: terapia manual, vendaje funcional y ejercicios para recuperar la fuerza.',
      cita: ['Poca gente tiene la capacidad de dar con la tecla de lo que te pasa y quitarte el dolor, y estos son uno de ellos.', 'Irene B.'] },
    { id: 'cadera', foto: 'cadera', vista: 'frente', x: 36, y: 47, r: 14, e: 1, nombre: 'Cadera', texto: 'la cadera', cta: 'Pedir cita por la cadera',
      como: 'Artrosis y dolor de cadera: terapia manual, ejercicio terapéutico y pilates terapéutico.' },
    { id: 'rodilla', foto: 'sentadilla', vista: 'frente', x: 37, y: 66, r: 12, e: 1.1, nombre: 'Rodilla', texto: 'la rodilla', cta: 'Pedir cita por la rodilla',
      como: 'Dolor de rodilla y rehabilitación después de una operación: terapia manual y ejercicio guiado en nuestra sala, paso a paso.' },
    { id: 'gemelo', foto: 'cinta', vista: 'espalda', x: 62, y: 73, r: 11, e: 1.6, nombre: 'Gemelo', texto: 'el gemelo', cta: 'Pedir cita por el gemelo',
      como: 'Roturas de fibras y sobrecargas: terapia manual y ejercicio progresivo, con seguimiento de cada sesión.',
      cita: ['Una rotura de gemelo… bastante grande… y completamente recuperado, sin problemas funcionales […] Marcos es una máquina', 'Miguel Ángel B.'] },
    { id: 'tobillo', foto: 'camilla-sala', vista: 'frente', x: 62, y: 87, r: 10, e: 1, nombre: 'Tobillo', texto: 'el tobillo', cta: 'Pedir cita por el tobillo',
      como: 'Esguinces de tobillo: crioterapia, vendaje funcional y ejercicios de equilibrio para evitar recaídas.',
      cita: ['Me ha tratado esguinces (de varios grados), tendinitis y diferentes dolencias en espalda y cuello y el resultado siempre es de 10.', 'Gisela D.'] },
    { id: 'pie', foto: 'sala-barras', vista: 'espalda', x: 36, y: 92, r: 10, e: 1, nombre: 'Planta del pie', texto: 'la planta del pie', cta: 'Pedir cita por la planta del pie',
      como: 'Fascitis plantar: te explicamos de dónde viene, la tratamos con terapia manual y te damos ejercicios para casa para evitar recaídas.',
      cita: ['Tras pasar por muchos fisios Marcos consiguió mejorar una fascitis plantar que llevaba años con muchas limitaciones.', 'Ana Belén M.'] },
  ];
  const TAMBIEN = [
    { id: 'operacion', foto: 'sentadilla', nombre: 'Después de una operación', texto: 'una rehabilitación después de una operación', cta: 'Pedir cita para la rehabilitación',
      como: 'Rehabilitación después de una operación: terapia manual y ejercicio guiado en nuestra sala, desde las primeras sesiones.' },
    { id: 'suelo', foto: 'cabina-privada', nombre: 'Suelo pélvico', texto: 'suelo pélvico', cta: 'Pedir cita por suelo pélvico',
      como: 'Fisioterapia de suelo pélvico, también para la incontinencia.', },
    { id: 'embarazo', foto: 'cabina-3', nombre: 'Embarazo y posparto', texto: 'embarazo o posparto', cta: 'Pedir cita por embarazo o posparto',
      como: 'Te acompañamos antes y después del parto: dolor de espalda, suelo pélvico y vuelta al ejercicio.', },
    { id: 'vertigo', foto: 'cabina-2', nombre: 'Mareos y vértigos', texto: 'mareos o vértigos', cta: 'Pedir cita por mareos o vértigos',
      como: 'Rehabilitación vestibular para mareos y vértigos.', },
  ];
  const TODAS = [...ZONAS, ...TAMBIEN];
  const porId = id => TODAS.find(z => z.id === id);

  /* ---------------- la figura ---------------- */
  const figuras = { frente: $('[data-figura="frente"]'), espalda: $('[data-figura="espalda"]') }, portada = $('[data-portada]');
  const cuerpoDe = v => $('.figura-cuerpo', figuras[v]);
  // una ficha por zona, todas en la misma celda: la pila mide lo que la más alta, así la altura no salta
  const pila = $('[data-ficha-pila]');
  const ESTRELLAS = '<span class="estrellas" aria-label="5 estrellas">' + '<svg aria-hidden="true"><use href="#i-estrella"/></svg>'.repeat(5) + '</span>';
  const fichas = {};
  const ALT = {"espalda": "Manos del fisioterapeuta trabajando la parte alta de la espalda", "hombro": "Marcos guía un ejercicio de hombros con mancuernas", "masaje": "Marcos da un masaje de espalda en la camilla", "pelota": "Marcos corrige a una paciente que trabaja sobre una pelota", "codo": "Marcos guía un ejercicio de brazo con mancuerna", "cadera": "Estiramiento de cadera en colchoneta, guiado por Marcos", "sentadilla": "Sentadilla guiada con picas en nuestra sala", "cinta": "Ejercicio en cinta con seguimiento del fisioterapeuta", "pilates": "Clase de pilates terapéutico con pelotas y gomas", "camilla-sala": "Camillas y material en nuestra sala de tratamiento", "sala-barras": "Nuestra sala, con espejo, barras paralelas y discos de equilibrio", "cabina-privada": "Una cabina privada con camilla y láminas de anatomía", "cabina-2": "Una cabina con camilla, biombo y láminas de anatomía", "cabina-3": "Una cabina con camilla, biombo y lámina de la musculatura"};
  let actual = null, tocado = false, formListo = false;

  ZONAS.forEach((z, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'zona'; b.dataset.zona = z.id; b.dataset.en = z.vista;
    b.style.left = z.x + '%'; b.style.top = z.y + '%'; b.style.setProperty('--d', (i * .3) + 's');
    b.setAttribute('aria-pressed', 'false');
    b.innerHTML = `<span class="zona-etq">${z.nombre}</span>`;
    b.setAttribute('aria-label', z.nombre);
    b.addEventListener('click', () => { parar(); elegir(z.id, true); });
    cuerpoDe(z.vista).appendChild(b);
  });
  TAMBIEN.forEach(z => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip-mini'; b.dataset.zona = z.id; b.textContent = z.nombre;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => { parar(); elegir(z.id, true); });
    $('[data-tambien]').appendChild(b);
  });

  // frente y espalda a la vez: cada zona enciende su figura y apaga la otra
  let relojLuz;
  function apagar(f) { f.classList.remove('encendida'); f.style.setProperty('--a', 0); f.style.setProperty('--r', 4); }
  function encender(z) {
    clearTimeout(relojLuz);
    Object.values(figuras).forEach(f => { if (!z || f.dataset.figura !== z.vista) apagar(f); });
    if (!z) { cinta(null); return; }
    const f = figuras[z.vista];
    const mover = () => {
      f.style.setProperty('--x', z.x + '%'); f.style.setProperty('--y', z.y + '%'); f.style.setProperty('--e', z.e);
      f.style.transition = 'none'; f.style.setProperty('--r', reducido ? z.r : z.r * .25); f.style.setProperty('--a', reducido ? 0 : .95);
      f.offsetWidth; f.style.transition = '';
      f.style.setProperty('--a', .9); f.style.setProperty('--r', z.r);
      if (!reducido) f.classList.add('encendida');
      cinta(z, true);
    };
    if (!reducido && parseFloat(getComputedStyle(f).getPropertyValue('--a')) > .05) { apagar(f); relojLuz = setTimeout(mover, 150); }
    else mover();
  }

  // la cinta roja: del punto de dolor al título de la ficha
  const fichaBox = $('[data-ficha]');
  const svgC = $('[data-cinta]'), trazo = $('.cinta-trazo', svgC), sombraC = $('.cinta-sombra', svgC), finC = $('.cinta-fin', svgC);
  const anchoDesk = matchMedia('(min-width: 960px)');
  function cinta(z, animar) {
    if (!z || !z.vista) { [trazo, sombraC].forEach(p => p.setAttribute('d', '')); finC.style.opacity = 0; return; }
    const base = portada.getBoundingClientRect();
    const boton = $(`.zona[data-zona="${z.id}"]`, cuerpoDe(z.vista)).getBoundingClientRect();
    const tit = $('.ficha-zona', fichas[z.id]).getBoundingClientRect();
    const x0 = boton.left + boton.width / 2 - base.left, y0 = boton.top + boton.height / 2 - base.top;
    let x1, y1, d;
    const fb = fichaBox.getBoundingClientRect(), ff = cuerpoDe('frente').getBoundingClientRect(), fe = cuerpoDe('espalda').getBoundingClientRect();
    if (anchoDesk.matches) {
      x1 = tit.left - base.left - 14; y1 = tit.top + tit.height / 2 - base.top;
      const dx = x1 - x0;
      if (z.vista === 'frente') {
        const cap = $('figcaption', figuras.espalda).getBoundingClientRect();
        const by = cap.bottom - base.top + 16, xl = ff.left - base.left - 18, xr = fe.right - base.left + 20;
        // sale del punto hacia el lado libre (izquierda), baja por fuera del cuerpo y pasa por debajo de las dos figuras
        d = `M${x0} ${y0} C${xl} ${y0} ${xl} ${y0 + 40} ${xl} ${Math.min(by - 40, y0 + 80)} L${xl} ${by - 30} Q${xl} ${by} ${xl + 30} ${by} L${xr - 60} ${by} C${xr + 40} ${by} ${x1 - 70} ${y1} ${x1} ${y1}`;
      } else d = `M${x0} ${y0} C${x0 + dx * .45} ${y0 - 70} ${x1 - dx * .35} ${y1} ${x1} ${y1}`;

    } else {
      // en móvil: frente por el lado izquierdo, espalda por el derecho; nunca cruza un cuerpo
      const izq = z.vista === 'frente';
      const borde = izq ? Math.max(6, (ff.left - base.left) * .5 + 2) : Math.min(base.width - 6, fe.right - base.left + (base.right - fe.right) * .5);
      x1 = izq ? fb.left - base.left + 34 : fb.right - base.left - 34; y1 = fb.top - base.top;
      d = `M${x0} ${y0} C${borde} ${y0 - 10} ${borde} ${y1 - 70} ${x1} ${y1}`;
    }
    [trazo, sombraC].forEach(p => p.setAttribute('d', d));
    finC.setAttribute('cx', x1); finC.setAttribute('cy', y1);
    const L = trazo.getTotalLength();
    [trazo, sombraC].forEach(p => { p.getAnimations().forEach(a => a.cancel()); p.style.strokeDasharray = `${L} ${L}`; p.style.strokeDashoffset = 0; });
    finC.getAnimations().forEach(a => a.cancel()); finC.style.opacity = 1;
    if (animar && !reducido) {
      [trazo, sombraC].forEach(p => p.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: 620, easing: 'cubic-bezier(.65,0,.35,1)' }));
      finC.animate([{ opacity: 0, transform: 'scale(.2)' }, { opacity: 0, offset: .85 }, { opacity: 1, transform: 'scale(1)' }], { duration: 720, transformOrigin: 'center' });
    }
  }
  let relojRes;
  addEventListener('resize', () => { clearTimeout(relojRes); relojRes = setTimeout(() => { const z = actual && porId(actual); cinta(z && z.vista ? z : null); }, 120); });

  function crearFichas() {
    TODAS.forEach(z => {
      const f = document.createElement('div');
      f.className = 'ficha-cuerpo'; f.dataset.zona = z.id; f.setAttribute('aria-hidden', 'true');
      f.innerHTML = `<img class="ficha-foto" src="img/rehab/${z.foto}-1200.webp" width="1200" height="900" alt="${ALT[z.foto]}" loading="eager"><h2 class="ficha-zona">${z.nombre}</h2><p class="ficha-como">${z.como}</p>`;
      pila.appendChild(f); fichas[z.id] = f;
    });
  }
  crearFichas();
  function pintarFicha(z, previa) {
    Object.values(fichas).forEach(f => { if (f !== fichas[z.id] && f !== previa) { f.classList.remove('activa'); f.setAttribute('aria-hidden', 'true'); } });
    const f = fichas[z.id];
    f.classList.add('activa'); f.removeAttribute('aria-hidden');
    $('[data-ficha-cta-texto]').textContent = z.cta;
    if (reducido || !previa) { if (previa) { previa.classList.remove('activa'); previa.setAttribute('aria-hidden', 'true'); } return; }
    previa.getAnimations().forEach(a => a.cancel()); f.getAnimations().forEach(a => a.cancel());
    previa.animate([{ opacity: 1, filter: 'blur(0)', transform: 'none' }, { opacity: 0, filter: 'blur(3px)', transform: 'translateY(-4px)' }], { duration: 140, easing: 'ease-in' })
      .finished.then(() => { previa.classList.remove('activa'); previa.setAttribute('aria-hidden', 'true'); }).catch(() => {});
    f.animate([{ opacity: 0, filter: 'blur(4px)', transform: 'translateY(6px)' }, { opacity: 0, offset: .3 }, { opacity: 1, filter: 'blur(0)', transform: 'none' }], { duration: 400, easing: 'cubic-bezier(.16,1,.3,1)' });
  }

  function elegir(id, delUsuario) {
    const z = porId(id);
    if (!z || id === actual) return;
    const previaId = actual;
    actual = id;
    if (formListo) mini();
    $$('.zona, .chip-mini').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.zona === id)));
    encender(z.vista ? z : null);
    pintarFicha(z, previaId ? fichas[previaId] : null);
    if (delUsuario) $('[data-ficha-aviso]').textContent = z.nombre;
  }

  // el CTA lleva al formulario con la zona puesta
  $('[data-ficha-cta]').addEventListener('click', e => {
    e.preventDefault();
    parar();
    if (actual) marcarEnFormulario(actual, true, true);
    const destino = $('#cita');
    destino.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', '#cita');
  });

  /* rotación sola hasta el primer toque: solo con la portada a la vista y la pestaña visible */
  const RONDA = ['hombro', 'rodilla', 'lumbar', 'cuello', 'tobillo', 'pie'];
  let paso = 0, reloj = null, visible = true;
  function girar() { paso = (paso + 1) % RONDA.length; elegir(RONDA[paso], false); }
  function arrancar() { if (!tocado && !reducido && !reloj && visible && !encima && !document.hidden) reloj = setInterval(girar, 3000); }
  function pausar() { clearInterval(reloj); reloj = null; }
  function parar() { tocado = true; pausar(); $('[data-escenario]').classList.add('tocado'); }
  elegir(RONDA[0], false);
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? arrancar() : pausar(); }, { threshold: .25 }).observe($('[data-escenario]'));
  document.addEventListener('visibilitychange', () => document.hidden ? pausar() : arrancar());
  let encima = false;
  [$('[data-escenario]'), $('[data-ficha]')].forEach(el => {
    el.addEventListener('touchstart', parar, { passive: true });
    el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { encima = true; pausar(); } });
    el.addEventListener('pointerleave', () => { encima = false; arrancar(); });
    el.addEventListener('focusin', () => { encima = true; pausar(); });
    el.addEventListener('focusout', () => { encima = false; arrancar(); });
  });
  arrancar();

  /* ---------------- la cita ---------------- */
  const form = $('[data-form]'), msg = $('[data-mensaje]'), enviar = $('[data-enviar]');
  const copiar = $('[data-copiar]'), rehacer = $('[data-rehacer]'), nota = $('[data-nota]'), segBox = $('[data-seguro]');
  const SEGUROS = ['Asisa', 'Adeslas', 'Mapfre', 'Siglo XXI', 'Asefa Salud', 'Gestimédica', 'Divina Pastora', 'UMAS', 'Agrupació', 'FisioEmpresas', 'Grupo Sanitario FisiON', 'Otra o de reembolso'];

  const chipsZona = $('[data-chips-zona]');
  const GRUPOS = [['Cuello y espalda', ['cuello', 'espalda', 'lumbar']], ['Brazo', ['hombro', 'brazo']], ['Pierna y pie', ['cadera', 'rodilla', 'gemelo', 'tobillo', 'pie']], ['Otros', ['operacion', 'suelo', 'embarazo', 'vertigo']]];
  chipsZona.innerHTML = GRUPOS.map(([t, ids]) => `<div class="grupo"><span class="grupo-tit">${t}</span><div class="chips">${ids.map(id => `<label class="chip chip-zona"><input type="checkbox" name="zona" value="${id}"><span>${porId(id).nombre}</span></label>`).join('')}</div></div>`).join('');
  $('[data-chips-seguro]').innerHTML = SEGUROS.map((s, i) => `<label class="chip"><input type="radio" name="compania" value="${s}"><span>${s}</span></label>`).join('');

  // días: los cinco próximos días laborables, desde mañana
  const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const CORTO = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const dias = []; const d = new Date(); d.setHours(12);
  // festivos: nacionales y de la Comunidad de Madrid (sede.comunidad.madrid; Decreto 82/2026 para 2027) y locales de Tres Cantos (BOCM 12-12-2025)
  const FESTIVOS = new Set(['2026-03-21', '2026-04-02', '2026-04-03', '2026-05-01', '2026-05-02', '2026-06-24', '2026-08-15', '2026-10-12', '2026-11-02', '2026-12-07', '2026-12-08', '2026-12-25',
    '2027-01-01', '2027-01-06', '2027-03-19', '2027-03-25', '2027-03-26', '2027-05-01', '2027-08-16', '2027-10-12', '2027-11-01', '2027-12-06', '2027-12-08', '2027-12-25']);
  const clave = x => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  while (dias.length < 5) { d.setDate(d.getDate() + 1); if (d.getDay() % 6 && !FESTIVOS.has(clave(d))) dias.push(new Date(d)); }
  $('[data-chips-dias]').innerHTML = dias.map((x, i) => `<label class="chip"><input type="checkbox" name="dia" value="${i}"><span>${CORTO[x.getDay()]} <small>${x.getDate()}</small></span></label>`).join('');

  const FRANJA = { manana: 'por la mañana', mediodia: 'a mediodía', tarde: 'por la tarde' };
  const y = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1];
  const o = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' o ' + a[a.length - 1];
  const val = n => $$(`[name="${n}"]:checked`, form).map(i => i.value);

  function texto() {
    const L = ['Hola, quería pedir cita en Arco Reflejo.'];
    const zs = val('zona').map(porId);
    const cuerpo = zs.filter(z => z.vista).map(z => z.texto), otros = zs.filter(z => !z.vista).map(z => z.texto);
    if (cuerpo.length) L.push(`${cuerpo.length > 1 ? 'Me duelen' : 'Me duele'} ${y(cuerpo)}.`);
    if (otros.length) L.push(`${cuerpo.length ? 'También es por' : 'Es por'} ${y(otros)}.`);
    const via = val('via')[0];
    if (via === 'seguro') {
      const c = val('compania')[0], aut = val('autorizacion')[0];
      L.push(!c ? 'Vendría con mi seguro.' : c === 'Otra o de reembolso' ? 'Vendría con mi seguro (otra compañía o póliza de reembolso).' : `Vendría con mi seguro, ${c}.`);
      if (aut) L.push(aut === 'si' ? 'Ya tengo la autorización.' : 'Aún no tengo la autorización.');
    } else if (via === 'cuenta') L.push('Vendría por mi cuenta, para la primera valoración.');
    const ds = val('dia').map(i => { const x = dias[+i]; return `el ${DIAS[x.getDay()]} ${x.getDate()}`; });
    const fs = val('franja').map(f => FRANJA[f]);
    if (ds.length || fs.length) L.push(`Me viene bien ${[o(ds), o(fs)].filter(Boolean).join(', ')}.`);
    const n = $('#c-nombre').value.trim();
    L.push(n ? `Soy ${n}. ¿Tenéis hueco? Gracias.` : '¿Tenéis hueco? Gracias.');
    return L.join('\n');
  }

  function pintarNota() {
    const via = val('via')[0];
    segBox.hidden = via !== 'seguro';
 nota.hidden = !via;
    nota.innerHTML = !via ? '' : via === 'seguro'
      ? '<b>Con seguro:</b> sesiones de unos 30 minutos, con la autorización de tu compañía. Escríbenos antes de autorizarla y te damos hueco.'
      : '<b>Por tu cuenta:</b> la primera valoración es gratis. Después, 45&nbsp;€ la sesión de unos 45 minutos.';
  }

  let editado = false, escrito = '', tecleo = null;
  function ajustar() { if (!CSS.supports('field-sizing', 'content')) { msg.style.height = 'auto'; msg.style.height = msg.scrollHeight + 4 + 'px'; } }
  // todos los enlaces de WhatsApp de la página llevan el mismo texto (U20)
  function enlazarCon(t) { const h = `https://wa.me/${TEL}?text=${encodeURIComponent(t)}`; enviar.href = h; $$('[data-wa-simple]').forEach(a => { a.href = h; }); }
  function enlazar() { enlazarCon(msg.value); }
  function refrescar(animar) {
    pintarNota();
    const nuevo = texto(), viejo = escrito;
    escrito = nuevo;
    if (editado) return;
    clearInterval(tecleo);
    if (animar && !reducido && nuevo.startsWith(viejo.slice(0, 20))) {
      // se escribe solo lo que cambia
      let k = 0; while (k < viejo.length && viejo[k] === nuevo[k]) k++;
      msg.value = nuevo.slice(0, k); ajustar();
      tecleo = setInterval(() => { k = Math.min(nuevo.length, k + 2); msg.value = nuevo.slice(0, k); ajustar(); if (k >= nuevo.length) clearInterval(tecleo); }, 16);
    } else { msg.value = nuevo; ajustar(); }
    enlazarCon(nuevo); resumen();
  }
  msg.addEventListener('input', () => { clearInterval(tecleo); editado = msg.value !== escrito; rehacer.hidden = !editado; enlazar(); ajustar(); });
  rehacer.addEventListener('click', () => { editado = false; rehacer.hidden = true; msg.value = escrito; ajustar(); enlazar(); msg.focus(); });
  form.addEventListener('change', () => refrescar(true));
  $('#c-nombre').addEventListener('input', () => refrescar(false));

  let relojCopia;
  copiar.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(msg.value); } catch { msg.select(); document.execCommand('copy'); }
    copiar.classList.add('hecho'); copiar.setAttribute('aria-label', 'Mensaje copiado'); copiar.title = 'Copiado';
    clearTimeout(relojCopia);
    relojCopia = setTimeout(() => { copiar.classList.remove('hecho'); copiar.setAttribute('aria-label', 'Copiar el mensaje'); copiar.title = 'Copiar'; }, 1800);
  });

  // la zona de la portada entra en el formulario; si cambias de zona arriba sin haber tocado el formulario, se sustituye
  let dePortada = null, formTocado = false;
  ['change', 'input'].forEach(t => form.addEventListener(t, () => { formTocado = true; }));
  // la mini figura del formulario enciende todas las zonas marcadas
  function mini() {
    const marcadas = val('zona').map(porId).filter(z => z.vista);
    const sug = !marcadas.length && actual && porId(actual).vista ? porId(actual) : null;
    const luz = (z, a) => `radial-gradient(ellipse ${z.r * 1.1}% ${z.r * .55 * z.e}% at ${z.x}% ${z.y}%, rgb(214 30 38 / ${a}), rgb(222 52 52 / ${a * .55}) 45%, transparent)`;
    $$('[data-mini] .mini-fig').forEach(f => {
      const zs = marcadas.filter(z => z.vista === f.dataset.vista).map(z => luz(z, .92));
      if (sug && sug.vista === f.dataset.vista) zs.push(luz(sug, .3));
      $('.mini-luz', f).style.setProperty('--luces', zs.length ? zs.join(',') : 'none');
    });
  }
  form.addEventListener('change', mini);

  function marcarEnFormulario(id, animar, desdeBoton) {
    const c = $(`[name="zona"][value="${id}"]`, form);
    if (!c || !desdeBoton) return;
    if (dePortada && dePortada !== id && !formTocado) { const p = $(`[name="zona"][value="${dePortada}"]`, form); if (p) p.checked = false; }
    dePortada = id;
    if (!c.checked) c.checked = true;
    refrescar(animar); mini();
  }

  formListo = true;
  // los botones de «Por tu cuenta» / «Con tu seguro» bajan al formulario con esa forma marcada (lo elige el cliente)
  $$('[data-via]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const r = $(`[name="via"][value="${a.dataset.via}"]`, form); if (r && !r.checked) { r.checked = true; refrescar(true); }
    $('#cita').scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'start' });
  }));
  refrescar(false); mini();

  // móvil: mientras rellenas el formulario y el mensaje no se ve, un acceso fijo a él
  const ir = $('[data-ir-mensaje]');
  function resumen() {
    const n = val('zona').length + (val('via').length ? 1 : 0) + val('dia').length + val('franja').length + ($('#c-nombre').value.trim() ? 1 : 0);
    $('[data-ir-texto]').textContent = n ? `Tu mensaje · ${n} ${n === 1 ? 'dato' : 'datos'}` : 'Tu mensaje';
  }
  resumen();
  let enForm = false, verMsg = false;
  const pintarIr = () => { ir.hidden = !(enForm && !verMsg); };
  new IntersectionObserver(([e]) => { enForm = e.isIntersecting; pintarIr(); }, { rootMargin: '0px 0px -30% 0px' }).observe(form);
  new IntersectionObserver(([e]) => { verMsg = e.isIntersecting; pintarIr(); }, { threshold: .15 }).observe($('[data-mensaje-caja]'));
  ir.addEventListener('click', e => { e.preventDefault(); $('[data-mensaje-caja]').scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'start' }); });

  /* abierto ahora (lunes a viernes, 9:00–21:00, hora de Madrid) */
  {
    const ahora = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Madrid' }));
    const dia = ahora.getDay(), min = ahora.getHours() * 60 + ahora.getMinutes(), lab = dia >= 1 && dia <= 5;
    const hoyFest = FESTIVOS.has(clave(ahora));
    const laborable = x => x.getDay() % 6 && !FESTIVOS.has(clave(x));
    const abierto = laborable(ahora) && min >= 540 && min < 1260;
    let t;
    if (abierto) t = 'Abierto · hasta las 21:00';
    else if (laborable(ahora) && min < 540) t = 'Cerrado · abre hoy a las 9:00';
    else {
      const p = new Date(ahora); let n = 0;
      do { p.setDate(p.getDate() + 1); n++; } while (!laborable(p) && n < 15);
      const cuando = n === 1 ? 'mañana' : `el ${DIAS[p.getDay()]}${n > 6 ? ' ' + p.getDate() : ''}`;
      t = `Cerrado · abre ${cuando} a las 9:00`;
    }
    $$('[data-estado]').forEach(est => { est.classList.toggle('abierto', abierto); $('[data-estado-texto]', est).textContent = t; });
  }

  // cinta de aseguradoras: repite el juego hasta cubrir el ancho + uno más, y desplaza exactamente un juego (sin salto ni huecos)
  const aseg = $('[data-aseg]');
  if (aseg) {
    const pista = $('.aseg-pista', aseg), juego = $('.aseg-juego', pista);
    const montar = () => {
      $$('.aseg-juego[aria-hidden]', pista).forEach(n => n.remove());
      const paso = juego.getBoundingClientRect().width; if (!paso) return;
      const copias = Math.ceil(aseg.clientWidth / paso) + 1;
      for (let i = 0; i < copias; i++) { const c = juego.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.removeAttribute('aria-label'); $$('img', c).forEach(im => { im.alt = ''; im.loading = 'eager'; }); pista.append(c); }
      aseg.style.setProperty('--paso', paso + 'px');
      aseg.style.setProperty('--dur', (paso / 45).toFixed(1) + 's');
      aseg.classList.add('en-marcha');
    };
    $$('img', juego).forEach(im => { im.loading = 'eager'; });
    let t, ancho = innerWidth; const rehacer = () => { if (innerWidth === ancho) return; ancho = innerWidth; clearTimeout(t); t = setTimeout(montar, 120); };
    Promise.all($$('img', juego).map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; }))).then(montar);
    addEventListener('resize', rehacer);
  }
  const anio = $('[data-anio]'); if (anio) anio.textContent = new Date().getFullYear();
})();
