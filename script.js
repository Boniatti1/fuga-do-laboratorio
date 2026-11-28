// CONFIGURAÇÃO DAS 5 SALAS (1 -> 2 -> 3 -> 4 -> 5 acertos = 15 total)
const configFases = [
  {
    fase: 1,
    nivel: "Fácil",
    acertosNecessarios: 1,
    titulo: "Sala 1: Mesa do Aluno",
    instrucao: "Toque no objeto marcado ou escolha-o na lista abaixo.",
    objetos: [{ nome: "Computador Bloqueado", x: 50, y: 52, icone: "laptop", alvo: { x: 290, y: 108, largura: 220, altura: 178 } }],
    corAmbiente: "#9b8b68"
  },
  {
    fase: 2,
    nivel: "Básico",
    acertosNecessarios: 2,
    titulo: "Sala 2: Corredor dos Armários",
    instrucao: "Toque em um objeto marcado ou escolha-o na lista abaixo.",
    objetos: [
      { nome: "Cadeado do Armário", x: 30, y: 55, icone: "lock", alvo: { x: 197, y: 173, largura: 72, altura: 123 } },
      { nome: "Leitor da Porta", x: 74, y: 48, icone: "keypad", alvo: { x: 350, y: 115, largura: 100, altura: 187 } }
    ],
    corAmbiente: "#8f8170"
  },
  {
    fase: 3,
    nivel: "Intermediário",
    acertosNecessarios: 3,
    titulo: "Sala 3: Sala de Estudos em Grupo",
    instrucao: "Toque em um objeto marcado ou escolha-o na lista abaixo.",
    objetos: [
      { nome: "Notebook da Equipe", x: 35, y: 60, icone: "desktop", alvo: { x: 330, y: 191, largura: 125, altura: 79 } },
      { nome: "Cofre de Chaves", x: 72, y: 38, icone: "safe", alvo: { x: 570, y: 75, largura: 162, altura: 128 } },
      { nome: "Quadro de Planejamento", x: 22, y: 34, icone: "folder", alvo: { x: 64, y: 74, largura: 247, altura: 129 } }
    ],
    corAmbiente: "#788779"
  },
  {
    fase: 4,
    nivel: "Avançado",
    acertosNecessarios: 4,
    titulo: "Sala 4: Secretaria do Curso",
    instrucao: "Toque em um objeto marcado ou escolha-o na lista abaixo.",
    objetos: [
      { nome: "Arquivo A (Horários)", x: 22, y: 56, icone: "folder", alvo: { x: 53, y: 76, largura: 207, altura: 205 } },
      { nome: "Painel de Avisos", x: 50, y: 32, icone: "folder", alvo: { x: 308, y: 87, largura: 181, altura: 118 } },
      { nome: "Computador da Secretaria", x: 50, y: 65, icone: "desktop", alvo: { x: 336, y: 205, largura: 119, altura: 79 } },
      { nome: "Cofre de Documentos", x: 80, y: 58, icone: "lock", alvo: { x: 545, y: 87, largura: 201, altura: 189 } }
    ],
    corAmbiente: "#a17e59"
  },
  {
    fase: 5,
    nivel: "Difícil",
    acertosNecessarios: 5,
    titulo: "Sala 5: Portão Principal de Saída",
    instrucao: "Última sala: toque em um objeto marcado ou escolha-o na lista abaixo.",
    objetos: [
      { nome: "Trava Superior Esq.", x: 24, y: 32, icone: "bolt", alvo: { x: 292, y: 96, largura: 94, altura: 76 } },
      { nome: "Trava Superior Dir.", x: 76, y: 32, icone: "bolt", alvo: { x: 414, y: 96, largura: 94, altura: 76 } },
      { nome: "Painel Biométrico", x: 28, y: 68, icone: "shield", alvo: { x: 300, y: 196, largura: 86, altura: 84 } },
      { nome: "Fechadura Mestre", x: 72, y: 68, icone: "door", alvo: { x: 414, y: 196, largura: 94, altura: 84 } },
      { nome: "Painel Lateral Esquerdo", x: 14, y: 50, icone: "keypad", alvo: { x: 93, y: 151, largura: 110, altura: 99 } }
    ],
    corAmbiente: "#9a6d60"
  }
];
const TOTAL_DESAFIOS = configFases.reduce((total, fase) => total + fase.acertosNecessarios, 0);

let estado = {
  indiceFase: 0,
  travasResolvidasIndices: [],
  objetoSelecionadoIdx: null,
  acertosTotais: 0,
  erros: 0,
  maxErros: 5,
  tempoRestante: 15 * 60,
  timerId: null,
  transicaoRespostaId: null,
  questoesDisponiveis: {},
  questaoAtual: null,
  musicaAtiva: false,
  musicaInterval: null,
  musicaMelodiaInterval: null,
  musicaOsciladores: [],
  musicaGanho: null,
  musicaAcordeAtual: 0,
  musicaPasso: 0,
  musicaProximaBatida: 0,
  musicaProgressao: 0,
  musicaDelay: null,
  musicaEcoGanho: null
};
let focoAnteriorModal = null;

function criarIcone(nome, classe = "") {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  if (classe) svg.setAttribute("class", classe);

  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  use.setAttribute("href", `#icon-${nome}`);
  svg.appendChild(use);
  return svg;
}

// ÁUDIO SINTETIZADO (Efeitos + Trilha ambiente original)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function tocarEfeito(tipo) {
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);

  const agora = audioCtx.currentTime;
  if (tipo === "clique") {
    osc.frequency.setValueAtTime(600, agora);
    gain.gain.setValueAtTime(0.05, agora);
    osc.start(agora);
    osc.stop(agora + 0.06);
  } else if (tipo === "acerto") {
    osc.frequency.setValueAtTime(523.25, agora);
    osc.frequency.setValueAtTime(659.25, agora + 0.09);
    osc.frequency.setValueAtTime(783.99, agora + 0.18);
    gain.gain.setValueAtTime(0.1, agora);
    osc.start(agora);
    osc.stop(agora + 0.35);
  } else if (tipo === "erro") {
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(150, agora);
    osc.frequency.linearRampToValueAtTime(95, agora + 0.3);
    gain.gain.setValueAtTime(0.1, agora);
    osc.start(agora);
    osc.stop(agora + 0.32);
  }
}

