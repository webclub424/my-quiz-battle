// 💡 퀴즈 데이터 (총 80문제)
// 제공해주신 퀴즈 80문제를 모두 여기에 채워주세요! (예시 3문제만 포함)
const allQuestions = [
    {
        question: "플라스틱 빨대보다 종이 빨대가 항상 더 친환경적이다.",
        answer: "X",
        explanation: "종이 빨대는 제조 시 에너지와 화학약품이 더 들 수 있다. 사용 후 처리까지 고려해야 진정한 친환경이다."
    },
    {
        question: "배달 음식 용기의 뚜껑과 본체는 같은 재질이므로 함께 버려도 된다.",
        answer: "X",
        explanation: "대부분 PP와 PET 등 서로 다른 재질이다. 뚜껑을 분리해야 올바른 재활용이 가능하다."
    },
    {
        question: "음식물 쓰레기는 수분 함량이 많을수록 처리 과정에서 온실가스를 더 많이 배출한다.",
        answer: "O",
        explanation: "수분이 많으면 부패 과정에서 메탄(CH₄) 발생량이 증가한다. 탈수 후 배출이 바람직하다."
    },
    // 여기에 나머지 77개 퀴즈 문항을 같은 형식으로 추가해 주세요!
];

// --- 퀴즈 로직 코드 ---
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;

// DOM 요소 가져오기 (HTML 요소들을 JavaScript에서 사용하기 위해 연결)
const startScreen = document.getElementById('start-screen');
const quizArea = document.getElementById('quiz-area');
const resultScreen = document.getElementById('result-screen');
const startButton = document.getElementById('start-button');
const questionNumberElement = document.getElementById('question-number');
const questionTextElement = document.getElementById('question-text');
const optionsContainer = document.getElementById('options');
const feedbackElement = document.getElementById('feedback');
const resultMessageElement = document.getElementById('result-message');
const explanationTextElement = document.getElementById('explanation-text');
const nextButton = document.getElementById('next-button');
const currentScoreElement = document.getElementById('current-score');
const finalScoreElement = document.getElementById('final-score');
const restartButton = document.getElementById('restart-button');

// 1. 80문제 중 20문제 랜덤 선택 함수
function selectRandomQuestions() {
    const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
    currentQuestions = shuffled.slice(0, 20);
    currentQuestionIndex = 0;
    score = 0;
}

// 2. 현재 문제 화면에 표시 함수
function displayQuestion() {
    const currentQuestion = currentQuestions[currentQuestionIndex];
    
    questionNumberElement.textContent = `Q. ${currentQuestionIndex + 1} / 20`;
    questionTextElement.textContent = currentQuestion.question;
    currentScoreElement.textContent = score;
    
    feedbackElement.style.display = 'none';
    feedbackElement.classList.remove('correct', 'incorrect');
    optionsContainer.style.display = 'block';
}

// 3. 정답 확인 및 피드백 처리 함수
function checkAnswer(selectedAnswer) {
    const currentQuestion = currentQuestions[currentQuestionIndex];
    
    optionsContainer.style.display = 'none';

    if (selectedAnswer === currentQuestion.answer) {
        score++;
        feedbackElement.classList.add('correct');
        resultMessageElement.textContent = "✅ 정답입니다! (1점 획득)";
    } else {
        feedbackElement.classList.add('incorrect');
        resultMessageElement.textContent = `❌ 오답입니다. 정답은 (${currentQuestion.answer})입니다.`;
    }
    
    explanationTextElement.textContent = currentQuestion.explanation;
    feedbackElement.style.display = 'block';
    currentScoreElement.textContent = score;
}

// 4. 다음 문제 또는 결과 화면으로 이동 함수
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < currentQuestions.length) {
        displayQuestion();
    } else {
        showResult();
    }
}

// 5. 결과 화면 표시 함수
function showResult() {
    quizArea.style.display = 'none';
    resultScreen.style.display = 'block';
    finalScoreElement.textContent = `당신의 점수는 20점 만점에 ${score}점 입니다!`;
}

// 6. 게임 시작 함수 (초기화)
function startGame() {
    selectRandomQuestions();
    
    startScreen.style.display = 'none';
    resultScreen.style.display = 'none';
    quizArea.style.display = 'block';

    displayQuestion();
}

// --- 이벤트 리스너 (사용자 동작 감지) ---

startButton.addEventListener('click', startGame);
restartButton.addEventListener('click', startGame);
nextButton.addEventListener('click', nextQuestion);

optionsContainer.addEventListener('click', (event) => {
    if (event.target.classList.contains('answer-button')) {
        const selectedAnswer = event.target.getAttribute('data-answer');
        checkAnswer(selectedAnswer);
    }
});

// 시작 시 초기 화면 설정
document.addEventListener('DOMContentLoaded', () => {
    startScreen.style.display = 'block';
    quizArea.style.display = 'none';
    resultScreen.style.display = 'none';
});