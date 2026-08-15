document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("feedback-form");
  const list = document.getElementById("comment-list");
  const success = document.getElementById("form-success");
  if (!form || !list) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.elements["name"].value.trim() || "Anonymous";
    const topic = form.elements["topic"].value;
    const message = form.elements["message"].value.trim();
    if (!message) return;

    const item = document.createElement("div");
    item.className = "comment";
    item.innerHTML = `
      <div class="c-top">
        <span class="c-name">${escapeHtml(name)}</span>
        <span class="c-when">just now</span>
      </div>
      <p>${escapeHtml(message)}</p>
      <span class="c-tag">${escapeHtml(topic)}</span>
    `;
    list.prepend(item);

    form.reset();
    if (success) {
      success.classList.add("show");
      setTimeout(() => success.classList.remove("show"), 4000);
    }
  });

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }
});
