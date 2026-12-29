/* ===== WHATSAPP Y CÓDIGOS DE ORIGEN (index.html y consulta.html) =====
   whatsapp: número con indicativo de país, sin espacios ni signos.
   mensaje:  texto con el que se abre WhatsApp. Al final se añade el código de origen.
   origenes: de dónde viene la persona. El enlace que compartes lleva ?o= y una de estas
             claves, por ejemplo https://psico-logia.co/?o=ig (la lista está en el README). */
(() => {
  const CONFIG = {
    whatsapp: '573007341125',
    mensaje: 'Hola, David. Quiero agendar una primera consulta online. ¿Qué horarios tienes?',
    origenes: { ig: 'IG', ih: 'IH', tt: 'TT', yt: 'YT', fb: 'FB', pa: 'PA', go: 'GO', gm: 'GM' }
  };
  const todos = (s) => Array.from(document.querySelectorAll(s));

  /* Código de origen: dice de dónde llegó la persona y qué botón tocó, por ejemplo (Ref: IG-C).
     Va a la vista en el mensaje, no usa cookies y no guarda ni envía nada por su cuenta. */
  const origen = () => {
    const [, clave, pieza] = /^([a-z]{2})(?:-([a-z0-9]{1,6}))?$/.exec((new URLSearchParams(location.search).get('o') || '').toLowerCase()) || [];
    if (Object.hasOwn(CONFIG.origenes, clave || '')) return CONFIG.origenes[clave] + (pieza ? '-' + pieza.toUpperCase() : '');
    let sitio = '';
    try { sitio = new URL(document.referrer).hostname; } catch { /* entró directo */ }
    const previo = [[/(^|\.)instagram\.com$/, 'IG'], [/(^|\.)tiktok\.com$/, 'TT'], [/(^|\.)youtube\.com$/, 'YT'], [/(^|\.)facebook\.com$/, 'FB'], [/^www\.google\.[a-z.]+$/, 'GO']];
    return (previo.find(([sitios]) => sitios.test(sitio)) || [])[1] || 'WEB';
  };
  const desde = origen();
  todos('[data-mensaje]').forEach((a) => {
    a.href = `https://wa.me/${CONFIG.whatsapp}?text=` + encodeURIComponent(`${CONFIG.mensaje} (Ref: ${desde}-${a.dataset.mensaje})`);
  });

  /* Al pasar de una página a la otra, el origen viaja en el enlace */
  if (desde !== 'WEB') todos('[data-lleva-origen]').forEach((a) => {
    const [ruta, ancla] = a.getAttribute('href').split('#');
    a.href = ruta + '?o=' + desde.toLowerCase() + (ancla ? '#' + ancla : '');
  });
})();
