/**
 * Metis · Api.gs
 * Punto de entrada único del servicio. La interfaz en GitHub Pages llama aquí.
 * Cada acción declara su nivel: publico, sesion (cualquier usuario con sesión) o docente.
 * No se ejecuta a mano: responde a las solicitudes de la aplicación web.
 */

const ACCIONES_ = {
  // Públicas
  ping:                  { nivel: 'publico', fn: function () { return estado_(); } },
  loginGoogle:           { nivel: 'publico', fn: function (d) { return loginGoogle_(d); } },
  loginClave:            { nivel: 'publico', fn: function (d) { return loginClave_(d); } },
  infoRegistro:          { nivel: 'publico', fn: function (d) { return infoRegistro_(d); } },
  registrarConGoogle:    { nivel: 'publico', fn: function (d) { return registrarConGoogle_(d); } },
  registrarConClave:     { nivel: 'publico', fn: function (d) { return registrarConClave_(d); } },
  solicitarRecuperacion: { nivel: 'publico', fn: function (d) { return solicitarRecuperacion_(d); } },
  restablecerClave:      { nivel: 'publico', fn: function (d) { return restablecerClave_(d); } },
  // Con sesión
  miSesion:              { nivel: 'sesion', fn: function (d, u) { return miSesion_(u); } },
  cerrarSesion:          { nivel: 'sesion', fn: function (d, u, t) { cerrarSesion_(t); return { ok: true }; } },
  cambiarClave:          { nivel: 'sesion', fn: function (d, u) { return cambiarClave_(u, d); } },
  guardarMiFicha:        { nivel: 'sesion', fn: function (d, u) { return guardarMiFicha_(u, d); } },
  misSesiones:           { nivel: 'sesion', fn: function (d, u) { return misSesiones_(u, d); } },
  verSesion:             { nivel: 'sesion', fn: function (d, u) { return verSesion_(u, d); } },
  registrarAsistencia:   { nivel: 'sesion', fn: function (d, u) { return registrarAsistencia_(u, d); } },
  guardarRespuesta:      { nivel: 'sesion', fn: function (d, u) { return guardarRespuesta_(u, d); } },
  subirArchivo:          { nivel: 'sesion', fn: function (d, u) { return subirArchivo_(u, d); } },
  // Docente
  listarVersiones:       { nivel: 'docente', fn: function () { return listarVersiones_(); } },
  guardarVersion:        { nivel: 'docente', fn: function (d) { return guardarVersion_(d); } },
  listarLinks:           { nivel: 'docente', fn: function (d) { return listarLinks_(d); } },
  crearLink:             { nivel: 'docente', fn: function (d) { return crearLink_(d); } },
  desactivarLink:        { nivel: 'docente', fn: function (d) { return desactivarLink_(d); } },
  listarPersonas:        { nivel: 'docente', fn: function (d) { return listarPersonas_(d); } },
  crearPersona:          { nivel: 'docente', fn: function (d) { return crearPersona_(d); } },
  actualizarPersona:     { nivel: 'docente', fn: function (d) { return actualizarPersona_(d); } },
  reenviarAcceso:        { nivel: 'docente', fn: function (d) { return reenviarAcceso_(d); } },
  cambiarEstadoInscripcion: { nivel: 'docente', fn: function (d) { return cambiarEstadoInscripcion_(d); } },
  cargaMasiva:           { nivel: 'docente', fn: function (d) { return cargaMasiva_(d); } },
  verFoto:               { nivel: 'docente', fn: function (d) { return verFoto_(d); } },
  listarSesiones:        { nivel: 'docente', fn: function (d) { return listarSesiones_(d); } },
  generarSesiones:       { nivel: 'docente', fn: function (d) { return generarSesiones_(d); } },
  verSesionDocente:      { nivel: 'docente', fn: function (d) { return verSesionDocente_(d); } },
  guardarSesion:         { nivel: 'docente', fn: function (d) { return guardarSesion_(d); } },
  cambiarEstadoSesiones: { nivel: 'docente', fn: function (d) { return cambiarEstadoSesiones_(d); } },
  cambiarAperturaSesion: { nivel: 'docente', fn: function (d) { return cambiarAperturaSesion_(d); } },
  guardarTareas:         { nivel: 'docente', fn: function (d) { return guardarTareas_(d); } },
  codigoAsistencia:      { nivel: 'docente', fn: function (d) { return codigoAsistencia_(d); } },
  listarAsistencia:      { nivel: 'docente', fn: function (d) { return listarAsistencia_(d); } },
  marcarAsistencia:      { nivel: 'docente', fn: function (d) { return marcarAsistencia_(d); } },
  entregasSesion:        { nivel: 'docente', fn: function (d) { return entregasSesion_(d); } },
  verRespuesta:          { nivel: 'docente', fn: function (d) { return verRespuesta_(d); } },
  cargarTareasBase:      { nivel: 'docente', fn: function (d) { return cargarTareasBase_(d); } },
  actualizarPlanBase:    { nivel: 'docente', fn: function (d) { return actualizarPlanBase_(d); } },
  completarGuiasBase:    { nivel: 'docente', fn: function (d) { return completarGuiasBase_(d); } },
  cambiarAccesoInscripcion: { nivel: 'docente', fn: function (d) { return cambiarAccesoInscripcion_(d); } },
  miAvance:              { nivel: 'sesion',  fn: function (d, u) { return miAvance_(u, d); } },
  cambiarRolInscripcion: { nivel: 'docente', fn: function (d) { return cambiarRolInscripcion_(d); } },
  // Revisión, calificaciones y portafolio
  listarRevisionActividad: { nivel: 'docente', fn: function (d) { return listarRevisionActividad_(d); } },
  listarRevisionEstudiante: { nivel: 'docente', fn: function (d) { return listarRevisionEstudiante_(d); } },
  verRevision:           { nivel: 'docente', fn: function (d) { return verRevision_(d); } },
  guardarRevision:       { nivel: 'docente', fn: function (d) { return guardarRevision_(d); } },
  contadorRevision:      { nivel: 'docente', fn: function (d) { return contadorRevision_(d); } },
  miPortafolio:          { nivel: 'sesion',  fn: function (d, u) { return miPortafolio_(u, d); } },
  descargarPortafolio:   { nivel: 'sesion',  fn: function (d, u) { return descargarPortafolio_(u, d); } },
  habilitarActividades:  { nivel: 'docente', fn: function (d) { return habilitarActividades_(d); } }
};

