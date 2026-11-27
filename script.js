/* ===================== SONS (Web Audio API) ===================== */
let audioCtx = null;

function getAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function playTone(freq, duration, type = 'sine', volume = 0.18) {
  try {
    const ctx = getAudio();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  } catch (e) {}
}

function soundSelect() {
  playTone(520, 0.08, 'square', 0.12);
}

function soundCorrect() {
  playTone(523.25, 0.12, 'sine', 0.2);      // C5
  setTimeout(() => playTone(659.25, 0.12, 'sine', 0.2), 100); // E5
  setTimeout(() => playTone(783.99, 0.22, 'sine', 0.22), 200); // G5
}

function soundWrong() {
  playTone(300, 0.15, 'sawtooth', 0.15);
  setTimeout(() => playTone(200, 0.25, 'sawtooth', 0.12), 120);
}

function soundWin() {
  const notes = [523.25, 659.25, 783.99, 1046.50];
  notes.forEach((f, i) => {
    setTimeout(() => playTone(f, 0.25, 'sine', 0.2), i * 140);
  });
}

function soundLose() {
  playTone(400, 0.2, 'triangle', 0.15);
  setTimeout(() => playTone(320, 0.25, 'triangle', 0.12), 180);
  setTimeout(() => playTone(240, 0.4, 'triangle', 0.1), 360);
}

/* ===================== PERGUNTAS ===================== */
const questions = [
  {
    q: "Qual destas afirmações descreve corretamente a transmissão SIMPLEX?",
    options: [
      "Os dados circulam nos dois sentidos ao mesmo tempo",
      "Os dados circulam nos dois sentidos, mas nunca ao mesmo tempo",
      "Os dados circulam apenas num sentido",
      "Os dados são enviados em paralelo por vários fios"
    ],
    correct: 2,
    explain: "Simplex = comunicação apenas num sentido (ex.: televisão, rádio)."
  },
  {
    q: "Na transmissão HALF-DUPLEX, o que acontece?",
    options: [
      "Só um sentido é possível (ex.: rádio AM)",
      "Ambos os sentidos são possíveis, mas não em simultâneo",
      "Ambos os sentidos são possíveis em simultâneo",
      "Só é usada em fibra ótica"
    ],
    correct: 1,
    explain: "Half-duplex permite os dois sentidos, mas nunca ao mesmo tempo (ex.: walkie-talkie)."
  },
  {
    q: "Qual é a principal vantagem da transmissão FULL-DUPLEX?",
    options: [
      "Usa menos largura de banda",
      "Permite comunicação nos dois sentidos ao mesmo tempo",
      "É mais barata de implementar",
      "Não precisa de sincronização"
    ],
    correct: 1,
    explain: "Full-duplex = enviar e receber em simultâneo (telefone, switches modernos)."
  },
  {
    q: "Qual das seguintes é uma CARACTERÍSTICA FÍSICA de um canal de transmissão?",
    options: [
      "Protocolo TCP/IP",
      "Atenuação do sinal",
      "Endereço IP",
      "Porta lógica"
    ],
    correct: 1,
    explain: "Atenuação, ruído, largura de banda e atraso são características físicas do canal."
  },
  {
    q: "O que é a ATENUAÇÃO?",
    options: [
      "Aumento da potência do sinal ao longo da distância",
      "Diminuição da potência do sinal ao longo da distância",
      "Interferência eletromagnética entre cabos",
      "Conversão de sinal analógico em digital"
    ],
    correct: 1,
    explain: "Atenuação é a perda natural de potência do sinal com a distância."
  },
  {
    q: "Qual destes meios de transmissão é NÃO GUIADO?",
    options: [
      "Cabo de par trançado",
      "Cabo coaxial",
      "Fibra ótica",
      "Ondas de rádio (Wi-Fi)"
    ],
    correct: 3,
    explain: "Meios não guiados = sem fio (rádio, micro-ondas, infravermelhos)."
  },
  {
    q: "Na transmissão em SÉRIE, os bits são enviados:",
    options: [
      "Todos ao mesmo tempo por vários fios",
      "Um a seguir ao outro pelo mesmo canal",
      "Apenas em fibra ótica",
      "Sempre de forma síncrona"
    ],
    correct: 1,
    explain: "Série = um bit de cada vez pelo mesmo caminho (USB, SATA, Ethernet)."
  },
  {
    q: "Qual é a diferença principal entre transmissão SÍNCRONA e ASSÍNCRONA?",
    options: [
      "A síncrona usa um relógio comum para sincronizar emissor e recetor",
      "A assíncrona é sempre mais rápida",
      "A síncrona não precisa de bits de start/stop",
      "Ambas as opções A e C estão corretas"
    ],
    correct: 3,
    explain: "Síncrona usa relógio comum e normalmente não precisa de start/stop; assíncrona usa start/stop."
  },
  {
    q: "O que caracteriza a transmissão em BANDA BASE (baseband)?",
    options: [
      "Usa várias frequências ao mesmo tempo",
      "O sinal digital ocupa toda a largura de banda do meio",
      "Só é usada em redes sem fios",
      "É exclusiva de satélites"
    ],
    correct: 1,
    explain: "Baseband = o sinal digital usa toda a capacidade do meio (ex.: Ethernet clássica)."
  },
  {
    q: "Qual destes problemas é mais comum em cabos de cobre longos?",
    options: [
      "Dispersão cromática",
      "Atenuação e interferência eletromagnética",
      "Reflexão total interna",
      "Perda de polarização"
    ],
    correct: 1,
    explain: "Cabos de cobre sofrem atenuação e interferências eletromagnéticas com a distância."
  },
  {
    q: "A FIBRA ÓTICA transmite dados através de:",
    options: [
      "Sinais elétricos",
      "Pulsos de luz",
      "Ondas de rádio",
      "Campos magnéticos"
    ],
    correct: 1,
    explain: "Fibra ótica usa luz → imune a interferências eletromagnéticas e com enorme largura de banda."
  },
  {
    q: "Qual destas afirmações sobre o RUÍDO num canal de comunicação é verdadeira?",
    options: [
      "O ruído só existe em transmissão sem fios",
      "O ruído é qualquer sinal indesejado que se mistura com o sinal útil",
      "O ruído aumenta a velocidade de transmissão",
      "O ruído só afeta transmissão analógica"
    ],
    correct: 1,
    explain: "Ruído = qualquer interferência indesejada (térmico, crosstalk, impulso, etc.)."
  },
  {
    q: "Porque é que as características do canal (atenuação, ruído, largura de banda) influenciam a comunicação?",
    options: [
      "Porque determinam a velocidade máxima, a distância e a fiabilidade da transmissão",
      "Porque só afetam a camada de aplicação",
      "Porque não têm qualquer impacto se usarmos TCP",
      "Porque só interessam em redes locais"
    ],
    correct: 0,
    explain: "Estas características limitam a velocidade, o alcance e a qualidade da comunicação."
  }
];

