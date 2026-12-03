export const utilitiesPath = '/utilidades.html';
export const utilitiesNav = '<a href="/utilidades.html">Utilidades</a>';
export const utilitiesDescription = 'Prepara un guion técnico de vídeo con acciones, tiempos y referencias de cámara en tu navegador.';
export const utilitiesPage = `<main id="main" class="wrap utilities-page">
  <div class="breadcrumb"><a href="/">Inicio</a><span>/</span><span>Utilidades</span></div>
  <div class="topic-heading">
    <h1>Utilidades</h1>
    <p>Prepara tu próxima escena plano a plano.</p>
  </div>
  <section class="shot-planner" aria-labelledby="shot-planner-title">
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
