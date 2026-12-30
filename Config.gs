/**
 * Metis · Config.gs
 * Constantes del servicio y utilidades comunes.
 * Este archivo no contiene funciones para ejecutar a mano.
 */

const METIS = {
  VERSION: '0.11.0',
  ETAPA: 'Etapa 4 · Revisión, calificaciones, portafolio y avisos por correo',
  ZONA: 'America/Santiago',

  // Dirección pública de la interfaz (GitHub Pages).
  PAGINA: 'https://luisleytonjohns.github.io/ia-aplicada/',

  // ID de cliente de OAuth para "Acceder con Google" (no es secreto).
  CLIENT_ID: '740126822035-nl9u7q25o7os4i73nolq4rpn0gsado9g.apps.googleusercontent.com',

  // Avisos por correo: hora del recordatorio diario y días que siguen después de la última sesión.
  AVISO_HORA: 8,
  AVISO_DIAS_DESPUES: 7,
  CUOTA_RESERVA: 10, // correos del día que se reservan para bienvenidas y claves

  // Correos que entran con rol docente.
  DOCENTES: [
    'luis.leyton.johns@gmail.com',
    'leyton.johns@gmail.com',
    'luis.leyton@mail.udp.cl',
    'luis.leyton@uoh.cl'
  ],

  // Duración de la sesión y seguridad de claves.
  SESION_HORAS: 12,
  CLAVE_MIN: 8,
  HASH_REPETICIONES: 20000, // tamaño del texto que se cifra en cada verificación de clave
  INTENTOS_MAX: 5,
  BLOQUEO_MIN: 15,
  RECUPERACION_MIN: 60,

  // Claves guardadas en las propiedades del script por instalar().
  PROP: {
    PLANILLA: 'METIS_PLANILLA_ID',
    CARPETA: 'METIS_CARPETA_ARCHIVOS_ID',
    FOTOS: 'METIS_CARPETA_FOTOS_ID',
    INSTALADO: 'METIS_INSTALADO_EL',
    ENTREGAS: 'METIS_CARPETA_ENTREGAS_ID',
    SECRETO: 'METIS_SECRETO_ASISTENCIA'
  },

  // Hojas y encabezados. instalar() crea las que falten y agrega columnas nuevas.
  HOJAS: {
    Config: ['clave', 'valor', 'actualizado'],
    Auditoria: ['fecha', 'accion', 'usuario', 'detalle'],
    Versiones: ['id', 'institucion', 'escuela', 'logo_url', 'asignatura', 'codigo', 'periodo', 'anio',
      'sesiones', 'sesiones_semana', 'minutos', 'fecha_inicio', 'asistencia_min', 'tolerancia_min',
      'defensas_sesion', 'exigencia', 'whatsapp', 'estado', 'creado', 'actualizado', 'hora_inicio', 'apertura_lunes', 'acceso_desde', 'acceso_hasta', 'documentos_json'],
    Usuarios: ['id', 'rol', 'primer_nombre', 'segundo_nombre', 'primer_apellido', 'segundo_apellido',
      'correo_institucional', 'correo_personal', 'celular', 'mencion', 'organizacion', 'modalidad',
      'foto_id', 'foto_mini', 'compromiso_fecha', 'ficha_completa', 'activo', 'creado', 'ultimo_ingreso'],
    Credenciales: ['usuario_id', 'sal', 'hash', 'debe_cambiar', 'actualizado'],
    Tokens: ['hash', 'usuario_id', 'creado', 'vence'],
    LinksRegistro: ['token', 'version_id', 'vence', 'cupo', 'usados', 'dominio', 'activo', 'creado'],
    Inscripciones: ['id', 'version_id', 'usuario_id', 'rol', 'origen', 'activo', 'creado', 'acceso_desde', 'acceso_hasta', 'institucion_obs'],
    Recuperaciones: ['hash', 'usuario_id', 'vence', 'usado'],
    Sesiones: ['id', 'version_id', 'numero', 'semana', 'titulo', 'unidad', 'fecha', 'hora', 'defensa', 'estado',
      'materiales_visibles', 'control_abierto', 'entrega_abierta', 'objetivos_json', 'ruta_json', 'materiales_json', 'actualizado', 'demo_json', 'resumen_enviado'],
    Asistencias: ['id', 'sesion_id', 'usuario_id', 'estado', 'hora', 'via', 'actualizado'],
    Habilitaciones: ['id', 'sesion_id', 'usuario_id', 'hasta', 'creado', 'actualizado'],
    Tareas: ['id', 'sesion_id', 'orden', 'tipo', 'titulo', 'consigna', 'minutos', 'criterio', 'config_json', 'actualizado', 'explicacion', 'ejemplo_json', 'rubrica_json'],
    Respuestas: ['id', 'tarea_id', 'sesion_id', 'usuario_id', 'contenido_json', 'estado', 'momento', 'creado', 'actualizado', 'enviada'],
    Revisiones: ['id', 'respuesta_id', 'tarea_id', 'sesion_id', 'usuario_id', 'rubrica', 'niveles_json', 'puntaje', 'maximo', 'nota', 'comentario', 'estado', 'creado', 'actualizado', 'publicada']
  }
};

/** Devuelve la planilla del sistema. */
function planilla_() {
  const id = PropertiesService.getScriptProperties().getProperty(METIS.PROP.PLANILLA);
  if (id) return SpreadsheetApp.openById(id);
  const activa = SpreadsheetApp.getActiveSpreadsheet();
  if (activa) return activa;
  throw new Error('El sistema no está instalado. Ejecuta instalar() desde Instalacion.gs.');
}

/** Fecha y hora local en formato legible. */
function ahora_() {
  return Utilities.formatDate(new Date(), METIS.ZONA, 'yyyy-MM-dd HH:mm:ss');
}

/** Fecha local desplazada en minutos, en el mismo formato. */
function enMinutos_(min) {
  return Utilities.formatDate(new Date(Date.now() + min * 60000), METIS.ZONA, 'yyyy-MM-dd HH:mm:ss');
}

/** Registra una acción en la hoja Auditoria. */
function auditar_(accion, usuario, detalle) {
  try {
    const hoja = planilla_().getSheetByName('Auditoria');
    if (hoja) hoja.appendRow([ahora_(), accion, usuario || '', detalle || '']);
  } catch (e) {
    console.error('No se pudo auditar: ' + e);
  }
}

/** Error con mensaje para mostrar al usuario. */
function falla_(mensaje) {
  throw new Error(mensaje);
}

function txt_(v) { return v === null || v === undefined ? '' : String(v).trim(); }
function correo_(v) { return txt_(v).toLowerCase(); }
function esCorreo_(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(txt_(v)); }
function esDocente_(email) { return METIS.DOCENTES.indexOf(correo_(email)) >= 0; }
function verdad_(v) { return v === true || v === 'TRUE' || v === 'true' || v === 1 || v === '1' || v === 'si'; }
/** Extrae una hora HH:MM aunque la planilla la haya guardado como fecha. */
function hora_(v) {
  const m = /(\d{1,2}):(\d{2})/.exec(String(v || ''));
  return m ? ('0' + m[1]).slice(-2) + ':' + m[2] : '';
}
