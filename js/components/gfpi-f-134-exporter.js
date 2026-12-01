// ============================================================================
// EXPORTADOR OFICIAL SENA — FORMATO PLANEACIÓN PEDAGÓGICA GFPI-F-134 V05 (.xls)
// Genera el archivo Excel (.xls MHTML nativo de Excel) aplicando EXCLUSIVAMENTE
// a la descarga los estilos, estructura, columnas (A..P), combinaciones de celdas,
// Logo SENA embebido y fórmulas vivas del formato oficial GFPI-F-134 V05.
// NO modifica ni afecta los estilos de visualización web.
// ============================================================================

import { SENA_LOGO_GFPI135_BASE64 } from '../data/sena-logo-gfpi135.js?v=2.0';
import { RAPS_TECNICOS, RAPS_TRANSVERSALES } from '../data/normas-raps.js?v=2.0';
import { CURRICULO_MOBILIARIO } from '../data/curriculo-mobiliario.js?v=2.0';
import {
  getProyectoFormativo,
  getActividadesProyectoForRap,
  getPlaneacionItemForRap
} from '../data/proyecto-formativo-db.js?v=2.0';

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

function getCurrentDateEs() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function getAmbienteForNorma(normaCodigo, isTecnico) {
  if (!isTecnico) {
    return 'Ambiente polivalente de formación, biblioteca y plataforma LMS Institucional SENA (Zajuna)';
  }
  const map = {
    '220103081': 'Sala de Diseño Digital CAD/CAM y Renderizado (30 estaciones) — Centro Tecnológico del Mobiliario',
    '220103056': 'Taller de Maquinado Convencional y Centro de Mecanizado / Enrutador CNC — CTM',
    '220103057': 'Taller de Carpintería, Bancos de Armado y Prensado de Madera Maciza — CTM',
    '220103069': 'Planta de Preensamble y Armado de Mobiliario Modular RTA — CTM',
    '220103053': 'Taller de Tapicería Ergonómica, Corte Textil y Confort — CTM',
    '220103055': 'Cabina Presurizada de Acabados Superficiales y Recubrimientos Industriales — CTM',
    '220601035': 'Planta Piloto de Producción de Mobiliario y Laboratorio de Control de Calidad — CTM',
    '220601093': 'Laboratorio de Metrología, Lean Manufacturing y Mejora Continua — CTM'
  };
  return map[String(normaCodigo)] || 'Taller Especializado de Producción de Mobiliario — Centro Tecnológico del Mobiliario';
}

function getEstrategiasForNorma(normaCodigo, isTecnico) {
  if (!isTecnico) {
    return 'Estudio de caso sectorial, aprendizaje colaborativo, taller práctico aplicado al proyecto formativo, exposición oral y foro técnico en LMS Zajuna.';
  }
  const map = {
    '220103081': 'Aprendizaje basado en proyectos (ABP), taller práctico CAD/CAM, estudio de referentes ergonómicos, revisión de planos y sustentación de portafolio.',
    '220103056': 'Demostración práctica guiada en máquina, simulación virtual CAM, listas de chequeo preoperacional LOTO y práctica supervisada en CNC y escuadradora.',
    '220103057': 'Demostración guiada de ensambles tradicionales, aprendizaje por práctica supervisada en banco de carpintería y verificación metrológica por pares.',
    '220103069': 'Aprendizaje basado en retos de ensamble RTA, lectura de manuales de herrajes, simulación de línea de armado y coevaluación de holguras.',
    '220103053': 'Taller demostrativo de patronaje y cinchado, práctica guiada de tapicería ergonómica, análisis de confort y valoración de prototipo.',
    '220103055': 'Práctica guiada en cabina presurizada, dosificación técnica de recubrimientos, ensayos de viscosidad/adherencia y control de calidad visual.',
    '220601035': 'Estudio de tiempos y movimientos en planta, toma de datos en piso, análisis estadístico OEE y balanceo colaborativo de estaciones.',
    '220601093': 'Análisis causa raíz (Ishikawa 6M y 5 Porqués), formulación de matriz 5W2H, prototipado rápido Poka-Yoke y sustentación ante comité evaluador.'
  };
  return map[String(normaCodigo)] || 'Aprendizaje Basado en Proyectos (ABP), demostración práctica guiada y valoración técnica de prototipos.';
}

