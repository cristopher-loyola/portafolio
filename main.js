const $$ = (sel, en = document) => [...en.querySelectorAll(sel)];

// Pestañas (perfiles de cada proyecto): clic o flechas del teclado
function pestanas(lista) {
  const tabs = $$('[role="tab"]', lista);
  const elegir = (tab) => {
    tabs.forEach((t) => {
      const activa = t === tab;
      t.setAttribute("aria-selected", activa);
      t.tabIndex = activa ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).classList.toggle("on", activa);
    });
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => elegir(t));
    t.addEventListener("keydown", (e) => {
      const salto = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!salto) return;
      e.preventDefault();
      const sig = tabs[(i + salto + tabs.length) % tabs.length];
      sig.focus();
      elegir(sig);
    });
  });
}
$$('[role="tablist"]').forEach(pestanas);

// Dentro de un perfil, los botones cambian la pantalla que se ve
$$(".views").forEach((grupo) => {
  const botones = $$("button", grupo);
  const pantallas = $$(".shot", grupo.closest(".profile-panel"));
  botones.forEach((b, i) =>
    b.addEventListener("click", () => {
      botones.forEach((o) => o.setAttribute("aria-pressed", o === b));
      pantallas.forEach((p, j) => p.classList.toggle("on", j === i));
      // Si el perfil tiene pantallas de computadora y de celular, se ve solo el marco de la pantalla elegida
      $$("figure.device", grupo.closest(".profile-panel")).forEach((fig) => (fig.hidden = !fig.querySelector(".shot.on")));
    })
  );
});

// Herramientas: al elegir una, dice en qué proyecto se usó
const donde = document.getElementById("donde");
$$(".tools button").forEach((b) =>
  b.addEventListener("click", () => {
    $$(".tools button").forEach((o) => o.setAttribute("aria-pressed", o === b));
    donde.replaceChildren(`${b.textContent}: `, b.nextElementSibling.content.cloneNode(true));
  })
);

// Pantallas ampliadas
const visor = document.getElementById("visor");
$$(".shot").forEach((a) =>
  a.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const origen = a.querySelector("img");
    const img = visor.querySelector("img");
    img.src = a.href;
    img.alt = origen.alt;
    img.classList.toggle("retrato", +origen.getAttribute("height") > +origen.getAttribute("width") * 0.95);
    visor.showModal();
  })
);
visor.addEventListener("click", (e) => e.target === visor && visor.close());

// Copiar correo
const estado = document.getElementById("copy-status");
document.getElementById("copy-email").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("loyolacristo303@gmail.com");
    estado.textContent = "Correo copiado";
  } catch {
    estado.textContent = "No se pudo copiar. Selecciónalo y cópialo a mano.";
  }
  setTimeout(() => (estado.textContent = ""), 3000);
});
