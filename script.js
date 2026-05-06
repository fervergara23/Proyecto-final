/* =============================================
   TEC CEM – App principal
   - Progreso guardado en localStorage
   - Navegación sin recarga entre vistas
   - Quiz con retroalimentación inmediata
   ============================================= */

// ───── DATOS DE MÓDULOS ─────
const MODULES = [
  {
    id: 'intro',
    icon: '🎓',
    title: 'Introducción',
    desc: 'Conoce qué es Python y configura tu entorno de desarrollo básico.',
    color: '#a855f7',
  },
  {
    id: 'variables',
    icon: '💾',
    title: 'Variables',
    desc: 'Aprende a guardar y usar datos en la memoria del ordenador.',
    color: '#0052cc',
  },
  {
    id: 'condicionales',
    icon: '🔀',
    title: 'Condicionales',
    desc: 'If, else y elif. Haz que tu programa tome decisiones.',
    color: '#0052cc',
  },
  {
    id: 'bucles',
    icon: '🔁',
    title: 'Bucles',
    desc: 'For y while. Repite acciones de forma eficiente.',
    color: '#0052cc',
  },
  {
    id: 'funciones',
    icon: 'Σ',
    title: 'Funciones',
    desc: 'Organiza tu código en bloques reutilizables.',
    color: '#0052cc',
  },
];

// ───── PREGUNTAS POR MÓDULO ─────
const QUIZZES = {
  intro: [
    {
      question: '¿Qué es Python?',
      options: ['Un lenguaje de programación', 'Un sistema operativo', 'Un navegador web', 'Un editor de texto'],
      answer: 0,
    },
    {
      question: '¿Cuál de los siguientes es un entorno de desarrollo para Python?',
      options: ['Photoshop', 'VS Code', 'Excel', 'Chrome'],
      answer: 1,
    },
    {
      question: '¿Cómo se muestra un texto en pantalla en Python?',
      code: 'print("Hola Mundo")',
      options: ['Con la función print()', 'Con la función show()', 'Con la función display()', 'Con la función write()'],
      answer: 0,
    },
    {
      question: '¿Python es un lenguaje de tipado…?',
      options: ['Estático', 'Dinámico', 'Fijo', 'Compilado únicamente'],
      answer: 1,
    },
    {
      question: '¿Cuál es la extensión de un archivo Python?',
      options: ['.java', '.py', '.js', '.cpp'],
      answer: 1,
    },
  ],

  variables: [
    {
      question: '¿Cuál de los siguientes es un nombre de variable válido en Python?',
      options: ['2nombre', 'mi_variable', 'mi-variable', 'class'],
      answer: 1,
    },
    {
      question: '¿Qué tipo de dato almacena esta variable?',
      code: 'edad = 25',
      options: ['str (cadena)', 'float (decimal)', 'int (entero)', 'bool (booleano)'],
      answer: 2,
    },
    {
      question: '¿Qué imprime este código?',
      code: 'nombre = "Ana"\nprint(nombre)',
      options: ['"Ana"', 'nombre', 'Ana', 'Error'],
      answer: 2,
    },
    {
      question: '¿Cuál es el resultado de esta operación?',
      code: 'x = 10\ny = 3\nprint(x % y)',
      options: ['3', '1', '0', '3.33'],
      answer: 1,
    },
    {
      question: '¿Cómo se convierte un número entero a cadena de texto?',
      options: ['int("5")', 'str(5)', 'string(5)', 'float(5)'],
      answer: 1,
    },
    {
      question: '¿Qué tipo de dato es el resultado de: 10 / 2 en Python 3?',
      options: ['int', 'str', 'float', 'bool'],
      answer: 2,
    },
  ],

  condicionales: [
    {
      question: '¿Qué palabra clave se usa para una condición alternativa en Python?',
      options: ['else if', 'elsif', 'elif', 'elseif'],
      answer: 2,
    },
    {
      question: '¿Qué imprime este código si x = 10?',
      code: 'x = 10\nif x > 5:\n    print("Mayor")\nelse:\n    print("Menor")',
      options: ['Menor', 'Mayor', 'Error', 'Nada'],
      answer: 1,
    },
    {
      question: '¿Cuál es el operador de igualdad en Python?',
      options: ['=', '===', '==', '!='],
      answer: 2,
    },
    {
      question: '¿Qué operador lógico significa "Y" en Python?',
      options: ['&&', '||', 'and', 'or'],
      answer: 2,
    },
    {
      question: '¿Qué valor devuelve: 5 > 3?',
      options: ['1', 'True', 'yes', '5'],
      answer: 1,
    },
  ],

  bucles: [
    {
      question: '¿Cuántas veces se ejecuta el cuerpo de este bucle?',
      code: 'for i in range(5):\n    print(i)',
      options: ['4 veces', '5 veces', '6 veces', 'Infinitas'],
      answer: 1,
    },
    {
      question: '¿Qué palabra clave detiene un bucle inmediatamente?',
      options: ['stop', 'exit', 'break', 'end'],
      answer: 2,
    },
    {
      question: '¿Qué imprime este código?',
      code: 'i = 0\nwhile i < 3:\n    print(i)\n    i += 1',
      options: ['0 1 2 3', '0 1 2', '1 2 3', 'Error'],
      answer: 1,
    },
    {
      question: '¿Qué hace la palabra clave "continue" en un bucle?',
      options: ['Termina el bucle', 'Salta a la siguiente iteración', 'Repite la iteración actual', 'No hace nada'],
      answer: 1,
    },
    {
      question: '¿Cuál es la forma correcta de iterar sobre una lista?',
      code: 'frutas = ["manzana", "pera", "uva"]',
      options: ['for frutas', 'for fruta of frutas', 'for fruta in frutas:', 'foreach fruta in frutas'],
      answer: 2,
    },
  ],

  funciones: [
    {
      question: '¿Qué palabra clave se usa para definir una función en Python?',
      options: ['function', 'func', 'def', 'define'],
      answer: 2,
    },
    {
      question: '¿Qué devuelve esta función?',
      code: 'def suma(a, b):\n    return a + b\n\nresultado = suma(3, 4)',
      options: ['3', '4', '7', 'None'],
      answer: 2,
    },
    {
      question: '¿Qué pasa si una función no tiene "return"?',
      options: ['Error', 'Devuelve 0', 'Devuelve None', 'Devuelve False'],
      answer: 2,
    },
    {
      question: '¿Cómo se llama una variable definida dentro de una función?',
      options: ['Variable global', 'Variable local', 'Variable pública', 'Variable estática'],
      answer: 1,
    },
    {
      question: '¿Cuál es el parámetro por defecto correcto?',
      options: ['def saludo(nombre = "Mundo"):', 'def saludo(nombre := "Mundo"):', 'def saludo("Mundo" = nombre):', 'def saludo(nombre == "Mundo"):'],
      answer: 0,
    },
  ],
};

