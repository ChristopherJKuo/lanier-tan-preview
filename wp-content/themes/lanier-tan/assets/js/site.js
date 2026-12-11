document.querySelectorAll('form[data-endpoint]').forEach((form) => {
  const help = form.querySelector('[aria-live]');
  const say = form.dataset;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = [...form.querySelectorAll('[required]')].filter((f) => {
      const ok = f.checkValidity();
      f.setAttribute('aria-invalid', String(!ok));
      if (!ok) f.setAttribute('aria-describedby', help.id);
      else f.removeAttribute('aria-describedby');
      return !ok;
    });
    if (bad.length) {
      help.textContent = say.msgInvalid;
      bad[0].focus();
      return;
    }
    if (!form.dataset.endpoint) {
      help.textContent = say.msgUnsent;
      return;
    }
    fetch(form.dataset.endpoint, { method: 'POST', body: new FormData(form) })
      .then((r) => { help.textContent = r.ok ? say.msgOk : say.msgFail; })
      .catch(() => { help.textContent = say.msgFail; });
  });
});

document.querySelectorAll('details.menu').forEach((d) => {
  d.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && d.open) {
      d.open = false;
      d.querySelector('summary').focus();
    }
  });
});
