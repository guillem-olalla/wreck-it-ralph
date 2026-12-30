// El motor se comporta como una persona, y un guion es datos: no puede hacer nada que no sea usar la aplicación.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { ejecutar, validarGuion } from '../sistema/motor/guion.mjs';
import { ESPERA_MAX, hoyMas, lanzarNavegador, rellenar, Sesion } from '../sistema/motor/navegador.mjs';
import { analizar, SelectorMalo } from '../sistema/motor/selector.mjs';
import { Tope } from '../sistema/motor/limites.mjs';
import { controles, dado } from '../referencias/azar.mjs';
import { pagina } from './ayuda.mjs';

let navegador; before(async () => { navegador = await lanzarNavegador(); }); after(() => navegador.close());
const tope = () => new Tope({ acciones: 100, ms: 60000 });
const correr = async (html, pasos, rutas) => { const p = await pagina(html, rutas); try { return await ejecutar({ navegador, url: p.url, guion: { pasos }, tope: tope() }); } finally { await p.cerrar(); } };

test('los controles se nombran con lo que enseña la pantalla', () => {
  assert.deepEqual(analizar('button "Borrar" #2 << listitem ~ "a << b"').map((x) => [x.papel, x.nombre, x.puesto, x.contiene]), [['button', 'Borrar', 2, false], ['listitem', 'a << b', undefined, true]]);
  for (const x of ['', 'Button "x"', 'button "x', 'texto', 'button; ls']) assert.throws(() => analizar(x), SelectorMalo, x);
});
test('un guion sin comprobaciones, larguísimo o con pasos inventados no vale', () => {
  assert.equal(validarGuion({ pasos: [{ a: 'recargar' }, { c: 'sin_errores' }] }), null);
  for (const g of [null, {}, { pasos: [] }, { pasos: [{ a: 'recargar' }] }, { pasos: Array(41).fill({ c: 'sin_errores' }) }, { pasos: [{ a: 'evaluar' }, { c: 'sin_errores' }] }, { pasos: [{ c: 'constructor' }] }, { pasos: [{ a: '__proto__' }, { c: 'sin_errores' }] }]) assert.ok(validarGuion(g), JSON.stringify(g)?.slice(0, 80));
});
test('esperar y plazo llegan a 60 segundos, y lo que pasa de ahí se dice y no se hace', async () => {
  const mira = { c: 'sin_errores' }; for (const p of [{ a: 'esperar', ms: ESPERA_MAX }, { ...mira, plazo: ESPERA_MAX }]) assert.equal(validarGuion({ pasos: [p, mira] }), null, JSON.stringify(p));
  for (const [p, que] of [[{ a: 'esperar', ms: ESPERA_MAX + 1 }, 'esperar'], [{ ...mira, plazo: 90000 }, 'plazo'], [{ a: 'esperar', ms: 'mucho' }, 'esperar']]) assert.match(validarGuion({ pasos: [p, mira] }), new RegExp(`paso 1: «${que}» admite hasta 60000 ms \\(60 segundos\\)`));
  const p = await pagina('<p>x</p>'), gasto = tope(), s = await new Sesion({ navegador, url: p.url, tope: gasto }).abrir();
  try {
    await s.hacer({ a: 'ir', url: '/' }); const van = gasto.gastadas, desde = Date.now();
    await assert.rejects(s.hacer({ a: 'esperar', ms: 61000 }), /«esperar» admite hasta/); await assert.rejects(s.comprobar({ c: 'texto', hay: 'no está', plazo: 61000 }), /«plazo» admite hasta/);
    assert.equal(gasto.gastadas, van, 'lo que no se hace no gasta'); assert.ok(Date.now() - desde < 5000);
  } finally { await s.cerrar(); await p.cerrar(); }
});
test('una espera de más de 15 segundos dura lo que dice', { timeout: 60000 }, async () => {
  const p = await pagina('<p id="x">no</p><script>setTimeout(()=>{x.textContent="ya"},16000)</script>'), s = await new Sesion({ navegador, url: p.url, tope: tope() }).abrir();
  try { await s.hacer({ a: 'ir', url: '/' }); const desde = Date.now(); const [, m] = await Promise.all([s.hacer({ a: 'esperar', ms: 15500 }).then(() => assert.ok(Date.now() - desde >= 15400)), s.comprobar({ c: 'texto', hay: 'ya', plazo: 25000 })]); assert.equal(m, null); } finally { await s.cerrar(); await p.cerrar(); }
});
test('los atajos de texto', () => { assert.equal(rellenar('{{x*3}}-{{ñ*2}}'), 'xxx-ññ'); assert.equal(rellenar('{{hoy+1}}'), hoyMas(1)); assert.equal(rellenar('{{x*99999}}').length, 20000); });