function alternarMusica() {
  if (audioCtx.state === "suspended") audioCtx.resume();
  const btn = document.getElementById("btn-musica");

  if (estado.musicaAtiva) {
    pararMusica();
    btn.setAttribute("aria-label", "Ativar música");
    btn.replaceChildren(criarIcone("sound-off", "icone-botao"), Object.assign(document.createElement("span"), { textContent: "Som" }));
  } else {
    iniciarMusica();
    btn.setAttribute("aria-label", "Desativar música");
    btn.replaceChildren(criarIcone("sound-on", "icone-botao"), Object.assign(document.createElement("span"), { textContent: "Som" }));
  }
}

function iniciarMusica() {
  const acordes = [
    [146.83, 174.61, 220],
    [116.54, 146.83, 174.61],
    [174.61, 220, 261.63],
    [130.81, 164.81, 196],
    [146.83, 174.61, 196],
    [110, 130.81, 164.81]
  ];
  const progressions = [
    [0, 1, 2, 3],
    [0, 2, 3, 1],
    [0, 3, 1, 2],
    [0, 4, 1, 3]
  ];
  const escala = [293.66, 349.23, 392, 440, 523.25, 587.33, 698.46, 880];
  const frases = [
    [0, -1, 3, -1, 5, 3, -1, 2, 0, -1, 3, 5, 7, 5, 3, -1],
    [0, 3, 5, -1, 7, 5, 3, 2, 0, -1, 3, 5, 7, 5, 3, 2],
    [5, -1, 7, -1, 6, 5, 3, -1, 5, -1, 7, 6, 5, 3, 2, -1],
    [0, 3, 5, 3, 7, 5, 3, 2, 0, 2, 3, 5, 7, 5, 3, 0]
  ];

  estado.musicaAtiva = true;
  estado.musicaAcordeAtual = 0;
  estado.musicaPasso = 0;
  estado.musicaProgressao = Math.floor(Math.random() * progressions.length);
  estado.musicaGanho = audioCtx.createGain();
  estado.musicaGanho.gain.setValueAtTime(0.0001, audioCtx.currentTime);
  estado.musicaGanho.gain.exponentialRampToValueAtTime(0.14, audioCtx.currentTime + 2.5);
  estado.musicaGanho.connect(audioCtx.destination);

  estado.musicaDelay = audioCtx.createDelay(0.8);
  estado.musicaDelay.delayTime.value = 0.27;
  estado.musicaEcoGanho = audioCtx.createGain();
  const retornoEco = audioCtx.createGain();
  estado.musicaEcoGanho.gain.value = 0.24;
  retornoEco.gain.value = 0.16;
  estado.musicaDelay.connect(estado.musicaEcoGanho);
  estado.musicaEcoGanho.connect(estado.musicaGanho);
  estado.musicaDelay.connect(retornoEco);
  retornoEco.connect(estado.musicaDelay);

  const bufferRuido = audioCtx.createBuffer(1, audioCtx.sampleRate, audioCtx.sampleRate);
  const dadosRuido = bufferRuido.getChannelData(0);
  for (let indice = 0; indice < dadosRuido.length; indice++) {
    dadosRuido[indice] = Math.random() * 2 - 1;
  }

  estado.musicaOsciladores = [0, 1, 2].map((indice) => {
    const oscilador = audioCtx.createOscillator();
    const volume = audioCtx.createGain();
    oscilador.type = indice === 0 ? "sine" : "triangle";
    oscilador.frequency.setValueAtTime(acordes[0][indice], audioCtx.currentTime);
    volume.gain.setValueAtTime([0.26, 0.14, 0.1][indice], audioCtx.currentTime);
    oscilador.connect(volume);
    volume.connect(estado.musicaGanho);
    oscilador.start();
    return oscilador;
  });

  function tocarNotaAmbiente(indiceEscala, tiempo, paso) {
    const oscilador = audioCtx.createOscillator();
    const volume = audioCtx.createGain();
    const panoramica = audioCtx.createStereoPanner();
    const brilhante = paso % 16 === 12 && Math.floor(paso / 16) % 2 === 1;
    const duracao = brilhante ? 0.72 : 0.48 + Math.random() * 0.1;
    const frequencia = escala[indiceEscala] * (brilhante ? 2 : 1);
    const pico = brilhante ? 0.13 : 0.095;

    oscilador.type = brilhante ? "sine" : "triangle";
    oscilador.frequency.setValueAtTime(frequencia, tiempo);
    volume.gain.setValueAtTime(0.0001, tiempo);
    volume.gain.exponentialRampToValueAtTime(pico, tiempo + 0.025);
    volume.gain.exponentialRampToValueAtTime(0.0001, tiempo + duracao);
    panoramica.pan.setValueAtTime((Math.random() * 0.3) - 0.15, tiempo);

    oscilador.connect(volume);
    volume.connect(panoramica);
    panoramica.connect(estado.musicaGanho);
    panoramica.connect(estado.musicaDelay);
    oscilador.onended = () => {
      oscilador.disconnect();
      volume.disconnect();
      panoramica.disconnect();
    };
    oscilador.start(tiempo);
    oscilador.stop(tiempo + duracao + 0.04);
  }

  function tocarBaixo(frequencia, tiempo, acentuado) {
    const oscilador = audioCtx.createOscillator();
    const volume = audioCtx.createGain();
    const filtro = audioCtx.createBiquadFilter();
    filtro.type = "lowpass";
    filtro.frequency.setValueAtTime(220, tiempo);
    oscilador.type = "triangle";
    oscilador.frequency.setValueAtTime(frequencia, tiempo);
    volume.gain.setValueAtTime(0.0001, tiempo);
    volume.gain.exponentialRampToValueAtTime(acentuado ? 0.3 : 0.2, tiempo + 0.018);
    volume.gain.exponentialRampToValueAtTime(0.0001, tiempo + 0.34);
    oscilador.connect(filtro);
    filtro.connect(volume);
    volume.connect(estado.musicaGanho);
    oscilador.onended = () => {
      oscilador.disconnect();
      filtro.disconnect();
      volume.disconnect();
    };
    oscilador.start(tiempo);
    oscilador.stop(tiempo + 0.36);
  }

  function tocarPercussao(tipo, tiempo) {
    if (tipo === "bumbo") {
      const oscilador = audioCtx.createOscillator();
      const volume = audioCtx.createGain();
      oscilador.type = "sine";
      oscilador.frequency.setValueAtTime(130, tiempo);
      oscilador.frequency.exponentialRampToValueAtTime(48, tiempo + 0.16);
      volume.gain.setValueAtTime(0.0001, tiempo);
      volume.gain.exponentialRampToValueAtTime(0.55, tiempo + 0.008);
      volume.gain.exponentialRampToValueAtTime(0.0001, tiempo + 0.2);
      oscilador.connect(volume);
      volume.connect(estado.musicaGanho);
      oscilador.onended = () => {
        oscilador.disconnect();
        volume.disconnect();
      };
      oscilador.start(tiempo);
      oscilador.stop(tiempo + 0.22);
      return;
    }

    const ruido = audioCtx.createBufferSource();
    const filtro = audioCtx.createBiquadFilter();
    const volume = audioCtx.createGain();
    const chimbal = tipo === "chimbal";
    ruido.buffer = bufferRuido;
    filtro.type = chimbal ? "highpass" : "bandpass";
    filtro.frequency.setValueAtTime(chimbal ? 6500 : 1800, tiempo);
    filtro.Q.value = chimbal ? 0.7 : 0.8;
    const duracao = chimbal ? 0.035 : 0.16;
    volume.gain.setValueAtTime(0.0001, tiempo);
    volume.gain.exponentialRampToValueAtTime(chimbal ? 0.045 : 0.14, tiempo + 0.006);
    volume.gain.exponentialRampToValueAtTime(0.0001, tiempo + duracao);
    ruido.connect(filtro);
    filtro.connect(volume);
    volume.connect(estado.musicaGanho);
    ruido.onended = () => {
      ruido.disconnect();
      filtro.disconnect();
      volume.disconnect();
    };
    ruido.start(tiempo);
    ruido.stop(tiempo + duracao + 0.01);
  }

  estado.musicaProximaBatida = audioCtx.currentTime + 0.35;
  estado.musicaInterval = setInterval(() => {
    if (!estado.musicaAtiva || !estado.musicaGanho) return;
    const ahora = audioCtx.currentTime;
    if (ahora < estado.musicaProximaBatida) return;
    if (ahora - estado.musicaProximaBatida > 0.8) {
      estado.musicaProximaBatida = ahora;
    }

    const paso = estado.musicaPasso;
    if (paso > 0 && paso % 8 === 0) {
      const progressao = progressions[estado.musicaProgressao];
      estado.musicaAcordeAtual = (estado.musicaAcordeAtual + 1) % progressao.length;
      if (estado.musicaAcordeAtual === 0) {
        estado.musicaProgressao =
          (estado.musicaProgressao + 1 + Math.floor(Math.random() * (progressions.length - 1))) % progressions.length;
      }

      const novoAcorde = acordes[progressions[estado.musicaProgressao][estado.musicaAcordeAtual]];
      novoAcorde.forEach((nota, indice) => {
        estado.musicaOsciladores[indice].frequency.setTargetAtTime(nota, ahora, 1.4);
      });
    }

    const frase = frases[Math.floor(paso / 16) % frases.length];
    const nota = frase[paso % 16];
    if (nota >= 0) {
      tocarNotaAmbiente(nota, ahora, paso);
    }

    const indiceAcorde = progressions[estado.musicaProgressao][estado.musicaAcordeAtual];
    const notaRaiz = acordes[indiceAcorde][0];
    if (paso % 4 === 0 || paso % 4 === 2) {
      const acentuado = paso % 4 === 0;
      tocarPercussao(acentuado ? "bumbo" : "caixa", ahora);
      tocarBaixo(notaRaiz * (acentuado ? 0.5 : 0.75), ahora, acentuado);
    } else if (paso % 16 === 15 && Math.floor(paso / 16) % 2 === 1) {
      tocarPercussao("caixa", ahora);
      tocarPercussao("chimbal", ahora);
    } else {
      tocarPercussao("chimbal", ahora);
    }

    estado.musicaPasso++;
    estado.musicaProximaBatida += 0.58 + (Math.random() * 0.035);
  }, 100);
}

