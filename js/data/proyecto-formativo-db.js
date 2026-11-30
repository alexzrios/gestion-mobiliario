// ====================================================================
// BASE DE DATOS Y GESTOR DE ESTADO DEL PROYECTO FORMATIVO SENA (GFPI-F-016)
// Programa: Tecnología en Gestión de Procesos y Producción de Mobiliario (922403)
// Centro Tecnológico del Mobiliario — Regional Antioquia (Itagüí)
// ====================================================================

export const PROYECTO_FORMATIVO_DEFAULT = {
  "codigo_formato": "GFPI-F-016",
  "version": "03",
  "info_basica": {
    "centro": "Centro Tecnológico del Mobiliario",
    "regional": "ANTIOQUIA - ITAGÜÍ",
    "nombre_proyecto": "DESARROLLO Y FABRICACIÓN DE SOLUCIONES DE MOBILIARIO FUNCIONAL, ERGONÓMICO Y SOSTENIBLE MEDIANTE PROCESOS DIGITALES CAD/CAM/CNC, SISTEMAS DE PRODUCCIÓN INDUSTRIAL Y MEJORA CONTINUA",
    "codigo_proyecto": "PRY-MOB-2026-SENA-016",
    "programa": "TECNOLOGÍA EN GESTIÓN DE PROCESOS Y PRODUCCIÓN DE MOBILIARIO",
    "codigo_programa": "922403",
    "version_programa": "2",
    "tiempo_ejecucion_horas": 3120,
    "creditos_totales": 65,
    "palabras_clave": "Mobiliario, Madera Maciza, Tableros Melamínicos MDP, CAD Paramétrico, CAM Nesting, Enrutador CNC, Ensambles Mecánicos, Herrajes RTA, Tapicería Ergonómica, Recubrimientos Industriales, Poliuretano, Trazabilidad, OEE, Lean Manufacturing, Kaizen, 5S, 5W2H, Poka-Yoke, Calidad, Industria 4.0."
  },
  "macroproyectos": [
    {
      "id": "L1",
      "nombre": "LÍNEA 1: MADERA MACIZA Y ESTRUCTURAS DE ALTA DURABILIDAD",
      "subtitulo": "Diseño, Ensambles Mecánicos Tradicionales y Acabados de Alto Rendimiento",
      "horas": 672,
      "creditos": 14,
      "guias_rango": "GUÍA 01 a GUÍA 09, 15, 16",
      "raps": [
        "RAP 01",
        "RAP 04",
        "RAP 05",
        "RAP 06",
        "RAP 08",
        "RAP 09",
        "RAP 15",
        "RAP 16"
      ],
      "entregables": [
        "Juego de comedor o silla en madera maciza ensamblada con uniones espiga-caja y finger-joint con tolerancias de ajuste verificadas.",
        "Planos técnicos acotados con vistas ortogonales, explosionadas y tablas de cubicación en pies tablares.",
        "Probeta de acabado con tinte al agua, sellador y laca catalizada o poliuretano con ensayo de adherencia de corte en cruz conforme a norma ASTM D3359."
      ]
    },
    {
      "id": "L2",
      "nombre": "LÍNEA 2: MOBILIARIO MODULAR MELAMÍNICO Y MAQUINADO CNC",
      "subtitulo": "Ingeniería de Producto, Enrutado CNC Nesting y Sistemas RTA (Ready-To-Assemble)",
      "horas": 816,
      "creditos": 17,
      "guias_rango": "GUÍA 02, 03, 04, 07, 10, 11, 17, 18",
      "raps": [
        "RAP 02",
        "RAP 03",
        "RAP 04",
        "RAP 07",
        "RAP 10",
        "RAP 11",
        "RAP 17",
        "RAP 18"
      ],
      "entregables": [
        "Mueble modular para cocina integral o clóset diseñado en CAD 3D paramétrico con simulación de apertura y detección de colisiones.",
        "Paquete de código numérico (G-Code) y maquinado en enrutador CNC de tableros melamínicos con aprovechamiento de corte superior al 88%.",
        "Módulo completamente armado y regulado con herrajes minifix, bisagras de cazoleta de cierre suave, correderas telescópicas y manual interactivo con código QR."
      ]
    },
    {
      "id": "L3",
      "nombre": "LÍNEA 3: MOBILIARIO TAPIZADO, CONFORT Y GESTIÓN INDUSTRIAL LEAN",
      "subtitulo": "Ergonomía, Tapicería Integral, Control de Procesos y Mejora Continua",
      "horas": 960,
      "creditos": 20,
      "guias_rango": "GUÍA 12 a GUÍA 14, 19 a 21",
      "raps": [
        "RAP 12",
        "RAP 13",
        "RAP 14",
        "RAP 19",
        "RAP 20",
        "RAP 21"
      ],
      "entregables": [
        "Butaca poltrona o sofá ergonómico tapizado con cinchado elástico de alta tensión, espumas de densidad D26/D30 y terminación capitoneada o con vivo perimetral.",
        "Tablero de control de piso de planta con medición de tiempos estándar, balanceo de líneas y cálculo de OEE (Eficiencia General de Equipos).",
        "Informe formal de análisis causa raíz (Ishikawa y 5 Porqués), plan de acción 5W2H y prototipo de dispositivo Poka-Yoke implementado en taller."
      ]
    }
  ],
  "problema": {
    "descripcion": "La industria del mueble y la madera en Colombia, concentrada en polos de desarrollo como el Valle de Aburrá, enfrenta desafíos estructurales de competitividad originados por la persistencia de procesos empíricos de fabricación, bajas tasas de automatización CAD/CAM/CNC, elevados porcentajes de desperdicio de tableros y madera maciza (que superan en promedio el 18%), y una limitada estandarización de métodos de control de calidad y trazabilidad. Esta brecha tecnológica genera reprocesos constantes, variabilidad dimensional en ensambles modulares, retrasos en tiempos de entrega y sobrecostos operativos que dificultan la inserción de las empresas en mercados globales y cadenas de valor de alta exigencia.",
    "pregunta_investigacion": "¿De qué manera el desarrollo de un proyecto formativo integral estructurado en tres líneas de manufactura industrial (Madera Maciza, Modular Melamínico CNC y Tapicería Ergonómica) permite al aprendiz dominar el ciclo PHVA completo, articulando herramientas CAD/CAM/CNC y metodologías Lean Manufacturing para transformar la productividad del sector mobiliario?",
    "causas": [
      "Persistencia de métodos tradicionales de despiece manual y corte sin optimización computarizada (nesting), generando mermas superiores al 18% en tableros y maderas.",
      "Brecha técnica en la programación y operación segura de centros de mecanizado / enrutadores CNC y maquinaria convencional de carpintería.",
      "Ausencia de sistemas estandarizados de control de piso de planta, balanceo de líneas, medición de OEE e investigación formal de causa raíz en no conformidades."
    ],
    "consecuencias": [
      "Sobrecostos de producción y pérdida de competitividad de las fábricas de muebles frente a productos importados.",
      "Desajustes e inconsistencias dimensionales en módulos RTA durante el ensamble final con insatisfacción del cliente.",
      "Vulnerabilidad operativa por accidentes laborales en máquinas de corte rotativas y baja eficiencia en tiempos de entrega."
    ]
  },
  "justificacion": "El Centro Tecnológico del Mobiliario del SENA, como referente nacional en la Red de Materiales para la Industria, responde a estos desafíos mediante la formación de Tecnólogos en Gestión de Procesos y Producción de Mobiliario con sólidas competencias en manufactura digital 4.0, operación y programación de maquinaria de control numérico (CNC), ingeniería de despieces y paquetes técnicos, supervisión de líneas de tapicería y acabados industriales, y aplicación de metodologías Lean Manufacturing. Este proyecto formativo articula la teoría pedagógica con la resolución práctica de prototipos funcionales reales en las 3 líneas medulares de la industria (madera maciza, modulares RTA y tapizados), generando egresados capaces de liderar la transformación productiva y la sostenibilidad en el sector empresarial.",
  "objetivos": {
    "general": "Desarrollar y fabricar soluciones de mobiliario funcional, ergonómico y sostenible aplicando herramientas de diseño digital CAD/CAM, mecanizado en enrutadores CNC y maquinaria convencional, ensambles modulares y de madera maciza, técnicas avanzadas de tapicería y acabados superficiales, e implementando sistemas de control de trazabilidad y mejora continua que eleven la productividad y competitividad del sector manufacturero.",
    "especificos": [
      "Caracterizar requerimientos de diseño, modelar prototipos 3D paramétricos y estructurar paquetes técnicos de despiece y fabricación con optimización de patrones de corte.",
      "Mecanizar piezas y componentes en maquinaria convencional de carpintería y centros de enrutado CNC bajo estrictas normas de seguridad y tolerancias métricas.",
      "Conformar estructuras en madera maciza, preensamblar y armar mobiliario modular integrando herrajes técnicos, sistemas RTA y accesorios de unión estandarizados.",
      "Ejecutar procesos integrales de tapizado de confort con sustentación elástica, espumas técnicas y acabados textiles de alta precisión ergonómica.",
      "Acondicionar superficies y aplicar productos de recubrimiento industrial (tintes, selladores y poliuretanos) en cabina presurizada cumpliendo normativas ambientales.",
      "Supervisar el proceso productivo en planta mediante indicadores OEE, evaluar no conformidades con herramientas causa-raíz e implementar planes de mejora 5W2H y Poka-Yoke."
    ]
  },
  "alcance": {
    "beneficiarios_directos": "Aprendices del programa tecnológico SENA, quienes desarrollan un perfil integral y portafolio de prototipos físicos y digitales altamente valorados por empresas de fabricación y diseño de mobiliario.",
    "beneficiarios_indirectos": "Empresas micro, pequeñas y medianas de la industria de la madera y el mueble en Colombia, que acceden a talento humano calificado para modernizar sus líneas de producción y reducir desperdicios.",
    "impacto_social": "Generación de empleo técnico calificado y digno en la cadena forestal-madera-mueble, promoviendo la formalización laboral y la cultura de seguridad industrial.",
    "impacto_economico": "Incremento del rendimiento de materias primas mediante nesting computarizado, reducción de mermas y aumento de la capacidad exportadora del mueble colombiano.",
    "impacto_ambiental": "Uso eficiente de recursos maderables con aprovechamiento superior al 88%, adecuada gestión de residuos (aserrín, viruta, retales) y sustitución progresiva de solventes aromáticos por recubrimientos ecológicos de bajo VOC.",
    "impacto_tecnologico": "Apropiación e incorporación efectiva de tecnologías CAD/CAM/CNC, mantenimiento productivo total (TPM) y digitalización de la trazabilidad en piso de planta."
  },
  "restricciones_riesgos": [
    {
      "id": 1,
      "nombre": "Variabilidad en la calidad y humedad de la madera maciza suministrada.",
      "descripcion": "El ingreso de maderas con contenidos de humedad superiores al 12% o con defectos no clasificados (alabeos, nudos muertos, grietas) puede provocar deformaciones posteriores en las estructuras ensambladas.",
      "alternativa_solucion": "Implementar un protocolo riguroso de recepción con medición higrométrica en 5 puntos de la tabla y aclimatación en taller antes del mecanizado, clasificando los lotes según normas de calidad de maderas comerciales."
    },
    {
      "id": 2,
      "nombre": "Riesgos de accidentes en maquinaria rotativa de corte (sierras, tupís, cuchillas).",
      "descripcion": "La operación de equipos de mecanizado a altas velocidades implica riesgo de atrapamiento o contacto con herramientas cortantes si no se respetan los protocolos de seguridad.",
      "alternativa_solucion": "Certificación preoperacional obligatoria en uso de empujadores de seguridad, verificación de cuchillos divisores y guardas, protocolo LOTO de bloqueo de energía y uso estricto de EPP reglamentario."
    },
    {
      "id": 3,
      "nombre": "Descalibración o errores dimensionales en trayectorias CNC.",
      "descripcion": "Una mala fijación de piezas o error en la compensación del radio de la fresa puede generar descuadre en ensambles minifix o desportillado de melaminas.",
      "alternativa_solucion": "Simulación virtual 3D previa en el software CAM, verificación de la presión de vacío de la mesa y ejecución de pruebas piloto en material de sacrificio antes de cortar los lotes definitivos."
    }
  ],
  "productos_resultados": {
    "descripcion_general": "Los productos del proyecto son prototipos tangibles y paquetes técnicos auditables elaborados a lo largo de las 4 fases del ciclo PHVA:",
    "fases": [
      {
        "fase": "Fase 1: Planear (Trimestres I y II)",
        "producto": "Paquetes técnicos completos: Bocetos ergonómicos, modelos 3D paramétricos, renders comerciales, planos normados en vista explosionada, tablas de despiece con factores de optimización y hojas de ruta de mecanizado.",
        "evaluacion": "Verificación de la coherencia métrica, tolerancias de ensamble, normas de dibujo técnico y rendimiento óptimo en tablero."
      },
      {
        "fase": "Fase 2: Hacer (Trimestres III, IV y V)",
        "producto": "Prototipos fabricados y ensamblados: Lote de piezas mecanizadas en maquinaria convencional y CNC, estructuras en madera maciza ensambladas y prensadas, módulos modulares RTA armados con herrajes regulados y mueble tapizado con confort ergonómico.",
        "evaluacion": "Inspección de escuadre, tolerancias de ±0.5 mm, solidez de uniones mecánicas, simetría y tensión de tapizado."
      },
      {
        "fase": "Fase 3: Verificar (Trimestre VI)",
        "producto": "Muebles con acabados superficiales y sistema de control de planta: Muebles con recubrimiento de fondo y laca poliuretano de brillo controlado y sin defectos, acompañados del tablero de control de piso y cálculo del indicador OEE.",
        "evaluacion": "Ensayos no destructivos de adherencia (ASTM D3359), medición de espesor de película seca y balanceo de líneas."
      },
      {
        "fase": "Fase 4: Actuar (Trimestre VII)",
        "producto": "Auditoría de calidad y entrega final: Informe consolidado de no conformidades con matriz 5W2H, dispositivo Poka-Yoke implementado y defensa técnica pública de los prototipos ante jurado evaluador.",
        "evaluacion": "Sustentación técnica, pertinencia de la mejora continua implementada y calidad integral del producto entregado."
      }
    ]
  },
  "innovacion_gestion": {
    "resuelve_necesidad": {
      "pregunta": "¿El proyecto resuelve una necesidad del sector productivo?",
      "criterio": "Respuesta fundamentada en el estado del arte y necesidades reales de las plantas de mobiliario.",
      "respuesta": "SI"
    },
    "mejora_proceso": {
      "pregunta": "¿El proyecto mejora el proceso/producto/servicio existente?",
      "criterio": "Efecto transformador en reducción de desperdicios, tiempos de ciclo y precisión métrica.",
      "respuesta": "SI"
    },
    "nuevas_tecnicas": {
      "pregunta": "¿El proyecto involucra el uso de nuevas técnicas y tecnologías de proceso?",
      "criterio": "Incorporación de diseño paramétrico 3D, nesting CAM, enrutado CNC y metodologías Lean.",
      "respuesta": "SI"
    },
    "proteccion_industrial": {
      "pregunta": "¿Los productos finales son susceptibles a protección industrial y/o derechos de autor?",
      "criterio": "Posibilidad de registro de diseños industriales y modelos de utilidad ante la SIC.",
      "respuesta": "SI"
    },
    "posicionamiento_mercado": {
      "pregunta": "¿Los productos obtenidos en el proyecto pueden ser posicionados en el mercado?",
      "criterio": "Los prototipos cuentan con la calidad comercial requerida para competir en el mercado residencial y corporativo.",
      "respuesta": "SI"
    }
  },
  "valoracion_productiva": {
    "satisface_cliente": {
      "pregunta": "¿Con el desarrollo del proyecto se puede satisfacer la necesidad de un cliente potencial?",
      "criterio": "Capacidad de generar líneas comerciales personalizadas para hogares, oficinas y espacios comerciales.",
      "respuesta": "SI"
    },
    "viabilidad_negocio": {
      "pregunta": "¿Viabilidad de proyecto para plan de negocio?",
      "criterio": "Condiciones para dar origen a unidades productivas y empresas de manufactura de mobiliario.",
      "respuesta": "ALTA"
    }
  },
  "planeacion_proyecto": [
    {
      "numero": 1,
      "guia_id": "GA01",
      "guia_label": "Guía 01",
      "fase": "PLANEAR",
      "trimestre": "I",
      "rap_tecnico_id": "RAP-01",
      "rap_tecnico": "RAP 01: Caracterizar especificaciones técnicas del mobiliario según necesidades del usuario y requerimientos del proyecto.",
      "competencia_tecnica": "220103081 Proyectar paquetes de producción de mobiliario de acuerdo con técnicas de diseño y tipo de software",
      "rap_transversal_id": "RAP-T02",
      "rap_transversal": "RAP T02: Desarrollar procesos de comunicación eficaces y efectivos en contextos laborales.",
      "competencia_transversal": "240201524 Desarrollar procesos de comunicación eficaces y efectivos",
      "horas": 48,
      "actividades": [
        "Levantar el perfil ergonómico y antropométrico del usuario mediante tablas estandarizadas de percentiles.",
        "Elaborar bocetos conceptuales acotados a mano alzada definiendo vistas ortogonales y proporciones espaciales.",
        "Diligenciar la ficha técnica de caracterización dimensional con especificaciones preliminares de materiales."
      ],
      "actividad_proyecto": "Levantar el perfil ergonómico y antropométrico del usuario mediante tablas estandarizadas de percentiles."
    },
    {
      "numero": 2,
      "guia_id": "GA02",
      "guia_label": "Guía 02",
      "fase": "PLANEAR",
      "trimestre": "I",
      "rap_tecnico_id": "RAP-02",
      "rap_tecnico": "RAP 02: Desarrollar modelos digitales tridimensionales del mobiliario según requerimientos de diseño y representación técnica.",
      "competencia_tecnica": "220103081 Proyectar paquetes de producción de mobiliario de acuerdo con técnicas de diseño y tipo de software",
      "rap_transversal_id": "RAP-T14",
      "rap_transversal": "RAP T14: Producir y comprender textos técnicos en inglés aplicados al modelado digital.",
      "competencia_transversal": "240202501 Interactuar en lengua inglesa de forma oral y escrita",
      "horas": 48,
      "actividades": [
        "Modelar cada componente del mueble como sólido paramétrico independiente en software CAD 3D.",
        "Configurar relaciones de posición mecánicas y verificar la ausencia de interferencias en ensambles cinemáticos.",
        "Organizar la estructura del modelo mediante capas y jerarquías normalizadas listas para ingeniería de detalle."
      ],
      "actividad_proyecto": "Modelar cada componente del mueble como sólido paramétrico independiente en software CAD 3D."
    },
    {
      "numero": 3,
      "guia_id": "GA03",
      "guia_label": "Guía 03",
      "fase": "PLANEAR",
      "trimestre": "I",
      "rap_tecnico_id": "RAP-03",
      "rap_tecnico": "RAP 03: Renderizar modelos digitales de mobiliario según criterios de visualización y requerimientos de presentación del proyecto.",
      "competencia_tecnica": "220103081 Proyectar paquetes de producción de mobiliario de acuerdo con técnicas de diseño y tipo de software",
      "rap_transversal_id": "RAP-T03",
      "rap_transversal": "RAP T03: Valorar la propuesta de negocio y propuesta de valor comercial.",
      "competencia_transversal": "240201529 Gestionar procesos propios de la cultura emprendedora",
      "horas": 48,
      "actividades": [
        "Aplicar mapas de textura respetando el sentido de veta de maderas y propiedades ópticas de materiales.",
        "Configurar la iluminación de escena, cámaras con encuadre fotográfico y parámetros de renderizado fotorrealista.",
        "Elaborar el catálogo visual o brochure de presentación comercial del mobiliario en entorno arquitectónico."
      ],
      "actividad_proyecto": "Aplicar mapas de textura respetando el sentido de veta de maderas y propiedades ópticas de materiales."
    },
    {
      "numero": 4,
      "guia_id": "GA04",
      "guia_label": "Guía 04",
      "fase": "PLANEAR",
      "trimestre": "II",
      "rap_tecnico_id": "RAP-04",
      "rap_tecnico": "RAP 04: Estructurar paquetes técnicos de producción del mobiliario según especificaciones del producto y requerimientos de fabricación.",
      "competencia_tecnica": "220103081 Proyectar paquetes de producción de mobiliario de acuerdo con técnicas de diseño y tipo de software",
      "rap_transversal_id": "RAP-T09",
      "rap_transversal": "RAP T09: Solucionar problemas cuantitativos y de optimización de materiales.",
      "competencia_transversal": "240201528 Razonar cuantitativamente frente a situaciones matemáticas",
      "horas": 48,
      "actividades": [
        "Generar planos de fabricación normados con vistas explosionadas, acotado completo y cuadro de rotulación.",
        "Elaborar la lista de despiece calculando descuentos por cantos y sentido de veta para corte.",
        "Optimizar los patrones de corte de tableros (nesting) calculando el rendimiento y la lista de herrajes (BOM)."
      ],
      "actividad_proyecto": "Generar planos de fabricación normados con vistas explosionadas, acotado completo y cuadro de rotulación."
    },
    {
      "numero": 5,
      "guia_id": "GA05",
      "guia_label": "Guía 05",
      "fase": "PLANEAR",
      "trimestre": "II",
      "rap_tecnico_id": "RAP-05",
      "rap_tecnico": "RAP 05: Establecer condiciones para el mecanizado de piezas según especificaciones técnicas y requerimientos del proceso.",
      "competencia_tecnica": "220103056 Operar máquinas de carpintería de acuerdo con técnicas de mecanizado",
      "rap_transversal_id": "RAP-T07",
      "rap_transversal": "RAP T07: Implementar medidas de seguridad y salud en el trabajo en talleres de corte.",
      "competencia_transversal": "220601501 Aplicar prácticas de protección ambiental, seguridad y salud en el trabajo",
      "horas": 240,
      "actividades": [
        "Inspeccionar sistemas mecánicos, topes, guías y elementos de seguridad preoperacional de maquinaria de corte.",
        "Montar y calibrar herramientas de corte (discos de sierra, fresas, cuchillas) aplicando bloqueo de energía LOTO.",
        "Ajustar velocidades de avance y rotación conforme a la dureza del material y tipo de mecanizado requerido."
      ],
      "actividad_proyecto": "Inspeccionar sistemas mecánicos, topes, guías y elementos de seguridad preoperacional de maquinaria de corte."
    },
    {
      "numero": 6,
      "guia_id": "GA06",
      "guia_label": "Guía 06",
      "fase": "HACER",
      "trimestre": "III",
      "rap_tecnico_id": "RAP-06",
      "rap_tecnico": "RAP 06: Asistir operaciones de mecanizado de material según indicaciones técnicas, condiciones de seguridad y especificaciones de producción.",
      "competencia_tecnica": "220103056 Operar máquinas de carpintería de acuerdo con técnicas de mecanizado",
      "rap_transversal_id": "RAP-T05",
      "rap_transversal": "RAP T05: Desarrollar hábitos saludables e higiene postural en labores de mecanizado.",
      "competencia_transversal": "230101507 Generar hábitos saludables de vida mediante programas de actividad física",
      "horas": 240,
      "actividades": [
        "Operar escuadradoras, planeadoras y regruesadoras alimentando el material con empujadores de seguridad.",
        "Verificar dimensiones y escuadre a 90° con calibrador pie de rey y escuadras de taller.",
        "Monitorear los sistemas de extracción de virutas manteniendo la zona de trabajo despejada."
      ],
      "actividad_proyecto": "Operar escuadradoras, planeadoras y regruesadoras alimentando el material con empujadores de seguridad."
    },
    {
      "numero": 7,
      "guia_id": "GA07",
      "guia_label": "Guía 07",
      "fase": "HACER",
      "trimestre": "III",
      "rap_tecnico_id": "RAP-07",
      "rap_tecnico": "RAP 07: Transformar madera y sus derivados según especificaciones técnicas y normativa de seguridad vigente.",
      "competencia_tecnica": "220103056 Operar máquinas de carpintería de acuerdo con técnicas de mecanizado",
      "rap_transversal_id": "RAP-T14",
      "rap_transversal": "RAP T14: Interpretar códigos G y mensajes técnicos de máquinas CNC en inglés.",
      "competencia_transversal": "240202501 Interactuar en lengua inglesa de forma oral y escrita",
      "horas": 240,
      "actividades": [
        "Programar trayectorias CAM de corte, ranurado y barrenado generando el código G verificado.",
        "Calibrar el punto de origen y la mesa de sujeción por vacío en el enrutador CNC.",
        "Mecanizar lotes de piezas de madera y tableros melamínicos con tolerancia dimensional de ±0.5 mm."
      ],
      "actividad_proyecto": "Programar trayectorias CAM de corte, ranurado y barrenado generando el código G verificado."
    },
    {
      "numero": 8,
      "guia_id": "GA08",
      "guia_label": "Guía 08",
      "fase": "HACER",
      "trimestre": "IV",
      "rap_tecnico_id": "RAP-08",
      "rap_tecnico": "RAP 08: Alistar recursos para armado de estructuras de carpintería de acuerdo con procedimientos técnicos y normativa de seguridad vigente.",
      "competencia_tecnica": "220103057 Armar estructuras de carpintería de acuerdo con normativa y procedimientos técnicos",
      "rap_transversal_id": "RAP-T07",
      "rap_transversal": "RAP T07: Manejo seguro y almacenamiento normado de sustancias químicas y adhesivos.",
      "competencia_transversal": "220601501 Aplicar prácticas de protección ambiental, seguridad y salud en el trabajo",
      "horas": 96,
      "actividades": [
        "Acondicionar el banco de ensamble, calzas de protección y juegos de prensas sargento de apriete.",
        "Clasificar y marcar las piezas de madera maciza con signos de taller comprobando humedad con higrómetro.",
        "Preparar y verificar las propiedades del adhesivo estructural conforme a su ficha técnica."
      ],
      "actividad_proyecto": "Acondicionar el banco de ensamble, calzas de protección y juegos de prensas sargento de apriete."
    },
    {
      "numero": 9,
      "guia_id": "GA09",
      "guia_label": "Guía 09",
      "fase": "HACER",
      "trimestre": "IV",
      "rap_tecnico_id": "RAP-09",
      "rap_tecnico": "RAP 09: Conformar estructuras de carpintería según procedimientos técnicos, especificaciones del proyecto y normativa vigente.",
      "competencia_tecnica": "220103057 Armar estructuras de carpintería de acuerdo con normativa y procedimientos técnicos",
      "rap_transversal_id": "RAP-T10",
      "rap_transversal": "RAP T10: Comprender fenómenos mecánicos y resistencia de materiales en uniones de madera.",
      "competencia_transversal": "220201501 Aplicación de conocimientos de las ciencias naturales de acuerdo con situaciones del contexto",
      "horas": 144,
      "actividades": [
        "Ajustar uniones mecánicas (espiga-caja, finger-joint) aplicando película uniforme de pegamento.",
        "Efectuar el prensado estructural verificando la igualdad de diagonales y la coplanaridad del bastidor.",
        "Retirar excedentes de adhesivo antes del curado definitivo manteniendo limpias las piezas vistas."
      ],
      "actividad_proyecto": "Ajustar uniones mecánicas (espiga-caja, finger-joint) aplicando película uniforme de pegamento."
    },
    {
      "numero": 10,
      "guia_id": "GA10",
      "guia_label": "Guía 10",
      "fase": "HACER",
      "trimestre": "IV",
      "rap_tecnico_id": "RAP-10",
      "rap_tecnico": "RAP 10: Preensamblar componentes del mueble de acuerdo con especificaciones técnicas.",
      "competencia_tecnica": "220103069 Armar muebles de acuerdo con procedimiento técnico y normativa",
      "rap_transversal_id": "RAP-T08",
      "rap_transversal": "RAP T08: Crear instructivos digitales de ensamble accesibles con código QR.",
      "competencia_transversal": "220501046 Utilizar herramientas informáticas de acuerdo con el manejo de información",
      "horas": 96,
      "actividades": [
        "Instalar pernos minifix, tarugos y bases de bisagras de cazoleta en los orificios del sistema 32 mm.",
        "Fijar correderas telescópicas en costados de módulos asegurando paralelismo y retroceso normado.",
        "Verificar el encaje en seco de frentes y piezas estructurales asegurando uniones al ras."
      ],
      "actividad_proyecto": "Instalar pernos minifix, tarugos y bases de bisagras de cazoleta en los orificios del sistema 32 mm."
    },
    {
      "numero": 11,
      "guia_id": "GA11",
      "guia_label": "Guía 11",
      "fase": "HACER",
      "trimestre": "V",
      "rap_tecnico_id": "RAP-11",
      "rap_tecnico": "RAP 11: Armar mueble de acuerdo con especificaciones técnicas y criterios de calidad.",
      "competencia_tecnica": "220103069 Armar muebles de acuerdo con procedimiento técnico y normativa",
      "rap_transversal_id": "RAP-T06",
      "rap_transversal": "RAP T06: Analizar condiciones laborales y derechos en líneas de armado industrial.",
      "competencia_transversal": "210201501 Ejercer derechos fundamentales del trabajo",
      "horas": 144,
      "actividades": [
        "Bloquear los pernos de unión con torque controlado e instalar el espaldar garantizando rigidez.",
        "Montar y calibrar puertas y frentes de cajón regulando holguras perimetrales uniformes de 2 mm.",
        "Instalar manijas, zócalos y patas niveladoras verificando la nivelación horizontal y vertical."
      ],
      "actividad_proyecto": "Bloquear los pernos de unión con torque controlado e instalar el espaldar garantizando rigidez."
    },
    {
      "numero": 12,
      "guia_id": "GA12",
      "guia_label": "Guía 12",
      "fase": "HACER",
      "trimestre": "V",
      "rap_tecnico_id": "RAP-12",
      "rap_tecnico": "RAP 12: Alistar recursos y componentes para el tapizado de muebles según carta de producción, especificaciones técnicas y procedimientos de trabajo.",
      "competencia_tecnica": "220103053 Tapizar muebles de acuerdo con procedimiento técnico y especificaciones técnicas",
      "rap_transversal_id": "RAP-T09",
      "rap_transversal": "RAP T09: Calcular áreas de tela y cubicación de espumas técnicas.",
      "competencia_transversal": "240201528 Razonar cuantitativamente frente a situaciones matemáticas",
      "horas": 48,
      "actividades": [
        "Calibrar la presión neumática de grapadoras e inspeccionar mecanismos de seguridad de disparo.",
        "Trazar y cortar patrones textiles considerando el hilo y sentido de textura con mínimo desperdicio.",
        "Cortar y perfilar bloques de espuma de poliuretano conforme a los requerimientos de confort."
      ],
      "actividad_proyecto": "Calibrar la presión neumática de grapadoras e inspeccionar mecanismos de seguridad de disparo."
    },
    {
      "numero": 13,
      "guia_id": "GA13",
      "guia_label": "Guía 13",
      "fase": "HACER",
      "trimestre": "V",
      "rap_tecnico_id": "RAP-13",
      "rap_tecnico": "RAP 13: Forrar muebles con materiales de recubrimiento según especificaciones técnicas y técnicas de tapizado.",
      "competencia_tecnica": "220103053 Tapizar muebles de acuerdo con procedimiento técnico y especificaciones técnicas",
      "rap_transversal_id": "RAP-T04",
      "rap_transversal": "RAP T04: Desarrollar trabajo en equipo y resolución pacífica de diferencias en taller.",
      "competencia_transversal": "240201526 Interactuar en el contexto productivo de acuerdo con principios éticos",
      "horas": 96,
      "actividades": [
        "Instalar el sistema de sustentación elástica entretejiendo cinchas con tensión constante.",
        "Fijar las capas de espuma al armazón con adhesivo de contacto especial para tapicería.",
        "Tensionar y grapar telas de tapizado desde el centro a las esquinas logrando superficies sin arrugas."
      ],
      "actividad_proyecto": "Instalar el sistema de sustentación elástica entretejiendo cinchas con tensión constante."
    },
    {
      "numero": 14,
      "guia_id": "GA14",
      "guia_label": "Guía 14",
      "fase": "HACER",
      "trimestre": "V",
      "rap_tecnico_id": "RAP-14",
      "rap_tecnico": "RAP 14: Finalizar mueble tapizado según diseño, especificaciones técnicas y requerimientos de calidad y entrega.",
      "competencia_tecnica": "220103053 Tapizar muebles de acuerdo con procedimiento técnico y especificaciones técnicas",
      "rap_transversal_id": "RAP-T14",
      "rap_transversal": "RAP T14: Redactar fichas técnicas de embalaje y cuidado de telas en inglés.",
      "competencia_transversal": "240202501 Interactuar en lengua inglesa de forma oral y escrita",
      "horas": 48,
      "actividades": [
        "Instalar vivos decorativos, capitoneado con botones y cerrar la base inferior con tela cambrel.",
        "Inspeccionar la limpieza y ausencia de manchas o grapas visibles en el mueble tapizado.",
        "Colocar protectores de esquinas y envolver el mueble con film stretch para despacho."
      ],
      "actividad_proyecto": "Instalar vivos decorativos, capitoneado con botones y cerrar la base inferior con tela cambrel."
    },
    {
      "numero": 15,
      "guia_id": "GA15",
      "guia_label": "Guía 15",
      "fase": "VERIFICAR",
      "trimestre": "VI",
      "rap_tecnico_id": "RAP-15",
      "rap_tecnico": "RAP 15: Acondicionar superficies del proyecto de mobiliario según condiciones de seguridad, especificaciones del fabricante y normativa ambiental.",
      "competencia_tecnica": "220103055 Aplicar producto de recubrimiento de acuerdo con procedimiento técnico y especificaciones técnicas",
      "rap_transversal_id": "RAP-T07",
      "rap_transversal": "RAP T07: Control de polvillo respirable y uso reglamentario de filtros de protección.",
      "competencia_transversal": "220601501 Aplicar prácticas de protección ambiental, seguridad y salud en el trabajo",
      "horas": 96,
      "actividades": [
        "Lijar la madera en secuencia progresiva de granos siguiendo el sentido de la fibra.",
        "Corregir imperfecciones con masilla del color de la madera y nivelar las superficies.",
        "Despolvorear con aire filtrado y paño tack-cloth verificando humedad inferior al 12%."
      ],
      "actividad_proyecto": "Lijar la madera en secuencia progresiva de granos siguiendo el sentido de la fibra."
    },
    {
      "numero": 16,
      "guia_id": "GA16",
      "guia_label": "Guía 16",
      "fase": "VERIFICAR",
      "trimestre": "VI",
      "rap_tecnico_id": "RAP-16",
      "rap_tecnico": "RAP 16: Aplicar productos de recubrimiento en superficies del proyecto de mobiliario según procedimientos establecidos, características del mobiliario y especificaciones del fabricante.",
      "competencia_tecnica": "220103055 Aplicar producto de recubrimiento de acuerdo con procedimiento técnico y especificaciones técnicas",
      "rap_transversal_id": "RAP-T10",
      "rap_transversal": "RAP T10: Comprender procesos de polimerización, catálisis y control de COVs en pinturas.",
      "competencia_transversal": "220201501 Aplicación de conocimientos de las ciencias naturales de acuerdo con el contexto",
      "horas": 96,
      "actividades": [
        "Dosificar catalizadores y diluyentes verificando viscosidad en copa Ford #4.",
        "Aplicar fondo y laca en cabina de pintura presurizada manteniendo solape y distancia regular.",
        "Inspeccionar el acabado seco comprobando ausencia de piel de naranja, escurridos o hervidos."
      ],
      "actividad_proyecto": "Dosificar catalizadores y diluyentes verificando viscosidad en copa Ford #4."
    },
    {
      "numero": 17,
      "guia_id": "GA17",
      "guia_label": "Guía 17",
      "fase": "VERIFICAR",
      "trimestre": "VI",
      "rap_tecnico_id": "RAP-17",
      "rap_tecnico": "RAP 17: Controlar puesta en marcha y ejecución del proceso productivo según parámetros establecidos y normativa de seguridad vigente.",
      "competencia_tecnica": "220601035 Controlar el desarrollo del proceso productivo de acuerdo con técnicas de trazabilidad y parámetros operativos",
      "rap_transversal_id": "RAP-T13",
      "rap_transversal": "RAP T13: Medir tiempos de ciclo y calcular el OEE como investigación formativa aplicada.",
      "competencia_transversal": "240201064 Orientar investigación formativa según referentes técnicos",
      "horas": 192,
      "actividades": [
        "Supervisar el flujo continuo de piezas en piso de planta mediante hojas de ruta y trazabilidad por código.",
        "Calcular los factores de disponibilidad, rendimiento y calidad obteniendo el OEE de la línea.",
        "Identificar y balancear cuellos de botella ajustando la carga de trabajo de las estaciones."
      ],
      "actividad_proyecto": "Supervisar el flujo continuo de piezas en piso de planta mediante hojas de ruta y trazabilidad por código."
    },
    {
      "numero": 18,
      "guia_id": "GA18",
      "guia_label": "Guía 18",
      "fase": "ACTUAR",
      "trimestre": "VII",
      "rap_tecnico_id": "RAP-18",
      "rap_tecnico": "RAP 18: Validar conformidad del proceso productivo según especificaciones técnicas.",
      "competencia_tecnica": "220601035 Controlar el desarrollo del proceso productivo de acuerdo con técnicas de trazabilidad y parámetros operativos",
      "rap_transversal_id": "RAP-T11",
      "rap_transversal": "RAP T11: Diseñar protocolos de ensayo y muestreo estadístico de calidad.",
      "competencia_transversal": "240201064 Orientar investigación formativa según referentes técnicos",
      "horas": 192,
      "actividades": [
        "Ejecutar muestreos estadísticos de lotes de producto terminado midiendo variables dimensionales críticas.",
        "Realizar ensayos no destructivos de adherencia por corte en cruz (ASTM D3359) en acabados.",
        "Emitir certificados de liberación de calidad o actas de retención de lotes no conformes."
      ],
      "actividad_proyecto": "Ejecutar muestreos estadísticos de lotes de producto terminado midiendo variables dimensionales críticas."
    },
    {
      "numero": 19,
      "guia_id": "GA19",
      "guia_label": "Guía 19",
      "fase": "ACTUAR",
      "trimestre": "VII",
      "rap_tecnico_id": "RAP-19",
      "rap_tecnico": "RAP 19: Evaluar no conformidades del proceso productivo según desvíos normativos, criticidad en riesgos operacionales, recurrencia de fallos físicos, humanos y organizativos, y validación probatoria.",
      "competencia_tecnica": "220601093 Coordinar acciones correctivas y de mejora del proceso productivo según sistema de gestión y procedimientos técnicos",
      "rap_transversal_id": "RAP-T02",
      "rap_transversal": "RAP T02: Comunicar asertivamente hallazgos y análisis lógicos de causas raíz.",
      "competencia_transversal": "240201524 Desarrollar procesos de comunicación eficaces y efectivos",
      "horas": 48,
      "actividades": [
        "Documentar el reporte de no conformidad cuantificando el costo y número de piezas defectuosas.",
        "Construir el diagrama de Ishikawa (6M) analizando causas potenciales de la falla.",
        "Aplicar la metodología de los 5 Porqués hasta identificar la causa raíz sistémica."
      ],
      "actividad_proyecto": "Documentar el reporte de no conformidad cuantificando el costo y número de piezas defectuosas."
    },
    {
      "numero": 20,
      "guia_id": "GA20",
      "guia_label": "Guía 20",
      "fase": "ACTUAR",
      "trimestre": "VII",
      "rap_tecnico_id": "RAP-20",
      "rap_tecnico": "RAP 20: Implementar acciones correctivas y de mejora conforme al informe de causas, impacto estratégico, normativas y procedimientos técnicos.",
      "competencia_tecnica": "220601093 Coordinar acciones correctivas y de mejora del proceso productivo según sistema de gestión y procedimientos técnicos",
      "rap_transversal_id": "RAP-T03",
      "rap_transversal": "RAP T03: Formular iniciativas Kaizen e innovaciones que reduzcan costos de desperdicio.",
      "competencia_transversal": "240201529 Gestionar procesos propios de la cultura emprendedora",
      "horas": 96,
      "actividades": [
        "Formular el plan de acción correctiva 5W2H con responsables, plazos y costos de implementación.",
        "Diseñar e instalar topes mecánicos o dispositivos a prueba de errores (Poka-Yoke) en la máquina.",
        "Actualizar la ficha técnica de proceso estandarizando la nueva práctica operativa en planta."
      ],
      "actividad_proyecto": "Formular el plan de acción correctiva 5W2H con responsables, plazos y costos de implementación."
    },
    {
      "numero": 21,
      "guia_id": "GA21",
      "guia_label": "Guía 21",
      "fase": "ACTUAR",
      "trimestre": "VII",
      "rap_tecnico_id": "RAP-21",
      "rap_tecnico": "RAP 21: Dirigir control operativo y la mejora continua mediante el seguimiento de planes, la evaluación de resultados y la difusión de informes institucionales.",
      "competencia_tecnica": "220601093 Coordinar acciones correctivas y de mejora del proceso productivo según sistema de gestión y procedimientos técnicos",
      "rap_transversal_id": "RAP-T14",
      "rap_transversal": "RAP T14: Sustentar técnicamente los resultados del proyecto integral en inglés.",
      "competencia_transversal": "240202501 Interactuar en lengua inglesa de forma oral y escrita",
      "horas": 144,
      "actividades": [
        "Consolidar el informe final de auditoría de planta con indicadores de productividad, costos y calidad.",
        "Exhibir los prototipos físicos fabricados comprobando cumplimiento de especificaciones del cliente.",
        "Sustentar técnicamente el proyecto integral ante el comité evaluador institucional y sectorial."
      ],
      "actividad_proyecto": "Consolidar el informe final de auditoría de planta con indicadores de productividad, costos y calidad."
    }
  ],
  "recursos_estimados": {
    "herramientas": [
      { "id": 1, "descripcion": "Juego de formones de carpintería (6, 12, 18, 25 mm)", "unidad": "Juego", "cantidad": 15, "valor_unitario": 120000, "valor_total": 1800000 },
      { "id": 2, "descripcion": "Escuadras combinadas y de precisión de 12 pulgadas", "unidad": "Unidad", "cantidad": 20, "valor_unitario": 75000, "valor_total": 1500000 },
      { "id": 3, "descripcion": "Prensas sargento de barra de 1000 mm y esquineras", "unidad": "Unidad", "cantidad": 30, "valor_unitario": 110000, "valor_total": 3300000 },
      { "id": 4, "descripcion": "Grapadoras neumáticas serie 71/80 con mangueras y racores", "unidad": "Unidad", "cantidad": 10, "valor_unitario": 350000, "valor_total": 3500000 },
      { "id": 5, "descripcion": "Pistolas de aspersión HVLP por gravedad para acabados", "unidad": "Unidad", "cantidad": 8, "valor_unitario": 420000, "valor_total": 3360000 }
    ],
    "equipos": [
      { "id": 1, "descripcion": "Centro de mecanizado / Enrutador CNC de 3 ejes con mesa de vacío 1300x2500 mm", "unidad": "Unidad", "cantidad": 1, "valor_unitario": 85000000, "valor_total": 85000000 },
      { "id": 2, "descripcion": "Sierra escuadradora de disco inclinable con incisor de 3200 mm", "unidad": "Unidad", "cantidad": 2, "valor_unitario": 28000000, "valor_total": 56000000 },
      { "id": 3, "descripcion": "Canteadora automática de cantos rectos con perfilador y pulidor", "unidad": "Unidad", "cantidad": 1, "valor_unitario": 42000000, "valor_total": 42000000 },
      { "id": 4, "descripcion": "Planeadora de madera de 400 mm y regruesadora industrial", "unidad": "Unidad", "cantidad": 2, "valor_unitario": 18000000, "valor_total": 36000000 },
      { "id": 5, "descripcion": "Cabina presurizada de pintura con cortina de agua y secado", "unidad": "Unidad", "cantidad": 1, "valor_unitario": 35000000, "valor_total": 35000000 },
      { "id": 6, "descripcion": "Estaciones de trabajo de cómputo con software CAD/CAM paramétrico", "unidad": "Unidad", "cantidad": 30, "valor_unitario": 4500000, "valor_total": 135000000 }
    ],
    "materiales": [
      { "id": 1, "descripcion": "Tableros melamínicos MDP de 15 mm y 18 mm (2.44 x 1.83 m)", "unidad": "Tablero", "cantidad": 60, "valor_unitario": 190000, "valor_total": 11400000 },
      { "id": 2, "descripcion": "Madera maciza aserrada seca en horno (Roble / Teca / Pino)", "unidad": "Pie Tablar", "cantidad": 800, "valor_unitario": 14000, "valor_total": 11200000 },
      { "id": 3, "descripcion": "Herrajes de unión (Pernos minifix, tarugos, bisagras cierre suave, correderas)", "unidad": "Kit", "cantidad": 40, "valor_unitario": 180000, "valor_total": 7200000 },
      { "id": 4, "descripcion": "Espumas de poliuretano de alta densidad D26 y D30", "unidad": "Bloque", "cantidad": 30, "valor_unitario": 120000, "valor_total": 3600000 },
      { "id": 5, "descripcion": "Telas y recubrimientos sintéticos para tapicería de alto tráfico", "unidad": "Metro", "cantidad": 150, "valor_unitario": 45000, "valor_total": 6750000 },
      { "id": 6, "descripcion": "Selladores, tintes al agua y lacas de poliuretano industrial", "unidad": "Galón", "cantidad": 25, "valor_unitario": 140000, "valor_total": 3500000 }
    ],
    "talento_humano": [
      { "id": 1, "especialidad": "Instructor Técnico en Diseño CAD/CAM y Mecanizado CNC", "cantidad": 2 },
      { "id": 2, "especialidad": "Instructor Técnico en Carpintería y Ensambles en Madera", "cantidad": 2 },
      { "id": 3, "especialidad": "Instructor Técnico en Tapicería y Confort Ergonómico", "cantidad": 1 },
      { "id": 4, "especialidad": "Instructor Técnico en Acabados y Recubrimientos Industriales", "cantidad": 1 },
      { "id": 5, "especialidad": "Instructor Técnico en Gestión de Calidad y Lean Manufacturing", "cantidad": 1 },
      { "id": 6, "especialidad": "Instructores de Componente Clave y Transversal (Bilingüismo, TIC, SST, Ética)", "cantidad": 4 }
    ]
  },
  "rubros_presupuestales": [
    { "rubro": "Herramientas y Accesorios de Taller", "valor": 13460000, "financiacion": "Presupuesto SENA Formación Regular" },
    { "rubro": "Equipos de Alta Tecnología y Software CAD/CAM", "valor": 389000000, "financiacion": "Inversión Red de Conocimiento Materiales para la Industria" },
    { "rubro": "Materiales Consumibles para Prototipos", "valor": 43650000, "financiacion": "Rubro de Materiales de Formación Centro Tecnológico del Mobiliario" },
    { "rubro": "Talento Humano (Planta y Contratistas)", "valor": 180000000, "financiacion": "Presupuesto Operativo Regional Antioquia" }
  ],
  "equipo_formulador": [
    {
      "nombre": "Andrea Yadira Varón Flórez",
      "doc_identidad": "43.567.890",
      "especialidad": "Profesional Diseño y Producción Curricular",
      "centro": "Centro Tecnológico del Mobiliario",
      "regional": "ANTIOQUIA"
    },
    {
      "nombre": "Andrés Fernando Londoño Cardona",
      "doc_identidad": "71.234.567",
      "especialidad": "Instructor del Componente Específico - Maquinaria y CNC",
      "centro": "Centro Tecnológico del Mobiliario",
      "regional": "ANTIOQUIA"
    },
    {
      "nombre": "Anuar Benjamín Hassan Madera",
      "doc_identidad": "98.765.432",
      "especialidad": "Instructor del Componente Específico - Diseño y CAD/CAM",
      "centro": "Centro Tecnológico del Mobiliario",
      "regional": "ANTIOQUIA"
    },
    {
      "nombre": "Carlos Julián Zambrano Guzmán",
      "doc_identidad": "70.890.123",
      "especialidad": "Instructor del Componente Específico - Estructuras y Ensamble",
      "centro": "Centro Tecnológico del Mobiliario",
      "regional": "ANTIOQUIA"
    },
    {
      "nombre": "Jorge Eliécer Ríos Restrepo",
      "doc_identidad": "71.456.789",
      "especialidad": "Instructor del Componente Específico - Acabados y Tapicería",
      "centro": "Centro Tecnológico del Mobiliario",
      "regional": "ANTIOQUIA"
    },
    {
      "nombre": "Juanita Carolina Tamayo Cardona",
      "doc_identidad": "43.890.123",
      "especialidad": "Instructora de Apoyo a la Gestión Curricular",
      "centro": "Centro Tecnológico del Mobiliario",
      "regional": "ANTIOQUIA"
    },
    {
      "nombre": "Yoelis Cortes Tabera",
      "doc_identidad": "32.109.876",
      "especialidad": "Instructora de Apoyo a la Gestión Curricular",
      "centro": "Centro Tecnológico del Mobiliario",
      "regional": "ANTIOQUIA"
    }
  ]
};

