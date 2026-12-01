// ============================================================================
// EXPORTADOR OFICIAL SENA — FORMATO GUÍA DE APRENDIZAJE GFPI-F-135 V04
// Genera la estructura y estilos exactos del formato oficial GFPI-F-135 V04
// exclusivamente para descarga en PDF (@media print) y Word (.doc MHTML).
// NO modifica ni interfiere con la vista previa web de la guía.
// ============================================================================

import { SENA_LOGO_GFPI135_BASE64, SENA_LOGO_GFPI135_DATA_URI } from '../data/sena-logo-gfpi135.js';

function esc(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function stripEndDot(str) {
  return String(str || '').trim().replace(/\.+$/, '');
}

function wrapBase64(b64, lineLen = 76) {
  const chunks = [];
  for (let i = 0; i < b64.length; i += lineLen) {
    chunks.push(b64.slice(i, i + lineLen));
  }
  return chunks.join('\r\n');
}

function toAsciiHtmlEntities(str) {
  return String(str).replace(/[\u0080-\uFFFF]/g, ch => `&#${ch.charCodeAt(0)};`);
}

function getCurrentMonthYearEs() {
  const now = new Date();
  const meses = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];
  return `${meses[now.getMonth()]} de ${now.getFullYear()}`;
}

function getCleanProjectActivities(actsProyecto, planItem) {
  let cleanActs = [];
  if (Array.isArray(actsProyecto) && actsProyecto.length > 0) {
    cleanActs = actsProyecto.map(a => {
      if (!a) return '';
      if (typeof a === 'string') return a.trim();
      return (a.actividad_proyecto || a.actividad || a.nombre || '').trim();
    }).filter(Boolean);
  }
  if (cleanActs.length === 0 && planItem && planItem.actividad_proyecto) {
    cleanActs = [String(planItem.actividad_proyecto).trim()];
  }
  if (cleanActs.length === 0) {
    cleanActs = [
      'Desarrollar y fabricar soluciones de mobiliario funcional, ergonómico y sostenible según especificaciones técnicas y requerimientos de producción.'
    ];
  }
  return cleanActs;
}

function computeHourDistribution(horasTecnicas, horasTransversales) {
  const total = horasTecnicas + horasTransversales;
  const hReflexion = Math.max(4, Math.round(horasTecnicas * 0.08));
  const hContext = Math.max(6, Math.round(horasTecnicas * 0.14));
  const hAprop = Math.max(12, Math.round(horasTecnicas * 0.42) + Math.round(horasTransversales * 0.5));
  const hTransf = Math.max(12, total - hReflexion - hContext - hAprop);
  return { total, hReflexion, hContext, hAprop, hTransf };
}

/**
 * Construye el cuerpo HTML exacto del formato oficial SENA GFPI-F-135 V04
 * compartido entre la versión de impresión PDF y la exportación a Word (.doc).
 */
