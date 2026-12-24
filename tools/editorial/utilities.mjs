export const utilitiesPath = '/utilidades.html';
export const utilitiesNav = '<a href="/utilidades.html">Utilidades</a>';
export const utilitiesDescription = 'Calcula presupuestos, estima la duración de una locución y prepara guiones técnicos desde el navegador.';
export const utilitiesPage = `<main id="main" class="wrap utilities-page">
  <div class="breadcrumb"><a href="/">Inicio</a><span>/</span><span>Utilidades</span></div>
  <div class="topic-heading">
    <h1>Utilidades</h1>
    <p>Calcula un encargo, mide una locución o prepara un rodaje. Todo se procesa en este navegador.</p>
  </div>
  <nav class="lab-links" aria-label="Elegir utilidad">
    <a href="#presupuesto">Presupuesto</a><a href="#locucion">Duración de voz</a><a href="#planos">Guion técnico</a>
  </nav>
  <section class="shot-planner" id="presupuesto" aria-labelledby="budget-title">
    <div class="shot-intro"><h2 id="budget-title">¿Cuánto cuesta el encargo?</h2>
      <p>Incluye el tiempo de revisión en cada pieza. Prueba con diez fichas de producto o introduce tus propias cifras.</p>
    </div>
    <form id="budget-form" method="dialog">
      <div class="shot-fields">
        <label>Número de piezas<input name="units" type="number" min="1" max="100000" required value="10"></label>
        <label>Minutos por pieza<input name="minutes" type="number" min="0.1" max="100000" step="0.1" required value="12"></label>
        <label>Preparación del lote (min)<input name="setup" type="number" min="0" max="100000" required value="30"></label>
        <label>Tarifa por hora (€)<input name="rate" type="number" min="0" max="100000" step="0.01" required value="24"></label>
        <label>Gastos del lote (€)<input name="expenses" type="number" min="0" max="1000000" step="0.01" required value="5"></label>
      </div>
      <output id="budget-result" class="lab-result" aria-live="polite"></output>
      <div class="shot-actions"><button type="reset" class="text-link">Recuperar ejemplo</button><a class="text-link" href="/noticias/catalogo-comercio-fichas-producto-ia.html">Cómo ofrecer este servicio</a></div>
      <p>Estimación antes de impuestos. La tarifa y los gastos son ejemplos editables.</p>
    </form>
  </section>
  <section class="shot-planner" id="locucion" aria-labelledby="voice-title">
    <div class="shot-intro"><h2 id="voice-title">¿Cabe el guion en el vídeo?</h2><p>Calcula la duración aproximada de una locución y cuántas palabras puedes añadir o recortar.</p></div>
    <form id="voice-form" method="dialog">
      <div class="shot-fields">
        <label class="shot-wide">Texto para leer<textarea rows="5" name="script" maxlength="50000" placeholder="Pega o escribe aquí el guion…"></textarea></label>
        <label>Palabras por minuto<input type="number" name="speed" required min="30" max="500" value="140"></label>
        <label>Duración prevista (s)<input type="number" name="target" required min="1" max="86400" value="60"></label>
      </div>
      <output id="voice-result" class="lab-result" aria-live="polite"></output>
      <div class="shot-actions"><button type="button" class="text-link" id="voice-example">Cargar ejemplo</button><button type="reset" class="text-link">Limpiar</button></div>
      <p>Las pausas, las siglas y los números cambian la duración real. Cronometra una lectura antes de grabar.</p>
    </form>
  </section>
  <noscript>Activa JavaScript para calcular las estimaciones.</noscript>
  <section class="shot-planner" id="planos" aria-labelledby="shot-planner-title">
    <div class="shot-intro">
      <h2 id="shot-planner-title">Planificador de planos y cámara</h2>
      <p>El modo Director de OpenArt permite construir una escena con referencias de cámara y personajes antes de generar vídeo. Aquí puedes preparar el guion técnico y descargar las instrucciones. Todo se procesa en tu navegador. La herramienta entrega texto y el vídeo se genera por separado.</p>
    </div>
    <form id="shot-form" method="dialog">
      <div class="shot-fields">
        <label>Escena <input name="title" type="text" required maxlength="100" placeholder="Regreso al taller"></label>
        <label>Formato
          <select name="ratio"><option>16:9</option><option>9:16</option><option>1:1</option></select>
        </label>
        <label>Personajes y lugar <textarea name="setting" required maxlength="450" rows="3" placeholder="Una ceramista con delantal azul entra en un taller al amanecer."></textarea></label>
        <label>Encuadre y movimiento de referencia <textarea name="camera" required maxlength="450" rows="3" placeholder="Seguimiento a la altura de los hombros y acercamiento lento al torno."></textarea></label>
        <label class="shot-wide">Acciones en orden
          <span id="shot-hint">Escribe una acción por línea, entre 1 y 8. Puedes añadir diálogo o sonido en la propia línea.</span>
          <textarea name="actions" required maxlength="1608" rows="5" aria-describedby="shot-hint" placeholder="La ceramista abre la puerta del taller.&#10;Coloca la arcilla sobre el torno."></textarea>
        </label>
        <label>Segundos por plano <input name="duration" type="number" value="4" min="1" max="30" step="1" required></label>
      </div>
      <div class="shot-actions">
        <button type="submit" class="button">Preparar guion</button>
        <button type="button" class="text-link" id="shot-example">Cargar ejemplo</button>
      </div>
      <p id="shot-status" role="status"></p>
    </form>
    <section id="shot-result" aria-labelledby="shot-result-title" hidden>
      <h3 id="shot-result-title">Guion técnico</h3>
      <ol id="shot-list"></ol>
      <label for="shot-output">Instrucciones para producción</label>
      <textarea id="shot-output" rows="9" readonly></textarea>
      <button type="button" class="button" id="shot-download">Descargar texto</button>
    </section>
    <noscript><p>Activa JavaScript para preparar y descargar el guion en tu navegador.</p></noscript>
  </section>
</main>`;