const STORAGE_KEY = 'sena_mobiliario_proyecto_data';

export function getProyectoFormativo() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = jsonDeepMerge(PROYECTO_FORMATIVO_DEFAULT, JSON.parse(saved));
      if (!parsed.planeacion_proyecto || !Array.isArray(parsed.planeacion_proyecto) || parsed.planeacion_proyecto.length !== 21) {
        parsed.planeacion_proyecto = JSON.parse(JSON.stringify(PROYECTO_FORMATIVO_DEFAULT.planeacion_proyecto));
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed)); } catch (ignore) {}
      }
      return parsed;
    }
  } catch (e) {
    console.warn('Error al cargar proyecto formativo desde localStorage:', e);
  }
  return JSON.parse(JSON.stringify(PROYECTO_FORMATIVO_DEFAULT));
}

export function saveProyectoFormativo(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (e) {
    console.error('Error al guardar proyecto formativo:', e);
    return false;
  }
}

export function resetProyectoFormativo() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return JSON.parse(JSON.stringify(PROYECTO_FORMATIVO_DEFAULT));
  } catch (e) {
    console.error('Error al reiniciar proyecto formativo:', e);
    return PROYECTO_FORMATIVO_DEFAULT;
  }
}

export function getMacroproyectoForRap(rapId) {
  const cleanId = String(rapId).replace('-', ' ').trim();
  const pf = getProyectoFormativo();
  if (!pf || !pf.macroproyectos) return null;
  return pf.macroproyectos.find(mp => {
    return mp.raps && mp.raps.some(r => r.toUpperCase() === cleanId.toUpperCase() || r.toUpperCase() === rapId.toUpperCase());
  }) || null;
}

