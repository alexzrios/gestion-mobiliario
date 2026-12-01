// ============================================================================
// EXPORTADOR OFICIAL SENA — FORMATO PROYECTO FORMATIVO GFPI-F-212 V01 (.xls)
// Genera el archivo Excel (.xls en formato MHTML nativo de Excel) aplicando
// EXCLUSIVAMENTE a la descarga los estilos exactos del formato oficial GFPI-F-212 V01:
//   - Encabezado institucional con Logo SENA embebido (B1:L2), Código GFPI-F-212, Versión 01
//   - Franjas negras #000000 (Calibri 14pt Bold Blanco) y secciones gris carbón #404040 (Calibri 12pt/9pt Bold Blanco)
//   - Estructura completa de Secciones 1 a 5 (1.1–1.9.3, 2.1–2.7, 3.1–3.4, 4.1–4.5.4.1, 5)
//   - Fórmulas vivas de Excel (x:fmla) en totales de herramientas, equipos, materiales y rubros presupuestales
// NO modifica ni afecta los estilos de visualización ni edición web.
// ============================================================================

import { SENA_LOGO_GFPI135_BASE64 } from '../data/sena-logo-gfpi135.js?v=2.0';
import { RAPS_TECNICOS, RAPS_TRANSVERSALES } from '../data/normas-raps.js?v=2.0';
import { CURRICULO_MOBILIARIO } from '../data/curriculo-mobiliario.js?v=2.0';

