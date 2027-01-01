const sources = {
  "pro":["Niveles de ChatGPT Pro","https://help.openai.com/es-es/articles/9793128-about-chatgpt-pro-tiers"],
  "codexPlans":["ChatGPT y Codex por plan","https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan"],
  "models":["Retirada de modelos","https://help.openai.com/en/articles/9624314-model-release-notes"],
  "codex":["Sustituciones en Codex","https://learn.chatgpt.com/docs/models"],
  "sound":["Generación de sonido","https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex"],
  "meet":["Reuniones con un dot","https://help.openai.com/es-es/articles/20001530-getting-started-with-your-dot"],
  "finance":["Anuncio para el sector financiero","https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes"],
  "access":["Acceso al plan financiero","https://help.openai.com/es-es/articles/20001517-chatgpt-for-financial-services"],
  "voice":["Voz y límites por plan","https://help.openai.com/es-es/articles/20001274-chatgpt-voice"],
  "mac":["Opciones para Mac con Intel","https://help.openai.com/es-es/articles/20001756-end-of-intel-mac-support-for-chatgpt-and-codex"],
  "watch":["Requisitos del Apple Watch","https://help.openai.com/es-es/articles/20001746-using-your-dot-on-apple-watch"],
  "apps":["Permisos en el iPhone","https://help.openai.com/es-es/articles/20001494-connecting-and-managing-app-accounts-in-chatgpt"],
  "admin":["Autorización de complementos","https://help.openai.com/es-es/articles/20001751-managed-authorization-for-chatgpt-plugins"]
};
const notes=[
["2026-12-29", "Tres niveles de ChatGPT Pro y una cuota semanal compartida con Codex", "La documentación reseñada el 29 de diciembre distingue Pro 100, Pro 200 y Pro 500. Los tres comparten el límite semanal de ChatGPT y Codex. No es una modificación de la API.\nComprobación del 1 de enero de 2027: los importes mensuales publicados en euros son 103, 229 y 510 €. La voz también consume esa cuota. Ultrarrápido está disponible en Pro 200 para GPT-6.2 Sol Work y en Pro 500 para ese modelo y hasta tres modelos adicionales compatibles. España está entre los países admitidos; la oferta de cada cuenta debe comprobarse en su página de precios.", ["pro"]],
["2026-12-23","OpenAI retira GPT-5.6 Sol de Chat y GPT-5.6 Sol y Terra de Work","La retirada afecta a las cuentas de pago indicadas por OpenAI, sin un calendario distinto para España. GPT-5.6 Luna sigue en Work y Codex. La API no cambia.\nEn Codex, ambos modelos ya habían desaparecido del selector para la mayoría el 2 de diciembre. Desde el día 23, al enviar otro mensaje en un hilo afectado con una sesión de ChatGPT, Sol pasa a GPT-6.2 Sol y Terra a GPT-6.1 Terra si la cuenta tiene acceso al sustituto.\nDaybreak Blue conserva el acceso previo. Los espacios que procesan las consultas en Emiratos Árabes Unidos por su configuración de residencia de inferencia mantienen Terra por ahora.",["models","codex"]],
["2026-12-23","Sonido para proyectos de ChatGPT y Codex","Ya se pueden superponer voces sintéticas, efectos, ambiente y música instrumental a un vídeo mediante instrucciones de texto. La función genera audio nuevo. No admite grabaciones como entrada ni permite clonar voces.\nEl despliegue mundial incluye España y todos los planes de pago en la web y la aplicación de escritorio, con límites de uso. En ChatGPT hay que usar Work con razonamiento alto. No está disponible en Instant ni en la API.",["sound"]],
["2026-12-22","Transcripción de reuniones en Mac","Con el permiso de todos los participantes, el asistente personal de ChatGPT (dot) puede transcribir la reunión desde el Mac sin entrar en la llamada. Guarda las notas y las tareas en una página privada de ChatGPT Space.\nEl despliegue mundial incluye España. Empieza en la aplicación de macOS para cuentas Business y Enterprise compatibles. En Enterprise debe activarlo el administrador.",["meet"]],
["2026-12-22","ChatGPT para servicios financieros permite comparar documentos por correo","Los equipos con el plan ChatGPT for Financial Services pueden reenviar dos versiones de un documento y recibir por correo un resumen de las diferencias. También pueden filtrar empresas por ingresos o márgenes y consultar datos de Grata y estimaciones de LSEG I/B/E/S.\nEs un plan específico para entidades financieras. En España, cada entidad debe confirmar el acceso con OpenAI, ya que depende de su perfil y de las restricciones de los proveedores.",["finance","access"]],
["2026-12-18","Live 1.2 y quince voces nuevas","En Free y Go, Live 1.2 Quip admite solo audio en la web, el ordenador y el móvil. En Plus y Pro, Live 1.2 llega también a Work. Para mostrar la cámara o compartir pantalla durante la conversación hace falta la aplicación de iOS o Android.\nEn Plus, Pro y Business, activar la cámara no consume más deprisa la cuota de voz, aunque el vídeo puede tener un límite propio. En España, comprueba los controles disponibles en la aplicación actualizada. El audio puede llegar antes que el vídeo.",["voice"]],
["2026-12-18","Fin del soporte para Mac con Intel","El 15 de enero de 2027 termina el soporte oficial de la aplicación de ChatGPT, la línea de comandos de Codex y su extensión de desarrollo en estos equipos. Las instalaciones existentes seguirán habilitadas. Si el Mac tiene un chip de Apple y ejecuta la versión para Intel, se puede instalar la versión nativa en el mismo ordenador.",["mac"]],
["2026-12-17","El asistente personal llega al Apple Watch","Se puede dictar una respuesta o llamar al asistente personal desde el reloj, incluso sin llevar el iPhone encima si hay conexión. Los chats ordinarios quedan fuera. Hace falta un dot activo, watchOS 26 o posterior y la última versión de ChatGPT en el iPhone enlazado.\nEl lanzamiento mundial incluye España para mayores de edad con cuentas compatibles de Plus, Pro o Business. Quedan fuera Enterprise, Edu, Healthcare y los espacios que exigen inicio de sesión único.",["watch"]],
["2026-12-17","Recordatorios, contactos y alarmas en iPhone","Con Plus o Pro se puede buscar un contacto, crear un recordatorio, programar una alarma o controlar dispositivos de Casa. Las alarmas se gestionan desde el complemento de ChatGPT y no aparecen en la app Reloj.\nOpenAI no detalla el despliegue por países. Para comprobar el acceso en España, abre Configuración y consulta qué complementos aparecen en tu iPhone y qué permisos solicitan.",["apps"]],
["2026-12-17","Business y Enterprise incorporan el inicio de sesión automático para complementos","Los administradores pueden activar el acceso a servicios como Slack o Notion sin que cada empleado tenga que iniciar sesión por separado. Se mantienen los permisos de la cuenta de trabajo.\nLa versión beta está disponible en todo el mundo, incluida España. Viene desactivada y excluye los complementos propios de la empresa. En Business se aplica a todos los usuarios con acceso al complemento. Enterprise permite elegir grupos por función.",["admin"]],
['2026-12-15','Correo para los dots de Plus','El despliegue permite asignar una dirección al asistente y reenviarle un hilo o un adjunto sin conectar todo el buzón. En Plus, Pro y Business también puede escribir a terceros por encargo.'],
['2026-12-15','Cambios en la lectura en voz alta','OpenAI renueva las voces de lectura. Hasta el 5 de enero de 2027 se puede volver al modelo anterior desde la configuración de voz de la web. La elección se aplica a los demás dispositivos.'],
["2026-12-14", "Chat y Work comparten conversación", "Una misma conversación permite pasar de una consulta breve a la edición de un archivo. El selector de modelo deja ajustar el razonamiento. Desde el nivel medio se habilitan las tareas con archivos en la nube y navegador.\nComprobación del 1 de enero de 2027: la documentación describe Chat y Work juntos para Plus y Pro en web, móvil y escritorio; también para espacios Business compatibles, y en beta para Enterprise según la configuración y los permisos del administrador. No garantiza acceso simultáneo por cuenta.", ["codexPlans"]],
['2026-12-14','Skydive en Mac','La función permite manejar el Mac mediante instrucciones de voz. Conviene distinguirla de la lectura en voz alta, que reproduce una respuesta escrita.'],
['2026-12-11','GPT-6.3 Astra y análisis de grabaciones','El despliegue de Astra incorpora mejoras de programación, diseño y análisis. Con las funciones correspondientes habilitadas, se puede localizar un cambio en una grabación de pantalla o revisar un fragmento de audio. La disponibilidad varía entre Work y Codex.'],
['2026-12-11','GPT-Live pasa a ser la voz predeterminada','OpenAI retira los modos de voz estándar y avanzado. Las conversaciones de voz pasan a utilizar GPT-Live.'],
['2026-12-10','Objetos personalizados con ChatGPT Images','La compra de regalos impresos a partir de imágenes nuevas empieza en Estados Unidos. Fourthwall gestiona la impresión y el envío. El anuncio no incluye España.'],
['2026-12-09','Citas y resultados de laboratorio en Estados Unidos','ChatGPT Health incorpora la conexión con Labcorp y Quest Diagnostics. La búsqueda de citas incluye Zocdoc. El lanzamiento anunciado se limita a Estados Unidos.'],
['2026-12-08','Correo del asistente y herramientas inmobiliarias','OpenAI presenta el correo propio de los dots, ampliado a Plus el día 15. El complemento Real Estate Agent ayuda a comparar viviendas, preparar anuncios y seguir plazos de operaciones.'],
['2026-12-04','Sugerencias de mensajes para Pro','Después de una respuesta, ChatGPT puede proponer una continuación. Se puede llevar al cuadro de texto con el tabulador en ordenador o la barra espaciadora en móvil y editarla antes de enviarla.'],
['2026-12-03','Edición de complementos y Tax Checkup','Los usuarios con permisos de edición pueden modificar instrucciones de un complemento desde el editor visual. OpenAI también presenta Tax Checkup para organizar información fiscal y elaborar estimaciones.'],
['2026-12-02','Los dots llegan a más cuentas europeas','Los mayores de edad con Pro en el Espacio Económico Europeo, incluido el mercado español, reciben acceso al asistente personal. También se anuncia para adultos de Plus en regiones admitidas.'],
['2026-12-02','Accesos móviles, 1Password y Salesforce','La aplicación móvil permite fijar funciones favoritas. En Work, 1Password permite elegir y aprobar credenciales guardadas. La actualización de Salesforce en beta amplía las tareas comerciales en espacios compatibles.'],
['2026-12-01','Cartelera y tarjetas regalo en Estados Unidos','ChatGPT incorpora consultas sobre cines y horarios con enlaces a la venta de entradas. En web y escritorio empieza también la compra de tarjetas regalo digitales en Estados Unidos.']
];
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[c]);