/* ===================== ESTADO DO JOGO ===================== */
let current = 0;
let score = 0;
let helpUsed = false;
let answered = false;
const letters = ['A', 'B', 'C', 'D'];

function startGame() {
  // Ativar áudio no primeiro clique (obrigatório nos browsers)
  getAudio();

  current = 0;
  score = 0;
  helpUsed = false;
  answered = false;

  document.getElementById('helpStatus').textContent = 'Disponível';
  document.getElementById('btnHelp').disabled = false;
  document.getElementById('btnHelp').classList.remove('used');
  document.getElementById('scoreLive').textContent = '0';

  // Limpar classes de animação do resultado anterior
  const box = document.querySelector('.result-box');
  box.classList.remove('win-anim', 'lose-anim');

  showScreen('screenGame');
  loadQuestion();
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function loadQuestion() {
  answered = false;
  const q = questions[current];

  document.getElementById('qNum').textContent = current + 1;
  document.getElementById('qLabel').textContent = `PERGUNTA ${String(current + 1).padStart(2, '0')}`;
  document.getElementById('qText').textContent = q.q;
  document.getElementById('progressFill').style.width = `${(current / questions.length) * 100}%`;
  document.getElementById('btnNext').disabled = true;
  document.getElementById('btnNext').textContent = current === questions.length - 1 ? 'Ver Resultado' : 'Seguinte →';

  const feedback = document.getElementById('feedback');
  feedback.className = 'feedback';
  feedback.textContent = '';

  const container = document.getElementById('options');
  container.innerHTML = '';

  q.options.forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'option';
    div.innerHTML = `<span class="letter">${letters[i]}</span><span>${opt}</span>`;
    div.onclick = () => selectOption(i, div);
    container.appendChild(div);
  });
}