// ───── ESTADO DE LA APP ─────
const STORAGE_KEY = 'tecCEM_progress';

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  // Estado inicial: intro completado, variables en progreso
  return {
    completed: ['intro'],
    scores: { intro: 5 },
    currentModule: 'variables',
  };
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

let state = loadState();

// ───── QUIZ STATE ─────
let currentQuizModule = null;
let currentQuestions = [];
let currentQuestionIndex = 0;
let selectedOption = null;
let correctCount = 0;

// ───── VISTAS ─────
function showView(viewId) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + viewId).classList.add('active');

  if (viewId === 'dashboard') {
    renderDashboard();
    updateNav();
    updateHeader();
  }
}

// ───── DASHBOARD ─────
function renderDashboard() {
  const grid = document.getElementById('modulesGrid');
  grid.innerHTML = '';

  MODULES.forEach((mod, index) => {
    const isCompleted = state.completed.includes(mod.id);
    const isCurrent = state.currentModule === mod.id;
    const isLocked = !isCompleted && !isCurrent && index > 0 &&
      !state.completed.includes(MODULES[index - 1]?.id) && !isCurrent;

    // Determinar si está desbloqueado
    const unlocked = isCompleted || isCurrent ||
      (index === 0) ||
      state.completed.includes(MODULES[index - 1]?.id);

    const score = state.scores[mod.id];
    const progress = isCompleted ? 100 : (isCurrent ? 50 : 0);

    let badgeHTML = '';
    if (isCompleted) {
      badgeHTML = `<span class="badge badge-done">Completado</span>`;
    } else if (isCurrent) {
      badgeHTML = `<span class="badge badge-progress">En progreso</span>`;
    } else {
      badgeHTML = `<span>🔒</span>`;
    }

    let btnHTML = '';
    if (isCompleted) {
      btnHTML = `<button class="btn-card" style="color:${mod.color}" onclick="startQuiz('${mod.id}')">Repasar</button>`;
    } else if (isCurrent) {
      btnHTML = `<button class="btn-card btn-primary" onclick="startQuiz('${mod.id}')">Continuar</button>`;
    } else {
      btnHTML = `<button class="btn-card btn-locked" disabled>Bloqueado</button>`;
    }

    let progressHTML = '';
    if (isCompleted) {
      progressHTML = `
        <div class="prog-wrap">
          <div class="prog-bar"><div class="prog-fill" style="width:100%;background:${mod.color}"></div></div>
        </div>`;
    } else if (isCurrent) {
      progressHTML = `
        <div class="prog-wrap">
          <div class="prog-label">50%</div>
          <div class="prog-bar"><div class="prog-fill" style="width:50%"></div></div>
        </div>`;
    } else {
      progressHTML = `<div class="prog-wrap"><div class="prog-bar"></div></div>`;
    }

    const lockedClass = unlocked ? '' : 'locked';

    grid.innerHTML += `
      <div class="card ${lockedClass}">
        <div class="card-header">
          <div class="icon-box">${mod.icon}</div>
          ${badgeHTML}
        </div>
        <h3>${mod.title}</h3>
        <p>${mod.desc}</p>
        ${progressHTML}
        ${btnHTML}
      </div>`;
  });
}