/** GET: estado del servicio. */
function doGet() {
  return json_({ ok: true, data: estado_() });
}

/** POST: recibe { accion, token, datos } como texto JSON y responde JSON. */
function doPost(e) {
  let accionNombre = '';
  try {
    const cuerpo = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const req = JSON.parse(cuerpo);
    accionNombre = String(req.accion || '');
    const a = ACCIONES_[accionNombre];
    if (!a) falla_('Acción desconocida: ' + accionNombre);
    let u = null;
    if (a.nivel !== 'publico') {
      u = sesion_(req.token);
      if (a.nivel === 'docente' && u.rol !== 'docente') falla_('Esta acción es solo para el docente.');
      if (u.rol !== 'docente' && accionNombre !== 'cerrarSesion') verificarAcceso_(u);
    }
    return json_({ ok: true, data: a.fn(req.datos || {}, u, req.token) });
  } catch (err) {
    const msg = String(err && err.message ? err.message : err);
    if (!/sesión venció|Debes ingresar|incorrectos|Demasiados/.test(msg)) console.error(accionNombre + ': ' + msg);
    return json_({ ok: false, error: msg });
  }
}

function estado_() {
  const props = PropertiesService.getScriptProperties();
  return {
    servicio: 'Metis', version: METIS.VERSION, etapa: METIS.ETAPA,
    instalado: props.getProperty(METIS.PROP.INSTALADO) || 'no', hora: ahora_(),
    acciones: Object.keys(ACCIONES_)
  };
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