function getTransversalSaberes(normaCodigo) {
  const map = {
    '240201530': {
      conceptos: [
        'Misión, visión, símbolos, principios y valores institucionales del SENA.',
        'Reglamento del aprendiz, derechos, deberes y alternativas de etapa productiva.',
        'Estructura de la cadena forestal-madera-mueble y perfil del Tecnólogo 922403.'
      ],
      procesos: [
        'Identificar oportunidades formativas y servicios de bienestar al aprendiz.',
        'Formular el proyecto de vida profesional articulado al sector mobiliario.'
      ]
    },
    '240201524': {
      conceptos: [
        'Comunicación asertiva, tipología textual técnica y normas de citación.',
        'Técnicas de expresión oral, argumentación y redacción de informes técnicos.'
      ],
      procesos: [
        'Redactar memorias descriptivas, fichas técnicas e informes de calidad.',
        'Sustentar oralmente propuestas de diseño y resultados del proyecto formativo.'
      ]
    },
    '240201526': {
      conceptos: [
        'Dignidad humana, ética profesional, resolución pacífica de conflictos y convivencia.',
        'Responsabilidad social empresarial y trabajo colaborativo en planta.'
      ],
      procesos: [
        'Aplicar principios éticos en las relaciones laborales y trabajo en equipo en taller.',
        'Concertar soluciones constructivas ante diferencias en ambientes productivos.'
      ]
    },
    '230101507': {
      conceptos: [
        'Ergonomía ocupacional, higiene postural, pausas activas y biomecánica en taller.',
        'Prevención de desórdenes musculoesqueléticos en manejo de cargas y tableros.'
      ],
      procesos: [
        'Ejecutar rutinas de acondicionamiento físico y pausas activas en planta.',
        'Adoptar posturas ergonómicas seguras durante operaciones de carpintería y ensamble.'
      ]
    },
    '210201501': {
      conceptos: [
        'Derechos fundamentales del trabajo, contratación laboral, salario y seguridad social.',
        'Normativa laboral colombiana aplicable a empresas manufactureras de mobiliario.'
      ],
      procesos: [
        'Analizar condiciones laborales y garantías sindicales en el sector industrial.',
        'Ejercer deberes y derechos laborales con criterio normativo y ciudadano.'
      ]
    },
    '240201529': {
      conceptos: [
        'Cultura emprendedora, modelo de negocio Canvas, propuesta de valor y costos.',
        'Innovación en productos de mobiliario y diferenciación comercial.'
      ],
      procesos: [
        'Estructurar modelos de negocio para unidades productivas de mobiliario.',
        'Evaluar viabilidad comercial y financiera de líneas de muebles sostenibles.'
      ]
    },
    '220601501': {
      conceptos: [
        'Sistema de Gestión de Seguridad y Salud en el Trabajo (SG-SST) y matriz de peligros.',
        'Gestión ambiental de residuos maderables, polvillo, solventes y emisiones COV.'
      ],
      procesos: [
        'Implementar protocolos de uso de EPP, bloqueo LOTO y control de riesgos en máquinas.',
        'Clasificar residuos sólidos y peligrosos conforme a la normativa ambiental vigente.'
      ]
    },
    '220501046': {
      conceptos: [
        'Herramientas ofimáticas avanzadas, hojas de cálculo, gestión documental y códigos QR.',
        'Seguridad digital, colaboración en la nube y manejo del LMS Institucional.'
      ],
      procesos: [
        'Gestionar bases de datos de materiales, costos y trazabilidad digital del proyecto.',
        'Publicar manuales digitales de armado RTA y evidencias en entornos virtuales.'
      ]
    },
    '240201528': {
      conceptos: [
        'Sistemas de unidades (métrico/imperial), geometría aplicada, áreas, volúmenes y porcentajes.',
        'Estadística descriptiva básica, tolerancias y cálculos de aprovechamiento de tableros.'
      ],
      procesos: [
        'Calcular pies tablares, rendimiento de corte nesting y cubicación de insumos.',
        'Interpretar indicadores cuantitativos de productividad y mermas en planta.'
      ]
    },
    '220201501': {
      conceptos: [
        'Propiedades físico-mecánicas de la madera, higroscopicidad, esfuerzos y resistencia.',
        'Principios químicos de adhesivos estructurales, catálisis y curado de recubrimientos PU.'
      ],
      procesos: [
        'Analizar esfuerzos mecánicos en uniones de mobiliario y humedad de equilibrio.',
        'Controlar variables fisicoquímicas en preparación de mezclas de acabados.'
      ]
    },
    '240201064': {
      conceptos: [
        'Metodología de la investigación aplicada, planteamiento del problema y muestreo.',
        'Vigilancia tecnológica, recolección de datos y análisis estadístico de calidad.'
      ],
      procesos: [
        'Diseñar instrumentos de recolección de datos y protocolos de ensayo en prototipos.',
        'Documentar hallazgos técnicos y propuestas de mejora continua sustentadas.'
      ]
    },
    '240202501': {
      conceptos: [
        'Vocabulario técnico en inglés de CAD/CAM, comandos CNC, herrajes y fichas de producto.',
        'Estructuras gramaticales para lectura de manuales, redacción y sustentación oral.'
      ],
      procesos: [
        'Interpretar manuales técnicos de maquinaria CNC y catálogos internacionales en inglés.',
        'Redactar fichas técnicas y sustentar características del mobiliario en lengua inglesa.'
      ]
    }
  };
  return map[String(normaCodigo)] || {
    conceptos: ['Fundamentos conceptuales y normativos de la competencia clave/transversal aplicados al sector mobiliario.'],
    procesos: ['Aplicar técnicas y procedimientos transversales articulados al proyecto formativo de mobiliario.']
  };
}