function pararMusica() {
  estado.musicaAtiva = false;
  clearInterval(estado.musicaInterval);
  clearInterval(estado.musicaMelodiaInterval);
  if (!estado.musicaGanho) return;

  const ahora = audioCtx.currentTime;
  estado.musicaGanho.gain.cancelScheduledValues(ahora);
  estado.musicaGanho.gain.setTargetAtTime(0.0001, ahora, 0.18);
  estado.musicaOsciladores.forEach((oscilador) => oscilador.stop(ahora + 1));
  estado.musicaOsciladores = [];
  estado.musicaDelay = null;
  estado.musicaEcoGanho = null;
  estado.musicaGanho = null;
}

// EVENTOS PRINCIPAIS
document.getElementById("btn-iniciar").addEventListener("click", iniciarJogo);
document.getElementById("btn-musica").addEventListener("click", alternarMusica);
document.getElementById("btn-responder").addEventListener("click", verificarResposta);
document.getElementById("btn-fechar-modal").addEventListener("click", fecharModalEnigma);
document.getElementById("btn-abrir-calc").addEventListener("click", alternarCalculadora);
document.getElementById("input-resposta").addEventListener("keydown", (e) => {
  if (e.key === "Enter") verificarResposta();
});
document.addEventListener("keydown", (evento) => {
  const modal = document.getElementById("modal-enigma");
  if (modal.classList.contains("oculta")) return;

  if (evento.key === "Escape") {
    evento.preventDefault();
    fecharModalEnigma();
    return;
  }

  if (evento.key !== "Tab") return;
  const modalBox = document.getElementById("modal-box");
  const focaveis = [...modalBox.querySelectorAll("button, input, summary, [href], [tabindex]:not([tabindex='-1'])")]
    .filter((elemento) => !elemento.disabled && elemento.getClientRects().length > 0);
  if (focaveis.length === 0) {
    evento.preventDefault();
    modalBox.focus();
    return;
  }

  const primeiro = focaveis[0];
  const ultimo = focaveis[focaveis.length - 1];
  if (document.activeElement === modalBox) {
    evento.preventDefault();
    (evento.shiftKey ? ultimo : primeiro).focus();
  } else if (evento.shiftKey && document.activeElement === primeiro) {
    evento.preventDefault();
    ultimo.focus();
  } else if (!evento.shiftKey && document.activeElement === ultimo) {
    evento.preventDefault();
    primeiro.focus();
  }
});

function ancorarCalculadora(noModal) {
  const destino = noModal ? document.getElementById("calc-slot") : document.querySelector(".workspace");
  destino.appendChild(document.getElementById("calculadora"));
}

function fecharModalEnigma() {
  fecharModalEnigmaComFoco(true);
}

function fecharModalEnigmaComFoco(devolverFoco) {
  const modal = document.getElementById("modal-enigma");
  modal.classList.add("oculta");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-aberto");
  definirCalculadoraVisivel(false);
  ancorarCalculadora(false);
  if (devolverFoco && focoAnteriorModal instanceof Element && focoAnteriorModal.isConnected &&
      typeof focoAnteriorModal.focus === "function") {
    focoAnteriorModal.focus();
  }
  focoAnteriorModal = null;
}