function renderNote([date, title, body, refs = []], index) {
  const links = refs.map(key => {
    const [label, url] = sources[key];
    return `<a href="${escapeHTML(url)}" style="text-decoration:underline;text-underline-offset:.18em">${escapeHTML(label)}</a>`;
  }).join(' · ');
  const paragraphs = body.split('\n').map(line => `<p style="margin-top:.65rem">${escapeHTML(line)}</p>`).join('');
  return `<details style="padding:1rem 0;border-bottom:1px solid #8886"${index < 2 ? ' open' : ''}>
    <summary style="cursor:pointer;font-weight:650"><time datetime="${escapeHTML(date)}">${escapeHTML(date.split('-').reverse().join('/'))}</time> · ${escapeHTML(title)}</summary>
    ${paragraphs}
    ${links ? `<p style="margin-top:.65rem">Documentación de OpenAI · ${links}</p>` : ''}
  </details>`;
}

export function updates(){
  return `<section id="novedades-chatgpt" aria-labelledby="titulo-novedades-chatgpt" style="max-width:780px;margin:2rem auto;line-height:1.55;overflow-wrap:anywhere;scroll-margin-top:7rem">
    <h2 id="titulo-novedades-chatgpt">Qué ha cambiado en ChatGPT</h2>
    <p>Fechas de anuncio de OpenAI. Algunas funciones llegan por fases. <a style="text-decoration:underline" href="https://help.openai.com/en/articles/6825453-chatgpt-release-notes">Consultar las notas oficiales</a></p>
    ${notes.map(renderNote).join('')}
    <h2 id="lecturas-tema" style="margin-top:2rem">Más noticias de OpenAI</h2>
  </section>`;
}
