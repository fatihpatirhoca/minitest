// questionsSchema is now available globally from questions.js

class App {
    constructor() {
        this.scenes = ['menu', 'quiz', 'results', 'settings', 'about'];
        this.currentScene = 'menu';

        // Quiz State
        this.score = 0;
        this.currentQuestionIdx = 0;
        this.correctCount = 0;
        this.wrongCount = 0;
        this.timer = null;
        this.timeLeft = 20;
        this.quizQuestions = [];
        this.lifelines = { half: true, skip: true };
        this.soundEnabled = true;

        this.init();
    }

    init() {
        this.loadTheme();
        this.setupThemeListeners();
        this.registerSW();
        window.app = this; // Expose to HTML inline events
    }

    registerSW() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('./sw.js')
                .then(() => console.log('FOM Service Worker Registered'));
        }
    }

    loadTheme() {
        const savedTheme = localStorage.getItem('fom-theme') || 'default';
        document.body.setAttribute('data-theme', savedTheme);
    }

    setupThemeListeners() {
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const theme = btn.getAttribute('data-theme');
                document.body.setAttribute('data-theme', theme);
                localStorage.setItem('fom-theme', theme);
            });
        });
    }

    showScene(sceneId) {
        this.scenes.forEach(s => {
            document.getElementById(`scene-${s}`).classList.remove('active');
        });
        document.getElementById(`scene-${sceneId}`).classList.add('active');
        this.currentScene = sceneId;
    }

    startQuiz() {
        this.score = 0;
        this.currentQuestionIdx = 0;
        this.correctCount = 0;
        this.wrongCount = 0;

        // Prepare questions: 7 Easy, 7 Medium, 6 Hard (Total 20)
        const allQuestions = window.questionsSchema || [];
        const easy = allQuestions.filter(q => q.level === 1).sort(() => Math.random() - 0.5);
        const med = allQuestions.filter(q => q.level === 2).sort(() => Math.random() - 0.5);
        const hard = allQuestions.filter(q => q.level === 3).sort(() => Math.random() - 0.5);

        this.quizQuestions = [...easy.slice(0, 7), ...med.slice(0, 7), ...hard.slice(0, 6)];

        // Final shuffle of the selected pool to mix difficulties slightly if desired
        // Or keep them ordered: Easy -> Med -> Hard. I'll keep them ordered for a better progression.

        this.lifelines = { half: true, skip: true };
        this.updateLifelineUI();

        this.showScene('quiz');
        this.loadQuestion();
    }

    loadQuestion() {
        if (this.currentQuestionIdx >= this.quizQuestions.length) {
            this.finishQuiz();
            return;
        }

        const q = this.quizQuestions[this.currentQuestionIdx];
        document.getElementById('question-text').textContent = q.q;
        document.getElementById('question-count').textContent = `Soru: ${this.currentQuestionIdx + 1}/${this.quizQuestions.length}`;
        document.getElementById('score-display').textContent = `Puan: ${this.score}`;

        const optionsCont = document.getElementById('options-container');
        optionsCont.innerHTML = '';

        q.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'btn glass-card';
            btn.textContent = opt;
            btn.onclick = () => this.handleAnswer(idx);
            optionsCont.appendChild(btn);
        });

        this.startTimer();
    }

    startTimer() {
        clearInterval(this.timer);
        this.timeLeft = 20;
        const bar = document.getElementById('timer-bar');
        bar.style.width = '100%';
        bar.style.background = 'var(--primary)';

        this.timer = setInterval(() => {
            this.timeLeft -= 0.1;
            const percent = (this.timeLeft / 20) * 100;
            bar.style.width = `${percent}%`;

            if (this.timeLeft <= 5) {
                bar.style.background = 'var(--danger)';
            }

            if (this.timeLeft <= 0) {
                clearInterval(this.timer);
                this.handleAnswer(-1); // Timeout
            }
        }, 100);
    }

    handleAnswer(selectedIdx) {
        clearInterval(this.timer);
        const q = this.quizQuestions[this.currentQuestionIdx];
        const buttons = document.querySelectorAll('#options-container button');

        buttons.forEach(b => b.style.pointerEvents = 'none');

        if (selectedIdx === q.correct) {
            this.score += 10;
            this.correctCount++;
            if (selectedIdx !== -1) buttons[selectedIdx].style.background = 'var(--success)';
        } else {
            this.wrongCount++;
            if (selectedIdx !== -1) buttons[selectedIdx].style.background = 'var(--danger)';
            // Show correct answer with animation
            buttons[q.correct].style.border = '2px solid var(--success)';
            buttons[q.correct].style.transform = 'scale(1.05)';
        }

        setTimeout(() => {
            this.currentQuestionIdx++;
            this.loadQuestion();
        }, 1500);
    }

    finishQuiz() {
        this.showScene('results');
        document.getElementById('result-score').textContent = this.score;
        document.getElementById('result-correct').textContent = this.correctCount;
        document.getElementById('result-wrong').textContent = this.wrongCount;

        const total = this.quizQuestions.length;
        const percent = Math.round((this.correctCount / total) * 100);
        document.getElementById('result-percent').textContent = `%${percent}`;
    }

    useHalfHalf() {
        if (!this.lifelines.half) return;
        const q = this.quizQuestions[this.currentQuestionIdx];
        const buttons = Array.from(document.querySelectorAll('#options-container button'));

        // Find wrong indices
        const wrongIndices = [];
        q.options.forEach((_, i) => { if (i !== q.correct) wrongIndices.push(i); });

        // Randomly pick 2 wrongs to hide
        const toRemove = [];
        while (toRemove.length < 2 && wrongIndices.length > 0) {
            const rnd = Math.floor(Math.random() * wrongIndices.length);
            toRemove.push(wrongIndices.splice(rnd, 1)[0]);
        }

        toRemove.forEach(idx => {
            buttons[idx].style.visibility = 'hidden';
            buttons[idx].style.pointerEvents = 'none';
        });

        this.lifelines.half = false;
        this.updateLifelineUI();
    }

    useSkip() {
        if (!this.lifelines.skip) return;
        this.lifelines.skip = false;
        this.updateLifelineUI();
        this.currentQuestionIdx++;
        this.loadQuestion();
    }

    updateLifelineUI() {
        const hBtn = document.getElementById('btn-5050');
        const sBtn = document.getElementById('btn-skip');
        if (hBtn) hBtn.style.opacity = this.lifelines.half ? '1' : '0.3';
        if (sBtn) sBtn.style.opacity = this.lifelines.skip ? '1' : '0.3';
    }

    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        const btn = document.getElementById('btn-sound-toggle');
        if (btn) btn.textContent = this.soundEnabled ? '🔊 Ses: AÇIK' : '🔈 Ses: KAPALI';
    }
}

new App();
