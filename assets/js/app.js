document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme persistence
  const savedTheme = localStorage.getItem('study_theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
  }

  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    const updateThemeLabel = () => {
      themeBtn.textContent = document.body.classList.contains('dark') ? '☀️ Claro' : '🌙 Escuro';
    };
    updateThemeLabel();
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      localStorage.setItem('study_theme', document.body.classList.contains('dark') ? 'dark' : 'light');
      updateThemeLabel();
    });
  }

  // 2. Mobile sidebar toggle
  const menuToggle = document.getElementById('menu-toggle');
  const sidebar = document.getElementById('sidebar');
  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }

  // 3. Copy buttons on code blocks
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const codeEl = btn.closest('.code-block-wrapper').querySelector('code');
      navigator.clipboard.writeText(codeEl.innerText).then(() => {
        const old = btn.textContent;
        btn.textContent = 'Copiado!';
        setTimeout(() => (btn.textContent = old), 1500);
      });
    });
  });

  // 4. Progress indicators across sidebar & home
  const progress = JSON.parse(localStorage.getItem('study_progress') || '{}');
  document.querySelectorAll('[data-progress-key]').forEach((el) => {
    const key = el.getAttribute('data-progress-key');
    if (progress[key] && progress[key].passed) {
      el.classList.add('done');
    }
  });

  document.querySelectorAll('[data-course-progress]').forEach((card) => {
    const courseId = card.getAttribute('data-course-progress');
    const total = parseInt(card.getAttribute('data-total-modules') || '0', 10);
    let completed = 0;
    Object.keys(progress).forEach((k) => {
      if (k.startsWith(courseId + ':') && progress[k].passed) {
        completed++;
      }
    });
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    const fill = card.querySelector('.progress-bar-fill');
    const text = card.querySelector('.progress-text');
    if (fill) fill.style.width = pct + '%';
    if (text) text.textContent = `${completed} de ${total} módulos concluídos (${pct}%)`;
  });

  // 5. Quiz Engine
  const quizContainer = document.getElementById('quiz-container');
  if (quizContainer && window.QUIZ_DATA) {
    const courseId = quizContainer.getAttribute('data-course-id');
    const moduleId = quizContainer.getAttribute('data-module-id');
    const questions = window.QUIZ_DATA.questions || [];

    questions.forEach((q, qIndex) => {
      const qCard = document.createElement('div');
      qCard.className = 'question-card';
      qCard.id = `q-card-${qIndex}`;

      const title = document.createElement('p');
      title.className = 'question-title';
      title.textContent = `${qIndex + 1}. ${q.question}`;
      qCard.appendChild(title);

      const optionsDiv = document.createElement('div');
      optionsDiv.className = 'options-list';

      q.options.forEach((optText, oIndex) => {
        const label = document.createElement('label');
        label.className = 'option-label';
        label.setAttribute('data-q', qIndex);
        label.setAttribute('data-o', oIndex);

        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = `question_${qIndex}`;
        radio.value = oIndex;

        const span = document.createElement('span');
        span.textContent = optText;

        label.appendChild(radio);
        label.appendChild(span);
        optionsDiv.appendChild(label);
      });

      qCard.appendChild(optionsDiv);

      const expBox = document.createElement('div');
      expBox.className = 'explanation-box';
      expBox.id = `exp-${qIndex}`;
      expBox.innerHTML = `<strong>Explicação:</strong> ${q.explanation}`;
      qCard.appendChild(expBox);

      quizContainer.appendChild(qCard);
    });

    const submitBtn = document.getElementById('submit-quiz');
    const resetBtn = document.getElementById('reset-quiz');
    const resultBox = document.getElementById('quiz-result');

    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        let score = 0;

        questions.forEach((q, qIndex) => {
          const selected = document.querySelector(`input[name="question_${qIndex}"]:checked`);
          const labels = document.querySelectorAll(`.option-label[data-q="${qIndex}"]`);
          labels.forEach((lbl) => lbl.classList.remove('correct', 'wrong'));

          const correctLabel = document.querySelector(`.option-label[data-q="${qIndex}"][data-o="${q.answer}"]`);
          if (correctLabel) correctLabel.classList.add('correct');

          if (selected) {
            const val = parseInt(selected.value, 10);
            if (val === q.answer) {
              score++;
            } else {
              const wrongLabel = document.querySelector(`.option-label[data-q="${qIndex}"][data-o="${val}"]`);
              if (wrongLabel) wrongLabel.classList.add('wrong');
            }
          }

          const exp = document.getElementById(`exp-${qIndex}`);
          if (exp) exp.classList.add('visible');
        });

        const total = questions.length;
        const pct = Math.round((score / total) * 100);
        const passed = pct >= 70;

        resultBox.className = 'quiz-result visible ' + (passed ? 'pass' : 'retry');
        resultBox.textContent = passed
          ? `Parabéns! Você acertou ${score} de ${total} (${pct}%) e concluiu este módulo.`
          : `Você acertou ${score} de ${total} (${pct}%). Revise as explicações acima e tente atingir pelo menos 70%.`;

        const currentProgress = JSON.parse(localStorage.getItem('study_progress') || '{}');
        currentProgress[`${courseId}:${moduleId}`] = {
          score,
          total,
          pct,
          passed,
          updatedAt: new Date().toISOString()
        };
        localStorage.setItem('study_progress', JSON.stringify(currentProgress));

        if (passed) {
          const dot = document.querySelector(`[data-progress-key="${courseId}:${moduleId}"]`);
          if (dot) dot.classList.add('done');
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        document.querySelectorAll('#quiz-container input[type="radio"]').forEach((r) => (r.checked = false));
        document.querySelectorAll('.option-label').forEach((l) => l.classList.remove('correct', 'wrong'));
        document.querySelectorAll('.explanation-box').forEach((e) => e.classList.remove('visible'));
        resultBox.className = 'quiz-result';
        resultBox.textContent = '';
      });
    }
  }
});
