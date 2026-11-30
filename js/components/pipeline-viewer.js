import { RAPS_TECNICOS } from '../data/normas-raps.js';

export class PipelineViewer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
  }

  render(programType = 'mobiliario') {
    if (!this.container) return;

    const stages = [
      {
        id: 'diseno_cad',
        title: '1. Caracterización Ergonómica, Bocetación y Diseño CAD 3D',
        color: 'var(--accent-cyan, #0ea5e9)',
        tag: 'Diseño Digital & CAD',
        fase_phva: 'FASE 1 (PLANEAR)',
        phva_bg: 'rgba(56, 189, 248, 0.18)',
        phva_color: '#38bdf8',
        phva_border: 'rgba(56, 189, 248, 0.45)',
        desc: 'Levantamiento de necesidades antropométricas del usuario, bocetación a mano alzada acotada, modelado 3D de piezas sólidas y renderizado fotorrealista para validación comercial.',
        raps: ['RAP-01', 'RAP-02', 'RAP-03'],
        hibrido_ia: 'Generación de conceptos visuales y moodboards de tendencias con IA generativa, modelado paramétrico asistido y renderizado en tiempo real.'
      },
      {
        id: 'paquetes_tecnicos',
        title: '2. Paquetes Técnicos, Despieces y Nesting CAM',
        color: 'var(--accent-purple, #8b5cf6)',
        tag: 'Ingeniería & CAM',
        fase_phva: 'FASE 1 (PLANEAR)',
        phva_bg: 'rgba(56, 189, 248, 0.18)',
        phva_color: '#38bdf8',
        phva_border: 'rgba(56, 189, 248, 0.45)',
        desc: 'Elaboración de planos normalizados de conjunto y explosionado, listas de despiece considerando cantos y veta, cálculo de optimización de corte (nesting) y hojas de ruta de producción.',
        raps: ['RAP-04', 'RAP-05'],
        hibrido_ia: 'Algoritmos computarizados de nesting para aprovechamiento de tableros superior al 88% y generación automatizada de listas de materiales (BOM).'
      },
      {
        id: 'mecanizado_cnc',
        title: '3. Transformación Mecánica y Maquinado en Enrutador CNC',
        color: 'var(--accent-amber, #f59e0b)',
        tag: 'Mecanizado & CNC',
        fase_phva: 'FASE 2 (HACER)',
        phva_bg: 'rgba(16, 185, 129, 0.18)',
        phva_color: '#10b981',
        phva_border: 'rgba(16, 185, 129, 0.45)',
        desc: 'Alistamiento y calibración de sierras escuadradoras, canteadoras, tupís y programación de centros de enrutado CNC de 3 ejes con tolerancias de ±0.5 mm y corte en seco verificado.',
        raps: ['RAP-06', 'RAP-07'],
        hibrido_ia: 'Simulación virtual 3D de colisiones en software CAM, control numérico asistido y sensores de parada automática por seguridad activa.'
      },
      {
        id: 'estructuras_madera',
        title: '4. Estructuras de Madera Maciza y Ensambles Tradicionales',
        color: 'var(--accent-blue, #2563eb)',
        tag: 'Estructuras & Uniones',
        fase_phva: 'FASE 2 (HACER)',
        phva_bg: 'rgba(16, 185, 129, 0.18)',
        phva_color: '#10b981',
        phva_border: 'rgba(16, 185, 129, 0.45)',
        desc: 'Selección de maderas con contenido de humedad entre 10% y 12%, trazado de uniones espiga-caja, finger-joint o cola de milano y prensado estructural con comprobación de diagonales.',
        raps: ['RAP-08', 'RAP-09'],
        hibrido_ia: 'Control higrométrico digital de maderas macizas y formulación de adhesivos estructurales D3/D4 de alta resistencia a tracción y flexión.'
      },
      {
        id: 'armado_modular',
        title: '5. Preensamble Modular, Herrajes Técnicos y Sistemas RTA',
        color: 'var(--accent-emerald, #10b981)',
        tag: 'Armado & Herrajes RTA',
        fase_phva: 'FASE 2 (HACER)',
        phva_bg: 'rgba(16, 185, 129, 0.18)',
        phva_color: '#10b981',
        phva_border: 'rgba(16, 185, 129, 0.45)',
        desc: 'Instalación de herrajes del sistema modular 32 mm (pernos minifix, tarugos, bisagras cierre suave, correderas telescópicas) y armado final con regulación de holguras perimetrales.',
        raps: ['RAP-10', 'RAP-11'],
        hibrido_ia: 'Manuales interactivos de ensamble para el usuario final accesibles mediante códigos QR con visualizadores 3D en dispositivos móviles.'
      },
      {
        id: 'tapiceria_confort',
        title: '6. Tapicería Integral, Confort y Acabados Textiles',
        color: 'var(--accent-rose, #f43f5e)',
        tag: 'Tapicería & Confort',
        fase_phva: 'FASE 2 (HACER)',
        phva_bg: 'rgba(16, 185, 129, 0.18)',
        phva_color: '#10b981',
        phva_border: 'rgba(16, 185, 129, 0.45)',
        desc: 'Instalación de sustentación elástica entretejida, acolchado con espumas técnicas D26/D30, forrado con tensión uniforme, detalles ornamentales (vivos, capitoneado) y embalaje de protección.',
        raps: ['RAP-12', 'RAP-13', 'RAP-14'],
        hibrido_ia: 'Patronaje digital computarizado para optimización de corte textil y espumas viscoelásticas con memoria de retorno.'
      },
      {
        id: 'recubrimientos_acabados',
        title: '7. Acondicionamiento de Superficies y Recubrimientos Industriales',
        color: 'var(--accent-orange, #f97316)',
        tag: 'Acabados & Pintura',
        fase_phva: 'FASE 3 (VERIFICAR)',
        phva_bg: 'rgba(245, 158, 11, 0.18)',
        phva_color: '#f59e0b',
        phva_border: 'rgba(245, 158, 11, 0.45)',
        desc: 'Lijado progresivo por etapas (granos 80 a 220), resane de imperfecciones, preparación de mezclas con viscosidad en copa Ford #4 y aplicación de poliuretano en cabina presurizada.',
        raps: ['RAP-15', 'RAP-16'],
        hibrido_ia: 'Monitoreo de espesor de película seca y formulaciones base agua de ultra bajo contenido de compuestos orgánicos volátiles (Low VOC).'
      },
      {
        id: 'calidad_mejora',
        title: '8. Control de Procesos en Planta, Trazabilidad y Mejora Continua (Lean)',
        color: 'var(--accent-indigo, #6366f1)',
        tag: 'Gestión & Mejora Lean',
        fase_phva: 'FASE 4 (ACTUAR)',
        phva_bg: 'rgba(168, 85, 247, 0.18)',
        phva_color: '#a855f7',
        phva_border: 'rgba(168, 85, 247, 0.45)',
        desc: 'Control de piso con cálculo de OEE, inspección estadística de lotes con ensayo ASTM D3359, análisis causa raíz (Ishikawa y 5 Porqués), planes 5W2H y dispositivos a prueba de errores (Poka-Yoke).',
        raps: ['RAP-17', 'RAP-18', 'RAP-19', 'RAP-20', 'RAP-21'],
        hibrido_ia: 'Digitalización de piso de planta con código de barras/RFID, tableros Andon en la nube y analítica predictiva de tiempos de ciclo.'
      }
    ];

    this.container.innerHTML = `
      <div class="pipeline-container">
        <div style="margin-bottom: 1.5rem; display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 1rem;">
          <div>
            <h2 style="font-size: 1.5rem; font-weight: 800; letter-spacing: -0.02em; color: #fff;">
              🏭 Pipeline Industrial de Gestión y Producción de Mobiliario
            </h2>
            <p style="color: var(--text-muted); font-size: 0.95rem;">
              Flujo técnico secuencial que articula las 8 Normas de Competencia Laboral y los 21 RAPs técnicos con manufactura avanzada y metodologías Lean.
            </p>
          </div>
          <span class="badge cyan" style="font-size: 0.8rem; padding: 0.4rem 0.8rem;">
            ✨ Centro Tecnológico del Mobiliario · SENA Antioquia
          </span>
        </div>

        ${stages.map((stage) => {
          return `
          <div class="pipeline-stage-card" style="border-left: 4px solid ${stage.color};">
            <div class="stage-header">
              <div class="stage-title">
                <span style="color: ${stage.color}; font-weight: 800;">${stage.title}</span>
                <span class="stage-pill" style="border: 1px solid ${stage.color}40; color: ${stage.color};">${stage.tag}</span>
              </div>
              <span style="font-size: 0.82rem; font-weight: 800; padding: 0.3rem 0.75rem; border-radius: 6px; background: ${stage.phva_bg}; color: ${stage.phva_color}; border: 1px solid ${stage.phva_border}; letter-spacing: 0.03em; display: inline-flex; align-items: center; gap: 0.35rem; box-shadow: 0 2px 6px rgba(0,0,0,0.25);">
                <span>📌</span> ${stage.fase_phva}
              </span>
            </div>

            <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1rem;">${stage.desc}</p>

            <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; padding: 0.85rem 1rem; margin-bottom: 1.25rem; display: flex; align-items: center; gap: 0.75rem;">
              <span style="font-size: 1.1rem;">⚡</span>
              <div>
                <strong style="color: var(--accent-cyan); font-size: 0.82rem; text-transform: uppercase; letter-spacing: 0.05em;">Innovación Tecnológica e Industria 4.0:</strong>
                <p style="font-size: 0.85rem; color: var(--text-main); margin-top: 0.15rem;">${stage.hibrido_ia}</p>
              </div>
            </div>

            <div>
              <div style="font-size: 0.8rem; font-weight: 700; color: var(--text-dim); text-transform: uppercase; margin-bottom: 0.75rem; letter-spacing: 0.04em;">Resultados de Aprendizaje (RAPs) Vinculados:</div>
              <div class="raps-grid">
                ${stage.raps.map(rapId => {
                  const rap = RAPS_TECNICOS[rapId];
                  if (!rap) return '';
                  return `
                    <div class="rap-card" onclick="window.app.showRapModal('${rapId}')">
                      <div>
                        <div class="rap-header">
                          <span class="rap-id">${rap.id}</span>
                          <span class="rap-hours">${rap.horas} Horas (${rap.creditos_competencia || Math.round(rap.horas/48)} Cr)</span>
                        </div>
                        <div class="rap-text">${rap.resultado_aprendizaje}</div>
                      </div>
                      <div>
                        <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 0.4rem;"><strong>Producto:</strong> ${rap.producto_egresado || rap.evidencia}</div>
                        <div class="rap-tags">
                          ${(rap.herramientas_recomendadas || ['Taller SENA', 'Norma Técnica']).map(tool => `<span class="rap-tag">${tool}</span>`).join('')}
                        </div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
          `;
        }).join('')}
      </div>
    `;
  }
}