function iniciarJogo() {
  clearTimeout(estado.transicaoRespostaId);
  fecharModalEnigmaComFoco(false);
  estado.indiceFase = 0;
  estado.travasResolvidasIndices = [];
  estado.acertosTotais = 0;
  estado.erros = 0;
  estado.tempoRestante = 15 * 60;

  estado.questoesDisponiveis = {
    1: [...bancoQuestoes.fase1],
    2: [...bancoQuestoes.fase2],
    3: [...bancoQuestoes.fase3],
    4: [...bancoQuestoes.fase4],
    5: [...bancoQuestoes.fase5]
  };

  trocarTela("tela-jogo");
  iniciarTimer();
  renderizarSala();
  atualizarHUD();
}

function reiniciarJogo() {
  clearInterval(estado.timerId);
  iniciarJogo();
}

function trocarTela(id) {
  document.querySelectorAll(".tela").forEach(t => t.classList.remove("ativa"));
  document.getElementById(id).classList.add("ativa");
}

function iniciarTimer() {
  clearInterval(estado.timerId);
  estado.timerId = setInterval(() => {
    estado.tempoRestante--;
    atualizarHUD();
    if (estado.tempoRestante <= 0) {
      finalizarDerrota("O tempo acabou! O sistema de segurança bloqueou todas as saídas.");
    }
  }, 1000);
}