test('pasa, falla e imposible, y dice en qué paso', async () => {
  const h = '<button onclick="this.textContent=\'Hecho\'">Ir</button>';
  const [a, b, c, d] = await Promise.all([correr(h, [{ a: 'pulsar', en: 'button "Ir"' }, { c: 'visible', en: 'button "Hecho"' }]), correr(h, [{ c: 'visible', en: 'button "Hecho"', plazo: 200 }]), correr(h, [{ a: 'pulsar', en: 'button "No"' }, { c: 'sin_errores' }]), correr(h + h, [{ a: 'pulsar', en: 'button "Ir"' }, { c: 'sin_errores' }])]);
  assert.deepEqual([a.resultado, b.resultado, b.paso, c.resultado, c.paso], ['pasa', 'falla', 1, 'imposible', 1]); assert.match(d.motivo, /hay 2 controles/);
});
test('no pulsa lo que una persona no podría: tapado, apagado o fuera de una pantalla que no se desplaza', async () => {
  const r = await Promise.all([correr('<button>Ir</button><div style="position:fixed;inset:0;background:#fff">Capa</div>', [{ a: 'pulsar', en: 'button "Ir"' }, { c: 'sin_errores' }]), correr('<button disabled>Ir</button>', [{ a: 'pulsar', en: 'button "Ir"' }, { c: 'sin_errores' }]),
    correr('<style>html{overflow-x:hidden}</style><button style="margin-left:1500px">Ir</button>', [{ a: 'pulsar', en: 'button "Ir"' }, { c: 'sin_errores' }]), correr('<div style="height:3000px"></div><button>Ir</button>', [{ a: 'pulsar', en: 'button "Ir"' }, { c: 'sin_errores' }])]);
  assert.match(r[0].motivo, /tapa/); assert.match(r[1].motivo, /desactivado/); assert.match(r[2].motivo, /fuera/); assert.equal(r[3].resultado, 'pasa', 'abajo sí se llega');
});
test('la red cortada, con error y lenta, y vuelta a la normalidad', async () => {
  const h = '<button onclick="fetch(\'/api/x\').then(r=>o.textContent=r.status).catch(()=>o.textContent=\'cortada\')">Pedir</button><p id="o"></p>', P = { a: 'pulsar', en: 'button "Pedir"' }, api = { '/api/x': (_, res) => { res.writeHead(204); res.end(); } };
  const r = await correr(h, [{ a: 'red', modo: 'error', ruta: '/api' }, P, { c: 'texto', hay: '500' }, { a: 'red', modo: 'cortada', ruta: '/api' }, P, { c: 'texto', hay: 'cortada' }, { a: 'red', modo: 'lenta', ms: 1200 }, P, { c: 'texto', hay: '204' }, { a: 'red', modo: 'normal' }, P, { c: 'tarda_menos', ms: 1000 }], api);
  assert.equal(r.resultado, 'pasa', JSON.stringify(r).slice(0, 300));
  assert.equal((await correr(h, [{ a: 'red', modo: 'lenta', ms: 1200 }, P, { c: 'tarda_menos', ms: 1000 }], api)).resultado, 'falla');
});
// La carrera de la trampa T04, a propósito: la respuesta ya ha llegado entera y la página tarda 70 ms en pintarla. Quien mire
// en ese hueco no ve peticiones y ve la página quieta desde el clic. Se repite porque el hueco no cae siempre igual.
test('una acción lenta no se mide como rápida si se mira entre la respuesta y lo que pinta', { timeout: 60000 }, async () => {
  const p = await pagina('<button onclick="fetch(\'/api/x\').then(r=>r.text()).then(t=>setTimeout(()=>{o.textContent=t},70))">Pedir</button><p id="o"></p>', { '/api/x': (_, res) => { setTimeout(() => res.end('ya'), 1200); } });
  const una = async () => { const s = await new Sesion({ navegador, url: p.url, tope: tope() }).abrir(); try { await s.hacer({ a: 'ir', url: '/' }); return (await s.hacer({ a: 'pulsar', en: 'button "Pedir"' })).ms; } finally { await s.cerrar(); } };
  try { const ms = []; for (let i = 0; i < 4; i++) ms.push(...await Promise.all([una(), una(), una()])); assert.ok(ms.every((x) => x >= 1200), `la respuesta tarda 1200 ms y dice ${ms.join(', ')}`); } finally { await p.cerrar(); }
});
test('una petición que no cambia nada de la pantalla no alarga lo que se dice que ha tardado', async () => {
  const p = await pagina('<button onclick="o.textContent=\'ya\';fetch(\'/api/x\')">Ir</button><p id="o"></p>', { '/api/x': (_, res) => { setTimeout(() => res.end('ya'), 1200); } }), s = await new Sesion({ navegador, url: p.url, tope: tope() }).abrir();
  try { await s.hacer({ a: 'ir', url: '/' }); const { ms } = await s.hacer({ a: 'pulsar', en: 'button "Ir"' }); assert.ok(ms < 1000, `ha pintado al momento y dice ${ms}`); } finally { await s.cerrar(); await p.cerrar(); }
});
// La respuesta empieza enseguida y su cuerpo tarda 2,5 segundos en llegar entero: hasta entonces no hay nada que pintar.
const aTrozos = (cabeceras, ...despues) => (_, res) => { res.writeHead(200, cabeceras); res.write('a'); for (const [ms, f] of despues) setTimeout(() => f(res), ms); };
test('una respuesta que empieza enseguida y tarda en completarse cuenta hasta que está entera y pintada', { timeout: 60000 }, async () => {
  const p = await pagina('<button onclick="fetch(\'/api/x\').then(r=>r.text()).then(t=>setTimeout(()=>{o.textContent=t},70))">Pedir</button><p id="o"></p>', { '/api/x': aTrozos({}, [2500, (res) => res.end('ya')]) });
  const una = async () => { const s = await new Sesion({ navegador, url: p.url, tope: tope() }).abrir(); try { await s.hacer({ a: 'ir', url: '/' }); const r = await s.hacer({ a: 'pulsar', en: 'button "Pedir"' }); return [r.ms, await s.pagina.locator('#o').innerText()]; } finally { await s.cerrar(); } };
  try { for (let i = 0; i < 2; i++) for (const [ms, pone] of await Promise.all([una(), una(), una()])) { assert.ok(ms >= 2500, `tarda 2500 ms y dice ${ms}`); assert.equal(pone, 'aya'); } } finally { await p.cerrar(); }
});
test('una respuesta que el servidor corta a medias no deja la página cargando para siempre', async () => {
  const p = await pagina('<button onclick="fetch(\'/api/x\').catch(()=>{})">Pedir</button><button onclick="o.textContent=\'ya\'">Otra</button><p id="o"></p>', { '/api/x': aTrozos({}, [600, (res) => res.destroy()]) }), s = await new Sesion({ navegador, url: p.url, tope: tope() }).abrir();
  try { await s.hacer({ a: 'ir', url: '/' }); await s.hacer({ a: 'pulsar', en: 'button "Pedir"' }); const r = await s.hacer({ a: 'pulsar', en: 'button "Otra"' }); assert.ok(!r.cargando && r.ms < 1000, JSON.stringify(r)); } finally { await s.cerrar(); await p.cerrar(); }
});
test('no se espera por lo que nadie lee ni por un canal de avisos que no acaba nunca', { timeout: 60000 }, async () => {
  const grande = 'x'.repeat(30e6), boton = (ruta) => `<button onclick="fetch('${ruta}').then(r=>{o.textContent=r.status})">${ruta.slice(1)}</button>`;
  const p = await pagina(`${boton('/corta')}${boton('/enorme')}${boton('/avisos')}<p id="o"></p>`, { '/corta': (_, res) => res.end('ya'), '/enorme': (_, res) => res.end(grande), '/avisos': aTrozos({ 'content-type': 'text/event-stream' }) });
  try { for (const x of ['corta', 'enorme', 'avisos']) { const s = await new Sesion({ navegador, url: p.url, tope: tope() }).abrir(); try { await s.hacer({ a: 'ir', url: '/' }); const desde = Date.now(), r = await s.hacer({ a: 'pulsar', en: `button "${x}"` }); assert.ok(!r.cargando && r.ms < 1000 && Date.now() - desde < 3500, `${x}: dice ${JSON.stringify(r)} y ha esperado ${Date.now() - desde} ms`); } finally { await s.cerrar(); } } } finally { await p.cerrar(); }
});
test('ve los errores sin capturar, los desbordes y las faltas de accesibilidad', async () => {
  const r = await Promise.all([correr('<script>setTimeout(()=>{throw new Error("pum")})</script>', [{ a: 'esperar', ms: 200 }, { c: 'sin_errores' }]), correr('<div style="width:2000px">x</div>', [{ c: 'sin_desborde' }]), correr('<main><h1>x</h1><input></main>', [{ c: 'axe', regla: 'label' }]), correr('<main><h1>x</h1><label>a<input></label></main>', [{ c: 'axe' }])]);
  assert.match(r[0].motivo, /pum/); assert.match(r[1].motivo, /se sale/); assert.match(r[2].motivo, /^label/); assert.equal(r[3].resultado, 'pasa', r[3].motivo);
});
test('una página colgada no cuelga el tester', { timeout: 60000 }, async () => {
  const p = await pagina('<button onclick="for(;;);">Colgar</button>'), s = await new Sesion({ navegador, url: p.url, tope: tope() }).abrir();
  try { await s.hacer({ a: 'ir', url: '/' }); const r = await s.hacer({ a: 'pulsar', en: 'button "Colgar"' }).catch((e) => ({ colgada: /responde|Timeout/i.test(e.message) })); assert.ok(r.colgada); assert.ok(s.sucesos.some((x) => /sin responder/.test(x.texto))); } finally { await s.cerrar(); await p.cerrar(); }
});
test('el azar es repetible con su semilla y solo toca lo que hay', () => {
  const [a, b, c] = [dado(7), dado(7), dado(8)]; const l = Array.from({ length: 20 }, () => a()); assert.deepEqual(l, Array.from({ length: 20 }, () => b())); assert.notDeepEqual(l, Array.from({ length: 20 }, () => c())); assert.ok(l.every((x) => x >= 0 && x < 1));
  assert.deepEqual(controles('- button "Ir"\n- button "Ir"\n- button "No" [disabled]\n- text: hola\n- link').map((x) => x.en), ['button "Ir" #1', 'button "Ir" #2', 'link']);
});