function selectOption(index, el) {
  if (answered) return;
  answered = true;

  soundSelect(); // som ao clicar

  const q = questions[current];
  const options = document.querySelectorAll('.option');

  options.forEach(o => o.classList.add('disabled'));

  if (index === q.correct) {
    el.classList.add('correct');
    score++;
    document.getElementById('scoreLive').textContent = score;
    showFeedback(true, q.explain);
    setTimeout(soundCorrect, 80);
  } else {
    el.classList.add('wrong');
    options[q.correct].classList.add('correct');
    showFeedback(false, q.explain);
    setTimeout(soundWrong, 80);
  }

  document.getElementById('btnNext').disabled = false;
}

function showFeedback(ok, text) {
  const fb = document.getElementById('feedback');
  fb.textContent = (ok ? '✓ Correto! ' : '✗ Incorreto. ') + text;
  fb.className = 'feedback show ' + (ok ? 'ok' : 'bad');
}

function useHelp() {
  if (helpUsed || answered) return;

  helpUsed = true;
  soundSelect();
  document.getElementById('btnHelp').disabled = true;
  document.getElementById('btnHelp').classList.add('used');
  document.getElementById('helpStatus').textContent = 'Usada';

  const q = questions[current];
  const options = document.querySelectorAll('.option');

  let wrong = [];
  for (let i = 0; i < 4; i++) {
    if (i !== q.correct) wrong.push(i);
  }
  wrong.sort(() => Math.random() - 0.5);
  const toHide = wrong.slice(0, 2);
  toHide.forEach(i => options[i].classList.add('hidden'));
}

function nextQuestion() {
  if (current < questions.length - 1) {
    current++;
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById('progressFill').style.width = '100%';
  document.getElementById('finalScore').textContent = `${score}/13`;

  const prize = document.getElementById('prizeBox');
  const mention = document.getElementById('mentionBox');
  const fail = document.getElementById('failBox');
  const medal = document.getElementById('medal');
  const label = document.getElementById('scoreLabel');
  const box = document.querySelector('.result-box');

  prize.style.display = 'none';
  mention.style.display = 'none';
  fail.style.display = 'none';
  box.classList.remove('win-anim', 'lose-anim');

  if (score >= 10) {
    // VITÓRIA
    medal.textContent = '🏆';
    label.textContent = 'Parabéns! Completaste o desafio com sucesso.';
    prize.style.display = 'block';
    box.classList.add('win-anim');
    soundWin();
    launchConfetti();
  } else if (score >= 7) {
    // MENÇÃO
    medal.textContent = '🥈';
    label.textContent = 'Bom resultado — continua a treinar!';
    mention.style.display = 'block';
    box.classList.add('win-anim');
    soundCorrect();
  } else {
    // DERROTA
    medal.textContent = '📚';
    label.textContent = 'Ainda há caminho pela frente.';
    fail.style.display = 'block';
    box.classList.add('lose-anim');
    soundLose();
  }

  showScreen('screenResult');
}

function restartGame() {
  // Limpar confetes se existirem
  document.querySelectorAll('.confetti').forEach(c => c.remove());
  showScreen('screenStart');
}

/* ===================== CONFETES (vitória) ===================== */
function launchConfetti() {
  const colors = ['#38bdf8', '#a78bfa', '#34d399', '#fbbf24', '#f87171', '#fff'];
  for (let i = 0; i < 60; i++) {
    const conf = document.createElement('div');
    conf.className = 'confetti';
    conf.style.left = Math.random() * 100 + 'vw';
    conf.style.background = colors[Math.floor(Math.random() * colors.length)];
    conf.style.animationDelay = Math.random() * 0.8 + 's';
    conf.style.animationDuration = (2.5 + Math.random() * 2) + 's';
    conf.style.width = (6 + Math.random() * 8) + 'px';
    conf.style.height = (6 + Math.random() * 8) + 'px';
    document.body.appendChild(conf);
    setTimeout(() => conf.remove(), 5000);
  }
}