function ilustracaoSala(fase, cor) {
  if (fase === 1) {
    return `
      <div class="sala-cena sala-cena-primeira" role="group" aria-label="Cena da mesa do aluno">
        <div class="faixa-cena"><span>Área restrita</span><strong>Laboratório · Sala 01</strong></div>
        <div class="parede-cena">
          <div class="janela-cena"><span></span></div>
          <div class="quadro-cena"><i></i><i></i><i></i></div>
          <div class="linha-rodape"></div>
        </div>
        <div class="piso-cena"></div>
        <div class="mesa-perna mesa-perna-esquerda"></div>
        <div class="mesa-perna mesa-perna-direita"></div>
        <div class="mesa-tampo"></div>
        <div class="planta-cena"><i></i><i></i><span></span></div>
        <div class="livros-cena"><i></i><i></i><i></i></div>
        <div class="computador-cena">
          <div class="monitor-cena">
            <div class="monitor-tela-cena">
              <span></span><span></span><span></span>
            </div>
            <i class="monitor-indicador-cena"></i>
          </div>
          <div class="monitor-haste-cena"></div>
          <div class="monitor-base-cena"></div>
          <div class="teclado-cena"><i></i><i></i><i></i><i></i><i></i></div>
          <div class="mouse-cena"></div>
        </div>
        <svg class="camada-alvos" viewBox="0 0 800 400" preserveAspectRatio="none" role="group" aria-label="Objetos clicáveis da sala"></svg>
      </div>
    `;
  }

  const cenas = {
    2: `
      <path d="M0 89L286 139v163H0zM800 89L514 139v163h286z" fill="#403c33"/>
      <path d="M0 89l286 50M800 89l-286 50" stroke="#82909a" stroke-width="5"/>
      <path d="M0 302h800M286 139h228" stroke="#8d9aa2" stroke-width="4"/>
      <g fill="#625d51" stroke="#9ca7ac" stroke-width="3">
        <rect x="35" y="145" width="75" height="151" rx="5"/><rect x="116" y="159" width="73" height="137" rx="5"/>
        <rect x="197" y="173" width="72" height="123" rx="5"/>
        <rect x="690" y="145" width="75" height="151" rx="5"/><rect x="611" y="159" width="72" height="137" rx="5"/>
      </g>
      <g fill="#d3b980"><rect x="94" y="210" width="8" height="18" rx="3"/><rect x="175" y="219" width="8" height="18" rx="3"/><rect x="255" y="228" width="8" height="18" rx="3"/></g>
      <rect x="350" y="115" width="100" height="187" rx="5" fill="#292720" stroke="#9ca7ac" stroke-width="5"/>
      <rect x="363" y="132" width="74" height="76" rx="3" fill="#444035" stroke="${cor}" stroke-width="3"/>
      <path d="M375 150h50M375 164h50M375 178h35" stroke="#b6aa89" stroke-width="4"/>
      <circle cx="431" cy="230" r="4" fill="#d3b980"/>
      <path d="M286 302h228l-94 82H380z" fill="#464138"/>
      <path d="M0 319h800M0 346h800M160 302l-68 98m238-98-14 98m243-98 14 98m151-98 68 98" stroke="#72695c" stroke-width="2" opacity=".65"/>
      <g fill="#e1d8c6"><rect x="83" y="91" width="44" height="7" rx="3"/><rect x="352" y="83" width="96" height="8" rx="4"/><rect x="674" y="91" width="44" height="7" rx="3"/></g>
    `,
    3: `
      <rect x="64" y="74" width="247" height="129" rx="5" fill="#e4dfcf" stroke="#8d8776" stroke-width="6"/>
      <path d="M88 105h130M88 127h186M88 151h104M88 174h163" stroke="#8f9b9b" stroke-width="4" opacity=".8"/>
      <path d="M103 182l35-39 29 24 31-45" fill="none" stroke="${cor}" stroke-width="5"/>
      <rect x="570" y="75" width="162" height="128" rx="3" fill="#354238" stroke="#8b795d" stroke-width="7"/>
      <path d="M584 114h130M584 151h130M584 187h130" stroke="#a8865e" stroke-width="5"/>
      <g fill="#b9a17c"><path d="M593 112V92h30v20z"/><path d="M641 149v-25h35v25z"/><path d="M684 185v-22h20v22z"/></g>
      <path d="M210 257q0-24 22-24t22 24v72h-44zM548 257q0-24 22-24t22 24v72h-44z" fill="#4a453a" stroke="#867d6a" stroke-width="4"/>
      <path d="M163 227h474l-34 74H197z" fill="#755b43" stroke="#a2825d" stroke-width="5"/>
      <path d="M214 301v57m372-57v57" stroke="#4e4238" stroke-width="12"/>
      <rect x="330" y="191" width="125" height="66" rx="5" fill="#292720" stroke="#a6b0b2" stroke-width="4"/>
      <rect x="339" y="199" width="107" height="48" fill="#413d33"/>
      <path d="M352 234l18-17 20 12 23-22 23 25" fill="none" stroke="${cor}" stroke-width="3"/>
      <path d="M383 257v13m-30 0h60" stroke="#a6b0b2" stroke-width="5"/>
      <rect x="275" y="209" width="28" height="17" rx="3" fill="#d8d1c1"/>
      <path d="M275 209q14-18 28 0" fill="#d8d1c1"/>
    `,
    4: `
      <rect x="53" y="76" width="207" height="205" rx="4" fill="#51483f" stroke="#9c8b73" stroke-width="5"/>
      <path d="M53 144h207M53 213h207" stroke="#c2ac88" stroke-width="4"/>
      <g fill="#d4c09c"><rect x="72" y="93" width="52" height="43"/><rect x="136" y="93" width="48" height="43"/><rect x="191" y="92" width="49" height="44"/>
      <rect x="72" y="161" width="38" height="45"/><rect x="120" y="161" width="65" height="45"/><rect x="195" y="161" width="45" height="45"/>
      <rect x="72" y="229" width="55" height="42"/><rect x="137" y="229" width="45" height="42"/><rect x="192" y="229" width="48" height="42"/></g>
      <path d="M308 87h181v142H308z" fill="#ded8c9" stroke="#8e8a7f" stroke-width="5"/>
      <path d="M331 117h133m-133 24h106m-106 24h121m-121 24h90" stroke="#9d9a8f" stroke-width="4"/>
      <rect x="545" y="87" width="201" height="189" rx="5" fill="#403b32" stroke="#9aa3a1" stroke-width="5"/>
      <path d="M545 143h201M545 200h201" stroke="#9aa3a1" stroke-width="4"/>
      <g fill="#625b4d"><rect x="559" y="101" width="55" height="34"/><rect x="622" y="101" width="108" height="34"/><rect x="560" y="157" width="83" height="35"/><rect x="652" y="157" width="78" height="35"/><rect x="560" y="215" width="64" height="35"/><rect x="635" y="215" width="95" height="35"/></g>
      <path d="M257 283h287l-23 24H280z" fill="#80664c"/>
      <path d="M288 307v50m226-50v50" stroke="#594638" stroke-width="12"/>
      <rect x="336" y="205" width="119" height="68" rx="4" fill="#111c24" stroke="#9ba4a2" stroke-width="4"/>
      <rect x="345" y="213" width="101" height="48" fill="#23363a"/>
      <path d="M359 248h17l12-17 15 13 14-21 17 25" fill="none" stroke="${cor}" stroke-width="3"/>
      <path d="M395 273v11m-30 0h60" stroke="#9ba4a2" stroke-width="5"/>
      <rect x="603" y="281" width="104" height="23" rx="3" fill="#8a6c4e"/>
    `,
    5: `
      <path d="M0 0h800v310H0z" fill="#19242c"/>
      <path d="M0 50h800M0 86h800" stroke="#3b4a50" stroke-width="4"/>
      <path d="M70 310V111l202-39v238M730 310V111L528 72v238" fill="#202c33" stroke="#687276" stroke-width="5"/>
      <rect x="278" y="80" width="244" height="230" rx="7" fill="#10191f" stroke="#a2a9a4" stroke-width="7"/>
      <path d="M400 84v222" stroke="#59676b" stroke-width="5"/>
      <rect x="297" y="102" width="83" height="61" rx="4" fill="#26363a" stroke="${cor}" stroke-width="3"/>
      <rect x="420" y="102" width="83" height="61" rx="4" fill="#26363a" stroke="${cor}" stroke-width="3"/>
      <path d="M309 116h59m-59 13h59m-59 13h44M432 116h59m-59 13h59m-59 13h44" stroke="#90a5a0" stroke-width="4"/>
      <rect x="305" y="203" width="75" height="70" rx="8" fill="#26343a" stroke="#798787" stroke-width="4"/>
      <circle cx="342" cy="236" r="18" fill="#121b20" stroke="${cor}" stroke-width="4"/>
      <path d="M342 224v24m-12-12h24" stroke="#c1c9be" stroke-width="3"/>
      <rect x="420" y="203" width="82" height="70" rx="8" fill="#26343a" stroke="#798787" stroke-width="4"/>
      <circle cx="461" cy="238" r="20" fill="#121b20" stroke="${cor}" stroke-width="4"/>
      <path d="M451 238h20m-10-10v20" stroke="#c1c9be" stroke-width="3"/>
      <rect x="93" y="151" width="110" height="99" rx="5" fill="#26363a" stroke="#8d9996" stroke-width="4"/>
      <circle cx="148" cy="200" r="26" fill="#131d21" stroke="${cor}" stroke-width="4"/>
      <path d="M148 180v40m-20-20h40" stroke="#d5d9ce" stroke-width="4"/>
      <rect x="597" y="151" width="110" height="99" rx="5" fill="#26363a" stroke="#8d9996" stroke-width="4"/>
      <circle cx="652" cy="200" r="26" fill="#131d21" stroke="${cor}" stroke-width="4"/>
      <path d="M642 200h20m-10-10v20" stroke="#d5d9ce" stroke-width="4"/>
      <path d="M0 310h800v90H0z" fill="#151d22"/>
      <path d="M0 330h800M0 361h800M160 310l-75 90m235-90-18 90m248-90 18 90m235-90 75 90" stroke="#38454a" stroke-width="2"/>
      <path d="M345 310l55 75 55-75" fill="${cor}" opacity=".12"/>
    `
  };

  return `
    <svg viewBox="0 0 800 400" preserveAspectRatio="none" role="group" aria-label="Cena interativa da sala ${fase}">
      <defs>
        <linearGradient id="parede" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#c5bba7"/>
          <stop offset="100%" stop-color="#9d927d"/>
        </linearGradient>
        <linearGradient id="piso" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#88755d"/>
          <stop offset="100%" stop-color="#645342"/>
        </linearGradient>
        <radialGradient id="luzSala" cx="50%" cy="35%" r="75%">
          <stop offset="0%" stop-color="${cor}" stop-opacity=".16"/>
          <stop offset="100%" stop-color="#090d16" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="800" height="400" fill="url(#parede)"/>
      <path d="M0 302h800v98H0z" fill="url(#piso)"/>
      <path d="M0 302h800M0 335h800M0 369h800M160 302l-70 98m230-98-18 98m258-98 18 98m230-98 70 98" fill="none" stroke="#d1b995" stroke-width="2" opacity=".5"/>
      <path d="M80 29h170m280 0h190" stroke="#756a58" stroke-width="7" stroke-linecap="round" opacity=".55"/>
      <rect x="289" y="20" width="222" height="11" rx="5" fill="#eee3cf" opacity=".86"/>
      <rect x="0" y="0" width="800" height="400" fill="url(#luzSala)"/>
      ${cenas[fase]}
      <rect x="0" y="0" width="800" height="400" fill="none" stroke="#f1e7d5" stroke-opacity=".5" stroke-width="10"/>
      <path d="M0 0h800v42H0z" fill="#293b3d" opacity=".92"/>
      <path d="M0 0h7v42H0z" fill="#c46c4c"/>
      <text x="24" y="26" fill="#f3eadb" font-size="12" font-family="monospace" letter-spacing="1.5">ÁREA RESTRITA</text>
      <text x="784" y="26" text-anchor="end" fill="#f3eadb" font-size="12" font-family="monospace" letter-spacing="1.5">SALA 0${fase}</text>
    </svg>
  `;
}

