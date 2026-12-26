// 넌센스 퀴즈 앱

let currentQuizType = 'easy';
let currentIndex = 0;
let hintVisible = false;

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const questionText = document.getElementById('question-text');
const progress = document.getElementById('progress');
const numberGrid = document.getElementById('number-grid');
const imageCard = document.getElementById('image-card');
const hintBox = document.getElementById('hint-box');
const hintBtn = document.querySelector('.hint-btn');
const explanationBox = document.getElementById('answer-explanation');
const explanationText = document.getElementById('explanation-text');

function typeLabel(t) {
  return t === 'easy' ? '🟢 쉬운 문제 (초등 1-2 학년)'
    : t === 'medium' ? '🟡 중급 문제 (초등 3-4 학년)'
    : '🔴 어려운 문제 (초등 5-6 학년)';
}

function startQuiz(type) {
  currentQuizType = type;
  currentIndex = 0;
  buildNumberGrid();
  showQuiz();
}

function showQuiz() {
  startScreen.style.display = 'none';
  quizScreen.style.display = 'block';
  document.getElementById('difficulty-title').textContent =
    typeLabel(currentQuizType);
  showQuestion();
}

// 문제 번호 버튼 (1 ~ 30) 생성
function buildNumberGrid() {
  const total = quizData[currentQuizType].length;
  numberGrid.innerHTML = '';
  for (let i = 0; i < total; i++) {
    const btn = document.createElement('button');
    btn.className = 'num-btn';
    btn.textContent = i + 1;
    btn.onclick = function () {
      currentIndex = i;
      showQuestion();
    };
    numberGrid.appendChild(btn);
  }
}

function showQuestion() {
  const list = quizData[currentQuizType];
  const q = list[currentIndex];
  const total = list.length;

  // 이미지(그림 이모지) 표시
  imageCard.textContent = q.m;

  // 문제 텍스트
  questionText.textContent = q.q;
  progress.textContent = (currentIndex + 1) + ' / ' + total;

  // 힌트 / 정답 숨김 상태로 초기화
  hintVisible = false;
  hintBox.style.display = 'none';
  hintBox.textContent = q.h;
  hintBtn.textContent = '💡 힌트 보기';
  explanationBox.style.display = 'none';
  explanationText.textContent = '';

  // 번호 버튼 활성 표시
  document.querySelectorAll('.num-btn').forEach(function (btn, i) {
    btn.classList.toggle('active', i === currentIndex);
  });

  // 이전/다음 버튼 경계 처리
  document.getElementById('prev-btn').disabled = currentIndex === 0;
  document.getElementById('next-btn').disabled = currentIndex === total - 1;
}

// 힌트 보기 / 숨기기
function toggleHint() {
  const q = quizData[currentQuizType][currentIndex];
  hintVisible = !hintVisible;
  hintBox.textContent = '힌트: ' + q.h;
  hintBox.style.display = hintVisible ? 'block' : 'none';
  hintBtn.textContent = hintVisible ? '💡 힌트 숨기기' : '💡 힌트 보기';
}

// 정답 확인 버튼
function revealAnswer() {
  const q = quizData[currentQuizType][currentIndex];
  explanationText.innerHTML =
    '<span class="answer-word">' + q.a + '</span><br>' + q.e;
  explanationBox.style.display = 'block';
}

function prevQuestion() {
  if (currentIndex > 0) {
    currentIndex--;
    showQuestion();
  }
}

function nextQuestion() {
  if (currentIndex < quizData[currentQuizType].length - 1) {
    currentIndex++;
    showQuestion();
  }
}

function showStartScreen() {
  startScreen.style.display = 'block';
  quizScreen.style.display = 'none';
}

window.onload = function () {
  showStartScreen();
};
