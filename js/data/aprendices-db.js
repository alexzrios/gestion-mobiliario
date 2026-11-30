// ====================================================================
// BASE DE DATOS DE APRENDICES (DB APRENDICES SENA)
// Ficha de Caracterización: 2914820 - Tecnología en Gestión de Procesos y Producción de Mobiliario
// Centro Tecnológico del Mobiliario - Regional Antioquia (Itagüí)
// ====================================================================

export const APRENDICES_DEFAULT = [
  { id: 1, ficha: '2914820', tipo_doc: 'CC', documento: '1017892345', nombres: 'Alejandro', apellidos: 'Londoño Correa', correo: 'alondono.c@soy.sena.edu.co', estado: 'En Formación' },
  { id: 2, ficha: '2914820', tipo_doc: 'CC', documento: '1020456123', nombres: 'Valentina', apellidos: 'Zapata Montoya', correo: 'vzapata.m@soy.sena.edu.co', estado: 'En Formación' },
  { id: 3, ficha: '2914820', tipo_doc: 'CC', documento: '1035678234', nombres: 'Juan Pablo', apellidos: 'Restrepo Henao', correo: 'jrestrepo.h@soy.sena.edu.co', estado: 'En Formación' },
  { id: 4, ficha: '2914820', tipo_doc: 'TI', documento: '1042345678', nombres: 'Mariana', apellidos: 'Gutiérrez Arango', correo: 'mgutierrez.a@soy.sena.edu.co', estado: 'En Formación' },
  { id: 5, ficha: '2914820', tipo_doc: 'CC', documento: '1056789012', nombres: 'Mateo', apellidos: 'Osorio Betancur', correo: 'mosorio.b@soy.sena.edu.co', estado: 'En Formación' },
  { id: 6, ficha: '2914820', tipo_doc: 'TI', documento: '1067890123', nombres: 'Camila', apellidos: 'Jaramillo Pineda', correo: 'cjaramillo.p@soy.sena.edu.co', estado: 'En Formación' },
  { id: 7, ficha: '2914820', tipo_doc: 'CC', documento: '1078901234', nombres: 'Santiago', apellidos: 'Gaviria Vélez', correo: 'sgaviria.v@soy.sena.edu.co', estado: 'En Formación' },
  { id: 8, ficha: '2914820', tipo_doc: 'CC', documento: '1089012345', nombres: 'Laura Sofía', apellidos: 'Cano Saldarriaga', correo: 'lcano.s@soy.sena.edu.co', estado: 'En Formación' },
  { id: 9, ficha: '2914820', tipo_doc: 'CC', documento: '1090123456', nombres: 'Sebastián', apellidos: 'Duque Villa', correo: 'sduque.v@soy.sena.edu.co', estado: 'En Formación' },
  { id: 10, ficha: '2914820', tipo_doc: 'TI', documento: '1101234567', nombres: 'Daniela', apellidos: 'Echeverri Morales', correo: 'decheverri.m@soy.sena.edu.co', estado: 'En Formación' },
  { id: 11, ficha: '2914820', tipo_doc: 'CC', documento: '1112345678', nombres: 'Carlos Andrés', apellidos: 'Rendón Guzmán', correo: 'crendon.g@soy.sena.edu.co', estado: 'En Formación' },
  { id: 12, ficha: '2914820', tipo_doc: 'CC', documento: '1123456789', nombres: 'Manuela', apellidos: 'Castro Tabera', correo: 'mcastro.t@soy.sena.edu.co', estado: 'En Formación' }
];

const STORAGE_KEY = 'sena_mobiliario_aprendices_db';
const EVAL_STORAGE_KEY = 'sena_mobiliario_evaluaciones_db';

export function getAprendices() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveAprendices(APRENDICES_DEFAULT);
      return [...APRENDICES_DEFAULT];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...APRENDICES_DEFAULT];
  } catch (e) {
    console.error('Error al leer aprendices de localStorage:', e);
    return [...APRENDICES_DEFAULT];
  }
}