// DESENHA O CENÁRIO DA SALA ATUAL + HOTSPOTS CLICÁVEIS
function renderizarSala() {
  const faseObj = configFases[estado.indiceFase];
  document.getElementById("titulo-sala").textContent = faseObj.titulo;
  document.getElementById("instrucao-sala").textContent = faseObj.instrucao;
  document.getElementById("badge-nivel").textContent = `NÍVEL ${faseObj.nivel.toUpperCase()}`;

  const palco = document.getElementById("palco-cenario");
  const cor = faseObj.corAmbiente;
  palco.dataset.fase = faseObj.fase;
  palco.innerHTML = ilustracaoSala(faseObj.fase, cor);
  const listaObjetos = document.getElementById("lista-objetos");
  listaObjetos.replaceChildren();

  const tituloLista = document.createElement("h3");
  tituloLista.className = "lista-objetos-titulo";
  tituloLista.textContent = "Objetos para investigar";
  listaObjetos.appendChild(tituloLista);

  const gradeObjetos = document.createElement("div");
  gradeObjetos.className = "grade-objetos";
  listaObjetos.appendChild(gradeObjetos);

  const cenaSvg = palco.querySelector("svg");
  faseObj.objetos.forEach((obj, idx) => {
    const resolvido = estado.travasResolvidasIndices.includes(idx);
    const alvo = obj.alvo;
    const grupo = document.createElementNS("http://www.w3.org/2000/svg", "g");
    grupo.setAttribute("class", `scene-alvo${resolvido ? " resolvido" : ""}`);
    grupo.setAttribute("aria-label", resolvido ? `${obj.nome}, liberado` : `Investigar ${obj.nome}`);
    grupo.setAttribute("data-objeto", String(idx));
    if (!resolvido) {
      grupo.setAttribute("role", "button");
      grupo.setAttribute("tabindex", "0");
      grupo.addEventListener("click", () => abrirEnigmaParaObjeto(idx, obj.nome));
      grupo.addEventListener("keydown", (evento) => {
        if (evento.key === "Enter" || evento.key === " ") {
          evento.preventDefault();
          abrirEnigmaParaObjeto(idx, obj.nome);
        }
      });
    } else {
      grupo.setAttribute("role", "img");
    }

    const contorno = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    contorno.setAttribute("x", alvo.x);
    contorno.setAttribute("y", alvo.y);
    contorno.setAttribute("width", alvo.largura);
    contorno.setAttribute("height", alvo.altura);
    contorno.setAttribute("rx", "7");
    contorno.setAttribute("class", "scene-alvo-contorno");
    grupo.appendChild(contorno);

    const marcador = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    marcador.setAttribute("cx", alvo.x + alvo.largura - 12);
    marcador.setAttribute("cy", alvo.y + 12);
    marcador.setAttribute("r", "13");
    marcador.setAttribute("class", "scene-alvo-marcador");
    grupo.appendChild(marcador);

    const numero = document.createElementNS("http://www.w3.org/2000/svg", "text");
    numero.setAttribute("x", alvo.x + alvo.largura - 12);
    numero.setAttribute("y", alvo.y + 16);
    numero.setAttribute("text-anchor", "middle");
    numero.setAttribute("class", "scene-alvo-numero");
    numero.textContent = resolvido ? "OK" : String(idx + 1).padStart(2, "0");
    grupo.appendChild(numero);
    cenaSvg.appendChild(grupo);

    const item = document.createElement("button");
    item.type = "button";
    item.className = `objeto-lista-item ${resolvido ? "resolvido" : ""}`;
    item.setAttribute("aria-label", resolvido ? `${obj.nome}, liberado` : `Investigar ${obj.nome}`);
    item.disabled = resolvido;

    const itemNumero = document.createElement("span");
    itemNumero.className = "objeto-lista-numero";
    itemNumero.textContent = String(idx + 1).padStart(2, "0");
    const itemIcone = document.createElement("span");
    itemIcone.className = "objeto-lista-icone";
    itemIcone.appendChild(criarIcone(resolvido ? "check" : obj.icone));
    itemIcone.setAttribute("aria-hidden", "true");
    const itemNome = document.createElement("span");
    itemNome.className = "objeto-lista-nome";
    itemNome.textContent = obj.nome;
    const itemAcao = document.createElement("span");
    itemAcao.className = "objeto-lista-acao";
    itemAcao.textContent = resolvido ? "Liberado" : "Ver desafio →";
    item.append(itemNumero, itemIcone, itemNome, itemAcao);
    if (!resolvido) {
      item.addEventListener("click", () => abrirEnigmaParaObjeto(idx, obj.nome));
    }
    gradeObjetos.appendChild(item);
  });
}

function abrirEnigmaParaObjeto(idxObjeto, nomeObjeto) {
  tocarEfeito("clique");
  ancorarCalculadora(true);
  estado.objetoSelecionadoIdx = idxObjeto;
  focoAnteriorModal = document.activeElement;

  const faseAtualNum = configFases[estado.indiceFase].fase;
  let pool = estado.questoesDisponiveis[faseAtualNum];

  if (pool.length === 0) {
    estado.questoesDisponiveis[faseAtualNum] = [...bancoQuestoes[`fase${faseAtualNum}`]];
    pool = estado.questoesDisponiveis[faseAtualNum];
  }

  // Sorteia questão inédita e remove do pool da partida
  const idxSorteado = Math.floor(Math.random() * pool.length);
  estado.questaoAtual = pool.splice(idxSorteado, 1)[0];

  document.getElementById("modal-titulo-objeto").textContent = nomeObjeto.toUpperCase();
  document.getElementById("descricao-objeto").textContent =
    "O sistema de segurança apresenta um desafio de contagem para liberar este objeto.";
  document.getElementById("enunciado-questao").textContent = estado.questaoAtual.enunciado;
  document.getElementById("input-resposta").value = "";
  document.getElementById("input-resposta").disabled = false;
  document.getElementById("btn-responder").disabled = false;
  document.getElementById("feedback-mensagem").textContent = "";
  document.getElementById("ajuda-questao").classList.add("oculta");
  document.getElementById("ajuda-questao").open = false;
  document.getElementById("resolucao-questao").textContent = estado.questaoAtual.resolucao;

  const modal = document.getElementById("modal-enigma");
  modal.classList.remove("oculta");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-aberto");
  document.getElementById("btn-fechar-modal").focus();
}

