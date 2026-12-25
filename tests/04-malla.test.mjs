// MALLA: los datos del plan coinciden con el Programa Curricular de Ingeniería Administrativa 2026 (versión 2) (PDF de la Facultad de Minas)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { json } from './apoyo.mjs';

const datos = () => ({
  asignaturas: json('src/data/malla/asignaturas.json').asignaturas,
  plan: json('src/data/malla/plan.json').semestres,
  ...json('src/data/malla/componentes.json'),
});
const suma = (lista, campo) => lista.reduce((s, x) => s + x[campo], 0);
const CREDITOS_SEMESTRE = [16,18,17,19,19,18,18,16,16,9];
// Copiado del PDF: agrupación → [exigidos, obligatorios, optativos]
const AGRUPACIONES = {'matematicas-probabilidad-estadistica':[31,31,0],'fisica':[4,4,0],'informatica':[6,6,0],'optativas-fundamentacion':[4,0,4],'economia-finanzas':[21,21,0],'investigacion-operaciones':[6,6,0],'administracion-gestion':[20,20,0],'mercadeo':[6,6,0],'proyectos-ingenieria':[10,10,0],'optativas-disciplinares':[19,0,19],'trabajo-grado':[6,6,0],'libre':[33,0,33]};
// Cotejados con las tablas del PDF
const REQUISITOS = {'1000004-M':[],'1000008-M':[],'3011198':[],'1000005-M':['1000004-M'],'1000003-M':['1000008-M'],'1000019-M':['1000004-M','1000008-M'],'3010651':['1000003-M','1000005-M'],'1000007-M':['1000005-M'],'3009743':['1000004-M'],'3010435':['1000003-M'],'3010425':['3011198'],'3006915':['3010651'],'3009951':['1000004-M'],'3011166':['3010435'],'3010507':['3010425'],'3009137':['3006915'],'3010518':['3010651'],'3007324':['1000003-M'],'3010500':['3010425'],'3010408':['3011198'],'3010524':['3010425'],'3010403':['3010425'],'3007325':['3007324'],'3010521':['3010507'],'3007323':['3010524','3006915'],'3010512':['3010521','3010518'],'3010410':['3010507'],'3010407':['3010408'],'3010396':['3010521','3010524'],'3010411':['3010407'],'3010439':['3010407'],'3007306':[],'3010677':[],'3007307':[],'1000006-M':['1000005-M'],'3006905':['1000007-M'],'3006906':['1000004-M'],'3006907':['1000005-M','1000003-M'],'3006935':['3010651'],'3009297':['3006915'],'3007340':['3006915'],'3006934':['1000005-M'],'1000017-M':['1000019-M','1000005-M'],'1000020-M':['1000019-M','1000007-M'],'1000018-M':['1000020-M'],'3006852':[],'3007202':[],'3007210':['3007202'],'3007287':['3010651','1000003-M'],'3007193':['1000004-M','1000003-M','3007202'],'3009953':['3009743'],'3009952':['3009953'],'3007301':['3009951'],'3007302':['3007301'],'3007182':['3009951'],'3010527':['1000007-M','3010518'],'3010525':['3010521','1000007-M','3010518'],'3010513':['3010521','3010518'],'3010689':['3010521','3010518'],'3007304':['1000003-M','3010518'],'3007305':['3010512'],'3010523':['3010521','3010518'],'3007183':['3007301'],'3007288':['3007183'],'3011283':['3007324','3010518'],'3007331':['3007324'],'3007311':['3007324'],'3007872':['3010435'],'3010415':['3007324','3010651'],'3011020':['3010435'],'3010397':['3010425','3009951','3006915'],'3010499':['3007324'],'3010423':['3010500'],'3010510':['3010500'],'3010405':['3010396','3010410'],'3010404':[],'3011067':['3011068','3011011'],'3011068':['3010411'],'3011011':[],'3007368':['3010524'],'3010519':['3010524'],'3008663':['3010524'],'3010526':['3010524'],'3010522':['3007323'],'3010517':['3007323'],'3010516':['3007323'],'3010674':['3010407'],'3010537':['3010407'],'3010668':['3010407'],'3010669':['3010407'],'3010535':['3010439']};
const CORREQUISITOS = {'3006852':['1000018-M'],'3011283':['3009137']};
const ordenado = (pares) => Object.fromEntries(pares.map(([k, v]) => [k, [...v].sort()]).sort());