export function saveAprendices(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.error('Error al guardar aprendices:', e);
  }
}

export function addAprendiz(data) {
  const current = getAprendices();
  const nextId = current.length > 0 ? Math.max(...current.map(a => a.id || 0)) + 1 : 1;
  const newAp = {
    id: nextId,
    ficha: data.ficha || '2914820',
    tipo_doc: data.tipo_doc || 'CC',
    documento: data.documento ? String(data.documento).trim() : '00000000',
    nombres: data.nombres ? data.nombres.trim() : 'Nombre',
    apellidos: data.apellidos ? data.apellidos.trim() : 'Apellido',
    correo: data.correo ? data.correo.trim() : '',
    estado: data.estado || 'En Formación'
  };
  current.push(newAp);
  saveAprendices(current);
  return newAp;
}

export function deleteAprendiz(id) {
  const current = getAprendices();
  const filtered = current.filter(a => a.id !== Number(id));
  saveAprendices(filtered);
}

export function resetAprendices() {
  saveAprendices(APRENDICES_DEFAULT);
  return [...APRENDICES_DEFAULT];
}

export function importAprendicesFromText(text, ficha = '2914820') {
  if (!text || !text.trim()) return 0;
  const lines = text.split('\n');
  const current = getAprendices();
  let added = 0;
  let nextId = current.length > 0 ? Math.max(...current.map(a => a.id || 0)) + 1 : 1;

  lines.forEach(line => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const parts = trimmed.split(/[\t;,|]+/).map(p => p.trim());
    if (parts.length >= 2) {
      let doc = parts[0];
      let nombreCompleto = parts[1];
      let correo = parts[2] || '';
      let tipo_doc = 'CC';

      if (['CC', 'TI', 'CE', 'PEP', 'PPT'].includes(parts[0].toUpperCase())) {
        tipo_doc = parts[0].toUpperCase();
        doc = parts[1] || '0000';
        nombreCompleto = parts[2] || 'Aprendiz';
        correo = parts[3] || '';
      }

      const nameWords = nombreCompleto.split(' ');
      let nombres = '';
      let apellidos = '';
      if (nameWords.length === 1) {
        nombres = nameWords[0];
        apellidos = '-';
      } else if (nameWords.length === 2) {
        nombres = nameWords[0];
        apellidos = nameWords[1];
      } else if (nameWords.length === 3) {
        nombres = nameWords[0];
        apellidos = `${nameWords[1]} ${nameWords[2]}`;
      } else {
        nombres = `${nameWords[0]} ${nameWords[1]}`;
        apellidos = nameWords.slice(2).join(' ');
      }

      current.push({
        id: nextId++,
        ficha,
        tipo_doc,
        documento: doc,
        nombres,
        apellidos,
        correo,
        estado: 'En Formación'
      });
      added++;
    }
  });

  if (added > 0) {
    saveAprendices(current);
  }
  return added;
}

export function getEvaluacion(rapId, aprendizId) {
  try {
    const raw = localStorage.getItem(EVAL_STORAGE_KEY);
    if (!raw) return null;
    const all = JSON.parse(raw);
    const key = `${rapId}_${aprendizId}`;
    return all[key] || null;
  } catch (e) {
    return null;
  }
}

export function saveEvaluacion(rapId, aprendizId, data) {
  try {
    const raw = localStorage.getItem(EVAL_STORAGE_KEY);
    const all = raw ? JSON.parse(raw) : {};
    const key = `${rapId}_${aprendizId}`;
    all[key] = {
      ...data,
      rapId,
      aprendizId,
      updated_at: new Date().toISOString()
    };
    localStorage.setItem(EVAL_STORAGE_KEY, JSON.stringify(all));
    return true;
  } catch (e) {
    console.error('Error al guardar evaluacion:', e);
    return false;
  }
}