export function getPlaneacionItemForRap(rapId) {
  const pf = getProyectoFormativo();
  if (!pf || !pf.planeacion_proyecto) return null;
  const cleanId = String(rapId).toUpperCase();
  return pf.planeacion_proyecto.find(p => {
    const pRap = (p.rap_tecnico_id || '').toUpperCase();
    return pRap === cleanId || pRap === cleanId.replace('-', ' ') || pRap === cleanId.replace(' ', '-');
  }) || null;
}

export function getActividadesProyectoForRap(rapId) {
  const item = getPlaneacionItemForRap(rapId);
  if (!item) return [];
  if (Array.isArray(item.actividades) && item.actividades.length > 0) {
    return item.actividades;
  }
  return item.actividad_proyecto ? [item.actividad_proyecto] : [];
}

export function getPlaneacionProyecto() {
  const pf = getProyectoFormativo();
  return pf ? pf.planeacion_proyecto : [];
}

function jsonDeepMerge(target, source) {
  const output = Object.assign({}, target);
  if (isObject(target) && isObject(source)) {
    Object.keys(source).forEach(key => {
      if (isObject(source[key])) {
        if (!(key in target)) {
          Object.assign(output, { [key]: source[key] });
        } else {
          output[key] = jsonDeepMerge(target[key], source[key]);
        }
      } else {
        Object.assign(output, { [key]: source[key] });
      }
    });
  }
  return output;
}

function isObject(item) {
  return (item && typeof item === 'object' && !Array.isArray(item));
}
