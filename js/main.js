/**
 * GameDev Pro — interações da landing
 */

/**
 * Inicializa scroll suave para links internos (âncoras).
 * Respeita prefers-reduced-motion.
 */
function initSmoothScroll() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.addEventListener("click", (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const id = anchor.getAttribute("href");
    if (!id) return;

    if (id === "#") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
      return;
    }

    const el = document.querySelector(id);
    if (!el) return;

    e.preventDefault();
    if (prefersReduced) {
      el.scrollIntoView();
      return;
    }
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

/**
 * Menu mobile: alterna visibilidade e aria-expanded.
 */
function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;

  function closeMenu() {
    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
  }

  function openMenu() {
    menu.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Fechar menu");
  }

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    if (expanded) closeMenu();
    else openMenu();
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMenu());
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) closeMenu();
  });
}

/**
 * FAQ acordeão: uma pergunta aberta por vez (opcional: fecha outras).
 */
function initFaqAccordion() {
  const items = document.querySelectorAll(".faq-item");
  items.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    if (!btn || !answer) return;

    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";

      items.forEach((other) => {
        const ob = other.querySelector(".faq-question");
        const oa = other.querySelector(".faq-answer");
        if (ob && oa) {
          ob.setAttribute("aria-expanded", "false");
          oa.hidden = true;
        }
      });

      if (!expanded) {
        btn.setAttribute("aria-expanded", "true");
        answer.hidden = false;
      }
    });
  });
}

/**
 * Ano atual no rodapé.
 */
function setFooterYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = String(new Date().getFullYear());
}

/**
 * Checkout: dicas por forma de pagamento e envio simulado ao gateway.
 */
function initCheckout() {
  const form = document.getElementById("checkout-form");
  const hintEl = document.getElementById("checkout-hint");
  if (!form || !hintEl) return;

  const hints = {
    pix:
      "Com PIX, após continuar você verá o QR Code ou o código copia e cola. O acesso à área do aluno libera em poucos minutos após a confirmação do pagamento.",
    card:
      "No cartão, você será encaminhado para uma página segura do gateway para informar os dados. Parcelamento em até 12x conforme regras da operadora e análise de crédito.",
    boleto:
      "No boleto, geramos o código para pagamento em qualquer banco ou app. O acesso libera após a compensação — em geral até 3 dias úteis.",
    paypal:
      "Com PayPal, abriremos o login oficial para você confirmar o valor em reais e concluir com saldo ou cartão vinculado à sua conta.",
  };

  function updateHint() {
    const selected = form.querySelector('input[name="payment"]:checked');
    const key = selected ? selected.value : "pix";
    hintEl.textContent = hints[key] || "";
  }

  form.querySelectorAll('input[name="payment"]').forEach((input) => {
    input.addEventListener("change", updateHint);
  });

  updateHint();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const selected = form.querySelector('input[name="payment"]:checked');
    const method = selected ? selected.value : "pix";
    const labels = { pix: "PIX", card: "cartão de crédito", boleto: "boleto", paypal: "PayPal" };
    alert(
      `Integração de exemplo: em produção, redirecionar para o gateway com forma "${labels[method] || method}". ` +
        "Conecte seu provedor (Stripe, Mercado Pago, PagSeguro, etc.) neste envio."
    );
  });
}

/**
 * Entrada da aplicação.
 */
function init() {
  initSmoothScroll();
  initMobileNav();
  initFaqAccordion();
  setFooterYear();
  initCheckout();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
