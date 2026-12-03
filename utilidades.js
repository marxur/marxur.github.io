(() => {
  const form = document.querySelector('#shot-form');
  const status = document.querySelector('#shot-status');
  const result = document.querySelector('#shot-result');
  const list = document.querySelector('#shot-list');
  const output = document.querySelector('#shot-output');
  const fields = form.elements;
  const formats = ['16:9', '9:16', '1:1'];

  function resetResult() {
    result.hidden = true;
    list.replaceChildren();
    output.value = '';
    status.textContent = '';
    for (const field of [fields.title, fields.setting, fields.camera, fields.actions]) {
      field.setCustomValidity('');
    }
  }

  form.addEventListener('input', resetResult);

  document.querySelector('#shot-example').addEventListener('click', () => {
    resetResult();
    fields.title.value = 'Regreso al taller';
    fields.setting.value = 'Una ceramista con delantal azul. Taller de barro iluminado por la luz del amanecer.';
    fields.camera.value = 'Seguimiento a la altura de los hombros, con un acercamiento lento al torno.';
    fields.actions.value = [
      'La ceramista abre la puerta. Se oye el roce de la madera.',
      'Cruza el taller mientras la luz descubre pequeñas motas de polvo.',
      'Apoya una pieza de arcilla en el torno y lo pone en marcha.'
    ].join('\n');
    fields.duration.value = '4';
    fields.ratio.value = '16:9';
    form.requestSubmit();
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    resetResult();

    for (const field of [fields.title, fields.setting, fields.camera]) {
      if (!field.value.trim() || field.value.trim().length > field.maxLength) {
        status.textContent = 'Completa los campos de escena, personajes y cámara.';
        field.setCustomValidity('Escribe un texto de hasta ' + field.maxLength + ' caracteres.');
        form.reportValidity();
        return;
      }
    }

    const actions = fields.actions.value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    if (!actions.length || actions.length > 8 || actions.some(line => line.length > 200)) {
      status.textContent = 'Escribe entre 1 y 8 acciones, de hasta 200 caracteres cada una.';
      fields.actions.setCustomValidity(status.textContent);
      form.reportValidity();
      return;
    }

    const seconds = fields.duration.valueAsNumber;
    if (!form.checkValidity() || !Number.isInteger(seconds) || seconds < 1 || seconds > 30 || !formats.includes(fields.ratio.value)) {
      form.reportValidity();
      status.textContent = 'Revisa el formato y la duración de cada plano.';
      return;
    }

    const shots = actions.map((action, index) => {
      const timing = (index * seconds) + '–' + ((index + 1) * seconds) + ' s';
      const item = document.createElement('li');
      item.textContent = timing + ' · ' + action;
      list.append(item);
      return 'Plano ' + (index + 1) + ' (' + timing + '): ' + action;
    });

    output.value = [
      fields.title.value.trim(),
      'Formato: ' + fields.ratio.value,
      'Duración de la secuencia: ' + (actions.length * seconds) + ' s',
      'Personajes y lugar: ' + fields.setting.value.trim(),
      'Dirección de cámara: ' + fields.camera.value.trim(),
      'Mantén la continuidad de personajes, vestuario y espacio entre planos. Usa referencias de cámara propias o autorizadas.',
      '',
      ...shots
    ].join('\n');
    result.hidden = false;
    status.textContent = actions.length + (actions.length === 1 ? ' plano preparado.' : ' planos preparados.');
  });

  document.querySelector('#shot-download').addEventListener('click', () => {
    if (!output.value) return;
    const url = URL.createObjectURL(new Blob([output.value], {type:'text/plain;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'guion-tecnico.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
})();