// ───── NAV ─────
function updateNav() {
  const items = document.querySelectorAll('#navList li');
  items.forEach(li => {
    const modId = li.dataset.module;
    li.classList.remove('active', 'locked-nav');

    const index = MODULES.findIndex(m => m.id === modId);
    const isCompleted = state.completed.includes(modId);
    const isCurrent = state.currentModule === modId;
    const prevCompleted = index === 0 || state.completed.includes(MODULES[index - 1]?.id);
    const unlocked = isCompleted || isCurrent || (index === 0) || prevCompleted;

    // Quitar check viejo
    const oldCheck = li.querySelector('.nav-check');
    if (oldCheck) oldCheck.remove();

    if (isCurrent) {
      li.classList.add('active');
    } else if (!unlocked) {
      li.classList.add('locked-nav');
    }

    if (isCompleted) {
      li.insertAdjacentHTML('beforeend', '<span class="nav-check">✓</span>');
    }

    // Click en nav
    li.onclick = () => {
      if (li.classList.contains('locked-nav')) return;
      if (isCompleted || isCurrent) {
        startQuiz(modId);
      }
    };
  });
}

// ───── HEADER ─────
function updateHeader() {
  const total = MODULES.length;
  const done = state.completed.length;
  const pct = Math.round((done / total) * 100);

  document.getElementById('headerPct').textContent = pct + '%';
  document.getElementById('headerCompleted').textContent = `${done} de ${total} completados`;

  const currentMod = MODULES.find(m => m.id === state.currentModule);
  if (currentMod) {
    document.getElementById('headerSubtitle').textContent =
      `Estás en el módulo de ${currentMod.title}. ¡Sigue así!`;
  }

  // Sidebar
  document.getElementById('sidebarProgressLabel').textContent = `Progreso: ${pct}%`;
  document.getElementById('sidebarProgressFill').style.width = pct + '%';
}

// ───── QUIZ ─────
function startQuiz(moduleId) {
  currentQuizModule = moduleId;
  currentQuestions = [...(QUIZZES[moduleId] || [])];
  // Mezclar preguntas
  currentQuestions.sort(() => Math.random() - 0.5);
  currentQuestionIndex = 0;
  correctCount = 0;
  selectedOption = null;

  const mod = MODULES.find(m => m.id === moduleId);
  document.getElementById('quizTitle').textContent = `Quiz – ${mod.title}`;
  document.getElementById('quizSubtitle').textContent = `${currentQuestions.length} preguntas`;

  showView('quiz');
  renderQuestion();
}

function renderQuestion() {
  const q = currentQuestions[currentQuestionIndex];
  const total = currentQuestions.length;

  // Progress bar
  document.getElementById('quizProgressFill').style.width =
    ((currentQuestionIndex / total) * 100) + '%';

  document.getElementById('quizCounter').textContent =
    `Pregunta ${currentQuestionIndex + 1} de ${total}`;

  document.getElementById('quizQuestion').textContent = q.question;

  // Código opcional
  const codeEl = document.getElementById('quizCode');
  if (q.code) {
    codeEl.textContent = q.code;
    codeEl.style.display = 'block';
  } else {
    codeEl.style.display = 'none';
  }

  // Opciones
  const letters = ['A', 'B', 'C', 'D'];
  const optionsEl = document.getElementById('quizOptions');
  optionsEl.innerHTML = '';

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.innerHTML = `<span class="opt-letter">${letters[i]}</span>${opt}`;
    btn.onclick = () => selectOption(i);
    optionsEl.appendChild(btn);
  });

  // Reset feedback y botones
  const feedback = document.getElementById('quizFeedback');
  feedback.className = 'quiz-feedback';
  feedback.textContent = '';

  document.getElementById('btnConfirm').disabled = true;
  document.getElementById('btnConfirm').style.display = 'inline-block';
  document.getElementById('btnNext').classList.remove('show');

  selectedOption = null;
}

