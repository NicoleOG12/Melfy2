const loginModalHTML = `
<div class="modal-overlay" id="loginModalOverlay">
    <div class="modal-content" id="loginModalContent">
        <section class="section-login login-container">

            <div class="image-slider">
                <div class="slider-indicadores"></div>
            </div>

            <div class="login">
                <h1 class="titulo-login" id="tituloLogin">Faça o seu login!</h1>

                <div class="input-group">
                    <div class="input-container">
                        <i class="fa-solid fa-envelope icon"></i>
                        <input id="emailLogin" type="email" placeholder="E-mail">
                    </div>

                    <div class="input-container">
                        <i class="fa-solid fa-lock icon"></i>
                        <input id="senhaLogin" type="password" placeholder="Senha">
                        <button type="button" class="visible-pass"><i class="fa-regular fa-eye"></i></button>
                    </div>

                    <a href="#" class="recup-senha">Esqueceu sua senha?</a>

                    <div class="container-button">
                        <button class="btn-login" id="btnLogin">Login</button>
                    </div>

                    <button class="close-modal" id="closeModalBtn">Fechar</button>
                </div>

            </div>
        </section>
    </div>
</div>
`;

document.body.insertAdjacentHTML("beforeend", loginModalHTML);

const overlay = document.getElementById("loginModalOverlay");
const closeBtn = document.getElementById("closeModalBtn");

export function openLoginModal(tipo) {
  if (!overlay) return console.warn("Overlay não encontrado");
  overlay.classList.add("show");
  configurarModalPorTipo(tipo);
}

export function closeLoginModal() {
  if (!overlay) return;
  overlay.classList.remove("show");
}

if (closeBtn) closeBtn.addEventListener("click", closeLoginModal);


if (overlay) {
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeLoginModal();
  });
}


window.openLoginModal = openLoginModal;
window.closeLoginModal = closeLoginModal;

const configs = {
  confeiteira: {
    titulo: "Login da Confeiteira",
    imagens: [
      "assents/img/Geral/confeiteira2.png",
      "assents/img/Geral/confeiteira3.png",
      "assents/img/Geral/cooking.jpg"
    ]
  },
  entregador: {
    titulo: "Login do Entregador",
    imagens: [
      "assents/img/entregador1.jpg",
      "assents/img/entregador2.jpg"
    ]
  },
  cliente: {
    titulo: "Login do Cliente",
    imagens: [
      "assents/img/clientes1.png",
      "assents/img/clientes2.png"
    ]
  }
};

function configurarModalPorTipo(tipo) {
  const cfg = configs[tipo];
  if (!cfg) return;

  const tituloEl = document.getElementById("tituloLogin");
  if (tituloEl) tituloEl.textContent = cfg.titulo;

  const sliderDiv = document.querySelector(".image-slider");
  if (!sliderDiv) return;

  sliderDiv.innerHTML =
    cfg.imagens.map((src, i) => `<img src="${src}" class="${i === 0 ? "ativa" : ""}">`).join("") +
    `<div class="slider-indicadores"></div>`;

  iniciarSlider();
}

function iniciarSlider() {
  const imagens = document.querySelectorAll(".image-slider img");
  const indicadoresContainer = document.querySelector(".slider-indicadores");
  if (!imagens || imagens.length === 0 || !indicadoresContainer) return;

  indicadoresContainer.innerHTML = "";
  let indice = 0;

  imagens.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("ativa");
    indicadoresContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll(".slider-indicadores .dot");

  function trocarImagens() {
    imagens[indice].classList.remove("ativa");
    dots[indice].classList.remove("ativa");

    indice = (indice + 1) % imagens.length;

    imagens[indice].classList.add("ativa");
    dots[indice].classList.add("ativa");
  }

  if (window.__loginSliderInterval) clearInterval(window.__loginSliderInterval);
  window.__loginSliderInterval = setInterval(trocarImagens, 8000);
}
