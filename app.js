// SAT AI Tutor - Main Application Logic

class SATTutor {
    constructor() {
        this.apiKey = localStorage.getItem('anthropic_api_key');
        this.progress = this.loadProgress();
        this.currentQuestions = [];
        this.init();
    }

    init() {
        // Check if API key exists
        if (!this.apiKey) {
            this.showApiModal();
        } else {
            this.hideApiModal();
        }

        // Set up event listeners
        this.setupEventListeners();
        this.setupTabs();
        this.updateProgressDisplay();
    }

    setupEventListeners() {
        // API Key Setup
        document.getElementById('save-api-key').addEventListener('click', () => this.saveApiKey());

        // Practice Questions
        document.getElementById('generate-questions').addEventListener('click', () => this.generateQuestions());

        // Concept Explanations
        document.getElementById('get-explanation').addEventListener('click', () => this.getExplanation());

        // Study Plan
        document.getElementById('generate-plan').addEventListener('click', () => this.generateStudyPlan());

        // Progress Reset
        document.getElementById('reset-progress').addEventListener('click', () => this.resetProgress());
    }

    setupTabs() {
        const tabButtons = document.querySelectorAll('.tab-button');
        const tabContents = document.querySelectorAll('.tab-content');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabName = button.dataset.tab;

                // Remove active class from all
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));

                // Add active class to clicked
                button.classList.add('active');
                document.getElementById(`${tabName}-tab`).classList.add('active');

                // Update progress if switching to progress tab
                if (tabName === 'progress') {
                    this.updateProgressDisplay();
                }
            });
        });
    }

    showApiModal() {
        document.getElementById('api-modal').classList.remove('hidden');
    }

    hideApiModal() {
        document.getElementById('api-modal').classList.add('hidden');
    }

    saveApiKey() {
        const apiKeyInput = document.getElementById('api-key-input');
        const apiKey = apiKeyInput.value.trim();

        if (apiKey.startsWith('sk-ant-')) {
            localStorage.setItem('anthropic_api_key', apiKey);
            this.apiKey = apiKey;
            this.hideApiModal();
            alert('API key saved successfully!');
        } else {
            alert('Please enter a valid Anthropic API key (starts with sk-ant-)');
        }
    }

    showLoading() {
        document.getElementById('loading-overlay').classList.add('active');
    }

    hideLoading() {
        document.getElementById('loading-overlay').classList.remove('active');
    }

    async callClaude(prompt, maxTokens = 4000) {
        if (!this.apiKey) {
            alert('Please set up your API key first');
            this.showApiModal();
            return null;
        }

        try {
            console.log('Making API request to Anthropic...');
            const response = await fetch('https://api.anthropic.com/v1/messages', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': this.apiKey,
                    'anthropic-version': '2023-06-01'
                },
                body: JSON.stringify({
                    model: 'claude-3-5-sonnet-20241022',
                    max_tokens: maxTokens,
                    messages: [{
                        role: 'user',
                        content: prompt
                    }]
                })
            });

            console.log('Response status:', response.status);

            if (!response.ok) {
                const errorText = await response.text();
                console.error('API Error Response:', errorText);

                let errorMessage = 'API request failed';
                try {
                    const errorJson = JSON.parse(errorText);
                    errorMessage = errorJson.error?.message || errorMessage;
                } catch (e) {
                    errorMessage = errorText || errorMessage;
                }

                throw new Error(errorMessage);
            }

            const data = await response.json();
            console.log('API request successful');
            return data.content[0].text;
        } catch (error) {
            console.error('Claude API Error:', error);

            // More helpful error messages
            let userMessage = error.message;

            if (error.message === 'Failed to fetch') {
                userMessage = 'Network error. Possible causes:\n\n' +
                    '1. You need to run this from a web server (not file://)\n' +
                    '2. Your browser is blocking the request (try a different browser)\n' +
                    '3. Ad blocker or firewall is blocking the API\n' +
                    '4. No internet connection\n\n' +
                    'Try: python3 -m http.server 8000\n' +
                    'Then open: http://localhost:8000';
            } else if (error.message.includes('authentication') || error.message.includes('api_key')) {
                userMessage = 'Invalid API key. Please check your Anthropic API key.';
            }

            alert(`Error: ${userMessage}`);
            return null;
        }
    }

    async generateQuestions() {
        const section = document.getElementById('practice-section').value;
        const difficulty = document.getElementById('practice-difficulty').value;
        const count = document.getElementById('practice-count').value;

        this.showLoading();

        const prompt = `Generate ${count} SAT ${section} practice question(s) at ${difficulty} difficulty level.

For each question, provide:
1. The question text with any necessary context
2. Four answer choices (A, B, C, D)
3. The correct answer
4. A detailed explanation of why the answer is correct and why other options are wrong

Format the response as JSON with this structure:
{
  "questions": [
    {
      "question": "question text here",
      "choices": {
        "A": "choice A text",
        "B": "choice B text",
        "C": "choice C text",
        "D": "choice D text"
      },
      "correct_answer": "A",
      "explanation": "detailed explanation here"
    }
  ]
}

Make the questions authentic SAT-style and appropriate for the ${section} section.`;

        const response = await this.callClaude(prompt);
        this.hideLoading();

        if (response) {
            try {
                // Extract JSON from response (in case there's extra text)
                const jsonMatch = response.match(/\{[\s\S]*\}/);
                const data = JSON.parse(jsonMatch[0]);
                this.currentQuestions = data.questions;
                this.displayQuestions(data.questions, section);
            } catch (error) {
                console.error('Error parsing questions:', error);
                alert('Error parsing questions. Please try again.');
            }
        }
    }

    displayQuestions(questions, section) {
        const container = document.getElementById('questions-container');
        container.innerHTML = '';

        questions.forEach((q, index) => {
            const questionCard = document.createElement('div');
            questionCard.className = 'question-card';
            questionCard.dataset.questionIndex = index;

            const optionsHtml = Object.entries(q.choices)
                .map(([key, value]) => `
                    <div class="option" data-option="${key}">
                        <strong>${key}.</strong> ${value}
                    </div>
                `).join('');

            questionCard.innerHTML = `
                <h3>Question ${index + 1}</h3>
                <div class="question-text">${q.question}</div>
                <div class="options">
                    ${optionsHtml}
                </div>
                <button class="btn btn-primary submit-answer" data-question-index="${index}">Submit Answer</button>
                <div class="explanation">
                    <h4>Explanation</h4>
                    <p><strong>Correct Answer: ${q.correct_answer}</strong></p>
                    <p>${q.explanation}</p>
                </div>
            `;

            container.appendChild(questionCard);

            // Add click handlers for options
            const options = questionCard.querySelectorAll('.option');
            options.forEach(option => {
                option.addEventListener('click', () => {
                    options.forEach(opt => opt.classList.remove('selected'));
                    option.classList.add('selected');
                });
            });

            // Add submit handler
            const submitBtn = questionCard.querySelector('.submit-answer');
            submitBtn.addEventListener('click', () => this.submitAnswer(index, section, q));
        });
    }

    submitAnswer(questionIndex, section, questionData) {
        const questionCard = document.querySelector(`[data-question-index="${questionIndex}"]`);
        const selectedOption = questionCard.querySelector('.option.selected');

        if (!selectedOption) {
            alert('Please select an answer first');
            return;
        }

        const userAnswer = selectedOption.dataset.option;
        const correctAnswer = questionData.correct_answer;
        const isCorrect = userAnswer === correctAnswer;

        // Update UI
        const options = questionCard.querySelectorAll('.option');
        options.forEach(option => {
            option.style.pointerEvents = 'none';
            if (option.dataset.option === correctAnswer) {
                option.classList.add('correct');
            } else if (option.dataset.option === userAnswer && !isCorrect) {
                option.classList.add('incorrect');
            }
        });

        // Show explanation
        questionCard.querySelector('.explanation').classList.add('visible');

        // Hide submit button
        questionCard.querySelector('.submit-answer').style.display = 'none';

        // Update progress
        this.updateProgress(section, isCorrect);
    }

    async getExplanation() {
        const section = document.getElementById('concept-section').value;
        const question = document.getElementById('concept-question').value.trim();

        if (!section) {
            alert('Please select a section');
            return;
        }

        if (!question) {
            alert('Please enter a question');
            return;
        }

        this.showLoading();

        const prompt = `You are an expert SAT tutor. A student is asking about ${section === 'strategy' ? 'test strategy' : 'the ' + section + ' section'}.

Student's question: ${question}

Provide a clear, comprehensive explanation that:
1. Directly answers their question
2. Includes relevant examples
3. Provides actionable tips and strategies
4. Is easy to understand
5. Helps build confidence

Keep the explanation focused and practical.`;

        const response = await this.callClaude(prompt);
        this.hideLoading();

        if (response) {
            this.displayExplanation(response);
        }
    }

    displayExplanation(explanation) {
        const container = document.getElementById('explanation-container');
        container.innerHTML = `
            <div class="concept-card">
                <h3>Explanation</h3>
                ${this.formatText(explanation)}
            </div>
        `;
    }

    async generateStudyPlan() {
        const strengths = Array.from(document.querySelectorAll('.strength-check:checked'))
            .map(cb => cb.value);
        const weaknesses = Array.from(document.querySelectorAll('.weakness-check:checked'))
            .map(cb => cb.value);
        const hours = document.getElementById('study-hours').value;

        if (weaknesses.length === 0) {
            alert('Please select at least one area needing improvement');
            return;
        }

        this.showLoading();

        const prompt = `Create a detailed 5-day SAT study plan for a student with the following profile:

Strengths: ${strengths.length > 0 ? strengths.join(', ') : 'None specified'}
Areas needing improvement: ${weaknesses.join(', ')}
Daily study time available: ${hours} hour(s)

The SAT test is in 5 days. Create an intensive but realistic study plan that:
1. Prioritizes weak areas while maintaining strengths
2. Includes specific topics and practice activities for each day
3. Balances different sections (Math, Reading, Writing)
4. Includes practice tests and review sessions
5. Builds momentum toward test day
6. Includes test-taking strategies and time management tips

Format the response as JSON with this structure:
{
  "plan": [
    {
      "day": 1,
      "title": "Day title",
      "focus": "main focus areas",
      "activities": ["activity 1", "activity 2", ...],
      "time_allocation": "how to split the time"
    }
  ],
  "tips": ["general tip 1", "general tip 2", ...]
}`;

        const response = await this.callClaude(prompt, 4000);
        this.hideLoading();

        if (response) {
            try {
                const jsonMatch = response.match(/\{[\s\S]*\}/);
                const data = JSON.parse(jsonMatch[0]);
                this.displayStudyPlan(data);
            } catch (error) {
                console.error('Error parsing study plan:', error);
                // Fallback: display as text
                this.displayStudyPlanText(response);
            }
        }
    }

    displayStudyPlan(data) {
        const container = document.getElementById('study-plan-container');

        const planHtml = data.plan.map(day => `
            <div class="day-card">
                <h3>Day ${day.day}: ${day.title}</h3>
                <p><strong>Focus:</strong> ${day.focus}</p>
                <p><strong>Time Allocation:</strong> ${day.time_allocation}</p>
                <ul>
                    ${day.activities.map(activity => `<li>${activity}</li>`).join('')}
                </ul>
            </div>
        `).join('');

        const tipsHtml = data.tips ? `
            <div class="day-card">
                <h3>General Tips</h3>
                <ul>
                    ${data.tips.map(tip => `<li>${tip}</li>`).join('')}
                </ul>
            </div>
        ` : '';

        container.innerHTML = planHtml + tipsHtml;
    }

    displayStudyPlanText(text) {
        const container = document.getElementById('study-plan-container');
        container.innerHTML = `
            <div class="day-card">
                ${this.formatText(text)}
            </div>
        `;
    }

    formatText(text) {
        // Convert markdown-style formatting to HTML
        return text
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.+?)\*/g, '<em>$1</em>')
            .replace(/\n\n/g, '</p><p>')
            .replace(/\n- /g, '<li>')
            .replace(/^\d+\. /gm, '<li>')
            .replace(/^/g, '<p>')
            .replace(/$/g, '</p>')
            .replace(/<p><li>/g, '<ul><li>')
            .replace(/<\/p>/g, '</p>')
            .replace(/(<li>.*<\/p>)/g, '$1</ul>');
    }

    loadProgress() {
        const saved = localStorage.getItem('sat_progress');
        if (saved) {
            return JSON.parse(saved);
        }
        return {
            totalQuestions: 0,
            correctAnswers: 0,
            bySection: {
                math: { total: 0, correct: 0 },
                reading: { total: 0, correct: 0 },
                writing: { total: 0, correct: 0 }
            }
        };
    }

    saveProgress() {
        localStorage.setItem('sat_progress', JSON.stringify(this.progress));
    }

    updateProgress(section, isCorrect) {
        this.progress.totalQuestions++;
        if (isCorrect) {
            this.progress.correctAnswers++;
        }

        if (this.progress.bySection[section]) {
            this.progress.bySection[section].total++;
            if (isCorrect) {
                this.progress.bySection[section].correct++;
            }
        }

        this.saveProgress();
    }

    updateProgressDisplay() {
        // Overall stats
        document.getElementById('total-questions').textContent = this.progress.totalQuestions;
        document.getElementById('correct-answers').textContent = this.progress.correctAnswers;

        const accuracy = this.progress.totalQuestions > 0
            ? Math.round((this.progress.correctAnswers / this.progress.totalQuestions) * 100)
            : 0;
        document.getElementById('accuracy-rate').textContent = accuracy + '%';

        // Section performance
        const sectionPerformance = document.getElementById('section-performance');
        const sections = [
            { key: 'math', name: 'Math' },
            { key: 'reading', name: 'Reading' },
            { key: 'writing', name: 'Writing & Language' }
        ];

        sectionPerformance.innerHTML = sections.map(section => {
            const data = this.progress.bySection[section.key];
            const sectionAccuracy = data.total > 0
                ? Math.round((data.correct / data.total) * 100)
                : 0;

            return `
                <div class="section-stat">
                    <span class="name">${section.name}</span>
                    <span class="score">${data.correct}/${data.total} (${sectionAccuracy}%)</span>
                </div>
            `;
        }).join('');

        // Weak areas
        const weakAreas = this.identifyWeakAreas();
        const weakAreasList = document.getElementById('weak-areas-list');

        if (weakAreas.length > 0) {
            weakAreasList.innerHTML = weakAreas.map(area => `
                <div class="weak-area-item">${area}</div>
            `).join('');
        } else {
            weakAreasList.innerHTML = '<p style="color: #666;">Complete more questions to identify areas for improvement.</p>';
        }
    }

    identifyWeakAreas() {
        const weakAreas = [];

        Object.entries(this.progress.bySection).forEach(([section, data]) => {
            if (data.total >= 3) { // Only consider if at least 3 questions attempted
                const accuracy = (data.correct / data.total) * 100;
                if (accuracy < 70) {
                    const sectionName = section.charAt(0).toUpperCase() + section.slice(1);
                    weakAreas.push(`${sectionName} (${Math.round(accuracy)}% accuracy)`);
                }
            }
        });

        return weakAreas;
    }

    resetProgress() {
        if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
            this.progress = {
                totalQuestions: 0,
                correctAnswers: 0,
                bySection: {
                    math: { total: 0, correct: 0 },
                    reading: { total: 0, correct: 0 },
                    writing: { total: 0, correct: 0 }
                }
            };
            this.saveProgress();
            this.updateProgressDisplay();
            alert('Progress reset successfully!');
        }
    }
}

// Initialize the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new SATTutor();
});