export function buildGfpi135BodyHTML(ctx) {
  const {
    rap,
    curriculo,
    nombreProyecto,
    macroproyecto,
    faseProyectoTag,
    trimInfo,
    actsProyecto,
    planItem,
    activeTransversales,
    horasTecnicas,
    horasTransversales,
    totalHorasGuia,
    centro,
    instructor
  } = ctx;

  const cleanActs = getCleanProjectActivities(actsProyecto, planItem);
  const actsInlineHtml = cleanActs.length === 1
    ? esc(stripEndDot(cleanActs[0]))
    : `<ul class="gfpi135-id-sublist">${cleanActs.map(a => `<li>${esc(stripEndDot(a))}.</li>`).join('')}</ul>`;

  const actsPlainText = cleanActs.map(a => stripEndDot(a)).join('; ');
  const actsTableHtml = cleanActs.length === 1
    ? `${esc(stripEndDot(cleanActs[0]))}.`
    : `<ul>${cleanActs.map(a => `<li>${esc(stripEndDot(a))}.</li>`).join('')}</ul>`;
  const herramientasTxt = (rap.herramientas_recomendadas && rap.herramientas_recomendadas.length > 0)
    ? rap.herramientas_recomendadas.join(', ')
    : 'Software CAD/CAM, herramientas de banco y corte, instrumentos de metrología';

  const conocimientosProceso = Array.isArray(rap.conocimientos_proceso) && rap.conocimientos_proceso.length > 0
    ? rap.conocimientos_proceso
    : [rap.resultado_aprendizaje];

  const conocimientosSaber = Array.isArray(rap.conocimientos_saber) && rap.conocimientos_saber.length > 0
    ? rap.conocimientos_saber
    : ['Normativa técnica del sector mobiliario, propiedades de materiales maderables y estándares de calidad.'];

  const { hReflexion, hContext, hAprop, hTransf } = computeHourDistribution(horasTecnicas, horasTransversales);
  const fechaControl = getCurrentMonthYearEs();
  const faseCompleta = `${faseProyectoTag}: ${trimInfo.fase}`;
  const guiaTag = planItem && planItem.guia_id ? planItem.guia_id : 'GA';

  const transversalesApropiacionTxt = activeTransversales.length > 0
    ? ` De forma paralela e integrada, se ejecutan las actividades formativas de las competencias transversales articuladas: ${activeTransversales.map(t => `<strong>${esc(t.rap_id.replace('-', ' '))}</strong> (${esc(stripEndDot(t.titulo_actividad))}: ${esc(stripEndDot(t.descripcion_actividad))})`).join('; ')}.`
    : '';

  const transversalesEvidenciasAprop = activeTransversales.length > 0
    ? `; junto con las evidencias de desempeño y conocimiento de las competencias transversales vinculadas (${activeTransversales.map(t => `${esc(t.rap_id.replace('-', ' '))}: ${esc(stripEndDot(t.evidencia))}`).join('; ')})`
    : '';

  const transversalesEvidenciasTransf = activeTransversales.length > 0
    ? `; y los entregables transversales integrados al proyecto (${activeTransversales.map(t => `${esc(t.rap_id.replace('-', ' '))}: ${esc(stripEndDot(t.evidencia))}`).join('; ')})`
    : '';

  return `
    <!-- ENCABEZADO DEL FORMATO -->
    <div class="gfpi135-doc-header">
      <p class="gfpi135-doc-title">PROCESO DE GESTIÓN DE FORMACIÓN PROFESIONAL INTEGRAL</p>
      <p class="gfpi135-doc-title">FORMATO GUÍA DE APRENDIZAJE</p>
    </div>

    <!-- 1. IDENTIFICACIÓN DE LA GUÍA DE APRENDIZAJE -->
    <p class="gfpi135-section-title">1. IDENTIFICACIÓN DE LA GUÍA DE APRENDIZAJE</p>
    <ul class="gfpi135-id-list">
      <li><strong>Denominación del Programa de Formación:</strong> ${esc(curriculo.info.denominacion)}.</li>
      <li><strong>Código del Programa de Formación:</strong> ${esc(curriculo.info.codigo)} (Versión ${esc(curriculo.info.version || '2')}).</li>
      <li><strong>Nombre del Proyecto Formativo (si aplica):</strong> ${esc(nombreProyecto)}${macroproyecto ? ` — ${esc(macroproyecto.nombre)} (${esc(macroproyecto.subtitulo)})` : ''}.</li>
      <li><strong>Fase del Proyecto (si aplica):</strong> ${esc(faseCompleta)}.</li>
      <li><strong>Actividad de Proyecto Formativo (si aplica):</strong> ${actsInlineHtml}${cleanActs.length === 1 ? '.' : ''}</li>
      <li>
        <strong>Competencia:</strong>
        <ul class="gfpi135-id-sublist">
          <li>${esc(rap.norma_codigo)} – ${esc(stripEndDot(rap.norma_nombre))}.</li>
          ${activeTransversales.map(t => `<li>${esc(t.codigo)} – ${esc(stripEndDot(t.competencia))}.</li>`).join('')}
        </ul>
      </li>
      <li>
        <strong>Resultados de Aprendizaje:</strong>
        <ul class="gfpi135-id-sublist">
          <li>${esc(rap.id)} – ${esc(stripEndDot(rap.resultado_aprendizaje))}.</li>
          ${activeTransversales.map(t => `<li>${esc(t.rap_id.replace('-', ' '))} – ${esc(stripEndDot(t.nombre_rap))}.</li>`).join('')}
        </ul>
      </li>
      <li><strong>Duración de la Guía de Aprendizaje (horas):</strong> ${totalHorasGuia} horas (${horasTecnicas} h técnicas${horasTransversales > 0 ? ` + ${horasTransversales} h transversales` : ''}).</li>
    </ul>

    <!-- 2. PRESENTACIÓN -->
    <p class="gfpi135-section-title tight">2. PRESENTACIÓN</p>
    <p class="gfpi135-body">
      Apreciado aprendiz: la industria de manufactura de mobiliario, transformación de madera maciza, tableros melamínicos y desarrollo de soluciones integrales de interiorismo demanda profesionales competentes capaces de planificar operaciones, modelar soluciones en software CAD 3D, programar maquinaria de control numérico CNC, ejecutar procesos de armado, tapicería, acabados superficiales y liderar sistemas de aseguramiento de calidad bajo metodologías Lean Manufacturing. En esta guía de aprendizaje (${esc(guiaTag)}), enfocada en <strong>"${esc(rap.actividad_clave)}"</strong>, usted fortalecerá sus habilidades y destrezas técnicas${activeTransversales.length > 0 ? `, articuladas integralmente con las competencias transversales: ${activeTransversales.map(t => `<strong>"${esc(t.competencia)}"</strong>`).join(', ')}` : ''}.
    </p>
    <p class="gfpi135-body">
      Esta guía orienta y organiza su proceso formativo relacionando sus conocimientos previos con nuevos saberes aplicados para el desarrollo de la evidencia principal: <em>"${esc(rap.producto_egresado || rap.evidencia)}"</em>${macroproyecto ? `, como aporte directo al macroproyecto <strong>"${esc(macroproyecto.nombre)}"</strong>` : ''}. Se le invita a asumir un rol activo mediante el trabajo autónomo sistemático y el aprendizaje colaborativo en equipo, asegurando rigor técnico, seguridad industrial (SST) y excelencia profesional para el sector de la madera y el mueble.
    </p>

    <!-- 3. FORMULACIÓN DE LAS ACTIVIDADES DE APRENDIZAJE -->
    <p class="gfpi135-section-title">3. FORMULACIÓN DE LAS ACTIVIDADES DE APRENDIZAJE</p>
    <p class="gfpi135-bullet-subtitle">&bull;&nbsp;&nbsp;Descripción de la(s) Actividad(es)</p>

    <!-- 3.1 Actividades de reflexión inicial -->
    <p class="gfpi135-subsection-title">3.1 Actividades de reflexión inicial:</p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Descripción de la actividad:</span> En este primer momento de sensibilización y reflexión sobre la importancia de <strong>${esc(rap.actividad_clave)}</strong> en la manufactura moderna de mobiliario, participe en el conversatorio técnico inicial y foro de discusión respondiendo a la pregunta orientadora: <em>"¿De qué manera la articulación entre el rigor técnico en la planeación y producción de mobiliario, el uso de tecnologías CAD/CAM/CNC y las competencias transversales garantiza productos competitivos, ergonómicos, seguros y sostenibles en la industria actual?"</em>. Socialice sus conclusiones con el grupo de trabajo.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Ambiente requerido:</span> Ambiente polivalente de formación / Sala de diseño y taller de mobiliario — ${esc(centro)}.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Estrategias o técnicas didácticas activas:</span> Pregunta orientadora, lluvia de ideas, mesa redonda y análisis de caso del sector madera y mueble.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Materiales de formación:</span> Computadores con acceso a plataforma LMS Institucional SENA (Zajuna), tablero acrílico, marcadores y libreta técnica de apuntes.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Material de apoyo:</span> Video documental sobre manufactura industrial de mobiliario 4.0, boletín sectorial de la cadena madera-mueble y documento del proyecto formativo.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Duración de la actividad:</span> ${hReflexion} horas.
    </p>

    <!-- 3.2 Actividades de contextualización -->
    <p class="gfpi135-subsection-title">3.2 Actividades de contextualización e identificación de conocimientos necesarios para el aprendizaje:</p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Descripción de la actividad:</span> A partir de una valoración diagnóstica de saberes previos, reconozca e identifique los conceptos clave necesarios para el abordaje de la competencia (${conocimientosSaber.map(s => esc(s)).join(' ')}), verificando tolerancias dimensionales (±0.5 mm), procedimientos de seguridad y salud en el trabajo (SST), uso obligatorio de elementos de protección personal (EPP) y el manejo de las herramientas y software requeridos: <strong>${esc(herramientasTxt)}</strong>.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Ambiente requerido:</span> Sala de diseño CAD/CAM y taller especializado de carpintería, mecanizado y ensamble de mobiliario.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Estrategias o técnicas didácticas activas:</span> Matriz SQA (Lo que Sé, lo que Quiero saber, lo que Aprendí), mapa conceptual, taller diagnóstico y socialización guiada.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Materiales de formación:</span> Estaciones de trabajo con ${esc(herramientasTxt)}, muestras físicas de madera maciza, tableros melamínicos MDP/MDF, herrajes técnicos e instrumentos de medición.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Material de apoyo:</span> Normas Técnicas Colombianas (NTC 4734, NTC 5038, NTC 1440), fichas técnicas de proveedores de tableros y herrajes, manuales de seguridad industrial (SST) y diseño curricular 922403 V2.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Duración de la actividad:</span> ${hContext} horas.
    </p>

    <!-- 3.3 Actividades de apropiación -->
    <p class="gfpi135-subsection-title">3.3 Actividades de apropiación:</p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Descripción de la actividad:</span> Mediante talleres teórico-prácticos y demostraciones guiadas en taller y laboratorio, apropie los procedimientos técnicos orientados a <strong>${esc(stripEndDot(rap.resultado_aprendizaje))}</strong>, ejecutando secuencialmente los procesos clave de la norma: ${conocimientosProceso.map((p, i) => `(${i + 1}) ${esc(stripEndDot(p))}`).join('; ')}.${transversalesApropiacionTxt}
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Ambiente requerido:</span> Taller de producción de mobiliario (madera maciza, mecanizado CNC, ensamble, tapicería y acabados) y laboratorio CAD/CAM del ${esc(centro)}.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Estrategias o técnicas didácticas activas:</span> Aprendizaje basado en proyectos (ABP), demostración práctica guiada por instructor, ejercicios procedimentales en estación de trabajo y trabajo colaborativo.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Materiales de formación:</span> Software y equipos técnicos (${esc(herramientasTxt)}), madera maciza seca (CH &le; 12%), tableros MDP/MDF, herrajes de unión, consumibles de taller, EPP reglamentarios y material pedagógico de las competencias transversales.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Material de apoyo:</span> Manuales de operación de maquinaria y software CAD/CAM/CNC, biblioteca digital SENA, videotutoriales técnicos y recursos de aprendizaje disponibles en LMS Zajuna.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Evidencias de aprendizaje:</span> Evidencia de conocimiento (respuesta a cuestionario técnico sobre normas, materiales y procedimientos de ${esc(rap.actividad_clave)}) y evidencia de desempeño (ejecución práctica verificada en estación de trabajo / taller)${transversalesEvidenciasAprop}.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Instrumentos de evaluación:</span> Cuestionario de evaluación técnica y Lista de verificación de desempeño (GFPI-F-023).
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Duración de la actividad:</span> ${hAprop} horas.
    </p>

    <!-- 3.4 Actividades de Transferencia del Conocimiento -->
    <p class="gfpi135-subsection-title">3.4 Actividades de Transferencia del Conocimiento:</p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Descripción de la actividad:</span> Transfiera y aplique de manera autónoma e integrada los conocimientos y habilidades adquiridos al proyecto formativo <strong>"${esc(nombreProyecto)}"</strong>${macroproyecto ? ` (${esc(macroproyecto.nombre)})` : ''}, en articulación con la actividad de proyecto <em>"${esc(actsPlainText)}"</em>. Desarrolle, verifique dimensional y funcionalmente, y sustente el producto final: <strong>${esc(stripEndDot(rap.evidencia))}</strong>, cumpliendo con los lineamientos técnicos, normativos, de calidad, seguridad industrial y gestión ambiental establecidos para la entrega en el LMS Zajuna y/o taller de producción.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Ambiente requerido:</span> Planta piloto de manufactura de mobiliario, estación digital CAD/CAM/CNC y ambiente virtual de aprendizaje LMS SENA (Zajuna).
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Estrategias o técnicas didácticas activas:</span> Desarrollo de prototipo y paquete técnico productivo, simulación de orden de producción industrial, coevaluación técnica y sustentación ante instructor.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Materiales de formación:</span> Estaciones informáticas (${esc(herramientasTxt)}), maquinaria de corte y mecanizado, materias primas maderables y herrajes del prototipo, instrumentos de metrología (calibrador pie de rey, flexómetro, escuadra, higrómetro) y EPP completos.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Material de apoyo:</span> Formatos institucionales de paquete técnico, planos de referencia del proyecto formativo, lista de chequeo de calidad GFPI-F-023 y repositorio técnico del centro de formación.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Evidencias de aprendizaje:</span> Evidencia de producto técnico: ${esc(stripEndDot(rap.evidencia))} (planos/archivos nativos .skp, .dwg, .step, .nc, informe técnico en PDF y/o prototipo físico verificado)${transversalesEvidenciasTransf}.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Instrumentos de evaluación:</span> Lista de chequeo de valoración de producto (GFPI-F-023) y rúbrica de evaluación integral SENA.
    </p>
    <p class="gfpi135-field">
      <span class="gfpi135-field-label">Duración de la actividad:</span> ${hTransf} horas.
    </p>

    <!-- 4. PLANTEAMIENTO DE EVIDENCIAS DE APRENDIZAJE PARA LA EVALUACIÓN EN EL PROCESO FORMATIVO -->
    <p class="gfpi135-section-title">4. PLANTEAMIENTO DE EVIDENCIAS DE APRENDIZAJE PARA LA EVALUACIÓN EN EL PROCESO FORMATIVO.</p>
    <table class="gfpi135-table eval-table">
      <colgroup>
        <col style="width: 14.5%;">
        <col style="width: 17.0%;">
        <col style="width: 15.7%;">
        <col style="width: 17.6%;">
        <col style="width: 17.4%;">
        <col style="width: 17.8%;">
      </colgroup>
      <thead>
        <tr>
          <th>Fase del proyecto formativo</th>
          <th>Actividad del proyecto formativo</th>
          <th>Actividad de Aprendizaje</th>
          <th>Evidencias de Aprendizaje</th>
          <th>Criterios de Evaluación</th>
          <th>Técnicas e Instrumentos de Evaluación</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>${esc(faseCompleta)}</td>
          <td>${actsTableHtml}</td>
          <td><strong>${esc(guiaTag)} — ${esc(rap.id)}:</strong> ${esc(rap.actividad_clave)}</td>
          <td>
            <strong>Evidencia de Producto y Desempeño:</strong><br>
            ${esc(stripEndDot(rap.evidencia))}.
          </td>
          <td>
            <ul>
              ${(rap.criterios_evaluacion || []).map(c => `<li>${esc(stripEndDot(c))}.</li>`).join('')}
            </ul>
          </td>
          <td>
            <strong>Técnica:</strong> Valoración de producto y observación directa de desempeño.<br><br>
            <strong>Instrumento:</strong> Lista de chequeo (GFPI-F-023) y cuestionario técnico.
          </td>
        </tr>
        ${activeTransversales.map(t => `
          <tr>
            <td>${esc(faseCompleta)}</td>
            <td>${actsTableHtml}</td>
            <td><strong>${esc(t.rap_id.replace('-', ' '))}:</strong> ${esc(t.titulo_actividad)}</td>
            <td>
              <strong>Evidencia de Desempeño / Producto:</strong><br>
              ${esc(stripEndDot(t.evidencia))}.
            </td>
            <td>
              <ul>
                ${(t.criterios && t.criterios.length > 0)
                  ? t.criterios.map(c => `<li>${esc(stripEndDot(c))}.</li>`).join('')
                  : `<li>Aplica los conocimientos y terminología del componente transversal articulados al proyecto formativo de mobiliario.</li>
                     <li>Estructura las evidencias de acuerdo con las normas técnicas y comunicativas institucionales.</li>`
                }
              </ul>
            </td>
            <td>
              <strong>Técnica:</strong> Valoración de evidencia integrada.<br><br>
              <strong>Instrumento:</strong> Lista de verificación / Rúbrica de evaluación SENA.
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>

    <!-- 5. GLOSARIO DE TÉRMINOS -->
    <p class="gfpi135-section-title">5. GLOSARIO DE TÉRMINOS</p>
    <p class="gfpi135-body">
      <strong>CAD/CAM (Computer-Aided Design / Manufacturing):</strong> integración de software de diseño digital paramétrico 3D y manufactura computarizada para la generación de geometrías y código numérico (G-Code) de maquinado.
    </p>
    <p class="gfpi135-body">
      <strong>Enrutador CNC:</strong> máquina herramienta de control numérico computarizado que ejecuta operaciones de corte, ranurado, vaciado y perforación en tableros y maderas con alta precisión y repetibilidad.
    </p>
    <p class="gfpi135-body">
      <strong>Ensambles RTA (Ready-To-Assemble):</strong> sistema de diseño constructivo modular desarmable que utiliza herrajes mecánicos (minifix, pernos, tarugos, excéntricas) permitiendo el transporte en plano y armado en destino.
    </p>
    <p class="gfpi135-body">
      <strong>Nesting:</strong> proceso algorítmico de anidamiento computarizado de piezas sobre láminas o tableros para optimizar el aprovechamiento de material maderable y reducir el porcentaje de retal.
    </p>
    <p class="gfpi135-body">
      <strong>OEE (Overall Equipment Effectiveness):</strong> métrica industrial de Lean Manufacturing que cuantifica la eficiencia productiva evaluando disponibilidad, rendimiento operativo y porcentaje de piezas conformes.
    </p>
    <p class="gfpi135-body">
      <strong>Recubrimiento Poliuretano (PU):</strong> sistema industrial bicomponente de acabado superficial de alta resistencia química, mecánica y estética aplicado en cabinas presurizadas sobre madera o tableros.
    </p>

    <!-- 6. REFERENTES BIBLIOGRÁFICOS -->
    <p class="gfpi135-section-title tight">6. REFERENTES BIBLIOGRÁFICOS</p>
    <p class="gfpi135-body">
      Groover, M. P. (2018). <em>Fundamentos de manufactura moderna: Materiales, procesos y sistemas</em>. McGraw-Hill Interamericana.
    </p>
    <p class="gfpi135-body">
      ICONTEC. (2020). <em>Normas Técnicas Colombianas para Mobiliario y Maderas (NTC 4734, NTC 5038, NTC 1440)</em>. Instituto Colombiano de Normas Técnicas y Certificación.
    </p>
    <p class="gfpi135-body">
      Ministerio de Agricultura y Desarrollo Rural. (2025). <em>Boletín Estadístico Forestal y Cadena Productiva de la Madera y el Mueble</em>. República de Colombia.
    </p>
    <p class="gfpi135-body">
      SENA. (2026). <em>Diseño Curricular del Programa Tecnología en Gestión de Procesos y Producción de Mobiliario (Código 922403 Versión 2)</em>. Dirección de Formación Profesional Integral. Centro Tecnológico del Mobiliario, Regional Antioquia.
    </p>

    <!-- 7. CONTROL DEL DOCUMENTO -->
    <p class="gfpi135-section-title tight">7. CONTROL DEL DOCUMENTO</p>
    <table class="gfpi135-table control-table">
      <colgroup>
        <col style="width: 12.7%;">
        <col style="width: 27.6%;">
        <col style="width: 16.0%;">
        <col style="width: 17.5%;">
        <col style="width: 26.2%;">
      </colgroup>
      <thead>
        <tr>
          <th></th>
          <th>Nombre</th>
          <th>Cargo</th>
          <th>Dependencia</th>
          <th>Fecha</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="row-label">Autor (es)</td>
          <td>${esc(instructor)}</td>
          <td>Instructor Experto Técnico / Equipo de Desarrollo Curricular de Mobiliario</td>
          <td>${esc(centro)}</td>
          <td>${esc(fechaControl)}</td>
        </tr>
      </tbody>
    </table>

    <!-- 8. CONTROL DE CAMBIOS -->
    <p class="gfpi135-section-title">8. CONTROL DE CAMBIOS <span class="gfpi135-section-note">(diligenciar únicamente si realiza ajustes a la guía)</span></p>
    <table class="gfpi135-table control-table">
      <colgroup>
        <col style="width: 12.7%;">
        <col style="width: 27.4%;">
        <col style="width: 15.9%;">
        <col style="width: 16.0%;">
        <col style="width: 8.2%;">
        <col style="width: 19.8%;">
      </colgroup>
      <thead>
        <tr>
          <th></th>
          <th>Nombre</th>
          <th>Cargo</th>
          <th>Dependencia</th>
          <th>Fecha</th>
          <th>Razón del Cambio</th>
        </tr>
      </thead>
      <tbody>
        <tr class="empty-row">
          <td class="row-label">Autor (es)</td>
          <td>&nbsp;</td>
          <td>&nbsp;</td>
          <td>&nbsp;</td>
          <td>&nbsp;</td>
          <td>&nbsp;</td>
        </tr>
      </tbody>
    </table>
  `;
}

/**
 * Envuelve el cuerpo GFPI-F-135 V04 en el contenedor oculto en pantalla
 * que se activa EXCLUSIVAMENTE en @media print mediante css/gfpi-f-135-export.css
 * con encabezado (Logo SENA) y pie de página (GFPI-F-135 V04) repetidos en cada página.
 */
export function renderGfpi135PrintHTML(ctx) {
  const bodyHtml = buildGfpi135BodyHTML(ctx);
  return `
    <div id="gfpi135PrintContainer" class="gfpi135-export-sheet">
      <table class="gfpi135-page-wrapper">
        <thead>
          <tr>
            <td>
              <div class="gfpi135-running-header">
                <img src="${SENA_LOGO_GFPI135_DATA_URI}" alt="SENA" width="62" height="59">
              </div>
            </td>
          </tr>
        </thead>
        <tfoot>
          <tr>
            <td>
              <div class="gfpi135-running-footer">
                GFPI-F-135 V04
              </div>
            </td>
          </tr>
        </tfoot>
        <tbody>
          <tr>
            <td>
              ${bodyHtml}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

/**
 * Genera el archivo Microsoft Word (.doc en formato MHTML multipart/related)
 * con encabezados y pies de página nativos de Word (Logo SENA + GFPI-F-135 V04),
 * márgenes exactos (3.14cm / 1.84cm / 2.5cm / 2.75cm), tipografía Calibri,
 * tablas con cabecera #262626 y todos los elementos del formato GFPI-F-135 V04.
 */
export function generateGfpi135WordMHTML(ctx) {
  const bodyHtml = buildGfpi135BodyHTML(ctx);
  const boundary = '----=_NextPart_GFPI_F_135_V04_SENA';
  const wrappedLogo = wrapBase64(SENA_LOGO_GFPI135_BASE64);

  const wordStyles = `
    @page WordSection1 {
      size: 612.0pt 792.0pt;
      margin: 3.14cm 1.84cm 2.5cm 2.75cm;
      mso-header-margin: 1.25cm;
      mso-footer-margin: 1.25cm;
      mso-header: url("header.htm") h1;
      mso-footer: url("header.htm") f1;
      mso-paper-source: 0;
    }
    div.WordSection1 {
      page: WordSection1;
    }
    body {
      font-family: Calibri, sans-serif;
      font-size: 11pt;
      color: #000000;
      line-height: 150%;
      margin: 0;
      padding: 0;
    }
    .gfpi135-doc-header {
      text-align: center;
      margin: 0 0 10pt 0;
    }
    p.gfpi135-doc-title {
      font-family: Calibri, sans-serif;
      font-size: 12pt;
      font-weight: bold;
      color: #000000;
      text-align: center;
      line-height: 150%;
      margin: 0;
      text-transform: uppercase;
    }
    p.gfpi135-section-title {
      font-family: Calibri, sans-serif;
      font-size: 12pt;
      font-weight: bold;
      color: #000000;
      text-align: justify;
      line-height: 150%;
      margin: 12pt 0 6pt 0;
      page-break-after: avoid;
    }
    p.gfpi135-section-title.tight {
      line-height: 115%;
    }
    span.gfpi135-section-note {
      font-weight: normal;
    }
    p.gfpi135-bullet-subtitle {
      font-family: Calibri, sans-serif;
      font-size: 12pt;
      font-weight: bold;
      color: #000000;
      text-align: justify;
      line-height: 150%;
      margin: 4pt 0 6pt 1.27cm;
      text-indent: -0.635cm;
      page-break-after: avoid;
    }
    p.gfpi135-subsection-title {
      font-family: Calibri, sans-serif;
      font-size: 12pt;
      font-weight: bold;
      color: #000000;
      text-align: justify;
      line-height: 150%;
      margin: 10pt 0 2pt 0;
      page-break-after: avoid;
    }
    ul.gfpi135-id-list {
      margin-top: 0;
      margin-bottom: 8pt;
      padding-left: 1.27cm;
    }
    ul.gfpi135-id-list li {
      font-family: Calibri, sans-serif;
      font-size: 12pt;
      line-height: 150%;
      color: #000000;
      text-align: justify;
      margin-bottom: 4pt;
    }
    ul.gfpi135-id-sublist {
      margin-top: 2pt;
      margin-bottom: 2pt;
      padding-left: 0.75cm;
    }
    ul.gfpi135-id-sublist li {
      font-family: Calibri, sans-serif;
      font-size: 11.5pt;
      line-height: 140%;
      color: #000000;
      text-align: justify;
      margin-bottom: 2pt;
    }
    p.gfpi135-body {
      font-family: Calibri, sans-serif;
      font-size: 12pt;
      line-height: 150%;
      color: #000000;
      text-align: justify;
      margin: 0 0 8pt 0;
    }
    p.gfpi135-field {
      font-family: Calibri, sans-serif;
      font-size: 11pt;
      line-height: 150%;
      color: #000000;
      text-align: justify;
      margin: 0 0 2pt 0.635cm;
    }
    span.gfpi135-field-label {
      font-weight: bold;
    }
    table.gfpi135-table {
      width: 100%;
      border-collapse: collapse;
      mso-table-layout-alt: fixed;
      mso-padding-alt: 4pt 5pt 4pt 5pt;
      margin: 8pt 0 12pt 0;
      font-family: Calibri, sans-serif;
    }
    table.gfpi135-table th {
      background: #262626;
      color: #FFFFFF;
      font-family: Calibri, sans-serif;
      font-size: 10.5pt;
      font-weight: bold;
      text-align: center;
      vertical-align: middle;
      border: solid #000000 0.5pt;
      padding: 5pt 4pt;
      line-height: 120%;
    }
    table.gfpi135-table td {
      background: #FFFFFF;
      color: #000000;
      font-family: Calibri, sans-serif;
      font-size: 9pt;
      line-height: 130%;
      text-align: left;
      vertical-align: top;
      border: solid #000000 0.5pt;
      padding: 4.5pt 4.5pt;
    }
    table.gfpi135-table td ul {
      margin: 0;
      padding-left: 12pt;
    }
    table.gfpi135-table td li {
      margin-bottom: 2pt;
      text-align: left;
    }
    table.gfpi135-table.control-table th {
      font-size: 11pt;
      padding: 5pt 6pt;
    }
    table.gfpi135-table.control-table td {
      font-size: 11pt;
      padding: 5pt 6pt;
      text-align: left;
      vertical-align: middle;
    }
    table.gfpi135-table.control-table td.row-label {
      font-weight: bold;
    }
    table.gfpi135-table.control-table tr.empty-row td {
      height: 22pt;
    }
  `;

  const mainDocHtml = `<!DOCTYPE html>
<html xmlns:v="urn:schemas-microsoft-com:vml"
      xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns:m="http://schemas.microsoft.com/office/2004/12/omml"
      xmlns="http://www.w3.org/TR/REC-html40"
      lang="es">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<meta name="ProgId" content="Word.Document">
<meta name="Generator" content="SENA Portal Curricular Mobiliario GFPI-F-135 V04">
<!--[if gte mso 9]>
<xml>
  <w:WordDocument>
    <w:View>Print</w:View>
    <w:Zoom>100</w:Zoom>
    <w:DoNotOptimizeForBrowser/>
  </w:WordDocument>
</xml>
<![endif]-->
<style>
${wordStyles}
</style>
</head>
<body lang="ES-CO">
<div class="WordSection1">
${bodyHtml}
</div>
</body>
</html>`;

  const headerFooterHtml = `<!DOCTYPE html>
<html xmlns:v="urn:schemas-microsoft-com:vml"
      xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40"
      lang="es">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<style>
  p.MsoHeader, p.MsoFooter {
    margin: 0;
    font-family: Calibri, sans-serif;
    font-size: 11pt;
    color: #000000;
    text-align: center;
  }
</style>
</head>
<body>
  <div style="mso-element:header" id="h1">
    <p class="MsoHeader" align="center" style="text-align:center;">
      <img src="logo-sena.png" width="62" height="59" style="width:1.64cm;height:1.56cm;" alt="SENA">
    </p>
  </div>
  <div style="mso-element:footer" id="f1">
    <p class="MsoFooter" align="center" style="text-align:center;font-family:Calibri,sans-serif;font-size:11pt;color:#000000;">
      GFPI-F-135 V04
    </p>
  </div>
</body>
</html>`;

  const mhtmlParts = [
    'MIME-Version: 1.0',
    `Content-Type: multipart/related; boundary="${boundary}"`,
    '',
    'This document is a Single File Web Page (MHTML) generated in official SENA GFPI-F-135 V04 format.',
    '',
    `--${boundary}`,
    'Content-Location: file:///C:/gfpi135/guia.htm',
    'Content-Transfer-Encoding: 7bit',
    'Content-Type: text/html; charset="utf-8"',
    '',
    toAsciiHtmlEntities(mainDocHtml),
    '',
    `--${boundary}`,
    'Content-Location: file:///C:/gfpi135/header.htm',
    'Content-Transfer-Encoding: 7bit',
    'Content-Type: text/html; charset="utf-8"',
    '',
    toAsciiHtmlEntities(headerFooterHtml),
    '',
    `--${boundary}`,
    'Content-Location: file:///C:/gfpi135/logo-sena.png',
    'Content-Transfer-Encoding: base64',
    'Content-Type: image/png',
    '',
    wrappedLogo,
    '',
    `--${boundary}--`,
    ''
  ];

  return mhtmlParts.join('\r\n');
}