function esc(str) {
  if (str === undefined || str === null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function toAsciiHtmlEntities(str) {
  return String(str).replace(/[\u0080-\uFFFF]/g, ch => `&#${ch.charCodeAt(0)};`);
}

function wrapBase64(b64, lineLen = 76) {
  const chunks = [];
  for (let i = 0; i < b64.length; i += lineLen) {
    chunks.push(b64.slice(i, i + lineLen));
  }
  return chunks.join('\r\n');
}

function formatCOP(val) {
  const num = Number(val) || 0;
  return '$ ' + num.toLocaleString('es-CO');
}

function getDefaultUnspsc(category, idx) {
  const catalog = {
    herramientas: ['27111900', '27111801', '27112104', '27112708', '23151805', '27112800'],
    equipos: ['23231002', '23231005', '23231008', '23231004', '23151802', '43211507'],
    materiales: ['11121604', '11121602', '31162403', '13111001', '11162100', '31211506']
  };
  const list = catalog[category] || catalog.materiales;
  return list[idx % list.length];
}

function computeRapCounts() {
  const especificos = Object.keys(RAPS_TECNICOS).length; // 21
  const transKeys = Object.keys(RAPS_TRANSVERSALES);
  // En SENA: Inducción (240201530) y SST/Ambiental (220601501) son transversales; el resto son claves
  const transversales = transKeys.filter(k => {
    const cod = String(RAPS_TRANSVERSALES[k].norma_codigo || '');
    return cod === '240201530' || cod === '220601501';
  }).length;
  const claves = Math.max(0, transKeys.length - transversales);
  const total = especificos + claves + transversales;
  return { total, especificos, claves, transversales };
}

function buildPhaseResourceSummary(pf) {
  const plan = Array.isArray(pf.planeacion_proyecto) ? pf.planeacion_proyecto : [];
  const phases = [
    {
      key: 'PLANEAR',
      label: 'FASE 1 (PLANEAR): Diagnóstico ergonómico, modelado CAD 3D, renderizado y paquetes técnicos con optimización nesting.',
      equipos: 'Estaciones CAD/CAM 3D, software SolidWorks/SketchUp/OptiCut, flexómetros y plantillas ergonómicas',
      cantEquipos: 30,
      consumibles: 'Papelería técnica, muestras de tableros MDP/MDF y madera maciza, catálogos de herrajes',
      cantConsumibles: 40,
      especialidad: 'Instructor Diseño CAD/CAM + Instructores Componente Clave',
      cantInstructores: 3,
      escenario: 'Sala de Diseño CAD/CAM y Aula Polivalente CTM'
    },
    {
      key: 'HACER',
      label: 'FASE 2 (HACER): Mecanizado convencional y enrutado CNC, estructuras en madera maciza, armado RTA y tapicería ergonómica.',
      equipos: 'Enrutador CNC 3 ejes, sierra escuadradora, canteadora, planeadora, prensas sargento y grapadoras neumáticas',
      cantEquipos: 18,
      consumibles: 'Tableros melamínicos MDP/MDF, madera maciza seca, herrajes RTA, espumas D26/D30 y telas de tapicería',
      cantConsumibles: 180,
      especialidad: 'Instructores Carpintería, CNC, Ensamble y Tapicería',
      cantInstructores: 4,
      escenario: 'Taller de Carpintería, Mecanizado CNC, Ensamble y Tapicería'
    },
    {
      key: 'VERIFICAR',
      label: 'FASE 3 (VERIFICAR): Acondicionamiento superficial, recubrimientos poliuretano en cabina presurizada y control estadístico OEE.',
      equipos: 'Cabina presurizada de pintura, pistolas HVLP, lijadoras orbitales, higrómetros y medidores de brillo/espesor',
      cantEquipos: 12,
      consumibles: 'Tintes al agua, selladores, lacas poliuretano (PU), abrasivos, solventes ecológicos y EPP químicos',
      cantConsumibles: 65,
      especialidad: 'Instructores Acabados Industriales y Control de Procesos',
      cantInstructores: 2,
      escenario: 'Cabina Presurizada de Acabados y Planta de Control de Calidad'
    },
    {
      key: 'ACTUAR',
      label: 'FASE 4 (ACTUAR): Análisis causa raíz (Ishikawa / 5 Porqués), acciones correctivas 5W2H, Poka-Yoke y sustentación final.',
      equipos: 'Equipos de cómputo para tableros Lean/OEE, calibradores pie de rey, plantillas Poka-Yoke y videobeam',
      cantEquipos: 15,
      consumibles: 'Formatos de auditoría, señalización 5S, materiales de prototipado Poka-Yoke y memorias técnicas',
      cantConsumibles: 30,
      especialidad: 'Instructor Gestión de Calidad Lean + Instructores Transversales',
      cantInstructores: 2,
      escenario: 'Planta Piloto de Mobiliario y Auditorio de Sustentación CTM'
    }
  ];

  // Distribuir exactamente las horas de la etapa lectiva (2.448 h) proporcionalmente a las fases
  const phaseHoursRaw = {};
  plan.forEach(item => {
    const f = String(item.fase || 'PLANEAR').toUpperCase();
    phaseHoursRaw[f] = (phaseHoursRaw[f] || 0) + (Number(item.horas) || 96);
  });

  return phases.map(p => ({
    ...p,
    horas: phaseHoursRaw[p.key] || 480
  }));
}

/**
 * Genera el libro Excel (.xls MHTML) exactamente con los estilos, estructura,
 * combinaciones de celdas, logo SENA y fórmulas vivas del formato oficial SENA GFPI-F-212 V01.
 */
export function generateGfpi212ExcelMHTML(pf) {
  const info = pf.info_basica || {};
  const prob = pf.problema || {};
  const obj = pf.objetivos || {};
  const alc = pf.alcance || {};
  const riesgos = Array.isArray(pf.restricciones_riesgos) ? pf.restricciones_riesgos : [];
  const prod = pf.productos_resultados || {};
  const prodFases = Array.isArray(prod.fases) ? prod.fases : [];
  const macros = Array.isArray(pf.macroproyectos) ? pf.macroproyectos : [];
  const innov = pf.innovacion_gestion || {};
  const valProd = pf.valoracion_productiva || {};
  const plan = Array.isArray(pf.planeacion_proyecto) ? pf.planeacion_proyecto : [];
  const rec = pf.recursos_estimados || {};
  const herramientas = Array.isArray(rec.herramientas) ? rec.herramientas : [];
  const equipos = Array.isArray(rec.equipos) ? rec.equipos : [];
  const materiales = Array.isArray(rec.materiales) ? rec.materiales : [];
  const talento = Array.isArray(rec.talento_humano) ? rec.talento_humano : [];
  const equipoForm = Array.isArray(pf.equipo_formulador) ? pf.equipo_formulador : [];

  const rapCounts = computeRapCounts();
  const totalInstructores = talento.reduce((acc, t) => acc + (Number(t.cantidad) || 0), 0) || 11;
  const valorHoraInstructor = 109868;
  const phaseSummary = buildPhaseResourceSummary(pf);

  // Acumulador de filas con seguimiento exacto de índice Excel (1-based)
  const rows = [];
  let rowNum = 0;
  function pushRow(cellsHtml, heightPt = null) {
    rowNum++;
    const hAttr = heightPt ? ` style="height:${heightPt}pt;mso-height-source:userset;"` : '';
    rows.push(`<tr${hAttr}><td class="margin-col"></td>${cellsHtml}</tr>`);
    return rowNum;
  }
  function pushSpacer(heightPt = 10) {
    return pushRow('<td colspan="14" class="spacer-cell"></td>', heightPt);
  }

  // =========================================================================
  // ENCABEZADO OFICIAL GFPI-F-212 V01 (Filas 1 a 8)
  // =========================================================================
  // Fila 1: B1:L2 (Logo SENA centrado) + M1:O1 (Código: GFPI-F-212)
  pushRow(`
    <td colspan="11" rowspan="2" class="logo-cell">
      <img src="logo-sena.png" width="96" height="92" alt="SENA" style="width:96px;height:92px;">
    </td>
    <td colspan="3" class="meta-cell">Código: GFPI-F-212</td>
  `, 53);

  // Fila 2: M2:O2 (Versión: 01)
  pushRow(`
    <td colspan="3" class="meta-cell">Versión: 01</td>
  `, 53);

  // Filas 3 a 7: Franjas negras #000000 (Calibri 14pt Bold Blanco) y valores blancos
  pushRow(`<td colspan="14" class="hdr-black">PROCESO</td>`, 34);
  pushRow(`<td colspan="14" class="hdr-white-bold">GESTIÓN DE FORMACIÓN PROFESIONAL INTEGRAL</td>`, 37);
  pushRow(`<td colspan="14" class="hdr-black">NOMBRE DEL FORMATO</td>`, 41);
  pushRow(`<td colspan="14" class="hdr-white-bold">FORMATO PROYECTO FORMATIVO</td>`, 38);
  pushRow(`<td colspan="14" class="hdr-black">CLASIFICACIÓN DE LA INFORMACIÓN</td>`, 40);

  // Fila 8: Clasificación (B8:F8 Pública, G8:J8 Pública Clasificada, K8:O8 Pública Reservada)
  pushRow(`
    <td colspan="5" class="clasif-cell">Pública &nbsp;&nbsp;[ X ]</td>
    <td colspan="4" class="clasif-cell">Pública Clasificada &nbsp;&nbsp;[ &nbsp; ]</td>
    <td colspan="5" class="clasif-cell">Pública Reservada &nbsp;&nbsp;[ &nbsp; ]</td>
  `, 43);

  // Fila 9: Separador
  pushSpacer(12);

  // =========================================================================
  // 1. INFORMACIÓN BÁSICA DEL PROYECTO (Filas 10 a 19)
  // =========================================================================
  pushRow(`<td colspan="14" class="sec-hdr">1. Información básica del proyecto</td>`, 22);

  // 1.1 & 1.2
  pushRow(`
    <td class="lbl-dark">1.1 Centro de Formación:</td>
    <td colspan="6" class="val-cell">${esc(info.centro || 'Centro Tecnológico del Mobiliario')}</td>
    <td colspan="2" class="lbl-dark-center">1.2 Regional:</td>
    <td colspan="5" class="val-cell">${esc(info.regional || 'ANTIOQUIA - ITAGÜÍ')}</td>
  `, 43);

  // 1.3 Nombre del proyecto
  pushRow(`
    <td class="lbl-dark">1.3 Nombre del proyecto:</td>
    <td colspan="13" class="val-cell-bold">${esc(info.nombre_proyecto || '')}</td>
  `, 42);

  // 1.4 Programa de formación
  const progTxt = `${info.programa || CURRICULO_MOBILIARIO.info.denominacion} — Código: ${info.codigo_programa || CURRICULO_MOBILIARIO.info.codigo} (Versión ${info.version_programa || '2'})`;
  pushRow(`
    <td class="lbl-dark">1.4 Programa de Formación al que da respuesta (nombre y código):</td>
    <td colspan="13" class="val-cell">${esc(progTxt)}</td>
  `, 32);

  // 1.5 Tiempo estimado de ejecución (meses)
  pushRow(`
    <td class="lbl-dark">1.5 Tiempo estimado de ejecución del proyecto (meses):</td>
    <td colspan="13" class="val-cell">21 meses etapa lectiva (7 trimestres · ${Number(CURRICULO_MOBILIARIO.info.horas_lectiva || 2448).toLocaleString('es-CO')} horas lectivas) + 6 meses etapa productiva (${Number(CURRICULO_MOBILIARIO.info.horas_practica || 672).toLocaleString('es-CO')} horas) — Total: ${Number(info.tiempo_ejecucion_horas || 3120).toLocaleString('es-CO')} horas (${info.creditos_totales || 65} créditos)</td>
  `, 32);

  // 1.6 Empresas o instituciones
  pushRow(`
    <td class="lbl-dark">1.6 Empresas o instituciones que participan en su formulación o financiación: (si Existe)</td>
    <td colspan="13" class="val-cell">Servicio Nacional de Aprendizaje SENA — Centro Tecnológico del Mobiliario (Regional Antioquia) / Empresas aliadas de la Cadena Productiva Madera y Muebles (Valle de Aburrá)</td>
  `, 46);

  // 1.7 Palabras clave
  pushRow(`
    <td class="lbl-dark">1.7 Palabras claves de búsqueda:</td>
    <td colspan="13" class="val-cell">${esc(info.palabras_clave || '')}</td>
  `, 36);

  // 1.8 y 1.9 (3 filas combinadas exactas: Filas 17, 18, 19)
  const rRapStart = rowNum + 1; // 17
  const rRapEnd = rRapStart + 2; // 19
  pushRow(`
    <td rowspan="3" class="lbl-dark">1.8 Número total de resultados de aprendizaje del programa de formación:</td>
    <td colspan="6" rowspan="3" class="val-num-big" x:num="${rapCounts.total}" x:fmla="=SUM(M${rRapStart}:M${rRapEnd})">${rapCounts.total}</td>
    <td rowspan="3" class="lbl-dark-center">1.9 Número de resultados de aprendizaje por tipo de competencia</td>
    <td colspan="3" class="lbl-dark-center">1.9.1 Número de resultados de aprendizaje específicos que se alcanzan con el proyecto:</td>
    <td colspan="3" class="val-num-center" x:num="${rapCounts.especificos}">${rapCounts.especificos}</td>
  `, 34);

  pushRow(`
    <td colspan="3" class="lbl-dark-center">1.9.2 Número de resultados de aprendizaje claves que se alcanzan con el proyecto:</td>
    <td colspan="3" class="val-num-center" x:num="${rapCounts.claves}">${rapCounts.claves}</td>
  `, 34);

  pushRow(`
    <td colspan="3" class="lbl-dark-center">1.9.3 Número de resultados de aprendizaje transversales que se alcanzan con el proyecto:</td>
    <td colspan="3" class="val-num-center" x:num="${rapCounts.transversales}">${rapCounts.transversales}</td>
  `, 35);

  pushSpacer(12);

  // =========================================================================
  // 2. ESTRUCTURA DEL PROYECTO
  // =========================================================================
  pushRow(`<td colspan="14" class="sec-hdr">2. Estructura del Proyecto</td>`, 22);

  // 2.1 Planteamiento del problema
  pushRow(`<td colspan="14" class="sub-hdr-left">2.1 Planteamiento del problema o necesidad que se pretende solucionar</td>`, 22);
  const probParts = [
    prob.descripcion ? esc(prob.descripcion) : '',
    prob.pregunta_investigacion ? `<strong>Pregunta problematizadora:</strong> ${esc(prob.pregunta_investigacion)}` : '',
    Array.isArray(prob.causas) && prob.causas.length ? `<strong>Causas principales:</strong> ${prob.causas.map(c => esc(c)).join(' | ')}` : '',
    Array.isArray(prob.consecuencias) && prob.consecuencias.length ? `<strong>Consecuencias:</strong> ${prob.consecuencias.map(c => esc(c)).join(' | ')}` : ''
  ].filter(Boolean).join('<br><br>');
  pushRow(`<td colspan="14" class="val-cell">${probParts}</td>`, 115);

  // 2.2 Justificación
  pushRow(`<td colspan="14" class="sub-hdr-left">2.2 Justificación</td>`, 22);
  pushRow(`<td colspan="14" class="val-cell">${esc(pf.justificacion || '')}</td>`, 85);

  // 2.3 Objetivo General
  pushRow(`<td colspan="14" class="sub-hdr-left">2.3. Objetivo General:</td>`, 22);
  pushRow(`<td colspan="14" class="val-cell">${esc(obj.general || '')}</td>`, 55);

  // 2.4 Objetivos específicos
  pushRow(`<td colspan="14" class="sub-hdr-left">2.4 Objetivos específicos:</td>`, 22);
  const objsEsp = Array.isArray(obj.especificos) && obj.especificos.length > 0
    ? obj.especificos
    : ['Ejecutar el proyecto formativo de mobiliario conforme al diseño curricular vigente.'];
  objsEsp.forEach((oe, idx) => {
    pushRow(`<td colspan="14" class="val-cell">${idx + 1}. ${esc(oe)}</td>`, 32);
  });

  // 2.5 Alcance
  pushRow(`<td colspan="14" class="sub-hdr-left">2.5 Alcance:</td>`, 22);

  // 2.5.1 Beneficiarios
  const benefTxt = `<strong>Beneficiarios directos:</strong> ${esc(alc.beneficiarios_directos || '')}<br><strong>Beneficiarios indirectos:</strong> ${esc(alc.beneficiarios_indirectos || '')}`;
  pushRow(`
    <td class="lbl-dark">2.5.1 Beneficiarios del proyecto</td>
    <td colspan="13" class="val-cell">${benefTxt}</td>
  `, 75);

  // 2.5.2 Impacto (4 filas combinadas en Col B)
  pushRow(`
    <td rowspan="4" class="lbl-dark">2.5.2 Impacto</td>
    <td class="lbl-dark">Social:</td>
    <td colspan="12" class="val-cell">${esc(alc.impacto_social || '')}</td>
  `, 46);
  pushRow(`
    <td class="lbl-dark">Económico:</td>
    <td colspan="12" class="val-cell">${esc(alc.impacto_economico || '')}</td>
  `, 46);
  pushRow(`
    <td class="lbl-dark">Ambiental:</td>
    <td colspan="12" class="val-cell">${esc(alc.impacto_ambiental || '')}</td>
  `, 58);
  pushRow(`
    <td class="lbl-dark">Tecnológico:</td>
    <td colspan="12" class="val-cell">${esc(alc.impacto_tecnologico || '')}</td>
  `, 46);

  // 2.5.3 Restricciones o riesgos asociados y alternativas de solución
  pushRow(`<td colspan="14" class="sub-hdr-left">2.5.3 Restricciones o riesgos asociados y alternativas de solución:</td>`, 22);
  const riesgosTxt = riesgos.map((r, i) => `${i + 1}. ${esc(r.nombre)}: ${esc(r.descripcion)}`).join('<br>');
  const altsTxt = riesgos.map((r, i) => `${i + 1}. ${esc(r.alternativa_solucion)}`).join('<br>');
  pushRow(`<td colspan="14" class="val-cell"><strong>Restricciones o riesgos asociados:</strong><br>${riesgosTxt}</td>`, 75);
  pushRow(`<td colspan="14" class="val-cell"><strong>Alternativas de solución:</strong><br>${altsTxt}</td>`, 75);

  // 2.5.4 Productos o resultados del proyecto
  pushRow(`<td colspan="14" class="sub-hdr-left">2.5.4. Productos o resultados del proyecto:</td>`, 22);
  if (prod.descripcion_general) {
    pushRow(`<td colspan="14" class="val-cell">${esc(prod.descripcion_general)}</td>`, 30);
  }
  prodFases.forEach(f => {
    pushRow(`<td colspan="14" class="val-cell"><strong>${esc(f.fase)}:</strong> ${esc(f.producto)} <em>(Verificación: ${esc(f.evaluacion)})</em></td>`, 46);
  });
  macros.forEach(mp => {
    const ents = Array.isArray(mp.entregables) ? mp.entregables.join(' | ') : '';
    pushRow(`<td colspan="14" class="val-cell"><strong>${esc(mp.nombre)}</strong> (${esc(mp.subtitulo)}): ${esc(ents)}</td>`, 48);
  });

  // 2.6 Innovación/Gestión Tecnológica
  pushRow(`<td colspan="14" class="sub-hdr-left">2.6 Innovación/Gestión Tecnológica</td>`, 22);
  const innovItems = Object.values(innov);
  innovItems.forEach(item => {
    pushRow(`
      <td colspan="7" class="val-cell"><strong>${esc(item.pregunta || '')}</strong></td>
      <td colspan="5" class="val-cell">${esc(item.criterio || '')}</td>
      <td colspan="2" class="val-num-center">${esc(item.respuesta || 'SI')}</td>
    `, 30);
  });

  // 2.7 Valoración Productiva
  pushRow(`<td colspan="14" class="sub-hdr-left">2.7 Valoración Productiva</td>`, 22);
  const valItems = Object.values(valProd);
  valItems.forEach(item => {
    pushRow(`
      <td colspan="7" class="val-cell"><strong>${esc(item.pregunta || '')}</strong></td>
      <td colspan="5" class="val-cell">${esc(item.criterio || '')}</td>
      <td colspan="2" class="val-num-center">${esc(item.respuesta || 'SI')}</td>
    `, 30);
  });

  pushSpacer(12);

  // =========================================================================
  // 3. PLANEACIÓN DEL PROYECTO (21 Guías — 4 Fases PHVA)
  // =========================================================================
  pushRow(`<td colspan="14" class="sec-hdr">3. Planeación del proyecto</td>`, 24);

  // Encabezado 2 filas exacto GFPI-F-212
  pushRow(`
    <td rowspan="2" class="tbl-hdr">3.1 Fases del proyecto</td>
    <td colspan="3" class="tbl-hdr">3.2 Actividades del proyecto:</td>
    <td colspan="5" class="tbl-hdr">3.3. Resultados de aprendizaje del componente específico (a partir del programa de formación)</td>
    <td colspan="5" class="tbl-hdr">3.4. Resultados de aprendizaje del componente básico (Clave o Transversal)</td>
  `, 46);

  pushRow(`
    <td colspan="2" class="tbl-hdr">Actividad</td>
    <td class="tbl-hdr">Duración<br>(horas)</td>
    <td class="tbl-hdr">Competencia</td>
    <td colspan="3" class="tbl-hdr">Denominación</td>
    <td class="tbl-hdr">Duración<br>(horas)</td>
    <td class="tbl-hdr">Competencia</td>
    <td colspan="3" class="tbl-hdr">Denominación</td>
    <td class="tbl-hdr">Duración<br>(horas)</td>
  `, 40);

  // Contar filas por fase para aplicar rowspan limpio en 3.1 Fases del proyecto
  const phaseCounts = {};
  plan.forEach(item => {
    const f = item.fase || 'PLANEAR';
    phaseCounts[f] = (phaseCounts[f] || 0) + 1;
  });
  const renderedPhases = new Set();

  plan.forEach(item => {
    const fase = item.fase || 'PLANEAR';
    const isFirst = !renderedPhases.has(fase);
    if (isFirst) renderedPhases.add(fase);
    const rs = isFirst ? phaseCounts[fase] : 0;

    const acts = Array.isArray(item.actividades) && item.actividades.length > 0
      ? item.actividades
      : [item.actividad_proyecto || ''];
    const actsText = `<strong>[${esc(item.guia_id || '')} · Trim. ${esc(item.trimestre || '')}]</strong><br>` +
      acts.map((a, i) => `${i + 1}. ${esc(a)}`).join('<br>');

    const hTec = Number(item.horas) || 96;
    const hTrans = 48;
    const hActTotal = hTec + hTrans;

    pushRow(`
      ${isFirst ? `<td rowspan="${rs}" class="phase-cell">${esc(fase)}</td>` : ''}
      <td colspan="2" class="val-cell-sm">${actsText}</td>
      <td class="val-num-sm" x:num="${hActTotal}">${hActTotal}</td>
      <td class="val-cell-sm">${esc(item.competencia_tecnica || '')}</td>
      <td colspan="3" class="val-cell-sm">${esc(item.rap_tecnico || '')}</td>
      <td class="val-num-sm" x:num="${hTec}">${hTec}</td>
      <td class="val-cell-sm">${esc(item.competencia_transversal || '')}</td>
      <td colspan="3" class="val-cell-sm">${esc(item.rap_transversal || '')}</td>
      <td class="val-num-sm" x:num="${hTrans}">${hTrans}</td>
    `, 68);
  });

  pushSpacer(12);

  // =========================================================================
  // 4. RECURSOS ESTIMADOS
  // =========================================================================
  pushRow(`<td colspan="14" class="sec-hdr">4-. Recursos estimados</td>`, 24);

  // 4.1 & 4.2
  pushRow(`
    <td class="lbl-dark">4.1 No. Instructores requeridos</td>
    <td colspan="8" class="val-num-center" x:num="${totalInstructores}">${totalInstructores}</td>
    <td colspan="2" class="lbl-dark-center">4.2 No. Aprendices sugeridos para participar en el proyecto</td>
    <td colspan="3" class="val-num-center" x:num="30">30</td>
  `, 37);

  // 4.3 Descripción del ambiente de aprendizaje requerido
  pushRow(`<td colspan="14" class="sub-hdr-left">4.3 Descripción del ambiente de aprendizaje requerido</td>`, 24);
  pushRow(`<td colspan="14" class="val-cell">Talleres especializados del Centro Tecnológico del Mobiliario (CTM): (1) Sala de Diseño Digital CAD/CAM y Renderizado con 30 estaciones de trabajo; (2) Taller de Maquinado Convencional y Centro de Control Numérico (Enrutador CNC 3 ejes, escuadradora, canteadora, planeadora); (3) Planta de Armado de Madera Maciza y Mobiliario Modular RTA; (4) Taller de Tapicería Ergonómica y Confort; (5) Cabina Presurizada de Acabados y Recubrimientos Industriales con extracción controlada; y (6) Laboratorio de Metrología, Control de Calidad y Lean Manufacturing.</td>`, 70);

  pushSpacer(8);

  // 4.4 Recursos estimados por actividad de proyecto
  pushRow(`<td colspan="14" class="sec-hdr">4.4. Recursos estimados por actividad de proyecto</td>`, 22);
  pushRow(`
    <td rowspan="2" class="tbl-hdr">Actividades del proyecto</td>
    <td rowspan="2" class="tbl-hdr">Duración (horas)</td>
    <td colspan="6" class="tbl-hdr">Materiales de formación devolutivos: (Equipos/Herramientas)</td>
    <td colspan="2" class="tbl-hdr">Materiales de formación (consumibles)</td>
    <td colspan="3" class="tbl-hdr">Talento Humano (Instructores)</td>
    <td class="tbl-hdr">Ambientes de aprendizaje tipificados</td>
  `, 46);
  pushRow(`
    <td colspan="5" class="tbl-hdr">Descripción</td>
    <td class="tbl-hdr">Cantidad</td>
    <td class="tbl-hdr">Descripción</td>
    <td class="tbl-hdr">Cantidad</td>
    <td colspan="2" class="tbl-hdr">Especialidad</td>
    <td class="tbl-hdr">Cantidad</td>
    <td class="tbl-hdr">Escenario</td>
  `, 40);

  const r44Start = rowNum + 1;
  let totalHoras44 = 0;
  phaseSummary.forEach(p => {
    totalHoras44 += p.horas;
    pushRow(`
      <td class="val-cell-sm">${esc(p.label)}</td>
      <td class="val-num-sm" x:num="${p.horas}">${p.horas}</td>
      <td colspan="5" class="val-cell-sm">${esc(p.equipos)}</td>
      <td class="val-num-sm" x:num="${p.cantEquipos}">${p.cantEquipos}</td>
      <td class="val-cell-sm">${esc(p.consumibles)}</td>
      <td class="val-num-sm" x:num="${p.cantConsumibles}">${p.cantConsumibles}</td>
      <td colspan="2" class="val-cell-sm">${esc(p.especialidad)}</td>
      <td class="val-num-sm" x:num="${p.cantInstructores}">${p.cantInstructores}</td>
      <td class="val-cell-sm">${esc(p.escenario)}</td>
    `, 54);
  });
  const r44End = rowNum;

  pushSpacer(10);

  // =========================================================================
  // 4.4.1 DETALLE DE RECURSOS ESTIMADOS (Herramientas, Equipos, Materiales)
  // =========================================================================
  pushRow(`<td colspan="14" class="sec-hdr">4.4.1 Detalle de recursos estimados</td>`, 22);

  // --- A. HERRAMIENTAS ---
  pushRow(`
    <td colspan="5" class="tbl-hdr">Herramientas (Materiales de formación devolutivos)</td>
    <td colspan="2" class="tbl-hdr">Unidad de medida</td>
    <td class="tbl-hdr">Código UNSPSC</td>
    <td class="tbl-hdr">Cantidad</td>
    <td class="tbl-hdr">Valor unitario</td>
    <td class="tbl-hdr">Valor total<br>(por grupo de 30 aprendices)</td>
    <td colspan="3" class="tbl-hdr">Fuente recurso</td>
  `, 37);

  const rHerrStart = rowNum + 1;
  let sumHerrUnit = 0;
  let sumHerrTot = 0;
  herramientas.forEach((h, idx) => {
    const qty = Number(h.cantidad) || 0;
    const unit = Number(h.valor_unitario) || 0;
    const tot = qty * unit;
    sumHerrUnit += unit;
    sumHerrTot += tot;
    const r = rowNum + 1;
    pushRow(`
      <td colspan="5" class="val-cell-sm">${esc(h.descripcion || '')}</td>
      <td colspan="2" class="val-center-sm">${esc(h.unidad || 'Unidad')}</td>
      <td class="val-center-sm">${esc(h.unspsc || getDefaultUnspsc('herramientas', idx))}</td>
      <td class="val-num-sm" x:num="${qty}">${qty}</td>
      <td class="val-curr-sm" x:num="${unit}">${formatCOP(unit)}</td>
      <td class="val-curr-sm" x:num="${tot}" x:fmla="=K${r}*J${r}">${formatCOP(tot)}</td>
      <td colspan="3" class="val-center-sm">${esc(h.fuente || 'INVENTARIO')}</td>
    `, 22);
  });
  const rHerrEnd = rowNum;
  const rHerrTot = pushRow(`
    <td colspan="9" class="tot-dark-right">Total</td>
    <td class="tot-dark-curr" x:num="${sumHerrUnit}" x:fmla="=SUM(K${rHerrStart}:K${rHerrEnd})">${formatCOP(sumHerrUnit)}</td>
    <td class="tot-dark-curr" x:num="${sumHerrTot}" x:fmla="=SUM(L${rHerrStart}:L${rHerrEnd})">${formatCOP(sumHerrTot)}</td>
    <td colspan="3" class="tot-dark-right"></td>
  `, 22);

  pushSpacer(8);

  // --- B. EQUIPOS ---
  pushRow(`
    <td colspan="5" class="tbl-hdr">Equipos (Materiales de formación devolutivos)</td>
    <td colspan="2" class="tbl-hdr">Unidad de medida</td>
    <td class="tbl-hdr">Código UNSPSC</td>
    <td class="tbl-hdr">Cantidad</td>
    <td class="tbl-hdr">Valor unitario</td>
    <td class="tbl-hdr">Valor total<br>(por grupo de 30 aprendices)</td>
    <td colspan="3" class="tbl-hdr">Fuente recurso</td>
  `, 37);

  const rEquipStart = rowNum + 1;
  let sumEquipUnit = 0;
  let sumEquipTot = 0;
  equipos.forEach((e, idx) => {
    const qty = Number(e.cantidad) || 0;
    const unit = Number(e.valor_unitario) || 0;
    const tot = qty * unit;
    sumEquipUnit += unit;
    sumEquipTot += tot;
    const r = rowNum + 1;
    pushRow(`
      <td colspan="5" class="val-cell-sm">${esc(e.descripcion || '')}</td>
      <td colspan="2" class="val-center-sm">${esc(e.unidad || 'Unidad')}</td>
      <td class="val-center-sm">${esc(e.unspsc || getDefaultUnspsc('equipos', idx))}</td>
      <td class="val-num-sm" x:num="${qty}">${qty}</td>
      <td class="val-curr-sm" x:num="${unit}">${formatCOP(unit)}</td>
      <td class="val-curr-sm" x:num="${tot}" x:fmla="=K${r}*J${r}">${formatCOP(tot)}</td>
      <td colspan="3" class="val-center-sm">${esc(e.fuente || 'INVENTARIO')}</td>
    `, 22);
  });
  const rEquipEnd = rowNum;
  const rEquipTot = pushRow(`
    <td colspan="9" class="tot-dark-right">Total</td>
    <td class="tot-dark-curr" x:num="${sumEquipUnit}" x:fmla="=SUM(K${rEquipStart}:K${rEquipEnd})">${formatCOP(sumEquipUnit)}</td>
    <td class="tot-dark-curr" x:num="${sumEquipTot}" x:fmla="=SUM(L${rEquipStart}:L${rEquipEnd})">${formatCOP(sumEquipTot)}</td>
    <td colspan="3" class="tot-dark-right"></td>
  `, 22);

  pushSpacer(8);

  // --- C. MATERIALES (CONSUMIBLES) ---
  pushRow(`
    <td colspan="5" class="tbl-hdr">Materiales (consumibles)</td>
    <td colspan="2" class="tbl-hdr">Unidad de medida</td>
    <td class="tbl-hdr">Código UNSPSC</td>
    <td class="tbl-hdr">Cantidad</td>
    <td class="tbl-hdr">Valor unitario</td>
    <td class="tbl-hdr">Valor total<br>(por grupo de 30 aprendices)</td>
    <td colspan="3" class="tbl-hdr">Fuente recurso</td>
  `, 37);

  const rMatStart = rowNum + 1;
  let sumMatUnit = 0;
  let sumMatTot = 0;
  materiales.forEach((m, idx) => {
    const qty = Number(m.cantidad) || 0;
    const unit = Number(m.valor_unitario) || 0;
    const tot = qty * unit;
    sumMatUnit += unit;
    sumMatTot += tot;
    const r = rowNum + 1;
    pushRow(`
      <td colspan="5" class="val-cell-sm">${esc(m.descripcion || '')}</td>
      <td colspan="2" class="val-center-sm">${esc(m.unidad || 'Unidad')}</td>
      <td class="val-center-sm">${esc(m.unspsc || getDefaultUnspsc('materiales', idx))}</td>
      <td class="val-num-sm" x:num="${qty}">${qty}</td>
      <td class="val-curr-sm" x:num="${unit}">${formatCOP(unit)}</td>
      <td class="val-curr-sm" x:num="${tot}" x:fmla="=K${r}*J${r}">${formatCOP(tot)}</td>
      <td colspan="3" class="val-center-sm">${esc(m.fuente || 'COMPRA')}</td>
    `, 22);
  });
  const rMatEnd = rowNum;
  const rMatTot = pushRow(`
    <td colspan="9" class="tot-dark-right">Total</td>
    <td class="tot-dark-curr" x:num="${sumMatUnit}" x:fmla="=SUM(K${rMatStart}:K${rMatEnd})">${formatCOP(sumMatUnit)}</td>
    <td class="tot-dark-curr" x:num="${sumMatTot}" x:fmla="=SUM(L${rMatStart}:L${rMatEnd})">${formatCOP(sumMatTot)}</td>
    <td colspan="3" class="tot-dark-right"></td>
  `, 22);

  pushSpacer(10);

  // =========================================================================
  // 4.5 RUBROS PRESUPUESTALES (Columnas D:I + J:K exactas de GFPI-F-212)
  // =========================================================================
  const sumTalento = totalHoras44 * valorHoraInstructor;
  const granTotalPresupuesto = sumHerrTot + sumEquipTot + sumMatTot + sumTalento;

  pushRow(`
    <td colspan="2" class="spacer-cell"></td>
    <td colspan="6" class="rubro-hdr">4.5 Rubros presupuestales</td>
    <td colspan="6" class="spacer-cell"></td>
  `, 22);

  pushRow(`
    <td colspan="2" class="spacer-cell"></td>
    <td colspan="3" class="rubro-hdr"></td>
    <td colspan="2" class="rubro-hdr">Valor</td>
    <td class="rubro-hdr">Rubro presupuestal por el que se financiaría el proyecto</td>
    <td colspan="6" class="spacer-cell"></td>
  `, 26);

  const r451 = pushRow(`
    <td colspan="2" class="spacer-cell"></td>
    <td colspan="3" class="rubro-lbl">4.5.1 Herramientas (Materiales de formación devolutivos)</td>
    <td colspan="2" class="val-curr-sm" x:num="${sumHerrTot}" x:fmla="=L${rHerrTot}">${formatCOP(sumHerrTot)}</td>
    <td class="val-center-sm">Materiales para formación (INVERSIÓN) C-3603-1300-20-20305C</td>
    <td colspan="6" class="spacer-cell"></td>
  `, 29);

  pushRow(`
    <td colspan="2" class="spacer-cell"></td>
    <td colspan="3" class="rubro-lbl">4.5.2 Equipos (Materiales de formación devolutivos)</td>
    <td colspan="2" class="val-curr-sm" x:num="${sumEquipTot}" x:fmla="=L${rEquipTot}">${formatCOP(sumEquipTot)}</td>
    <td class="val-center-sm">Materiales para formación (INVERSIÓN) C-3603-1300-20-20305C</td>
    <td colspan="6" class="spacer-cell"></td>
  `, 28);

  pushRow(`
    <td colspan="2" class="spacer-cell"></td>
    <td colspan="3" class="rubro-lbl">4.5.3 Materiales (consumibles)</td>
    <td colspan="2" class="val-curr-sm" x:num="${sumMatTot}" x:fmla="=L${rMatTot}">${formatCOP(sumMatTot)}</td>
    <td class="val-center-sm">Materiales para formación (INVERSIÓN) C-3603-1300-20-20305C</td>
    <td colspan="6" class="spacer-cell"></td>
  `, 28);

  const r454 = rowNum + 1;
  pushRow(`
    <td colspan="2" class="spacer-cell"></td>
    <td colspan="3" class="rubro-lbl">4.5.4 Talento Humano</td>
    <td colspan="2" class="val-curr-sm" x:num="${sumTalento}" x:fmla="=SUM(C${r44Start}:C${r44End})*K${r454}">${formatCOP(sumTalento)}</td>
    <td class="val-center-sm">Formación - Contratación de instructores</td>
    <td class="lbl-dark-center">4.5.4.1 Valor x hora</td>
    <td class="val-curr-center" x:num="${valorHoraInstructor}">${formatCOP(valorHoraInstructor)}</td>
    <td colspan="4" class="spacer-cell"></td>
  `, 26);

  pushRow(`
    <td colspan="2" class="spacer-cell"></td>
    <td colspan="3" class="rubro-tot-lbl">Total</td>
    <td colspan="2" class="rubro-tot-val" x:num="${granTotalPresupuesto}" x:fmla="=SUM(G${r451}:G${r454})">${formatCOP(granTotalPresupuesto)}</td>
    <td class="spacer-cell"></td>
    <td colspan="6" class="spacer-cell"></td>
  `, 24);

  pushSpacer(12);

  // =========================================================================
  // 5. EQUIPO QUE PARTICIPÓ EN LA FORMULACIÓN DEL PROYECTO
  // =========================================================================
  pushRow(`<td colspan="14" class="sec-hdr">5. Equipo que participó en la formulación del proyecto</td>`, 24);
  pushRow(`
    <td colspan="2" class="tbl-hdr">Nombre</td>
    <td colspan="5" class="tbl-hdr">Documento de identidad (número)</td>
    <td colspan="2" class="tbl-hdr">Rol/Especialidad</td>
    <td colspan="2" class="tbl-hdr">Nombre Centro</td>
    <td colspan="3" class="tbl-hdr">Regional</td>
  `, 28);

  equipoForm.forEach(m => {
    pushRow(`
      <td colspan="2" class="val-cell-sm">${esc(m.nombre || '')}</td>
      <td colspan="5" class="val-center-sm">${esc(m.doc_identidad || '')}</td>
      <td colspan="2" class="val-cell-sm">${esc(m.especialidad || '')}</td>
      <td colspan="2" class="val-center-sm">${esc(m.centro || '')}</td>
      <td colspan="3" class="val-center-sm">${esc(m.regional || '')}</td>
    `, 24);
  });

  // =========================================================================
  // HOJA DE ESTILOS EXCLUSIVA GFPI-F-212 V01 PARA EXCEL (.xls)
  // =========================================================================
  const excelCss = `
    @page {
      margin: 0.4in 0.3in 0.4in 0.3in;
      mso-header-margin: 0.25in;
      mso-footer-margin: 0.25in;
      mso-page-orientation: landscape;
    }
    table {
      border-collapse: collapse;
      table-layout: fixed;
      mso-displayed-decimal-separator: ",";
      mso-displayed-thousand-separator: ".";
    }
    td {
      font-family: Calibri, sans-serif;
      font-size: 11pt;
      color: #000000;
      vertical-align: middle;
      white-space: normal;
      word-wrap: break-word;
      padding: 4pt 6pt;
    }
    td.margin-col {
      border: none;
      background: #FFFFFF;
      padding: 0;
    }
    td.spacer-cell {
      border: none;
      background: #FFFFFF;
    }
    /* Encabezado superior (B1:O8) */
    td.logo-cell {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      text-align: center;
      vertical-align: middle;
    }
    td.meta-cell {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 12pt;
      font-weight: normal;
      color: #000000;
      text-align: center;
      vertical-align: middle;
    }
    td.hdr-black {
      border: 0.5pt solid #000000;
      background: #000000;
      mso-pattern: auto none;
      font-family: Calibri, sans-serif;
      font-size: 14pt;
      font-weight: bold;
      color: #FFFFFF;
      text-align: center;
      vertical-align: middle;
    }
    td.hdr-white-bold {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      mso-pattern: auto none;
      font-family: Calibri, sans-serif;
      font-size: 14pt;
      font-weight: bold;
      color: #000000;
      text-align: center;
      vertical-align: middle;
    }
    td.clasif-cell {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 14pt;
      font-weight: bold;
      color: #000000;
      text-align: center;
      vertical-align: middle;
    }
    /* Títulos de sección y etiquetas #404040 (Calibri 12pt Bold Blanco) */
    td.sec-hdr {
      border: 0.5pt solid #000000;
      background: #404040;
      mso-pattern: auto none;
      font-family: Calibri, sans-serif;
      font-size: 12pt;
      font-weight: bold;
      color: #FFFFFF;
      text-align: center;
      vertical-align: middle;
    }
    td.sub-hdr-left {
      border: 0.5pt solid #000000;
      background: #404040;
      mso-pattern: auto none;
      font-family: Calibri, sans-serif;
      font-size: 12pt;
      font-weight: bold;
      color: #FFFFFF;
      text-align: left;
      vertical-align: middle;
    }
    td.lbl-dark {
      border: 0.5pt solid #000000;
      background: #404040;
      mso-pattern: auto none;
      font-family: Calibri, sans-serif;
      font-size: 12pt;
      font-weight: bold;
      color: #FFFFFF;
      text-align: left;
      vertical-align: middle;
    }
    td.lbl-dark-center {
      border: 0.5pt solid #000000;
      background: #404040;
      mso-pattern: auto none;
      font-family: Calibri, sans-serif;
      font-size: 12pt;
      font-weight: bold;
      color: #FFFFFF;
      text-align: center;
      vertical-align: middle;
    }
    td.tbl-hdr {
      border: 0.5pt solid #000000;
      background: #404040;
      mso-pattern: auto none;
      font-family: Calibri, sans-serif;
      font-size: 12pt;
      font-weight: bold;
      color: #FFFFFF;
      text-align: center;
      vertical-align: middle;
    }
    /* Celdas de contenido */
    td.val-cell {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 11pt;
      color: #000000;
      text-align: left;
      vertical-align: middle;
    }
    td.val-cell-bold {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 11pt;
      font-weight: bold;
      color: #000000;
      text-align: left;
      vertical-align: middle;
    }
    td.val-num-big {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 16pt;
      font-weight: bold;
      color: #000000;
      text-align: center;
      vertical-align: middle;
      mso-number-format: "0";
    }
    td.val-num-center {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 12pt;
      font-weight: bold;
      color: #000000;
      text-align: center;
      vertical-align: middle;
      mso-number-format: "0";
    }
    td.phase-cell {
      border: 0.5pt solid #000000;
      background: #F2F2F2;
      mso-pattern: auto none;
      font-family: Calibri, sans-serif;
      font-size: 11pt;
      font-weight: bold;
      color: #000000;
      text-align: center;
      vertical-align: middle;
    }
    td.val-cell-sm {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 9pt;
      color: #000000;
      text-align: left;
      vertical-align: top;
    }
    td.val-center-sm {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 9pt;
      color: #000000;
      text-align: center;
      vertical-align: middle;
    }
    td.val-num-sm {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 9pt;
      color: #000000;
      text-align: center;
      vertical-align: middle;
      mso-number-format: "#,##0";
    }
    td.val-curr-sm {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 9pt;
      color: #000000;
      text-align: right;
      vertical-align: middle;
      mso-number-format: "\\0022$\\0022 #,##0";
    }
    td.val-curr-center {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 11pt;
      font-weight: bold;
      color: #000000;
      text-align: center;
      vertical-align: middle;
      mso-number-format: "\\0022$\\0022 #,##0";
    }
    /* Filas de totales oscuras #404040 */
    td.tot-dark-right {
      border: 0.5pt solid #000000;
      background: #404040;
      mso-pattern: auto none;
      font-family: Calibri, sans-serif;
      font-size: 12pt;
      font-weight: bold;
      color: #FFFFFF;
      text-align: right;
      vertical-align: middle;
    }
    td.tot-dark-curr {
      border: 0.5pt solid #000000;
      background: #404040;
      mso-pattern: auto none;
      font-family: Calibri, sans-serif;
      font-size: 11pt;
      font-weight: bold;
      color: #FFFFFF;
      text-align: right;
      vertical-align: middle;
      mso-number-format: "\\0022$\\0022 #,##0";
    }
    /* Sección 4.5 Rubros Presupuestales (Calibri 9pt) */
    td.rubro-hdr {
      border: 0.5pt solid #000000;
      background: #404040;
      mso-pattern: auto none;
      font-family: Calibri, sans-serif;
      font-size: 9pt;
      font-weight: bold;
      color: #FFFFFF;
      text-align: center;
      vertical-align: middle;
    }
    td.rubro-lbl {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 9pt;
      font-weight: bold;
      color: #000000;
      text-align: left;
      vertical-align: middle;
    }
    td.rubro-tot-lbl {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 9pt;
      font-weight: bold;
      color: #000000;
      text-align: center;
      vertical-align: middle;
    }
    td.rubro-tot-val {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 9pt;
      font-weight: bold;
      color: #000000;
      text-align: right;
      vertical-align: middle;
      mso-number-format: "\\0022$\\0022 #,##0";
    }
  `;

  // Anchos exactos de columnas A..O según GFPI-F-212 V01
  const colWidthsPx = [
    18,  // A (margen)
    240, // B
    125, // C
    165, // D
    95,  // E
    170, // F
    105, // G
    58,  // H
    220, // I
    220, // J
    210, // K
    185, // L
    165, // M
    105, // N
    140  // O
  ];

  const colGroupHtml = `<colgroup>${colWidthsPx.map(w => `<col width="${w}" style="width:${w}px;">`).join('')}</colgroup>`;

  const sheetHtml = `<!DOCTYPE html>
<html xmlns:v="urn:schemas-microsoft-com:vml"
      xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:x="urn:schemas-microsoft-com:office:excel"
      xmlns="http://www.w3.org/TR/REC-html40"
      lang="es">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<meta name="ProgId" content="Excel.Sheet">
<meta name="Generator" content="SENA Portal Curricular Mobiliario GFPI-F-212 V01">
<!--[if gte mso 9]>
<xml>
  <x:ExcelWorkbook>
    <x:ExcelWorksheets>
      <x:ExcelWorksheet>
        <x:Name>PERFIL DEL PF</x:Name>
        <x:WorksheetOptions>
          <x:DisplayGridlines/>
          <x:FitToPage/>
          <x:Print>
            <x:FitWidth>1</x:FitWidth>
            <x:FitHeight>0</x:FitHeight>
            <x:ValidPrinterInfo/>
          </x:Print>
        </x:WorksheetOptions>
      </x:ExcelWorksheet>
    </x:ExcelWorksheets>
  </x:ExcelWorkbook>
</xml>
<![endif]-->
<style>
${excelCss}
</style>
</head>
<body>
<table>
  ${colGroupHtml}
  ${rows.join('\n  ')}
</table>
</body>
</html>`;

  const boundary = '----=_NextPart_GFPI_F_212_V01_SENA';
  const wrappedLogo = wrapBase64(SENA_LOGO_GFPI135_BASE64);

  const mhtmlParts = [
    'MIME-Version: 1.0',
    `Content-Type: multipart/related; boundary="${boundary}"`,
    '',
    'This document is a Single File Web Page (MHTML) generated in official SENA GFPI-F-212 V01 format.',
    '',
    `--${boundary}`,
    'Content-Location: file:///C:/gfpi212/perfil_pf.htm',
    'Content-Transfer-Encoding: 7bit',
    'Content-Type: text/html; charset="utf-8"',
    '',
    toAsciiHtmlEntities(sheetHtml),
    '',
    `--${boundary}`,
    'Content-Location: file:///C:/gfpi212/logo-sena.png',
    'Content-Transfer-Encoding: base64',
    'Content-Type: image/png',
    '',
    wrappedLogo,
    '',
    `--${boundary}--`,
    ''
  ];

  return {
    content: mhtmlParts.join('\r\n'),
    filename: `Proyecto_Formativo_${info.codigo_programa || '922403'}_GFPI-F-212_V01.xls`
  };
}
