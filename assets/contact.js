// The contact form on Støtte / Support: sent to Formspree in the background, with the result shown on the page.
// Without this script (or without fetch) the form still works as a plain POST (Formspree then shows its own page).
(function () {
  var form = document.getElementById("contact");
  if (!form || !window.fetch) return;
  var status = form.querySelector(".form-status");
  var button = form.querySelector('button[type="submit"]');
  if (!status || !button) return; // keep the plain POST if the markup is incomplete
  var texts = {
    sending: form.dataset.sending || "…",
    sent: form.dataset.sent || "OK",
    failed: form.dataset.failed || "Error"
  };
  var timeoutMs = 25000;
  function show(text, kind) {
    status.textContent = text;
    status.className = "form-status" + (kind ? " " + kind : "");
  }
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    button.disabled = true;
    show(texts.sending, "");
    // A hanging connection (for example while the phone switches network) ends as a visible failure.
    var controller = window.AbortController ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, timeoutMs) : null;
    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
      signal: controller ? controller.signal : undefined
    })
      .then(function (response) {
        if (response.ok) { form.reset(); show(texts.sent, "ok"); return; }
        return response.json().catch(function () { return {}; }).then(function (data) {
          var messages = data && data.errors ? data.errors.map(function (e) { return e && e.message; }).filter(Boolean) : [];
          show(texts.failed + (messages.length ? " (" + messages.join(", ") + ")" : ""), "error");
        });
      })
      .catch(function () { show(texts.failed, "error"); })
      .then(function () { if (timer) clearTimeout(timer); button.disabled = false; });
  });
})();
