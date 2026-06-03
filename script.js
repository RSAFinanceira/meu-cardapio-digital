document.addEventListener("DOMContentLoaded", () => {
  aplicarTema();
  renderHeader();
  renderNav();
  renderCardapio();
  configurarQR();
});

function aplicarTema() {
  document.documentElement.style.setProperty("--cor", restaurante.cor);
  const dark = escurecerCor(restaurante.cor, 20);
  document.documentElement.style.setProperty("--cor-dark", dark);
}

function escurecerCor(hex, pct) {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, (num >> 16) - pct * 2.55) | 0;
  const g = Math.max(0, ((num >> 8) & 0xff) - pct * 2.55) | 0;
  const b = Math.max(0, (num & 0xff) - pct * 2.55) | 0;
  return "#" + [r, g, b].map((c) => c.toString(16).padStart(2, "0")).join("");
}

function renderHeader() {
  document.getElementById("logo").textContent = restaurante.logo;
  document.getElementById("nome").textContent = restaurante.nome;
  document.getElementById("slogan").textContent = restaurante.slogan;
  document.getElementById("horario").textContent = "🕐 " + restaurante.horario;
  document.getElementById("endereco").textContent = "📍 " + restaurante.endereco;
  document.getElementById("telefone").textContent = "📞 " + restaurante.telefone;
  document.title = restaurante.nome + " — Cardápio";
}

function renderNav() {
  const nav = document.getElementById("nav");
  nav.innerHTML = "";

  const btnTodos = document.createElement("button");
  btnTodos.className = "nav-btn ativo";
  btnTodos.textContent = "🍽️ Tudo";
  btnTodos.onclick = () => {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("ativo"));
    btnTodos.classList.add("ativo");
    document.querySelectorAll(".secao").forEach((s) => (s.style.display = ""));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  nav.appendChild(btnTodos);

  categorias.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "nav-btn";
    btn.innerHTML = `${cat.icone} ${cat.nome}`;
    btn.onclick = () => {
      document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("ativo"));
      btn.classList.add("ativo");
      document.querySelectorAll(".secao").forEach((s) => (s.style.display = "none"));
      const secao = document.getElementById("cat-" + cat.id);
      if (secao) {
        secao.style.display = "";
        secao.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    nav.appendChild(btn);
  });
}

function renderCardapio() {
  const main = document.getElementById("cardapio");
  main.innerHTML = "";

  categorias.forEach((cat) => {
    const secao = document.createElement("section");
    secao.className = "secao";
    secao.id = "cat-" + cat.id;

    const titulo = document.createElement("h2");
    titulo.className = "secao-titulo";
    titulo.innerHTML = `<span class="icone">${cat.icone}</span> ${cat.nome}`;
    secao.appendChild(titulo);

    const grid = document.createElement("div");
    grid.className = "grid";

    cat.itens.forEach((item) => {
      grid.appendChild(criarCard(item, cat.icone));
    });

    secao.appendChild(grid);
    main.appendChild(secao);
  });
}

function criarCard(item, iconeCategoria) {
  const preco = item.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const card = document.createElement("article");
  card.className = "card";

  if (item.destaque) {
    const badge = document.createElement("span");
    badge.className = "badge-destaque";
    badge.textContent = "⭐ Destaque";
    card.appendChild(badge);
  }

  // Imagem com fallback
  if (item.imagem) {
    const img = document.createElement("img");
    img.className = "card-img";
    img.alt = item.nome;
    img.loading = "lazy";
    img.onerror = () => img.replaceWith(placeholder(iconeCategoria));
    img.src = item.imagem;
    card.appendChild(img);
  } else {
    card.appendChild(placeholder(iconeCategoria));
  }

  const body = document.createElement("div");
  body.className = "card-body";
  body.innerHTML = `
    <div class="card-nome">${item.nome}</div>
    <div class="card-desc">${item.descricao}</div>
  `;
  card.appendChild(body);

  const footer = document.createElement("div");
  footer.className = "card-footer";
  footer.innerHTML = `<span class="card-preco">${preco}</span>`;
  card.appendChild(footer);

  return card;
}

function placeholder(icone) {
  const div = document.createElement("div");
  div.className = "card-img-placeholder";
  div.textContent = icone;
  return div;
}

// ── QR Code ──
function configurarQR() {
  const fab = document.getElementById("fab-qr");
  const overlay = document.getElementById("modal-overlay");
  const btnFechar = document.getElementById("btn-fechar");
  const btnBaixar = document.getElementById("btn-baixar");

  fab.onclick = () => {
    overlay.classList.add("aberto");
    gerarQR();
  };
  overlay.onclick = (e) => { if (e.target === overlay) fecharModal(); };
  btnFechar.onclick = fecharModal;
  btnBaixar.onclick = baixarQR;
}

function fecharModal() {
  document.getElementById("modal-overlay").classList.remove("aberto");
}

function gerarQR() {
  const url = window.location.href;
  document.getElementById("qr-url").textContent = url;

  const canvas = document.getElementById("qr-canvas");
  QRCode.toCanvas(canvas, url, {
    width: 220,
    margin: 2,
    color: { dark: "#2c3e50", light: "#ffffff" },
  });
}

function baixarQR() {
  const canvas = document.getElementById("qr-canvas");
  const link = document.createElement("a");
  link.download = "cardapio-qrcode.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}