function selectOption(index) {
  // No permitir cambio si ya se confirmó
  if (document.getElementById('btnConfirm').style.display === 'none') return;

  selectedOption = index;

  document.querySelectorAll('.quiz-option').forEach((btn, i) => {
    btn.classList.toggle('selected', i === index);
    const letter = btn.querySelector('.opt-letter');
    const letters = ['A', 'B', 'C', 'D'];
    letter.textContent = letters[i];
  });

  document.getElementById('btnConfirm').disabled = false;
}

function confirmAnswer() {
  if (selectedOption === null) return;

  const q = currentQuestions[currentQuestionIndex];
  const isCorrect = selectedOption === q.answer;
  if (isCorrect) correctCount++;

  // Marcar opciones
  document.querySelectorAll('.quiz-option').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add('correct');
    else if (i === selectedOption && !isCorrect) btn.classList.add('wrong');
    btn.classList.remove('selected');
  });

  // Feedback
  const feedback = document.getElementById('quizFeedback');
  if (isCorrect) {
    feedback.className = 'quiz-feedback correct show';
    feedback.textContent = '✅ ¡Correcto! Muy bien.';
  } else {
    const letters = ['A', 'B', 'C', 'D'];
    feedback.className = 'quiz-feedback wrong show';
    feedback.textContent = `❌ Incorrecto. La respuesta correcta es ${letters[q.answer]}: ${q.options[q.answer]}`;
  }

  document.getElementById('btnConfirm').style.display = 'none';

  const isLast = currentQuestionIndex === currentQuestions.length - 1;
  const nextBtn = document.getElementById('btnNext');
  nextBtn.textContent = isLast ? 'Ver resultados' : 'Siguiente →';
  nextBtn.classList.add('show');
}

function nextQuestion() {
  currentQuestionIndex++;

  if (currentQuestionIndex >= currentQuestions.length) {
    showResults();
  } else {
    renderQuestion();
  }
}

// ───── RESULTS ─────
function showResults() {
  const total = currentQuestions.length;
  const passed = correctCount >= Math.ceil(total * 0.6); // 60% para aprobar

  // Actualizar progreso si aprobó y no estaba completado
  if (passed && !state.completed.includes(currentQuizModule)) {
    state.completed.push(currentQuizModule);
    state.scores[currentQuizModule] = correctCount;

    // Desbloquear el siguiente módulo
    const currentIndex = MODULES.findIndex(m => m.id === currentQuizModule);
    if (currentIndex + 1 < MODULES.length) {
      state.currentModule = MODULES[currentIndex + 1].id;
    }
    saveState(state);
  } else if (passed) {
    // Actualizar score si mejoró
    state.scores[currentQuizModule] = Math.max(state.scores[currentQuizModule] || 0, correctCount);
    saveState(state);
  }

  // UI de resultados
  document.getElementById('resultsScore').textContent = `${correctCount}/${total}`;
  document.getElementById('resultsScoreLabel').textContent = 'respuestas correctas';

  const mod = MODULES.find(m => m.id === currentQuizModule);

  if (correctCount === total) {
    document.getElementById('resultsEmoji').textContent = '🏆';
    document.getElementById('resultsTitle').textContent = '¡Perfecto!';
    document.getElementById('resultsSub').textContent = `Completaste el quiz de ${mod.title} con puntuación perfecta.`;
  } else if (passed) {
    document.getElementById('resultsEmoji').textContent = '🎉';
    document.getElementById('resultsTitle').textContent = '¡Módulo completado!';
    document.getElementById('resultsSub').textContent = `Aprobaste el quiz de ${mod.title}. ¡Sigue así!`;
  } else {
    document.getElementById('resultsEmoji').textContent = '😅';
    document.getElementById('resultsTitle').textContent = 'Casi lo logras';
    document.getElementById('resultsSub').textContent = `Necesitas 60% para avanzar. Intenta de nuevo el quiz de ${mod.title}.`;
  }

  // Progress fill en quiz bar al 100%
  document.getElementById('quizProgressFill').style.width = '100%';

  showView('results');
  updateNav();
  updateHeader();
}

function retryQuiz() {
  startQuiz(currentQuizModule);
}

// ───── INIT ─────
function init() {
  renderDashboard();
  updateNav();
  updateHeader();

  // Service Worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js')
      .then(reg => console.log('✅ SW registrado', reg))
      .catch(err => console.warn('❌ Error SW', err));
  }
}

init();
