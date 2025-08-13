class Quiz {
    constructor() {
        this.questions = [
            {
                question: "Which of the following best defines politics?",
                options: ["The art of compromise and negotiation in decision-making", "The study of money and its circulation", "The science of natural laws", "The practice of religion"],
                correct: 0
            },
            {
                question: "The process of exercising authority and control over a political unit is called:",
                options: ["Democracy", "Governance", "Leadership", "Dictatorship"],
                correct: 1
            },
            {
                question: "Which is NOT an element of governance?",
                options: ["Transparency", "Accountability", "Monopoly of power", "Rule of law"],
                correct: 2
            },
            {
                question: "In politics, the term 'state' refers to:",
                options: ["A nation's military", "The permanent institutions of government", "Temporary political parties", "Economic policies only"],
                correct: 1
            },
            {
                question: "Which is a characteristic of good governance?",
                options: ["Corruption", "Responsiveness", "Discrimination", "Monopoly"],
                correct: 1
            },
            {
                question: "The concept of 'separation of powers' aims to:",
                options: ["Increase the president's authority", "Limit the power of any one branch of government", "Remove the judiciary from government", "Give absolute power to the legislature"],
                correct: 1
            },
            {
                question: "Which principle states that no one is above the law?",
                options: ["Rule of law", "Judicial supremacy", "Executive privilege", "Legislative immunity"],
                correct: 0
            },
            {
                question: "Which of the following is a public policy?",
                options: ["Private school regulations", "Company dress code", "Barangay curfew ordinance", "Family rules"],
                correct: 2
            },
            {
                question: "What is the main goal of governance?",
                options: ["To maintain status quo", "To serve the public good", "To protect only the leaders", "To increase taxes"],
                correct: 1
            },
            {
                question: "Which is NOT a dimension of governance according to the UN?",
                options: ["Political governance", "Economic governance", "Religious governance", "Administrative governance"],
                correct: 2
            },
            {
                question: "The ability to influence others through rewards is:",
                options: ["Coercive power", "Reward power", "Legitimate power", "Expert power"],
                correct: 1
            },
            {
                question: "Power derived from formal authority is called:",
                options: ["Expert power", "Legitimate power", "Referent power", "Coercive power"],
                correct: 1
            },
            {
                question: "Which type of power comes from admiration or respect?",
                options: ["Coercive power", "Expert power", "Referent power", "Legitimate power"],
                correct: 2
            },
            {
                question: "Which power is based on fear and punishment?",
                options: ["Coercive power", "Reward power", "Referent power", "Informational power"],
                correct: 0
            },
            {
                question: "Knowledge and skills that influence others is:",
                options: ["Expert power", "Legitimate power", "Coercive power", "Referent power"],
                correct: 0
            },
            {
                question: "The legislative branch of the Philippines is headed by the:",
                options: ["Senate President and Speaker of the House", "President", "Chief Justice", "Prime Minister"],
                correct: 0
            },
            {
                question: "Which branch interprets laws?",
                options: ["Executive", "Legislative", "Judiciary", "Ombudsman"],
                correct: 2
            },
            {
                question: "The President belongs to which branch?",
                options: ["Legislative", "Executive", "Judiciary", "Local Government"],
                correct: 1
            },
            {
                question: "Which of the following is part of the legislative branch?",
                options: ["Court of Appeals", "House of Representatives", "Cabinet", "Police"],
                correct: 1
            },
            {
                question: "Which body has the power of judicial review?",
                options: ["Court of Appeals", "Senate", "Supreme Court", "Sandiganbayan"],
                correct: 2
            },
            {
                question: "The term of a Philippine senator is:",
                options: ["3 years", "4 years", "6 years", "9 years"],
                correct: 2
            },
            {
                question: "Which branch implements laws?",
                options: ["Executive", "Legislative", "Judiciary", "Ombudsman"],
                correct: 0
            },
            {
                question: "Which is NOT a function of the judiciary?",
                options: ["Resolve disputes", "Interpret the constitution", "Create laws", "Protect rights"],
                correct: 2
            },
            {
                question: "Who is the head of the judiciary?",
                options: ["President of the Philippines", "Chief Justice", "Senate President", "Solicitor General"],
                correct: 1
            },
            {
                question: "The Philippine Constitution provides that government power is divided to:",
                options: ["Prevent dictatorship", "Increase bureaucracy", "Make the president more powerful", "Avoid elections"],
                correct: 0
            },
            {
                question: "Fascism is characterized by:",
                options: ["Dictatorial power and extreme nationalism", "Equal distribution of resources", "Gender equality advocacy", "Free market economy"],
                correct: 0
            },
            {
                question: "Which ideology advocates for minimal government intervention in the economy?",
                options: ["Liberalism", "Communism", "Fascism", "Socialism"],
                correct: 0
            },
            {
                question: "Socialism emphasizes:",
                options: ["Private ownership of all property", "Collective ownership of major industries", "Free market without regulation", "Militaristic leadership"],
                correct: 1
            },
            {
                question: "Communism aims for:",
                options: ["Classless society", "Free trade economy", "Dictatorship by elites", "Strict gender roles"],
                correct: 0
            },
            {
                question: "Feminism advocates for:",
                options: ["Economic equality only", "Equal rights for all genders", "Male leadership dominance", "Removal of all laws"],
                correct: 1
            },
            {
                question: "Which ideology often suppresses opposition and controls media?",
                options: ["Liberalism", "Fascism", "Feminism", "Socialism"],
                correct: 1
            },
            {
                question: "A political system where the government owns all means of production is:",
                options: ["Socialism", "Communism", "Fascism", "Liberalism"],
                correct: 1
            },
            {
                question: "Which ideology supports freedom of speech and civil liberties?",
                options: ["Liberalism", "Fascism", "Communism", "Totalitarianism"],
                correct: 0
            },
            {
                question: "In socialism, wealth distribution is usually based on:",
                options: ["Social needs", "Market demand", "Military rank", "Political loyalty"],
                correct: 0
            },
            {
                question: "Which ideology believes in eliminating social classes entirely?",
                options: ["Fascism", "Liberalism", "Communism", "Conservatism"],
                correct: 2
            },
            {
                question: "Which ideology promotes nationalism to the extreme?",
                options: ["Communism", "Fascism", "Socialism", "Liberalism"],
                correct: 1
            },
            {
                question: "Liberalism generally supports:",
                options: ["Free press", "Censorship", "Dictatorship", "State monopoly"],
                correct: 0
            },
            {
                question: "Feminism addresses which inequality?",
                options: ["Gender", "Economic class", "Political power", "Age"],
                correct: 0
            },
            {
                question: "Which ideology has been historically associated with single-party rule and no private property?",
                options: ["Socialism", "Communism", "Liberalism", "Fascism"],
                correct: 1
            },
            {
                question: "Which ideology is most opposed to democracy?",
                options: ["Fascism", "Liberalism", "Feminism", "Socialism"],
                correct: 0
            },
            {
                question: "Which best defines a nation?",
                options: ["A group of people with shared identity, culture, and history", "A single city with its own mayor", "A political party", "A group of islands"],
                correct: 0
            },
            {
                question: "Which is NOT an element of a nation?",
                options: ["Government", "Population", "Sovereignty", "Roads"],
                correct: 3
            },
            {
                question: "The element of a nation referring to its people is:",
                options: ["Government", "Sovereignty", "Population", "Territory"],
                correct: 2
            },
            {
                question: "Which element of a nation refers to its recognized boundaries?",
                options: ["Sovereignty", "Government", "Territory", "National identity"],
                correct: 2
            },
            {
                question: "The supreme power of a nation to govern itself is called:",
                options: ["Nationalism", "Sovereignty", "Authority", "Legitimacy"],
                correct: 1
            },
            {
                question: "Which element of a nation makes and enforces laws?",
                options: ["Government", "Population", "Sovereignty", "Culture"],
                correct: 0
            },
            {
                question: "Which branch of government is responsible for making laws?",
                options: ["Executive", "Judiciary", "Legislative", "Commission on Audit"],
                correct: 2
            },
            {
                question: "The Executive Branch of the Philippines is headed by the:",
                options: ["Senate President", "Chief Justice", "President", "Speaker of the House"],
                correct: 2
            },
            {
                question: "Which branch has the power to interpret the law?",
                options: ["Judiciary", "Legislative", "Executive", "Commission on Elections"],
                correct: 0
            },
            {
                question: "Who presides over the Senate in the Legislative Branch?",
                options: ["Speaker of the House", "Senate President", "Vice President", "Majority Floor Leader"],
                correct: 1
            },
            {
                question: "Which body belongs to the Judiciary Branch?",
                options: ["House of Representatives", "Supreme Court", "Cabinet", "Senate"],
                correct: 1
            },
            {
                question: "The President's role in the Executive Branch includes:",
                options: ["Passing laws", "Implementing laws", "Declaring laws unconstitutional", "Writing the Constitution"],
                correct: 1
            },
            {
                question: "Which branch can declare a law unconstitutional?",
                options: ["Executive", "Legislative", "Judiciary", "Local Government"],
                correct: 2
            },
            {
                question: "Members of the House of Representatives serve a term of:",
                options: ["3 years", "4 years", "6 years", "5 years"],
                correct: 0
            },
            {
                question: "The Executive Branch includes the following, EXCEPT:",
                options: ["Cabinet members", "Vice President", "Senators", "President"],
                correct: 2
            },
            {
                question: "Which principle ensures that no branch becomes more powerful than the others?",
                options: ["Rule of Law", "Checks and Balances", "Majority Rule", "Electoral Process"],
                correct: 1
            }
        ];
        
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.quizStarted = false;
        this.answerSelected = false;
        
        this.initializeElements();
        this.bindEvents();
    }
    
    initializeElements() {
        this.questionText = document.getElementById('question-text');
        this.optionsContainer = document.getElementById('options-container');
        this.scoreElement = document.getElementById('score');
        this.currentQuestionElement = document.getElementById('current-question');
        this.totalQuestionsElement = document.getElementById('total-questions');
        this.startBtn = document.getElementById('start-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.restartBtn = document.getElementById('restart-btn');
        
        this.totalQuestionsElement.textContent = this.questions.length;
    }
    
    bindEvents() {
        this.startBtn.addEventListener('click', () => this.startQuiz());
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.restartBtn.addEventListener('click', () => this.restartQuiz());
    }
    
    startQuiz() {
        this.quizStarted = true;
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.updateScore();
        this.startBtn.style.display = 'none';
        this.nextBtn.style.display = 'inline-block';
        
        // Shuffle questions for random order
        this.shuffleQuestions();
        this.showQuestion();
    }
    
    shuffleQuestions() {
        // Fisher-Yates shuffle algorithm
        for (let i = this.questions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.questions[i], this.questions[j]] = [this.questions[j], this.questions[i]];
        }
    }
    
    showQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        this.questionText.textContent = question.question;
        this.currentQuestionElement.textContent = this.currentQuestionIndex + 1;
        
        this.optionsContainer.innerHTML = '';
        this.answerSelected = false;
        
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.textContent = option;
            optionElement.dataset.index = index;
            
            optionElement.addEventListener('click', () => this.selectOption(index));
            this.optionsContainer.appendChild(optionElement);
        });
    }
    
    selectOption(selectedIndex) {
        if (this.answerSelected) return;
        
        this.answerSelected = true;
        const question = this.questions[this.currentQuestionIndex];
        const options = this.optionsContainer.querySelectorAll('.option');
        
        // Disable all options
        options.forEach(option => {
            option.classList.add('disabled');
        });
        
        // Mark the selected option
        options[selectedIndex].classList.add('selected');
        
        // Check if answer is correct
        if (selectedIndex === question.correct) {
            options[selectedIndex].classList.add('correct');
            this.score += 1;
            this.updateScore();
        } else {
            options[selectedIndex].classList.add('incorrect');
            this.score -= 1;
            this.updateScore();
            
            // Show correct answer
            options[question.correct].classList.add('correct');
        }
        
        // Auto-proceed to next question after a short delay
        setTimeout(() => {
            this.nextQuestion();
        }, 1500);
    }
    
    nextQuestion() {
        this.currentQuestionIndex++;
        
        if (this.currentQuestionIndex >= this.questions.length) {
            this.showResults();
        } else {
            this.showQuestion();
        }
    }
    
    showResults() {
        this.questionText.textContent = `Quiz Complete! Your final score is ${this.score} out of ${this.questions.length}`;
        this.optionsContainer.innerHTML = '';
        this.nextBtn.style.display = 'none';
        this.restartBtn.style.display = 'inline-block';
        
        // Add a fun message based on score
        let message = '';
        const percentage = (this.score / this.questions.length) * 100;
        
        if (percentage >= 80) {
            message = '🎉 Excellent! You\'re a quiz master!';
        } else if (percentage >= 60) {
            message = '👍 Good job! You know your stuff!';
        } else if (percentage >= 40) {
            message = '😊 Not bad! Keep learning!';
        } else {
            message = '📚 Keep studying! You\'ll get better!';
        }
        
        const messageElement = document.createElement('div');
        messageElement.style.cssText = 'text-align: center; font-size: 1.2rem; color: #666; margin-top: 20px;';
        messageElement.textContent = message;
        this.optionsContainer.appendChild(messageElement);
    }
    
    restartQuiz() {
        this.quizStarted = false;
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.answerSelected = false;
        this.updateScore();
        
        this.startBtn.style.display = 'inline-block';
        this.nextBtn.style.display = 'none';
        this.restartBtn.style.display = 'none';
        
        this.questionText.textContent = 'Click Start Quiz to begin!';
        this.optionsContainer.innerHTML = '';
        this.currentQuestionElement.textContent = '1';
        
        // Reset questions to original order for next start
        this.resetQuestions();
    }
    
    resetQuestions() {
        // Reset questions to original order by recreating the array
        this.questions = [
            {
                question: "Which of the following best defines politics?",
                options: ["The art of compromise and negotiation in decision-making", "The study of money and its circulation", "The science of natural laws", "The practice of religion"],
                correct: 0
            },
            {
                question: "The process of exercising authority and control over a political unit is called:",
                options: ["Democracy", "Governance", "Leadership", "Dictatorship"],
                correct: 1
            },
            {
                question: "Which is NOT an element of governance?",
                options: ["Transparency", "Accountability", "Monopoly of power", "Rule of law"],
                correct: 2
            },
            {
                question: "In politics, the term 'state' refers to:",
                options: ["A nation's military", "The permanent institutions of government", "Temporary political parties", "Economic policies only"],
                correct: 1
            },
            {
                question: "Which is a characteristic of good governance?",
                options: ["Corruption", "Responsiveness", "Discrimination", "Monopoly"],
                correct: 1
            },
            {
                question: "The concept of 'separation of powers' aims to:",
                options: ["Increase the president's authority", "Limit the power of any one branch of government", "Remove the judiciary from government", "Give absolute power to the legislature"],
                correct: 1
            },
            {
                question: "Which principle states that no one is above the law?",
                options: ["Rule of law", "Judicial supremacy", "Executive privilege", "Legislative immunity"],
                correct: 0
            },
            {
                question: "Which of the following is a public policy?",
                options: ["Private school regulations", "Company dress code", "Barangay curfew ordinance", "Family rules"],
                correct: 2
            },
            {
                question: "What is the main goal of governance?",
                options: ["To maintain status quo", "To serve the public good", "To protect only the leaders", "To increase taxes"],
                correct: 1
            },
            {
                question: "Which is NOT a dimension of governance according to the UN?",
                options: ["Political governance", "Economic governance", "Religious governance", "Administrative governance"],
                correct: 2
            },
            {
                question: "The ability to influence others through rewards is:",
                options: ["Coercive power", "Reward power", "Legitimate power", "Expert power"],
                correct: 1
            },
            {
                question: "Power derived from formal authority is called:",
                options: ["Expert power", "Legitimate power", "Referent power", "Coercive power"],
                correct: 1
            },
            {
                question: "Which type of power comes from admiration or respect?",
                options: ["Coercive power", "Expert power", "Referent power", "Legitimate power"],
                correct: 2
            },
            {
                question: "Which power is based on fear and punishment?",
                options: ["Coercive power", "Reward power", "Referent power", "Informational power"],
                correct: 0
            },
            {
                question: "Knowledge and skills that influence others is:",
                options: ["Expert power", "Legitimate power", "Coercive power", "Referent power"],
                correct: 0
            },
            {
                question: "The legislative branch of the Philippines is headed by the:",
                options: ["Senate President and Speaker of the House", "President", "Chief Justice", "Prime Minister"],
                correct: 0
            },
            {
                question: "Which branch interprets laws?",
                options: ["Executive", "Legislative", "Judiciary", "Ombudsman"],
                correct: 2
            },
            {
                question: "The President belongs to which branch?",
                options: ["Legislative", "Executive", "Judiciary", "Local Government"],
                correct: 1
            },
            {
                question: "Which of the following is part of the legislative branch?",
                options: ["Court of Appeals", "House of Representatives", "Cabinet", "Police"],
                correct: 1
            },
            {
                question: "Which body has the power of judicial review?",
                options: ["Court of Appeals", "Senate", "Supreme Court", "Sandiganbayan"],
                correct: 2
            },
            {
                question: "The term of a Philippine senator is:",
                options: ["3 years", "4 years", "6 years", "9 years"],
                correct: 2
            },
            {
                question: "Which branch implements laws?",
                options: ["Executive", "Legislative", "Judiciary", "Ombudsman"],
                correct: 0
            },
            {
                question: "Which is NOT a function of the judiciary?",
                options: ["Resolve disputes", "Interpret the constitution", "Create laws", "Protect rights"],
                correct: 2
            },
            {
                question: "Who is the head of the judiciary?",
                options: ["President of the Philippines", "Chief Justice", "Senate President", "Solicitor General"],
                correct: 1
            },
            {
                question: "The Philippine Constitution provides that government power is divided to:",
                options: ["Prevent dictatorship", "Increase bureaucracy", "Make the president more powerful", "Avoid elections"],
                correct: 0
            },
            {
                question: "Fascism is characterized by:",
                options: ["Dictatorial power and extreme nationalism", "Equal distribution of resources", "Gender equality advocacy", "Free market economy"],
                correct: 0
            },
            {
                question: "Which ideology advocates for minimal government intervention in the economy?",
                options: ["Liberalism", "Communism", "Fascism", "Socialism"],
                correct: 0
            },
            {
                question: "Socialism emphasizes:",
                options: ["Private ownership of all property", "Collective ownership of major industries", "Free market without regulation", "Militaristic leadership"],
                correct: 1
            },
            {
                question: "Communism aims for:",
                options: ["Classless society", "Free trade economy", "Dictatorship by elites", "Strict gender roles"],
                correct: 0
            },
            {
                question: "Feminism advocates for:",
                options: ["Economic equality only", "Equal rights for all genders", "Male leadership dominance", "Removal of all laws"],
                correct: 1
            },
            {
                question: "Which ideology often suppresses opposition and controls media?",
                options: ["Liberalism", "Fascism", "Feminism", "Socialism"],
                correct: 1
            },
            {
                question: "A political system where the government owns all means of production is:",
                options: ["Socialism", "Communism", "Fascism", "Liberalism"],
                correct: 1
            },
            {
                question: "Which ideology supports freedom of speech and civil liberties?",
                options: ["Liberalism", "Fascism", "Communism", "Totalitarianism"],
                correct: 0
            },
            {
                question: "In socialism, wealth distribution is usually based on:",
                options: ["Social needs", "Market demand", "Military rank", "Political loyalty"],
                correct: 0
            },
            {
                question: "Which ideology believes in eliminating social classes entirely?",
                options: ["Fascism", "Liberalism", "Communism", "Conservatism"],
                correct: 2
            },
            {
                question: "Which ideology promotes nationalism to the extreme?",
                options: ["Communism", "Fascism", "Socialism", "Liberalism"],
                correct: 1
            },
            {
                question: "Liberalism generally supports:",
                options: ["Free press", "Censorship", "Dictatorship", "State monopoly"],
                correct: 0
            },
            {
                question: "Feminism addresses which inequality?",
                options: ["Gender", "Economic class", "Political power", "Age"],
                correct: 0
            },
            {
                question: "Which ideology has been historically associated with single-party rule and no private property?",
                options: ["Socialism", "Communism", "Liberalism", "Fascism"],
                correct: 1
            },
            {
                question: "Which ideology is most opposed to democracy?",
                options: ["Fascism", "Liberalism", "Feminism", "Socialism"],
                correct: 0
            },
            {
                question: "Which best defines a nation?",
                options: ["A group of people with shared identity, culture, and history", "A single city with its own mayor", "A political party", "A group of islands"],
                correct: 0
            },
            {
                question: "Which is NOT an element of a nation?",
                options: ["Government", "Population", "Sovereignty", "Roads"],
                correct: 3
            },
            {
                question: "The element of a nation referring to its people is:",
                options: ["Government", "Sovereignty", "Population", "Territory"],
                correct: 2
            },
            {
                question: "Which element of a nation refers to its recognized boundaries?",
                options: ["Sovereignty", "Government", "Territory", "National identity"],
                correct: 2
            },
            {
                question: "The supreme power of a nation to govern itself is called:",
                options: ["Nationalism", "Sovereignty", "Authority", "Legitimacy"],
                correct: 1
            },
            {
                question: "Which element of a nation makes and enforces laws?",
                options: ["Government", "Population", "Sovereignty", "Culture"],
                correct: 0
            },
            {
                question: "Which branch of government is responsible for making laws?",
                options: ["Executive", "Judiciary", "Legislative", "Commission on Audit"],
                correct: 2
            },
            {
                question: "The Executive Branch of the Philippines is headed by the:",
                options: ["Senate President", "Chief Justice", "President", "Speaker of the House"],
                correct: 2
            },
            {
                question: "Which branch has the power to interpret the law?",
                options: ["Judiciary", "Legislative", "Executive", "Commission on Elections"],
                correct: 0
            },
            {
                question: "Who presides over the Senate in the Legislative Branch?",
                options: ["Speaker of the House", "Senate President", "Vice President", "Majority Floor Leader"],
                correct: 1
            },
            {
                question: "Which body belongs to the Judiciary Branch?",
                options: ["House of Representatives", "Supreme Court", "Cabinet", "Senate"],
                correct: 1
            },
            {
                question: "The President's role in the Executive Branch includes:",
                options: ["Passing laws", "Implementing laws", "Declaring laws unconstitutional", "Writing the Constitution"],
                correct: 1
            },
            {
                question: "Which branch can declare a law unconstitutional?",
                options: ["Executive", "Legislative", "Judiciary", "Local Government"],
                correct: 2
            },
            {
                question: "Members of the House of Representatives serve a term of:",
                options: ["3 years", "4 years", "6 years", "5 years"],
                correct: 0
            },
            {
                question: "The Executive Branch includes the following, EXCEPT:",
                options: ["Cabinet members", "Vice President", "Senators", "President"],
                correct: 2
            },
            {
                question: "Which principle ensures that no branch becomes more powerful than the others?",
                options: ["Rule of Law", "Checks and Balances", "Majority Rule", "Electoral Process"],
                correct: 0
            }
        ];
    }
    
    updateScore() {
        this.scoreElement.textContent = this.score;
    }
}

// Initialize the quiz when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new Quiz();
});