function verificarResposta() {
  const campo = document.getElementById("input-resposta");
  const feedback = document.getElementById("feedback-mensagem");
  if (!campo.value) {
    feedback.textContent = "Digite um resultado antes de tentar desbloquear.";
    feedback.className = "feedback erro";
    campo.focus();
    return;
  }

  if (!campo.checkValidity()) {
    feedback.textContent = "A resposta precisa ser um número inteiro não negativo.";
    feedback.className = "feedback erro";
    campo.focus();
    return;
  }

  const valorDigitado = Number(campo.value);
  const modalBox = document.getElementById("modal-box");

  if (valorDigitado === estado.questaoAtual.correta) {
    tocarEfeito("acerto");
    estado.travasResolvidasIndices.push(estado.objetoSelecionadoIdx);
    estado.acertosTotais++;
    document.getElementById("input-resposta").disabled = true;
    document.getElementById("btn-responder").disabled = true;

    feedback.textContent = "Código correto! Dispositivo destravado.";
    feedback.className = "feedback ok";
    atualizarHUD();

    clearTimeout(estado.transicaoRespostaId);
    estado.transicaoRespostaId = setTimeout(() => {
      if (!document.getElementById("tela-jogo").classList.contains("ativa")) return;
      fecharModalEnigmaComFoco(false);

      const metaFase = configFases[estado.indiceFase].acertosNecessarios;
      if (estado.travasResolvidasIndices.length >= metaFase) {
        if (estado.indiceFase < configFases.length - 1) {
          estado.indiceFase++;
          estado.travasResolvidasIndices = [];
          renderizarSala();
          atualizarHUD();
          document.getElementById("titulo-sala").focus();
        } else {
          finalizarVitoria();
        }
      } else {
        renderizarSala();
        document.querySelector(".objeto-lista-item:not(.resolvido)")?.focus();
      }
    }, 850);

  } else {
    tocarEfeito("erro");
    estado.erros++;
    atualizarHUD();

    modalBox.classList.remove("shake");
    void modalBox.offsetWidth; // reinicia animação
    modalBox.classList.add("shake");

    const ajudaQuestao = document.getElementById("ajuda-questao");
    ajudaQuestao.classList.remove("oculta");
    ajudaQuestao.querySelector("summary").focus();
    feedback.textContent = `Não é esse resultado. O desafio continua; confira a explicação se precisar. Erros: ${estado.erros} de ${estado.maxErros}.`;
    feedback.className = "feedback erro";

    if (estado.erros >= estado.maxErros) {
      estado.transicaoRespostaId = setTimeout(() => {
        fecharModalEnigmaComFoco(false);
        finalizarDerrota("Você atingiu o limite máximo de 5 erros!");
      }, 900);
      return;
    }

    campo.value = "";
  }
}

function atualizarHUD() {
  const faseObj = configFases[estado.indiceFase];
  document.getElementById("hud-fase").textContent = `Sala ${faseObj.fase} / 5 (${faseObj.nivel})`;
  document.getElementById("hud-acertos-fase").textContent = `${estado.travasResolvidasIndices.length} / ${faseObj.acertosNecessarios}`;
  document.getElementById("hud-acertos-total").textContent = `${estado.acertosTotais} / ${TOTAL_DESAFIOS}`;
  document.getElementById("hud-erros").textContent = `${estado.erros} / ${estado.maxErros}`;

  const porcentagem = Math.round((estado.acertosTotais / TOTAL_DESAFIOS) * 100);
  document.getElementById("barra-preenchimento").style.width = `${porcentagem}%`;
  document.querySelector(".barra-fundo").setAttribute("aria-valuenow", String(estado.acertosTotais));

  const min = String(Math.floor(estado.tempoRestante / 60)).padStart(2, "0");
  const seg = String(estado.tempoRestante % 60).padStart(2, "0");
  document.getElementById("hud-tempo").textContent = `${min}:${seg}`;
}

function finalizarVitoria() {
  clearTimeout(estado.transicaoRespostaId);
  clearInterval(estado.timerId);
  const tempoGasto = 15 * 60 - estado.tempoRestante;
  const min = Math.floor(tempoGasto / 60);
  const seg = tempoGasto % 60;

  document.getElementById("resumo-vitoria").textContent =
    `Todos os ${TOTAL_DESAFIOS} desafios foram concluídos com sucesso.`;
  document.getElementById("estatisticas-finais").innerHTML = `
    <div class="regra-box"><strong>${TOTAL_DESAFIOS} / ${TOTAL_DESAFIOS}</strong><span>Desafios concluídos</span></div>
    <div class="regra-box"><strong>${estado.erros} / 5</strong><span>Erros cometidos</span></div>
    <div class="regra-box"><strong>${min}m ${seg}s</strong><span>Tempo total</span></div>
  `;
  trocarTela("tela-vitoria");
  document.querySelector("#tela-vitoria h1").focus();
}

function finalizarDerrota(motivo) {
  clearTimeout(estado.transicaoRespostaId);
  clearInterval(estado.timerId);
  fecharModalEnigmaComFoco(false);
  document.getElementById("motivo-derrota").textContent = motivo;
  trocarTela("tela-derrota");
  document.querySelector("#tela-derrota h1").focus();
}

// CALCULADORA
const calcDisplay = document.getElementById("calc-display");
let calcCursor = calcDisplay.value.length;
let calcResultadoMostrado = false;
calcDisplay.addEventListener("click", atualizarCursorCalculadora);
calcDisplay.addEventListener("keyup", atualizarCursorCalculadora);
calcDisplay.addEventListener("select", atualizarCursorCalculadora);
document.getElementById("btn-toggle-calc").addEventListener("click", () => {
  alternarCalculadora();
});
document.getElementById("btn-fechar-calc").addEventListener("click", () => {
  definirCalculadoraVisivel(false);
});

function alternarCalculadora() {
  const visivel = document.getElementById("calculadora").classList.contains("oculta");
  definirCalculadoraVisivel(visivel);
}

