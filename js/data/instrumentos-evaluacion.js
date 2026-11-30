// ====================================================================
// INSTRUMENTOS DE EVALUACIÓN (LISTAS DE CHEQUEO DE EVIDENCIAS)
// Formato Institucional SENA — Código: GFPI-F-023
// Red de Conocimiento: Materiales para la Industria (Madera y Muebles)
// Programa: Tecnología en Gestión de Procesos y Producción de Mobiliario (922403)
// ====================================================================

export const INSTRUMENTOS_EVALUACION = {
  'RAP-01': {
    titulo: 'LISTA DE CHEQUEO — CARACTERIZACIÓN ERGONÓMICA Y ESPECIFICACIONES TÉCNICAS DEL MOBILIARIO',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Producto y Desempeño',
    evidencias: [
      'Bocetos iniciales a mano alzada acotados con proporciones antropométricas del usuario.',
      'Ficha técnica de caracterización de requerimientos funcionales, estéticos y dimensionales del espacio.'
    ],
    criterios: [
      {
        criterio: 'Caracteriza los requerimientos de uso según las necesidades antropométricas del usuario.',
        indicadores: [
          'Aplica tablas antropométricas estandarizadas (percentiles 5, 50 y 95) para determinar alturas de trabajo, holguras y alcances.',
          'Identifica las restricciones arquitectónicas y funcionales del espacio de instalación (iluminación, tomas eléctricas, circulación).',
          'Diligencia la ficha técnica de caracterización con datos completos de materiales sugeridos y uso previsto.'
        ]
      },
      {
        criterio: 'Elabora bocetos conceptuales bidimensionales aplicando técnicas de proporción y acotado.',
        indicadores: [
          'Traza vistas ortogonales principales (planta, alzado, perfil) a escala con cotas generales.',
          'Representa detalles de uniones y ensambles mediante croquis claros y comprensibles.',
          'Argumenta la coherencia del diseño frente a tendencias de mercado y viabilidad de manufactura.'
        ]
      }
    ]
  },

  'RAP-02': {
    titulo: 'LISTA DE CHEQUEO — MODELADO DIGITAL 3D PARAMÉTRICO DE PIEZAS Y ENSAMBLES DE MOBILIARIO',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Producto',
    evidencias: [
      'Archivo CAD paramétrico editable (.skp, .dwg, .sldprt/.sldasm) con el ensamble completo del mueble.',
      'Conjunto de componentes independientes organizados por capas/etiquetas con relaciones de posición geométricas.'
    ],
    criterios: [
      {
        criterio: 'Construye modelos 3D sólidos con tolerancias dimensionales y espesores reales de tablero/madera.',
        indicadores: [
          'Modela cada pieza del mueble como sólido o grupo independiente respetando espesores comerciales (15, 18, 25, 36 mm).',
          'Aplica holguras y tolerancias técnicas en ranuras, espigas, bisagras y correderas telescópicas.',
          'Define el árbol de operaciones paramétrico permitiendo modificaciones de medidas sin alterar la estructura.'
        ]
      },
      {
        criterio: 'Estructura el ensamble cinemático y comprueba interferencias entre componentes.',
        indicadores: [
          'Aplica restricciones mecánicas de ensamblaje (coincidentes, concéntricas, límites de apertura en cajones y puertas).',
          'Ejecuta el análisis digital de colisiones o interferencias garantizando el deslizamiento libre de herrajes.',
          'Nombra de forma sistemática y normalizada cada componente conforme a la codificación del proyecto.'
        ]
      }
    ]
  },

  'RAP-03': {
    titulo: 'LISTA DE CHEQUEO — RENDERIZADO Y PRESENTACIÓN FOTORREALISTA DEL PROYECTO DE MOBILIARIO',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Producto',
    evidencias: [
      'Conjunto de imágenes renderizadas en alta resolución (mínimo 1920x1080) del mueble en ambiente.',
      'Configuración de materiales con texturas de veta de madera, brillo, rugosidad y mapas de relieve.'
    ],
    criterios: [
      {
        criterio: 'Aplica mapas de textura y materiales fotorrealistas respetando el sentido de veta de la madera.',
        indicadores: [
          'Alinea la dirección de la veta en tableros y piezas longitudinales respetando la lógica constructiva real.',
          'Ajusta la escala de textura, reflexión y rugosidad en superficies melamínicas, maderas lacadas, cristales y metales.',
          'Configura fuentes de iluminación artificial y natural (temperatura de color Kelvin, sombras suaves).'
        ]
      },
      {
        criterio: 'Renderiza vistas perspectivas y de detalle bajo criterios de composición visual profesional.',
        indicadores: [
          'Compone encuadres de cámara (regla de tercios, altura de ojos, distancia focal adecuada sin distorsión).',
          'Exporta renders limpios sin ruido digital ni quemados de luz en formato de alta fidelidad (.png / .jpg).',
          'Presenta el render en lámina técnica o brochure comercial con especificaciones del producto.'
        ]
      }
    ]
  },

  'RAP-04': {
    titulo: 'LISTA DE CHEQUEO — PAQUETES TÉCNICOS DE PRODUCCIÓN, DESPIECES Y LISTA DE MATERIALES (BOM)',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Producto y Desempeño',
    evidencias: [
      'Plano general normado de conjunto en vista explosionada con numeración de piezas.',
      'Lista de despiece detallada (dimensiones de corte, calibre de cantos, sentido de veta) y lista de herrajes (BOM).'
    ],
    criterios: [
      {
        criterio: 'Elabora planos técnicos de fabricación conforme a normas de dibujo técnico (NTC 1777 / ISO 128).',
        indicadores: [
          'Incluye vistas ortogonales principales debidamente acotadas con líneas de referencia claras y símbolos de maquinado.',
          'Presenta vista isométrica explosionada con globos de referencia enlazados a la tabla de partes.',
          'Diligencia el cuadro de rotulación institucional con datos completos de escalas, tolerancias y autor.'
        ]
      },
      {
        criterio: 'Genera la tabla de despiece y optimización de materiales sin inconsistencias métricas.',
        indicadores: [
          'Diferencia dimensiones de corte de piezas frente a dimensiones finales considerando el descuento por grosor de canto.',
          'Indica con precisión los lados que llevan recubrimiento de canto (delgado 0.5 mm o rígido 2.0 mm).',
          'Cuantifica con exactitud los insumos auxiliares: tornillos autorroscantes, pernos minifix, tarugos y adhesivos.'
        ]
      }
    ]
  },

  'RAP-05': {
    titulo: 'LISTA DE CHEQUEO — ALISTAMIENTO DE CONDICIONES Y MAQUINARIA DE CORTE Y MECANIZADO',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Desempeño',
    evidencias: [
      'Lista de chequeo preoperacional de maquinaria diligenciada.',
      'Demostración práctica de calibración y cambio seguro de herramientas de corte (discos de sierra, fresas, cuchillas).'
    ],
    criterios: [
      {
        criterio: 'Inspecciona las condiciones mecánicas, eléctricas y de seguridad de la máquina.',
        indicadores: [
          'Verifica la alineación de guías paralelas, topes de longitud y escuadre a 90° con instrumentos de verificación.',
          'Comprueba el funcionamiento de guardas de protección, cuchillo divisor y pulsadores de parada de emergencia.',
          'Utiliza el equipo de protección personal completo (gafas de policarbonato, protector auditivo, calzado industrial).'
        ]
      },
      {
        criterio: 'Calibra y ajusta las herramientas de corte según el tipo de material a procesar.',
        indicadores: [
          'Selecciona el disco o fresa adecuada considerando número de dientes, geometría y velocidad perimétrica recomendada.',
          'Efectúa el bloqueo de energía (protocolo LOTO) previo a cualquier manipulación o cambio de herramienta.',
          'Ajusta la altura del disco de corte para sobresalir entre 5 y 10 mm por encima del espesor de la pieza.'
        ]
      }
    ]
  },

  'RAP-06': {
    titulo: 'LISTA DE CHEQUEO — ASISTENCIA EN OPERACIONES DE MECANIZADO CONVENCIONAL DE MADERA',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Desempeño y Producto',
    evidencias: [
      'Lote de piezas de madera procesadas en sierra escuadradora, planeadora, regruesadora o canteadora.',
      'Reporte de verificación dimensional del lote mecanizado.'
    ],
    criterios: [
      {
        criterio: 'Opera máquinas de carpintería convencional siguiendo procedimientos técnicos y normas de seguridad.',
        indicadores: [
          'Alimenta el material de forma uniforme y continua sin forzar la máquina y respetando el sentido de la fibra.',
          'Emplea empujadores de seguridad (push sticks) para piezas angostas manteniendo las manos fuera de la zona de riesgo.',
          'Monitorea el sistema de extracción de virutas manteniendo despejada y limpia la mesa de trabajo.'
        ]
      },
      {
        criterio: 'Verifica la precisión dimensional y la calidad superficial de las piezas mecanizadas.',
        indicadores: [
          'Mide longitud, ancho y espesor con calibrador pie de rey y flexómetro validando tolerancias de ±0.5 mm.',
          'Comprueba la perpendicularidad de las caras y cantos con escuadra de precisión de taller sin filtración de luz.',
          'Verifica la ausencia de astillamiento en melaminas, quemaduras por fricción o marcas de avance irregular.'
        ]
      }
    ]
  },

  'RAP-07': {
    titulo: 'LISTA DE CHEQUEO — TRANSFORMACIÓN DE TABLEROS Y MECANIZADO EN ENRUTADOR CNC',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Desempeño y Producto',
    evidencias: [
      'Archivo de programación CAM con trayectorias de corte, vaciado y barrenado simuladas (G-Code).',
      'Tablero o componentes mecanizados en el enrutador CNC conforme al archivo de producción.'
    ],
    criterios: [
      {
        criterio: 'Programa trayectorias CAM optimizadas con orden secuencial de mecanizado.',
        indicadores: [
          'Configura la secuencia correcta de operaciones: perforaciones verticales primero, luego ranurados y finalmente corte perimetral.',
          'Define avances (Feed Rate), revoluciones por minuto (RPM) y profundidad de pasada según catálogo de fresa y material.',
          'Genera puentes de sujeción (tabs) para evitar desplazamientos de piezas pequeñas durante el corte final.'
        ]
      },
      {
        criterio: 'Ejecuta el mecanizado en la máquina CNC controlando el cero de pieza y la fijación por vacío.',
        indicadores: [
          'Calibra el punto de origen (X0, Y0, Z0) en la esquina de referencia del tablero mediante sensor o palpador.',
          'Verifica la estanqueidad y presión de la mesa de vacío impidiendo cualquier movimiento del tablero.',
          'Monitorea la ejecución en seco o en aire previo al corte definitivo y supervisa el proceso completo sin abandono.'
        ]
      }
    ]
  },

  'RAP-08': {
    titulo: 'LISTA DE CHEQUEO — ALISTAMIENTO DE RECURSOS PARA ARMADO DE ESTRUCTURAS DE CARPINTERÍA',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Desempeño',
    evidencias: [
      'Puesto de trabajo de armado dispuesto con herramientas de banco, prensas sargento y adhesivos clasificados.',
      'Piezas de la estructura identificadas, marcadas con signos de taller y verificadas frente a la orden de producción.'
    ],
    criterios: [
      {
        criterio: 'Dispone el área de ensamble con orden, higiene y seguridad industrial.',
        indicadores: [
          'Organiza bancos de trabajo con superficies limpias y protegidas para evitar abolladuras en la madera.',
          'Selecciona prensas de apriete (sargentos de barra, prensas esquineras) en cantidad y tamaño requeridos.',
          'Verifica la fecha de caducidad y viscosidad del adhesivo estructural conforme a la ficha técnica del fabricante.'
        ]
      },
      {
        criterio: 'Clasifica y traza los signos de taller en las piezas estructurales.',
        indicadores: [
          'Identifica piezas emparejadas (largueros, travesaños, montantes) marcando la cara y el canto de referencia.',
          'Comprueba que el contenido de humedad de las maderas macizas se encuentre entre el 10% y el 12% con higrómetro.',
          'Prepara calzas y piezas de sacrificio para proteger los cantos de la presión directa de las mordazas de prensado.'
        ]
      }
    ]
  },

  'RAP-09': {
    titulo: 'LISTA DE CHEQUEO — CONFORMACIÓN Y PRENSADO DE ESTRUCTURAS DE CARPINTERÍA EN MADERA',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Producto y Desempeño',
    evidencias: [
      'Estructura o bastidor de madera maciza ensamblado y prensado (uniones espiga-caja, finger-joint o tarugos).',
      'Reporte de verificación de escuadre, diagonales y coplanaridad del bastidor.'
    ],
    criterios: [
      {
        criterio: 'Ensambla las uniones mecánicas con ajuste preciso y distribución homogénea de adhesivo.',
        indicadores: [
          'Verifica que la holgura entre la espiga y la caja sea de 0.1 a 0.2 mm para permitir la formación de película de pegamento.',
          'Aplica el adhesivo de manera uniforme en ambas caras de la junta sin excesos que escurran hacia zonas vistas.',
          'Ajusta las piezas asegurando que las testas hagan tope perfecto sin dejar espacios abiertos en los hombros de la unión.'
        ]
      },
      {
        criterio: 'Aplica prensado estructural comprobando escuadre y ausencia de alabeo en el bastidor.',
        indicadores: [
          'Mide las diagonales de la estructura con flexómetro verificando igualdad absoluta de medidas (diagonales cruzadas).',
          'Comprueba que el plano general de la estructura no presente torsión ni curvatura apoyándolo sobre superficie nivelada.',
          'Limpia inmediatamente los excedentes de pegante con espátula y paño húmedo antes de que comience el fraguado.'
        ]
      }
    ]
  },

  'RAP-10': {
    titulo: 'LISTA DE CHEQUEO — PREENSAMBLE DE COMPONENTES Y ACCESORIOS DE MOBILIARIO MODULAR',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Desempeño y Producto',
    evidencias: [
      'Módulos y piezas preensamblados con herrajes técnicos instalados (cajas minifix, bases de bisagras, correderas).',
      'Comprobación de alineación de perforaciones según sistema métrico modular 32 mm.'
    ],
    criterios: [
      {
        criterio: 'Instala herrajes de unión y accesorios siguiendo esquemas técnicos y plantillas de montaje.',
        indicadores: [
          'Atornilla los pernos de unión y tarugos de madera en las caras y cantos con profundidad y perpendicularidad exacta.',
          'Coloca las cajas de leva minifix orientando la flecha hacia el orificio del canto para enganche correcto.',
          'Fija las correderas telescópicas en los costados del módulo garantizando el paralelismo y retroceso de 2 mm desde el borde.'
        ]
      },
      {
        criterio: 'Verifica la correspondencia entre perforaciones y herrajes antes del cierre del módulo.',
        indicadores: [
          'Comprueba que las cajas de bisagra de cazoleta (35 mm) tengan la distancia exacta al borde (normalmente 4 a 5 mm).',
          'Efectúa el prearmado en seco comprobando que las caras exteriores queden completamente al ras.',
          'Verifica que no se presenten fisuras o desportillados en el melamínico alrededor de los puntos de atornillado.'
        ]
      }
    ]
  },

  'RAP-11': {
    titulo: 'LISTA DE CHEQUEO — ARMADO DEFINITIVO Y AJUSTE DE MOBILIARIO INTEGRAL',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Producto',
    evidencias: [
      'Mueble modular o en madera completamente armado, escuadrado y ajustado con puertas, cajones y tapas.',
      'Acta de inspección de calidad final y funcionalidad de apertura/cierre de herrajes.'
    ],
    criterios: [
      {
        criterio: 'Asegura la solidez estructural y rigidez geométrica del mueble ensamblado.',
        indicadores: [
          'Bloquea los pernos y tornillos de unión con el torque apropiado sin trasroscar ni deformar el material.',
          'Instala el fondo o espaldar del mueble en ranura o clavado con escuadre perfecto para garantizar la rigidez torsional.',
          'Coloca patas niveladoras o zócalos verificando la nivelación horizontal y vertical con nivel de burbuja.'
        ]
      },
      {
        criterio: 'Regula y calibra puertas y frentes de cajón con holguras perimetrales uniformes.',
        indicadores: [
          'Ajusta los tornillos de regulación de las bisagras (altura, profundidad y lateral) logrando luces perimetrales de 2 mm.',
          'Comprueba el cierre suave y hermético de puertas y cajones sin roces con los costados o entre frentes contiguos.',
          'Instala tiraderas, manijas o sistemas push-to-open alineados con precisión milimétrica mediante plantilla.'
        ]
      }
    ]
  },

  'RAP-12': {
    titulo: 'LISTA DE CHEQUEO — ALISTAMIENTO DE RECURSOS Y COMPONENTES PARA TAPIZADO DE MUEBLES',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Desempeño',
    evidencias: [
      'Puesto de tapicería alistado con grapadoras neumáticas, extractores de grapas, tijeras y adhesivo en spray.',
      'Piezas de espuma, cinchas elásticas y cortes de tela agrupados y rotulados por sección del mueble.'
    ],
    criterios: [
      {
        criterio: 'Inspecciona y pone a punto herramientas y equipos neumáticos de tapicería.',
        indicadores: [
          'Regula la presión del aire comprimido entre 70 y 90 PSI comprobando ausencia de fugas en mangueras y racores.',
          'Lubrica la grapadora neumática y recarga grapas del calibre adecuado (serie 71 o 80) según dureza del armazón.',
          'Verifica el mecanismo de seguridad del gatillo de la grapadora previniendo disparos accidentales.'
        ]
      },
      {
        criterio: 'Clasifica y corta los materiales de acolchado y tapizado conforme al patrón.',
        indicadores: [
          'Traza patrones en telas respetando el hilo, sentido de felpa o textura y minimizando los retales de desperdicio.',
          'Corta espumas con cuchillo eléctrico o sierra de cinta obteniendo bordes rectos y biselados uniformes.',
          'Agrupa los forros, espumas y forros de entretela en orden de montaje según la secuencia técnica de tapizado.'
        ]
      }
    ]
  },

  'RAP-13': {
    titulo: 'LISTA DE CHEQUEO — FORRADO DE MUEBLES Y APLICACIÓN DE TÉCNICAS DE TAPIZADO',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Desempeño y Producto',
    evidencias: [
      'Asiento, espaldar o brazos del mueble completamente tapizados y enfundados.',
      'Cinchado elástico o sistema de resortes colocado con tensión uniforme en el bastidor.'
    ],
    criterios: [
      {
        criterio: 'Instala la base de sustentación elástica con tensión homogénea y fijación cruzada.',
        indicadores: [
          'Entreteje cinchas elásticas de alta resistencia en sentido longitudinal y transversal con tensor neumático o manual.',
          'Fija cada extremo de cincha con mínimo 5 a 6 grapas en zigzag sobre el bastidor macizo con doblez de remate.',
          'Coloca tela arpillera o entretela protectora sobre el cinchado aislando el roce con la espuma de asiento.'
        ]
      },
      {
        criterio: 'Forra las superficies acolchadas con tensión simétrica libre de arrugas indeseadas.',
        indicadores: [
          'Pega la espuma al armazón con adhesivo de contacto especial para tapicería evitando zonas desprendidas.',
          'Tensiona la tela desde el centro hacia las esquinas distribuyendo la tracción de manera equilibrada en ambos ejes.',
          'Realiza pliegues y esquinas limpias sin bultos excesivos, grapando firmemente por la cara oculta del bastidor.'
        ]
      }
    ]
  },

  'RAP-14': {
    titulo: 'LISTA DE CHEQUEO — FINALIZACIÓN, EMBALAJE Y CONTROL DE CALIDAD DE MUEBLE TAPIZADO',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Producto',
    evidencias: [
      'Mueble tapizado finalizado con vivos, botones capitoneados o costuras decorativas y lona inferior (cambrel).',
      'Mueble embalado con protectores de esquinas y película plástica extensible termoencogible.'
    ],
    criterios: [
      {
        criterio: 'Aplica elementos ornamentales y terminaciones técnicas de alta calidad estética.',
        indicadores: [
          'Instala vivos o cordones perimetrales rectos siguiendo las aristas del diseño sin desvíos visuales.',
          'Realiza capitoneado con profundidad y alineación geométrica constante fijando botones con hilo encerado de alta tracción.',
          'Cierra la base inferior del mueble con tela no tejida (cambrel / lienzo) ocultando grapas y estructuras internas.'
        ]
      },
      {
        criterio: 'Inspecciona la conformidad del producto y ejecuta el embalaje de protección para despacho.',
        indicadores: [
          'Verifica la limpieza total del tapizado (ausencia de manchas de pegante, hilos sueltos o polvo).',
          'Coloca esquineros de cartón corrugado o espuma en las partes vulnerables y envuelve con film stretch.',
          'Adhiere la etiqueta de identificación técnica con lote de producción, cuidados del textil y código del proyecto.'
        ]
      }
    ]
  },

  'RAP-15': {
    titulo: 'LISTA DE CHEQUEO — ACONDICIONAMIENTO DE SUPERFICIES Y PREPARACIÓN PARA RECUBRIMIENTO',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Desempeño y Producto',
    evidencias: [
      'Piezas de madera o tableros enchapados lijados en secuencia de grano progresivo sin rayas transversales.',
      'Superficies resanadas con masilla del color del sustrato y selladas libres de poros abiertos.'
    ],
    criterios: [
      {
        criterio: 'Ejecuta el lijado por etapas progresivas siguiendo la dirección de la veta de la madera.',
        indicadores: [
          'Aplica la secuencia técnica de lijas (grano 80 -> 120 -> 150 -> 220) respetando los tiempos de cada paso.',
          'Utiliza tacos de lijado o lijadoras orbitales manteniendo la planitud sin redondear aristas vivas indebidas.',
          'Comprueba al tacto y con luz rasante la ausencia total de rayas cruzadas, huellas de tambor o marcas de fresa.'
        ]
      },
      {
        criterio: 'Corrige imperfecciones y despolvorea las superficies previo a la aplicación del fondo.',
        indicadores: [
          'Aplica masilla de madera en hendiduras o pequeñas grietas igualando el tono cromático del sustrato.',
          'Elimina el polvillo residual con aire comprimido filtrado y paño atrapapolvo (tack cloth) libre de pelusas.',
          'Verifica que la humedad de la madera no supere el 12% para garantizar la adherencia del sellador.'
        ]
      }
    ]
  },

  'RAP-16': {
    titulo: 'LISTA DE CHEQUEO — APLICACIÓN DE PRODUCTOS DE RECUBRIMIENTO Y ACABADOS INDUSTRIALES',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Desempeño y Producto',
    evidencias: [
      'Conjunto de piezas o mueble con acabado final homogéneo (tinte, sellador y laca catalizada o poliuretano).',
      'Reporte de preparación de mezclas (relación de catálisis, dilución y control de viscosidad en copa Ford).'
    ],
    criterios: [
      {
        criterio: 'Prepara las mezclas de pintura respetando proporciones técnicas y tiempos de vida útil (pot-life).',
        indicadores: [
          'Dosifica catalizadores y diluyentes con probetas graduadas según la ficha técnica (ej. 4:1 o 1:1 en poliuretanos).',
          'Mide la viscosidad con copa Ford #4 ajustando a los segundos requeridos para la boquilla de la pistola (16 a 22 seg).',
          'Filtra el producto con malla fina antes de verterlo en el depósito de la pistola aerográfica.'
        ]
      },
      {
        criterio: 'Aplica el recubrimiento en cabina de pintura con patrón de aspersión regular y espesor de película controlado.',
        indicadores: [
          'Regula la presión del aire en el manómetro de la pistola (25 a 35 PSI) y ajusta el abanico y caudal de pintura.',
          'Mantiene la pistola perpendicular a la superficie a una distancia constante de 15 a 20 cm solapando pasadas al 50%.',
          'Verifica que la película seca no presente escurridos, piel de naranja, burbujas (hervido) o contaminaciones de polvo.'
        ]
      }
    ]
  },

  'RAP-17': {
    titulo: 'LISTA DE CHEQUEO — CONTROL DE PUESTA EN MARCHA Y TRAZABILIDAD DEL PROCESO PRODUCTIVO',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Producto y Desempeño',
    evidencias: [
      'Tablero de control de piso de planta con órdenes de producción, hojas de ruta y tiempos estándar.',
      'Reporte de cálculo de Eficiencia General de Equipos (OEE) y balanceo de línea de fabricación.'
    ],
    criterios: [
      {
        criterio: 'Supervisa el flujo de materiales y la ejecución de operaciones según la programación de planta.',
        indicadores: [
          'Verifica la disponibilidad de materias primas e insumos en cada puesto de trabajo antes de iniciar el turno.',
          'Registra las horas reales de inicio y finalización de cada lote identificando cuellos de botella en la línea.',
          'Aplica el sistema de trazabilidad etiquetando piezas en proceso con código de orden y número de lote.'
        ]
      },
      {
        criterio: 'Calcula indicadores operacionales y propone ajustes para el cumplimiento del plan.',
        indicadores: [
          'Cuantifica la disponibilidad, rendimiento y calidad de las máquinas principales calculando el indicador OEE.',
          'Identifica paradas no programadas por desajuste de herramientas o falta de material y activa acciones inmediatas.',
          'Diligencia el informe diario de producción con datos fidedignos de unidades conformes y porcentaje de merma.'
        ]
      }
    ]
  },

  'RAP-18': {
    titulo: 'LISTA DE CHEQUEO — VALIDACIÓN DE CONFORMIDAD DEL PROCESO PRODUCTIVO Y AUDITORÍA DE CALIDAD',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Producto',
    evidencias: [
      'Plan de muestreo e inspección de calidad diligenciado con mediciones estadísticas de variables críticas.',
      'Reporte de ensayos no destructivos de adherencia de acabados y resistencia dimensional del lote.'
    ],
    criterios: [
      {
        criterio: 'Aplica técnicas de muestreo estadístico y medición con instrumentos de alta precisión.',
        indicadores: [
          'Selecciona el tamaño de muestra representativo del lote conforme a tablas de muestreo de aceptación (AQL).',
          'Mide cotas críticas, escuadras y espesores de película seca registrando los datos en cartas de control X-R.',
          'Ejecuta el ensayo de adherencia de corte en cruz (ASTM D3359) comprobando clasificación mínima de 4B o 5B.'
        ]
      },
      {
        criterio: 'Dictamina la conformidad o no conformidad del lote emitiendo el certificado de calidad.',
        indicadores: [
          'Compara los valores medidos frente a las tolerancias técnicas estipuladas en el paquete técnico del proyecto.',
          'Identifica defectos mayores y menores clasificándolos según su impacto en la funcionalidad o estética del mueble.',
          'Emite el concepto técnico de liberación de lote o segregación de producto no conforme a zona de cuarentena.'
        ]
      }
    ]
  },

  'RAP-19': {
    titulo: 'LISTA DE CHEQUEO — EVALUACIÓN DE NO CONFORMIDADES Y ANÁLISIS DE CAUSA RAÍZ (RCA)',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Producto y Desempeño',
    evidencias: [
      'Reporte formal de no conformidad con descripción detallada de la desviación y evidencia fotográfica.',
      'Diagrama de Causa y Efecto (Ishikawa / 6M) y matriz de los 5 Porqués estructurada.'
    ],
    criterios: [
      {
        criterio: 'Describe la no conformidad con base en hechos, mediciones y evidencias objetivas.',
        indicadores: [
          'Identifica el requisito técnico incumplido citando la norma, plano o especificación de calidad vulnerada.',
          'Cuantifica el alcance de la falla (número de piezas afectadas, costos de reproceso y tiempo de retraso).',
          'Aplica el método de los 5 Porqués profundizando hasta la causa raíz sistémica sin limitarse a síntomas superficiales.'
        ]
      },
      {
        criterio: 'Estructura el árbol de causas mediante el diagrama de Ishikawa en las 6 dimensiones industriales.',
        indicadores: [
          'Analiza posibles causas asociadas a Método, Mano de obra, Maquinaria, Materiales, Medición y Medio ambiente.',
          'Prioriza las causas con mayor criticidad y recurrencia utilizando el principio de Pareto (80/20).',
          'Documenta el análisis en el formato institucional de acciones correctivas del sistema de gestión.'
        ]
      }
    ]
  },

  'RAP-20': {
    titulo: 'LISTA DE CHEQUEO — IMPLEMENTACIÓN DE ACCIONES CORRECTIVAS, MEJORA Y DISPOSITIVOS POKA-YOKE',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Producto y Desempeño',
    evidencias: [
      'Plan de acción correctiva formulado bajo metodología 5W2H (Qué, Por qué, Dónde, Cuándo, Quién, Cómo, Cuánto).',
      'Diseño e implementación de un dispositivo a prueba de errores (Poka-Yoke), tope o estándar de operación visual.'
    ],
    criterios: [
      {
        criterio: 'Formula un plan de acción correctiva integral orientado a eliminar la causa raíz de la falla.',
        indicadores: [
          'Define actividades concretas con responsables designados, fechas perentorias de ejecución e indicadores de éxito.',
          'Estima los costos asociados a la implementación de la mejora y el retorno de inversión por reducción de mermas.',
          'Estandariza el nuevo procedimiento actualizando fichas operativas e instructivos de puesto de trabajo.'
        ]
      },
      {
        criterio: 'Diseña e instala mecanismos de prevención física o visual (Poka-Yoke) en la estación de trabajo.',
        indicadores: [
          'Implementa topes mecánicos, plantillas de guiado o sensores que impiden físicamente el posicionamiento erróneo de la pieza.',
          'Coloca ayudas visuales y señalización clara en la máquina que facilitan la correcta operación del operario.',
          'Verifica la eficacia del dispositivo realizando pruebas piloto antes de su aprobación definitiva en línea.'
        ]
      }
    ]
  },

  'RAP-21': {
    titulo: 'LISTA DE CHEQUEO — DIRECCIÓN DEL CONTROL OPERATIVO, AUDITORÍA FINAL Y DEFENSA DEL PROYECTO',
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Producto y Desempeño',
    evidencias: [
      'Informe final consolidado de auditoría de procesos productivos y balance del proyecto formativo.',
      'Sustentación pública y demostración del prototipo de mobiliario fabricado ante comité evaluador.'
    ],
    criterios: [
      {
        criterio: 'Consolida y analiza los indicadores integrales de calidad, productividad y costos de la planta.',
        indicadores: [
          'Presenta el balance comparativo de costos proyectados vs costos reales de materiales, mano de obra y CIF.',
          'Demuestra la reducción de tiempos de ciclo y desperdicio mediante la aplicación de herramientas Lean y 5S.',
          'Estructura el informe técnico con rigor metodológico, gráficas estadísticas y conclusiones fundamentadas.'
        ]
      },
      {
        criterio: 'Defiende el proyecto formativo demostrando solvencia técnica, liderazgo y comunicación profesional.',
        indicadores: [
          'Expone con claridad las soluciones técnicas implementadas resolviendo interrogantes del jurado con criterio técnico.',
          'Exhibe los prototipos físicos de mobiliario comprobando el cumplimiento total de los requisitos de calidad del cliente.',
          'Demuestra compromiso ético, ambiental y visión empresarial para la industria del mueble y la madera.'
        ]
      }
    ]
  }
};

export function getInstrumentoForRap(rapId) {
  if (INSTRUMENTOS_EVALUACION[rapId]) {
    return INSTRUMENTOS_EVALUACION[rapId];
  }
  // Default fallback
  return {
    titulo: `LISTA DE CHEQUEO DE EVIDENCIA — ${rapId}`,
    codigo_formato: 'GFPI-F-023',
    version: '03',
    red: 'RED DE MATERIALES PARA LA INDUSTRIA / MADERA Y MUEBLE',
    tipo_evidencia: 'Evidencia de Desempeño y Producto',
    evidencias: ['Evidencia de producto según guía de aprendizaje oficial.'],
    criterios: [
      {
        criterio: 'Demuestra el dominio técnico y procedimental establecido en el resultado de aprendizaje.',
        indicadores: [
          'Aplica normas técnicas y de seguridad en el desarrollo de la actividad formativa.',
          'Entrega el producto técnico cumpliendo especificaciones de calidad y presentación.'
        ]
      }
    ]
  };
}