function getPhaseActivityFallback(fase) {
  const f = String(fase || '').toUpperCase();
  if (f.includes('PLANEAR')) return 'Caracterizar requerimientos ergonómicos, modelar en CAD 3D y estructurar paquetes técnicos de fabricación con optimización nesting.';
  if (f.includes('HACER')) return 'Mecanizar componentes en maquinaria convencional y CNC, conformar estructuras de madera maciza, armar mobiliario modular RTA y ejecutar tapicería ergonómica.';
  if (f.includes('VERIFICAR')) return 'Acondicionar superficies, aplicar recubrimientos industriales en cabina presurizada y controlar indicadores operativos OEE en planta.';
  return 'Validar conformidad de lotes terminados, analizar causa raíz de no conformidades e implementar planes de mejora continua 5W2H y Poka-Yoke.';
}

/**
 * Genera el libro Excel (.xls MHTML) exactamente con los estilos, estructura,
 * combinaciones de celdas, Logo SENA embebido y fórmulas vivas del formato oficial
 * SENA GFPI-F-134 V05 (FORMATO PLANEACIÓN PEDAGÓGICA).
 */
export function generateGfpi134ExcelMHTML(centro, instructor) {
  const curriculo = CURRICULO_MOBILIARIO;
  const pf = getProyectoFormativo();
  const info = pf.info_basica || {};
  const equipoForm = Array.isArray(pf.equipo_formulador) ? pf.equipo_formulador : [];

  const fechaElaboracion = getCurrentDateEs();
  const centroFinal = centro || info.centro || 'Centro Tecnológico del Mobiliario';
  const regionalFinal = info.regional || 'ANTIOQUIA - ITAGÜÍ';
  const instructorFinal = instructor || 'Equipo de Desarrollo Curricular de Mobiliario y Maderas';

  // Lista de integrantes del Equipo de Gestión Curricular
  const nombresEquipo = equipoForm.length > 0
    ? equipoForm.map(m => `${esc(m.nombre)} (${esc(m.especialidad)})`).join('<br>')
    : esc(instructorFinal);
  const nombresConActivo = (instructorFinal && !nombresEquipo.includes(esc(instructorFinal)))
    ? `<strong>${esc(instructorFinal)}</strong><br>${nombresEquipo}`
    : nombresEquipo;

  // Construir filas planas de toda la malla curricular (7 Trimestres, 33 RAPs)
  const flatItems = [];
  curriculo.trimestres.forEach(trim => {
    const faseRaw = trim.fase_proyecto || `FASE ${trim.numero}`;
    const faseLabel = `${faseRaw} — ${trim.fase} (Trimestre ${trim.numero})`;
    trim.raps.forEach(r => {
      const isTecnico = r.tipo === 'tecnico';
      const data = isTecnico ? RAPS_TECNICOS[r.rap_id] : RAPS_TRANSVERSALES[r.rap_id];
      if (!data) return;

      const planItem = isTecnico ? getPlaneacionItemForRap(r.rap_id) : null;
      const actsProyecto = isTecnico ? getActividadesProyectoForRap(r.rap_id) : [];

      let actividadProyecto = '';
      if (actsProyecto && actsProyecto.length > 0) {
        actividadProyecto = actsProyecto
          .map((a, i) => {
            const txt = typeof a === 'string' ? a : (a.actividad_proyecto || a.actividad || '');
            return `${i + 1}. ${txt.trim()}`;
          })
          .filter(Boolean)
          .join('\n');
      } else if (planItem && planItem.actividad_proyecto) {
        actividadProyecto = planItem.actividad_proyecto;
      } else {
        actividadProyecto = getPhaseActivityFallback(faseRaw);
      }

      const transSaberes = !isTecnico ? getTransversalSaberes(data.norma_codigo) : null;
      const conceptos = isTecnico
        ? (data.conocimientos_saber || [])
        : transSaberes.conceptos;
      const procesos = isTecnico
        ? (data.conocimientos_proceso || [])
        : transSaberes.procesos;
      const criterios = data.criterios_evaluacion || [];

      const horasTotal = Number(r.horas || data.horas || 48);
      const horasDir = Math.round(horasTotal * 0.75);
      const horasInd = Math.max(0, horasTotal - horasDir);

      const guiaTag = planItem && planItem.guia_id ? planItem.guia_id : (isTecnico ? r.rap_id : 'Transversal');
      const rapNombre = isTecnico ? data.resultado_aprendizaje : (data.nombre || data.resultado_aprendizaje || '');
      const actividadAprendizaje = isTecnico
        ? `[${guiaTag}] Desarrollar actividades de reflexión, contextualización, apropiación y transferencia aplicadas a: ${data.actividad_clave}.`
        : `[Trim. ${trim.numero}] Ejecutar talleres integrados de la competencia ${data.norma_nombre} articulados a los prototipos del proyecto formativo de mobiliario.`;

      const materiales = isTecnico
        ? `Herramientas/Software: ${(data.herramientas_recomendadas || ['CAD/CAM', 'Equipos de taller']).join(', ')}. Madera maciza seca, tableros MDP/MDF, herrajes técnicos, insumos de taller y EPP reglamentarios.`
        : `Equipos de cómputo, acceso a LMS Institucional SENA (Zajuna), biblioteca digital SENA, guías de aprendizaje y material didáctico del componente básico/transversal.`;

      const evidenciaDesc = isTecnico
        ? `Evidencia de Conocimiento, Desempeño y Producto: ${data.evidencia}`
        : `Evidencia de Desempeño y Producto: ${data.evidencia}`;

      flatItems.push({
        faseGroup: faseLabel,
        actividadProyecto,
        competencia: `${data.norma_codigo} — ${data.norma_nombre}`,
        rap: `${r.alias || data.id || r.rap_id}: ${rapNombre}`,
        conceptos,
        procesos,
        criterios,
        actividadAprendizaje,
        horasDir,
        horasInd,
        evidenciaDesc,
        estrategias: getEstrategiasForNorma(data.norma_codigo, isTecnico),
        ambiente: getAmbienteForNorma(data.norma_codigo, isTecnico),
        materiales,
        instructores: isTecnico
          ? '1 Instructor Técnico Especialista en Mobiliario y Maderas'
          : '1 Instructor de Componente Clave / Transversal',
        observaciones: `Trimestre ${trim.numero} · ${guiaTag} · Duración total: ${horasTotal} h · Evaluación con Lista de Chequeo GFPI-F-023 en LMS Zajuna.`
      });
    });
  });

  // Contar filas por grupo de fase/trimestre para rowspan en Col A
  const groupCounts = {};
  flatItems.forEach(it => {
    groupCounts[it.faseGroup] = (groupCounts[it.faseGroup] || 0) + 1;
  });
  const renderedGroups = new Set();

  // Acumulador de filas con índice Excel exacto (1-based)
  const rows = [];
  let rowNum = 0;
  function pushRow(cellsHtml, heightPt = null) {
    rowNum++;
    const hAttr = heightPt ? ` style="height:${heightPt}pt;mso-height-source:userset;"` : '';
    rows.push(`<tr${hAttr}>${cellsHtml}</tr>`);
    return rowNum;
  }

  // =========================================================================
  // ENCABEZADO OFICIAL GFPI-F-134 V05 (Filas 1 a 8 — Columnas A..P = 16 cols)
  // =========================================================================
  // Fila 1: A1:O2 (Logo SENA centrado) + P1 (Código: GFPI-F-134)
  pushRow(`
    <td colspan="15" rowspan="2" class="logo-cell">
      <img src="logo-sena.png" width="96" height="92" alt="SENA" style="width:96px;height:92px;">
    </td>
    <td class="meta-cell">Código:<br>GFPI-F-134</td>
  `, 50);

  // Fila 2: P2 (Versión: 05)
  pushRow(`
    <td class="meta-cell">Versión: 05</td>
  `, 50);

  // Filas 3 a 7: Franjas negras #000000 (Calibri 14pt Bold Blanco) y blancas
  pushRow(`<td colspan="16" class="hdr-black">PROCESO</td>`, 32);
  pushRow(`<td colspan="16" class="hdr-white-bold">GESTIÓN DE FORMACIÓN PROFESIONAL INTEGRAL</td>`, 26);
  pushRow(`<td colspan="16" class="hdr-black">NOMBRE DEL FORMATO</td>`, 31);
  pushRow(`<td colspan="16" class="hdr-white-bold">FORMATO PLANEACIÓN PEDAGÓGICA</td>`, 30);
  pushRow(`<td colspan="16" class="hdr-black">CLASIFICACIÓN DE LA INFORMACIÓN</td>`, 32);

  // Fila 8: Clasificación (A8:E8 Pública, F8:J8 Pública Clasificada, K8:P8 Pública Reservada)
  pushRow(`
    <td colspan="5" class="clasif-cell">Pública &nbsp;&nbsp;[ X ]</td>
    <td colspan="5" class="clasif-cell">Pública Clasificada &nbsp;&nbsp;[ &nbsp; ]</td>
    <td colspan="6" class="clasif-cell">Pública Reservada &nbsp;&nbsp;[ &nbsp; ]</td>
  `, 40);

  // =========================================================================
  // BLOQUE DE IDENTIFICACIÓN DEL PROGRAMA Y PROYECTO (Filas 9 a 15)
  // =========================================================================
  pushRow(`
    <td colspan="4" class="info-lbl">Fecha de Elaboración</td>
    <td colspan="12" class="info-val">${esc(fechaElaboracion)}</td>
  `, 23);

  pushRow(`
    <td colspan="4" class="info-lbl">Denominación del Programa de Formación</td>
    <td colspan="12" class="info-val-bold">${esc(curriculo.info.denominacion)}</td>
  `, 24);

  pushRow(`
    <td colspan="4" class="info-lbl">Modalidad de Formación</td>
    <td colspan="12" class="info-val">Presencial</td>
  `, 23);

  pushRow(`
    <td colspan="4" class="info-lbl">Código y versión del Programa de Formación</td>
    <td colspan="12" class="info-val">Código ${esc(curriculo.info.codigo)} — Versión ${esc(curriculo.info.version || '2')} (${Number(curriculo.info.total_horas || 3120).toLocaleString('es-CO')} horas · ${curriculo.info.creditos_totales || 65} créditos)</td>
  `, 24);

  pushRow(`
    <td colspan="4" class="info-lbl">Nombre del Proyecto Formativo (no aplica para complementaria)</td>
    <td colspan="12" class="info-val-bold">${esc(info.nombre_proyecto || '')}</td>
  `, 34);

  pushRow(`
    <td colspan="4" class="info-lbl">Código del Proyecto (no aplica para complementaria)</td>
    <td colspan="12" class="info-val">${esc(info.codigo_proyecto || 'PRY-MOB-2026-SENA-016')}</td>
  `, 23);

  // Fila 15: Equipo de Gestión Curricular (A15:D15 | E15:J15 Nombres y Apellidos | K15:P15 Regional y Centro)
  pushRow(`
    <td colspan="4" class="info-lbl">Nombre Completo de los integrantes del Equipo de Gestión Curricular que realizó la planeación pedagógica</td>
    <td colspan="6" class="team-cell">
      <div style="text-align:center;font-weight:bold;margin-bottom:4pt;">Nombres y Apellidos</div>
      <div style="text-align:left;font-size:9.5pt;">${nombresConActivo}</div>
    </td>
    <td colspan="6" class="team-cell">
      <div style="text-align:center;font-weight:bold;margin-bottom:4pt;">Regional y Centro de formación</div>
      <div style="text-align:center;font-size:10.5pt;margin-top:12pt;"><strong>Regional ${esc(regionalFinal)}</strong><br>${esc(centroFinal)}</div>
    </td>
  `, 112);

  // =========================================================================
  // ENCABEZADO MATRIZ DE PLANEACIÓN PEDAGÓGICA (Filas 16 y 17 — #404040)
  // =========================================================================
  pushRow(`
    <td rowspan="2" class="mat-hdr">FASE DE PROYECTO FORMATIVO (Si el programa es de titulada)</td>
    <td rowspan="2" class="mat-hdr">ACTIVIDAD DE PROYECTO FORMATIVO (si el programa es titulada)</td>
    <td rowspan="2" class="mat-hdr-11">COMPETENCIA</td>
    <td rowspan="2" class="mat-hdr">RESULTADOS DE APRENDIZAJE</td>
    <td rowspan="2" class="mat-hdr">SABERES DE CONCEPTOS Y PRINCIPIOS</td>
    <td rowspan="2" class="mat-hdr">SABERES DE PROCESO</td>
    <td rowspan="2" class="mat-hdr">CRITERIOS DE EVALUACIÓN</td>
    <td rowspan="2" class="mat-hdr">ACTIVIDADES DE APRENDIZAJE A DESARROLLAR</td>
    <td colspan="2" class="mat-hdr">DURACIÓN ACTIVIDAD DE APRENDIZAJE (HORAS)</td>
    <td rowspan="2" class="mat-hdr">DESCRIPCIÓN DE LA EVIDENCIA DE APRENDIZAJE</td>
    <td rowspan="2" class="mat-hdr">ESTRATEGIAS DIDÁCTICAS ACTIVAS</td>
    <td colspan="3" class="mat-hdr">AMBIENTES DE<br>APRENDIZAJE TIPIFICADOS</td>
    <td rowspan="2" class="mat-hdr-9">OBSERVACIONES</td>
  `, 48);

  pushRow(`
    <td class="mat-hdr">HORAS TRABAJO DIRECTO</td>
    <td class="mat-hdr">HORAS TRABAJO INDEPENDIENTE</td>
    <td class="mat-hdr-8">AMBIENTE</td>
    <td class="mat-hdr-8">MATERIALES DE FORMACIÓN</td>
    <td class="mat-hdr-8">INSTRUCTORES RESPONSABLES</td>
  `, 50);

  // =========================================================================
  // FILAS DE DATOS (Fila 18 en adelante — 33 RAPs / 7 Trimestres)
  // =========================================================================
  const rDataStart = rowNum + 1;
  let sumDir = 0;
  let sumInd = 0;

  flatItems.forEach(it => {
    sumDir += it.horasDir;
    sumInd += it.horasInd;

    const isFirst = !renderedGroups.has(it.faseGroup);
    if (isFirst) renderedGroups.add(it.faseGroup);
    const rs = isFirst ? groupCounts[it.faseGroup] : 0;

    const formatList = arr => (Array.isArray(arr) && arr.length > 0)
      ? arr.map(x => `&#8226; ${esc(x)}`).join('<br>')
      : '';

    const actProyHtml = esc(it.actividadProyecto).replace(/\n/g, '<br>');

    pushRow(`
      ${isFirst ? `<td rowspan="${rs}" class="phase-cell">${esc(it.faseGroup)}</td>` : ''}
      <td class="cell-data">${actProyHtml}</td>
      <td class="cell-data-bold">${esc(it.competencia)}</td>
      <td class="cell-data">${esc(it.rap)}</td>
      <td class="cell-data">${formatList(it.conceptos)}</td>
      <td class="cell-data">${formatList(it.procesos)}</td>
      <td class="cell-data">${formatList(it.criterios)}</td>
      <td class="cell-data">${esc(it.actividadAprendizaje)}</td>
      <td class="cell-num" x:num="${it.horasDir}">${it.horasDir}</td>
      <td class="cell-num" x:num="${it.horasInd}">${it.horasInd}</td>
      <td class="cell-data">${esc(it.evidenciaDesc)}</td>
      <td class="cell-data">${esc(it.estrategias)}</td>
      <td class="cell-data">${esc(it.ambiente)}</td>
      <td class="cell-data">${esc(it.materiales)}</td>
      <td class="cell-center">${esc(it.instructores)}</td>
      <td class="cell-data">${esc(it.observaciones)}</td>
    `, 92);
  });

  const rDataEnd = rowNum;
  const sumTotal = sumDir + sumInd;
  const rTot = rowNum + 1;

  // Fila resumen de totales con fórmulas vivas de Excel
  pushRow(`
    <td colspan="8" class="tot-dark-right">TOTAL HORAS DE PLANEACIÓN PEDAGÓGICA (ETAPA LECTIVA — 7 TRIMESTRES)</td>
    <td class="tot-dark-num" x:num="${sumDir}" x:fmla="=SUM(I${rDataStart}:I${rDataEnd})">${sumDir}</td>
    <td class="tot-dark-num" x:num="${sumInd}" x:fmla="=SUM(J${rDataStart}:J${rDataEnd})">${sumInd}</td>
    <td class="tot-dark-center" x:num="${sumTotal}" x:fmla="=I${rTot}+J${rTot}">${sumTotal}</td>
    <td colspan="5" class="tot-dark-left">Total Horas Planeación Pedagógica (${flatItems.length} RAPs · 7 Trimestres): ${sumTotal.toLocaleString('es-CO')} h</td>
  `, 28);

  // =========================================================================
  // HOJA DE ESTILOS EXCLUSIVA GFPI-F-134 V05 PARA EXCEL (.xls)
  // =========================================================================
  const excelCss = `
    @page {
      margin: 0.35in 0.25in 0.35in 0.25in;
      mso-header-margin: 0.2in;
      mso-footer-margin: 0.2in;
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
      font-size: 10pt;
      color: #000000;
      vertical-align: middle;
      white-space: normal;
      word-wrap: break-word;
      padding: 4pt 5pt;
    }
    /* Encabezado superior (A1:P8) */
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
    /* Metadatos programa y proyecto (Filas 9 a 15) */
    td.info-lbl {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 12pt;
      font-weight: bold;
      color: #000000;
      text-align: center;
      vertical-align: middle;
    }
    td.info-val {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 11pt;
      color: #000000;
      text-align: left;
      vertical-align: middle;
    }
    td.info-val-bold {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 11pt;
      font-weight: bold;
      color: #000000;
      text-align: left;
      vertical-align: middle;
    }
    td.team-cell {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 11pt;
      color: #000000;
      text-align: left;
      vertical-align: top;
    }
    /* Encabezados de Matriz Pedagógica (Filas 16 y 17 — #404040) */
    td.mat-hdr {
      border: 0.5pt solid #000000;
      background: #404040;
      mso-pattern: auto none;
      font-family: Calibri, sans-serif;
      font-size: 10pt;
      font-weight: bold;
      color: #FFFFFF;
      text-align: center;
      vertical-align: middle;
    }
    td.mat-hdr-11 {
      border: 0.5pt solid #000000;
      background: #404040;
      mso-pattern: auto none;
      font-family: Calibri, sans-serif;
      font-size: 11pt;
      font-weight: bold;
      color: #FFFFFF;
      text-align: center;
      vertical-align: middle;
    }
    td.mat-hdr-9 {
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
    td.mat-hdr-8 {
      border: 0.5pt solid #000000;
      background: #404040;
      mso-pattern: auto none;
      font-family: Calibri, sans-serif;
      font-size: 8pt;
      font-weight: bold;
      color: #FFFFFF;
      text-align: center;
      vertical-align: middle;
    }
    /* Celdas de datos de la matriz */
    td.phase-cell {
      border: 0.5pt solid #000000;
      background: #F2F2F2;
      mso-pattern: auto none;
      font-family: Calibri, sans-serif;
      font-size: 10pt;
      font-weight: bold;
      color: #000000;
      text-align: center;
      vertical-align: middle;
    }
    td.cell-data {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 9pt;
      color: #000000;
      text-align: left;
      vertical-align: top;
    }
    td.cell-data-bold {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 9pt;
      font-weight: bold;
      color: #000000;
      text-align: left;
      vertical-align: top;
    }
    td.cell-center {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 9pt;
      color: #000000;
      text-align: center;
      vertical-align: middle;
    }
    td.cell-num {
      border: 0.5pt solid #000000;
      background: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 10pt;
      font-weight: bold;
      color: #000000;
      text-align: center;
      vertical-align: middle;
      mso-number-format: "#,##0";
    }
    /* Fila final de totales */
    td.tot-dark-right {
      border: 0.5pt solid #000000;
      background: #404040;
      mso-pattern: auto none;
      font-family: Calibri, sans-serif;
      font-size: 10pt;
      font-weight: bold;
      color: #FFFFFF;
      text-align: right;
      vertical-align: middle;
    }
    td.tot-dark-num {
      border: 0.5pt solid #000000;
      background: #404040;
      mso-pattern: auto none;
      font-family: Calibri, sans-serif;
      font-size: 11pt;
      font-weight: bold;
      color: #FFFFFF;
      text-align: center;
      vertical-align: middle;
      mso-number-format: "#,##0";
    }
    td.tot-dark-center {
      border: 0.5pt solid #000000;
      background: #404040;
      mso-pattern: auto none;
      font-family: Calibri, sans-serif;
      font-size: 11pt;
      font-weight: bold;
      color: #FFFFFF;
      text-align: center;
      vertical-align: middle;
      mso-number-format: "#,##0";
    }
    td.tot-dark-left {
      border: 0.5pt solid #000000;
      background: #404040;
      mso-pattern: auto none;
      font-family: Calibri, sans-serif;
      font-size: 9.5pt;
      font-weight: bold;
      color: #FFFFFF;
      text-align: left;
      vertical-align: middle;
    }
  `;

  // Anchos exactos de las 16 columnas (A..P) según GFPI-F-134 V05
  const colWidthsPx = [
    130, // A: Fase
    190, // B: Actividad de proyecto
    155, // C: Competencia
    230, // D: Resultados de aprendizaje
    235, // E: Saberes de conceptos y principios
    235, // F: Saberes de proceso
    235, // G: Criterios de evaluación
    195, // H: Actividades de aprendizaje
    95,  // I: Horas trabajo directo
    95,  // J: Horas trabajo independiente
    200, // K: Descripción de la evidencia
    185, // L: Estrategias didácticas activas
    150, // M: Ambiente
    165, // N: Materiales de formación
    135, // O: Instructores responsables
    155  // P: Observaciones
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
<meta name="Generator" content="SENA Portal Curricular Mobiliario GFPI-F-134 V05">
<!--[if gte mso 9]>
<xml>
  <x:ExcelWorkbook>
    <x:ExcelWorksheets>
      <x:ExcelWorksheet>
        <x:Name>FASE</x:Name>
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

  const boundary = '----=_NextPart_GFPI_F_134_V05_SENA';
  const wrappedLogo = wrapBase64(SENA_LOGO_GFPI135_BASE64);

  const mhtmlParts = [
    'MIME-Version: 1.0',
    `Content-Type: multipart/related; boundary="${boundary}"`,
    '',
    'This document is a Single File Web Page (MHTML) generated in official SENA GFPI-F-134 V05 format.',
    '',
    `--${boundary}`,
    'Content-Location: file:///C:/gfpi134/planeacion_pedagogica.htm',
    'Content-Transfer-Encoding: 7bit',
    'Content-Type: text/html; charset="utf-8"',
    '',
    toAsciiHtmlEntities(sheetHtml),
    '',
    `--${boundary}`,
    'Content-Location: file:///C:/gfpi134/logo-sena.png',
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
    filename: `Planeacion_Pedagogica_${curriculo.info.codigo || '922403'}_GFPI-F-134_V05.xls`
  };
}