test('plan: 166 créditos en 10 semestres, con las sumas del PDF', () => {
  const { plan } = datos();
  assert.deepEqual(plan.map((s) => s.creditos), CREDITOS_SEMESTRE);
  assert.equal(suma(plan, 'creditos'), 166);
});

test('plan: los créditos de cada semestre cuadran con sus materias', () => {
  const { plan, asignaturas } = datos();
  const porCodigo = new Map(asignaturas.map((a) => [a.codigo, a]));
  for (const s of plan) {
    const total = s.items.reduce((t, i) => t + (i.tipo === 'bolsa' ? i.creditos : porCodigo.get(i.codigo).creditos), 0);
    assert.equal(total, s.creditos, `semestre ${s.semestre}`);
    for (const i of s.items) if (i.tipo === 'asignatura') assert.equal(porCodigo.get(i.codigo).semestre, s.semestre, i.codigo);
  }
});

test('componentes: 45 fundamentación, 88 disciplinar y 33 libre elección', () => {
  const { componentes, agrupaciones } = datos();
  assert.deepEqual(componentes.map((c) => c.id), ['fundamentacion', 'disciplinar', 'libre']);
  assert.deepEqual(Object.fromEntries(agrupaciones.map((a) => [a.id, [a.exigidos, a.obligatorios, a.optativos]])), AGRUPACIONES);
  assert.deepEqual(componentes.map((c) => suma(agrupaciones.filter((a) => a.componente === c.id), 'exigidos')), [45,88,33]);
});

test('asignaturas: códigos únicos, agrupación válida y obligatorias que suman lo exigido', () => {
  const { asignaturas, agrupaciones } = datos();
  assert.equal(new Set(asignaturas.map((a) => a.codigo)).size, asignaturas.length);
  for (const a of asignaturas) {
    assert.match(a.codigo, /^\d{7}(-M)?$/);
    assert.ok(a.nombre.length > 4 && a.creditos > 0, a.codigo);
    assert.ok(agrupaciones.some((g) => g.id === a.agrupacion), `${a.codigo}: ${a.agrupacion}`);
  }
  for (const g of agrupaciones) assert.equal(suma(asignaturas.filter((a) => a.obligatoria && a.agrupacion === g.id), 'creditos'), g.obligatorios, g.id);
});

test('prerrequisitos y correquisitos: iguales al PDF, uno por uno', () => {
  const { asignaturas } = datos();
  assert.deepEqual(ordenado(asignaturas.map((a) => [a.codigo, a.prerrequisitos])), ordenado(Object.entries(REQUISITOS)));
  assert.deepEqual(ordenado(asignaturas.filter((a) => a.correquisitos).map((a) => [a.codigo, a.correquisitos])), ordenado(Object.entries(CORREQUISITOS)));
});

test('prerrequisitos: sin ciclos y siempre de un semestre anterior', () => {
  const { asignaturas } = datos();
  const porCodigo = new Map(asignaturas.map((a) => [a.codigo, a]));
  for (const a of asignaturas.filter((x) => x.semestre && x.obligatoria)) for (const p of a.prerrequisitos) assert.ok(porCodigo.get(p).semestre < a.semestre, `${p} → ${a.codigo}`);
  const visitar = (codigo, camino) => { assert.ok(!camino.includes(codigo), `ciclo ${camino} ${codigo}`); porCodigo.get(codigo).prerrequisitos.forEach((p) => visitar(p, [...camino, codigo])); };
  asignaturas.forEach((a) => visitar(a.codigo, []));
});

test('requisitos de avance: los porcentajes del PDF', () => {
  const avance = Object.fromEntries(datos().asignaturas.filter((a) => a.requisitosAvance).map((a) => [a.codigo, a.requisitosAvance.map((r) => `${r.porcentaje} ${r.componente}`).sort()]));
  const grado = ['100 fundamentacion', '80 disciplinar'].sort(), integrador = ['100 fundamentacion', '70 disciplinar'];
  assert.deepEqual(avance, { '3010408': ['40 fundamentacion'], '3010407': ['20 disciplinar'], '3010439': integrador, '3010411': integrador,
    '3007306': grado, '3010677': grado, '3007307': grado, '3010404': ['100 fundamentacion'], '3011011': ['100 fundamentacion'] });
});

test('trabajo de grado: también se cumple con práctica o posgrado', () => {
  for (const codigo of ['3007306','3010677','3007307']) assert.equal(datos().asignaturas.find((a) => a.codigo === codigo)?.agrupacion, 'trabajo-grado', codigo);
});