function definirCalculadoraVisivel(visivel) {
  document.getElementById("calculadora").classList.toggle("oculta", !visivel);
  document.getElementById("btn-toggle-calc").setAttribute("aria-expanded", String(visivel));
  document.getElementById("btn-abrir-calc").setAttribute("aria-expanded", String(visivel));
}

document.getElementById("calc-display").addEventListener("input", () => {
  atualizarCursorCalculadora();
  calcResultadoMostrado = false;
  document.getElementById("calc-contagem-feedback").textContent = "";
  document.getElementById("calc-contagem-feedback").classList.remove("erro");
});
document.getElementById("calc-display").addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    evento.preventDefault();
    calcCalcular();
  }
});

function atualizarCursorCalculadora() {
  calcCursor = calcDisplay.selectionStart ?? calcDisplay.value.length;
}

function calcAdd(v) {
  const campo = calcDisplay;
  if (calcResultadoMostrado && (/^\d$/.test(v) || v === ".")) {
    campo.value = "";
    calcCursor = 0;
  }
  calcResultadoMostrado = false;
  const atual = campo.value;
  const temFoco = document.activeElement === campo;
  const inicio = temFoco ? (campo.selectionStart ?? calcCursor) : calcCursor;
  const fim = temFoco ? (campo.selectionEnd ?? inicio) : inicio;
  const expressao = atual;
  const anterior = expressao[inicio - 1] || "";
  let insercao = v;
  if (/^\d$/.test(v) && /[)!]/.test(anterior)) insercao = `*${v}`;
  if (v === "(" && /[\d)!]/.test(anterior)) insercao = "*(";
  if (v === ".") {
    const numeroAtual = expressao.slice(0, inicio).split(/[()+\-*/,\[\]]/).pop();
    if (numeroAtual.includes(".")) return;
    insercao = /[)!]/.test(anterior) ? "*0." : /^\d+$/.test(numeroAtual) ? "." : "0.";
  }
  campo.value = expressao.slice(0, inicio) + insercao + expressao.slice(fim);
  const cursor = inicio + insercao.length;
  campo.focus();
  campo.setSelectionRange(cursor, cursor);
  calcCursor = cursor;
  limparFeedbackCalculadora();
}

function calcLimpar() {
  calcResultadoMostrado = false;
  calcDisplay.value = "";
  calcCursor = 0;
  calcDisplay.setSelectionRange(0, 0);
  limparFeedbackCalculadora();
}
function calcApagar() {
  calcResultadoMostrado = false;
  const temFoco = document.activeElement === calcDisplay;
  const inicio = temFoco ? (calcDisplay.selectionStart ?? calcCursor) : calcCursor;
  const fim = temFoco ? (calcDisplay.selectionEnd ?? inicio) : inicio;
  if (inicio !== fim) {
    calcDisplay.value = calcDisplay.value.slice(0, inicio) + calcDisplay.value.slice(fim);
    calcDisplay.setSelectionRange(inicio, inicio);
    calcCursor = inicio;
  } else if (inicio > 0) {
    calcDisplay.value = calcDisplay.value.slice(0, inicio - 1) + calcDisplay.value.slice(inicio);
    calcDisplay.setSelectionRange(inicio - 1, inicio - 1);
    calcCursor = inicio - 1;
  }
  if (!calcDisplay.value) calcCursor = 0;
  limparFeedbackCalculadora();
}

function limparFeedbackCalculadora() {
  const feedback = document.getElementById("calc-contagem-feedback");
  feedback.textContent = "";
  feedback.classList.remove("erro");
}

function calcularExpressao(expressao) {
  expressao = expressao.replace(/[×÷]/g, (operador) => operador === "×" ? "*" : "/");
  const tokens = expressao.match(/\d+(?:\.\d*)?|\.\d+|[()+\-*/!]/g) || [];
  if (tokens.join("") !== expressao.replace(/\s+/g, "")) {
    throw new Error("Expressão inválida");
  }

  let posicao = 0;
  const ler = () => tokens[posicao++];
  const olhar = () => tokens[posicao];
  const verificarFinito = (valor) => {
    if (!Number.isFinite(valor)) throw new Error("Resultado inválido");
    return valor;
  };
  const fatorial = (valor) => {
    if (!Number.isInteger(valor) || valor < 0 || valor > 18) {
      throw new Error("Fatorial requer inteiro entre 0 e 18");
    }
    let resultado = 1;
    for (let i = 2; i <= valor; i++) resultado *= i;
    return verificarFinito(resultado);
  };

  function primario() {
    if (olhar() === "(") {
      ler();
      const valor = somar();
      if (ler() !== ")") throw new Error("Parênteses sem correspondência");
      return valor;
    }
    const token = ler();
    if (!token || !/^(?:\d*\.?\d+)$/.test(token)) {
      throw new Error("Número esperado");
    }
    return Number(token);
  }

  function posfixo() {
    let valor = primario();
    while (olhar() === "!") {
      ler();
      valor = fatorial(valor);
    }
    return valor;
  }

  function unario() {
    if (olhar() === "+") {
      ler();
      return unario();
    }
    if (olhar() === "-") {
      ler();
      return -unario();
    }
    return posfixo();
  }

  function multiplicar() {
    let valor = unario();
    while (olhar() === "*" || olhar() === "/") {
      const operador = ler();
      const proximo = unario();
      valor = verificarFinito(operador === "*" ? valor * proximo : valor / proximo);
    }
    return valor;
  }

  function somar() {
    let valor = multiplicar();
    while (olhar() === "+" || olhar() === "-") {
      const operador = ler();
      const proximo = multiplicar();
      valor = verificarFinito(operador === "+" ? valor + proximo : valor - proximo);
    }
    return valor;
  }

  if (tokens.length === 0) throw new Error("Expressão vazia");
  const resultado = somar();
  if (posicao !== tokens.length) throw new Error("Expressão inválida");
  return resultado;
}

function calcCalcular() {
  try {
    const expressao = calcDisplay.value;
    const resultado = calcularExpressao(expressao);
    calcDisplay.value = String(resultado);
    calcCursor = calcDisplay.value.length;
    calcResultadoMostrado = true;
    calcDisplay.setSelectionRange(calcCursor, calcCursor);
    document.getElementById("calc-contagem-feedback").textContent = `${expressao} = ${new Intl.NumberFormat("pt-BR").format(resultado)}`;
    document.getElementById("calc-contagem-feedback").classList.remove("erro");
  } catch (error) {
    if (!(error instanceof Error)) throw error;
    const feedback = document.getElementById("calc-contagem-feedback");
    feedback.textContent = error.message;
    feedback.classList.add("erro");
  }
}