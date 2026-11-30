// ====================================================================
// ARTICULACIÓN OFICIAL DE COMPETENCIAS TRANSVERSALES EN GUÍAS TÉCNICAS
// Programa: Tecnología en Gestión de Procesos y Producción de Mobiliario (922403)
// Centro Tecnológico del Mobiliario — Regional Antioquia
// ====================================================================

export const GUIA_TRANSVERSAL_MAPPING = {
  'RAP-01': {
    // Caracterizar especificaciones técnicas (48h) - T1 (PLANEAR)
    default_transversal: 'RAP-T02',
    transversales: [
      {
        rap_id: 'RAP-T02',
        codigo: '240201524',
        competencia: 'Desarrollar procesos de comunicación eficaces y efectivos',
        nombre_rap: 'Argumentar en forma oral y escrita atendiendo las exigencias de situaciones comunicativas.',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (Comunicación): Sustentación de la Memoria Ergonómica y Dimensional del Mueble',
        descripcion_actividad: 'Redactar la memoria descriptiva de necesidades del usuario y defender oralmente los criterios ergonómicos, antropométricos y espaciales ante el comité de diseño, aplicando técnicas de argumentación estructurada.',
        evidencia: 'Documento técnico de especificaciones dimensionales y sustentación oral grabada en video (2-3 min).'
      },
      {
        rap_id: 'RAP-T01',
        codigo: '240201530',
        competencia: 'Inducción a la formación profesional integral',
        nombre_rap: 'Identificar la dinámica organizacional del SENA y el rol de la formación profesional integral.',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (Inducción): Proyecto de Vida y Articulación con la Cadena de Madera y Muebles',
        descripcion_actividad: 'Vincular las competencias del Tecnólogo con las oportunidades ocupacionales en plantas de manufactura de mobiliario a nivel nacional e internacional, construyendo el plan de vida laboral y profesional.',
        evidencia: 'Plan de vida formativo articulado a los roles y estaciones del proyecto formativo.'
      }
    ]
  },

  'RAP-02': {
    // Modelado digital 3D (48h) - T1 (PLANEAR)
    default_transversal: 'RAP-T14',
    transversales: [
      {
        rap_id: 'RAP-T14',
        codigo: '240202501',
        competencia: 'Interactuar en lengua inglesa de forma oral y escrita',
        nombre_rap: 'Comprender y producir textos técnicos breves en contextos laborales (Inglés 1).',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (Bilingüismo 1): Glosario Técnico de Modelado 3D y Nomenclatura de Partes en Inglés',
        descripcion_actividad: 'Elaborar un catálogo visual bilingüe con los términos técnicos de ensambles, despieces y operaciones CAD en software especializado (SketchUp, AutoCAD, SolidWorks: fillet, chamfer, joint, extrusion, assembly constraint).',
        evidencia: 'Ficha técnica bilingüe en formato PDF con glosario ilustrado de operaciones 3D y partes del mueble.'
      }
    ]
  },

  'RAP-03': {
    // Renderizado digital (48h) - T1 (PLANEAR)
    default_transversal: 'RAP-T03',
    transversales: [
      {
        rap_id: 'RAP-T03',
        codigo: '240201529',
        competencia: 'Gestionar procesos propios de la cultura emprendedora y empresarial',
        nombre_rap: 'Valorar la propuesta de negocio conforme a su impacto en el mercado y las capacidades individuales.',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (Emprendimiento): Brochure Comercial y Propuesta de Valor del Mobiliario',
        descripcion_actividad: 'Diseñar un brochure comercial de alta calidad visual integrando renders fotorrealistas del mueble en ambiente residencial/comercial, definiendo el segmento de mercado objetivo, propuesta de valor y precio sugerido.',
        evidencia: 'Portafolio o brochure comercial del producto con renders fotorrealistas y ficha de validación de mercado.'
      }
    ]
  },

  'RAP-04': {
    // Paquetes técnicos de producción (48h) - T2 (PLANEAR)
    default_transversal: 'RAP-T09',
    transversales: [
      {
        rap_id: 'RAP-T09',
        codigo: '240201528',
        competencia: 'Razonar cuantitativamente frente a situaciones susceptibles de ser tratadas de manera matemática',
        nombre_rap: 'Solucionar problemas del contexto productivo aplicando principios matemáticos.',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (Matemáticas Aplicadas): Cálculo de Rendimiento de Tableros y Factor de Desperdicio',
        descripcion_actividad: 'Calcular el área neta y bruta de las piezas del mueble, optimizar el patrón de corte (nesting) en tableros de MDP/madera maciza y determinar el porcentaje de desperdicio y costo unitario de material.',
        evidencia: 'Hoja de cálculo con fórmulas de cubicación en pies tablares / m2, porcentaje de aprovechamiento y lista BOM.'
      }
    ]
  },

  'RAP-05': {
    // Alistamiento y condiciones de mecanizado (240h) - T2 (PLANEAR)
    default_transversal: 'RAP-T07',
    transversales: [
      {
        rap_id: 'RAP-T07',
        codigo: '220601501',
        competencia: 'Aplicar prácticas de protección ambiental, seguridad y salud en el trabajo',
        nombre_rap: 'Implementar medidas de prevención y control de riesgos y de impactos ambientales en el lugar de trabajo.',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (SST y Ambiental): Matriz de Riesgos y Protocolo de Seguridad en Maquinaria de Madera',
        descripcion_actividad: 'Inspeccionar los sistemas de guardas de protección, parada de emergencia y extracción de polvo en sierras escuadradoras y tupís, formulando la matriz de peligros para trabajo con máquinas de corte y uso de EPP.',
        evidencia: 'Lista de chequeo de seguridad preoperacional de maquinaria y protocolo de gestión de viruta y aserrín.'
      }
    ]
  },

  'RAP-06': {
    // Asistir operaciones de mecanizado convencional (240h) - T3 (HACER)
    default_transversal: 'RAP-T05',
    transversales: [
      {
        rap_id: 'RAP-T05',
        codigo: '230101507',
        competencia: 'Generar hábitos saludables de vida mediante programas de actividad física',
        nombre_rap: 'Implementar un plan de ergonomía y pausas activas según las características de la función productiva.',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (Ergonomía): Higiene Postural y Manejo Seguro de Cargas en Taller',
        descripcion_actividad: 'Analizar las posturas forzadas y levantamiento repetitivo de piezas de madera pesadas en las máquinas de carpintería, aplicando rutinas de estiramiento y pausas activas diseñadas para operarios de taller.',
        evidencia: 'Registro fotográfico/bitácora de implementación de pausas activas y guía de levantamiento ergonómico de cargas.'
      }
    ]
  },

  'RAP-07': {
    // Transformar madera y mecanizado CNC (240h) - T3 (HACER)
    default_transversal: 'RAP-T14',
    transversales: [
      {
        rap_id: 'RAP-T14',
        codigo: '240202501',
        competencia: 'Interactuar en lengua inglesa de forma oral y escrita',
        nombre_rap: 'Intercambiar opiniones sobre situaciones técnicas y laborales en idioma inglés (Inglés 3).',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (Bilingüismo): Manual Técnico y Mensajes de Diagnóstico de Enrutador CNC en Inglés',
        descripcion_actividad: 'Interpretar códigos G y M, manuales de programación CAM y mensajes de advertencia de consolas CNC en inglés (spindle speed, tool path error, feed rate override, emergency limit switch), redactando el reporte técnico.',
        evidencia: 'Documento técnico bilingüe con la transcripción y solución de errores comunes de operación CNC en inglés.'
      }
    ]
  },

  'RAP-08': {
    // Alistar recursos para armado de estructuras (96h) - T4 (HACER)
    default_transversal: 'RAP-T07',
    transversales: [
      {
        rap_id: 'RAP-T07',
        codigo: '220601501',
        competencia: 'Aplicar prácticas de protección ambiental, seguridad y salud en el trabajo',
        nombre_rap: 'Controlar impactos ambientales y vertimientos en procesos productivos.',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (Manejo Ambiental): Manejo y Almacenamiento Seguro de Adhesivos Industriales',
        descripcion_actividad: 'Clasificar las fichas de datos de seguridad (MSDS / FDS) de colas vinílicas D3, adhesivos de contacto y poliuretanos, disponiendo zonas de ventilación y control de derrames conforme al SGA.',
        evidencia: 'Ficha de inspección de almacenamiento de sustancias químicas conforme al Sistema Globalmente Armonizado.'
      }
    ]
  },

  'RAP-09': {
    // Conformar estructuras de carpintería (144h) - T4 (HACER)
    default_transversal: 'RAP-T10',
    transversales: [
      {
        rap_id: 'RAP-T10',
        codigo: '220201501',
        competencia: 'Aplicación de conocimientos de las ciencias naturales de acuerdo con el contexto',
        nombre_rap: 'Explicar fenómenos físicos y propiedades de la materia en procesos de transformación técnica.',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (Física Aplicada): Resistencia Mecánica de Ensambles y Propiedades Higroscópicas',
        descripcion_actividad: 'Evaluar el comportamiento físico de maderas bajo esfuerzos de flexión, compresión y tracción en uniones mecánicas (espiga-caja vs tarugo), midiendo el punto de saturación de fibras y contracción volumétrica.',
        evidencia: 'Informe experimental de resistencia estática y variación dimensional de la probeta según humedad ambiental.'
      }
    ]
  },

  'RAP-10': {
    // Preensamblar componentes del mueble (96h) - T4 (HACER)
    default_transversal: 'RAP-T08',
    transversales: [
      {
        rap_id: 'RAP-T08',
        codigo: '220501046',
        competencia: 'Utilizar herramientas informáticas de acuerdo con las necesidades de manejo de información',
        nombre_rap: 'Aplicar funcionalidades de herramientas TIC de acuerdo con manuales y buenas prácticas.',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (TIC): Instructivo Digital de Ensamble RTA con Código QR',
        descripcion_actividad: 'Elaborar un instructivo digital interactivo paso a paso para el armado de módulos desarmables (RTA), accesible desde dispositivos móviles mediante código QR generado en plataforma digital.',
        evidencia: 'Manual de armado en formato PDF interactivo con código QR funcional y enlace a guía multimedia.'
      }
    ]
  },

  'RAP-11': {
    // Armar mueble según criterios de calidad (144h) - T5 (HACER)
    default_transversal: 'RAP-T06',
    transversales: [
      {
        rap_id: 'RAP-T06',
        codigo: '210201501',
        competencia: 'Ejercer derechos fundamentales del trabajo',
        nombre_rap: 'Practicar los derechos fundamentales en el trabajo según la Constitución y convenios internacionales.',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (Legislación Laboral): Jornada de Trabajo, Rendimientos y Dignidad Laboral',
        descripcion_actividad: 'Debatir sobre tiempos estándar de armado en líneas de ensamble, condiciones justas de trabajo, derecho de asociación y prevención de enfermedades profesionales en fábricas de muebles.',
        evidencia: 'Ensayo analítico sobre la articulación entre productividad industrial y garantía de derechos laborales en el sector.'
      }
    ]
  },

  'RAP-12': {
    // Alistar recursos para tapizado (48h) - T5 (HACER)
    default_transversal: 'RAP-T09',
    transversales: [
      {
        rap_id: 'RAP-T09',
        codigo: '240201528',
        competencia: 'Razonar cuantitativamente frente a situaciones matemáticas',
        nombre_rap: 'Resolver problemas matemáticos aplicados a áreas, densidades y rendimientos de materiales.',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (Matemáticas): Cubicación y Rendimiento de Espumas y Metraje Textil',
        descripcion_actividad: 'Calcular el metraje lineal de tela requerida considerando el ancho útil de rollo, sentido del pelo/trama y desperdicio en patronaje, así como el volumen y peso de bloques de espuma de poliuretano.',
        evidencia: 'Planilla de cálculo de corte textil con minimización de retales y cubicación de espuma por densidad.'
      }
    ]
  },

  'RAP-13': {
    // Forrar muebles con materiales de recubrimiento (96h) - T5 (HACER)
    default_transversal: 'RAP-T04',
    transversales: [
      {
        rap_id: 'RAP-T04',
        codigo: '240201526',
        competencia: 'Interactuar en el contexto productivo de acuerdo con principios éticos para cultura de paz',
        nombre_rap: 'Contribuir con el fortalecimiento de la cultura de paz a partir de la dignidad humana y el trabajo en equipo.',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (Ética y Trabajo en Equipo): Cooperación en Células de Tapizado Industrial',
        descripcion_actividad: 'Ejecutar operaciones en parejas de tapizado (tensionado simultáneo, forrado de curvas complejas), aplicando comunicación empática, resolución asertiva de discrepancias y respeto mutuo.',
        evidencia: 'Acta de autoevaluación y coevaluación del desempeño en equipo durante la jornada de tapizado.'
      }
    ]
  },

  'RAP-14': {
    // Finalizar mueble tapizado (48h) - T5 (HACER)
    default_transversal: 'RAP-T14',
    transversales: [
      {
        rap_id: 'RAP-T14',
        codigo: '240202501',
        competencia: 'Interactuar en lengua inglesa de forma oral y escrita',
        nombre_rap: 'Describir características del producto y condiciones de entrega en idioma inglés (Inglés 4).',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (Bilingüismo): Ficha de Control de Calidad y Embalaje de Mueble Tapizado en Inglés',
        descripcion_actividad: 'Redactar el checklist final de entrega técnica en inglés (welt seam alignment, tufting tension, fabric cleanability, protective corner packaging) para clientes de exportación.',
        evidencia: 'Checklist de inspección final bilingüe diligenciado y etiqueta técnica de embalaje normada.'
      }
    ]
  },

  'RAP-15': {
    // Acondicionar superficies para recubrimiento (96h) - T6 (VERIFICAR)
    default_transversal: 'RAP-T07',
    transversales: [
      {
        rap_id: 'RAP-T07',
        codigo: '220601501',
        competencia: 'Aplicar prácticas de protección ambiental, seguridad y salud en el trabajo',
        nombre_rap: 'Identificar mecanismos de control para factores de riesgo químico y partículas suspendidas.',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (Higiene Industrial): Control de Polvo Respirable y Uso de Filtros de Carbón Activado',
        descripcion_actividad: 'Estudiar las curvas granulométricas del polvillo de madera y masillas, verificando el funcionamiento de los sistemas de extracción ciclónica y el uso reglamentario de respiradores contra vapores orgánicos y partículas.',
        evidencia: 'Plan de mantenimiento preventivo de colectores de polvo y registro de dotación de protección respiratoria.'
      }
    ]
  },

  'RAP-16': {
    // Aplicar productos de recubrimiento (96h) - T6 (VERIFICAR)
    default_transversal: 'RAP-T10',
    transversales: [
      {
        rap_id: 'RAP-T10',
        codigo: '220201501',
        competencia: 'Aplicación de conocimientos de las ciencias naturales de acuerdo con situaciones del contexto',
        nombre_rap: 'Comprender los procesos químicos de polimerización y transferencia de calor en acabados industriales.',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (Química Aplicada): Viscosidad, Reacción de Curado Catalítico y Emisión de COVs',
        descripcion_actividad: 'Medir el tiempo de copa Ford #4 para ajuste de viscosidad de lacas catalizadas y poliuretanos, evaluando las reacciones exotérmicas de secado y calculando la reducción de emisiones de COVs con pinturas base agua.',
        evidencia: 'Reporte técnico de laboratorio de acabados con curvas de viscosidad vs temperatura y porcentaje de sólidos.'
      }
    ]
  },

  'RAP-17': {
    // Controlar puesta en marcha y ejecución del proceso productivo (192h) - T6 (VERIFICAR)
    default_transversal: 'RAP-T13',
    transversales: [
      {
        rap_id: 'RAP-T13',
        codigo: '240201064',
        competencia: 'Orientar investigación formativa según referentes técnicos',
        nombre_rap: 'Analizar información del proceso productivo formulando hipótesis y mediciones de eficiencia técnica.',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (Investigación Aplicada): Estudio de Tiempos y Medición de OEE en Planta',
        descripcion_actividad: 'Implementar un diseño de muestreo de trabajo para medir los tiempos de ciclo y cuellos de botella en la línea de fabricación de mobiliario, calculando la Eficiencia General de los Equipos (OEE) y proponiendo hipótesis de optimización.',
        evidencia: 'Informe de investigación aplicada con balanceo de línea de producción, diagrama de recorrido y cálculo de OEE.'
      }
    ]
  },

  'RAP-18': {
    // Validar conformidad del proceso productivo (192h) - T7 (ACTUAR)
    default_transversal: 'RAP-T11',
    transversales: [
      {
        rap_id: 'RAP-T11',
        codigo: '240201064',
        competencia: 'Orientar investigación formativa según referentes técnicos',
        nombre_rap: 'Proponer soluciones a las necesidades del contexto según los resultados de la investigación.',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (I+D+i): Diseño de Protocolos de Ensayos No Destructivos para Mobiliario',
        descripcion_actividad: 'Diseñar y ejecutar un protocolo experimental de verificación dimensional con calibrador pie de rey, galgas y ensayos de adherencia de película de pintura (corte en cruz ASTM D3359), validando la conformidad técnica de lotes.',
        evidencia: 'Ficha técnica de ensayo no destructivo con reporte estadístico de dispersión y carta de control X-R.'
      }
    ]
  },

  'RAP-19': {
    // Evaluar no conformidades (48h) - T7 (ACTUAR)
    default_transversal: 'RAP-T02',
    transversales: [
      {
        rap_id: 'RAP-T02',
        codigo: '240201524',
        competencia: 'Desarrollar procesos de comunicación eficaces y efectivos',
        nombre_rap: 'Relacionar los procesos comunicativos con criterios de lógica y pensamiento crítico en el análisis de fallos.',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (Comunicación Asertiva): Análisis Causa Raíz mediante Diagrama de Ishikawa y 5 Porqués',
        descripcion_actividad: 'Liderar una mesa de trabajo interdisciplinaria con operarios de planta para investigar la causa raíz de una no conformidad crítica (descuadre de cajones, desprendimiento de canto o ampollas en pintura), comunicando los hallazgos con rigor lógico.',
        evidencia: 'Informe de no conformidad con diagrama causa-efecto (espina de pescado) y matriz de los 5 Porqués.'
      }
    ]
  },

  'RAP-20': {
    // Implementar acciones correctivas y de mejora (96h) - T7 (ACTUAR)
    default_transversal: 'RAP-T03',
    transversales: [
      {
        rap_id: 'RAP-T03',
        codigo: '240201529',
        competencia: 'Gestionar procesos propios de la cultura emprendedora',
        nombre_rap: 'Implementar acciones de mejora continua e innovación que agreguen valor competitivo a la organización.',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (Innovación y Kaizen): Plan de Acción 5W2H y Dispositivos Poka-Yoke',
        descripcion_actividad: 'Formular e implementar un plan correctivo bajo metodología 5W2H (Qué, Por qué, Dónde, Cuándo, Quién, Cómo y Cuánto) y diseñar un tope mecánico o plantilla Poka-Yoke que impida el error de perforación en la estación de mecanizado.',
        evidencia: 'Plan matriz 5W2H validado con evidencia fotográfica del dispositivo a prueba de errores (Poka-Yoke).'
      }
    ]
  },

  'RAP-21': {
    // Dirigir control operativo y auditoría final (144h) - T7 (ACTUAR)
    default_transversal: 'RAP-T14',
    transversales: [
      {
        rap_id: 'RAP-T14',
        codigo: '240202501',
        competencia: 'Interactuar en lengua inglesa de forma oral y escrita',
        nombre_rap: 'Sustentar técnicamente proyectos productivos en lengua extranjera ante audiencias especializadas (Inglés 5).',
        horas: 48,
        titulo_actividad: 'Actividad de Integración (Bilingüismo): Pitch Comercial y Defensa Técnica del Proyecto Formativo en Inglés',
        descripcion_actividad: 'Realizar la sustentación ejecutiva del proyecto integral de mobiliario en inglés ante jurados del sector productivo y evaluadores institucionales, presentando indicadores de productividad, costos, calidad y prototipos fabricados.',
        evidencia: 'Video de sustentación en inglés (3-5 min) y diapositivas ejecutivas con ficha técnica internacional del producto.'
      }
    ]
  }
};
