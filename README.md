# Ecosistema Curricular SENA — Tecnología en Gestión de Procesos y Producción de Mobiliario (922403)

Este repositorio contiene la plataforma institucional curricular para el programa **Tecnología en Gestión de Procesos y Producción de Mobiliario** del **Centro Tecnológico del Mobiliario (SENA Regional Antioquia - Itagüí)**.

## 🛠️ Tecnologías Utilizadas
- **Frontend:** Vanilla JavaScript (ES6 Modules), CSS3 nativo con variables de diseño, HTML5 semántico.
- **Servidor:** Node.js HTTP Server nativo (cero dependencias externas requeridas).
- **Formatos SENA:** `GFPI-F-016` (Proyecto Formativo), `GFPI-F-134` (Planeación Pedagógica), `GFPI-F-135` (Guías de Aprendizaje GA01-GA21), `GFPI-F-023` (Instrumentos de Evaluación).

## 🚀 Puesta en Marcha Local (Visual Studio Code)

1. Abrir la carpeta en Visual Studio Code:
   ```bash
   code d:\GESTION_MOBILIARIO
   ```

2. Iniciar el servidor local:
   ```bash
   npm start
   # O directamente:
   node server.js
   ```

3. Abrir en el navegador:
   ```
   http://localhost:3001
   ```

## 📋 Módulos del Sistema
- **🏭 Infografía del Pipeline Industrial:** 8 fases del proceso de manufactura (Diseño CAD, CAM Nesting, Mecanizado CNC, Estructuras, Armado Modular RTA, Tapicería, Acabados y Lean Manufacturing).
- **📊 Malla Curricular por Trimestres:** 7 trimestres lectivos (2.448h lectivas / 51 créditos), matriz de 8 competencias técnicas y modales de detalle pedagógico para cada RAP.
- **📁 Proyecto Formativo (GFPI-F-016):** 10 secciones completas con editor reactivo y vista de impresión oficial.
- **📄 Generador Institucional SENA:** Emisión y descarga de las 21 guías de aprendizaje (`GA01` a `GA21`), listas de chequeo `GFPI-F-023` y matriz de planeación pedagógica `GFPI-F-134`.
