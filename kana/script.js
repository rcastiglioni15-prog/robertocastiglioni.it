// Database dei caratteri
const kanaDB = {
    h_a:  [ { kana: 'あ', romaji: 'a' }, { kana: 'い', romaji: 'i' }, { kana: 'う', romaji: 'u' }, { kana: 'え', romaji: 'e' }, { kana: 'お', romaji: 'o' } ],
    h_ka: [ { kana: 'か', romaji: 'ka' }, { kana: 'き', romaji: 'ki' }, { kana: 'く', romaji: 'ku' }, { kana: 'け', romaji: 'ke' }, { kana: 'こ', romaji: 'ko' } ],
    h_sa: [ { kana: 'さ', romaji: 'sa' }, { kana: 'し', romaji: 'shi' }, { kana: 'す', romaji: 'su' }, { kana: 'せ', romaji: 'se' }, { kana: 'そ', romaji: 'so' } ],
    h_ta: [ { kana: 'た', romaji: 'ta' }, { kana: 'ち', romaji: 'chi' }, { kana: 'つ', romaji: 'tsu' }, { kana: 'て', romaji: 'te' }, { kana: 'と', romaji: 'to' } ],
    h_na: [ { kana: 'な', romaji: 'na' }, { kana: 'に', romaji: 'ni' }, { kana: 'ぬ', romaji: 'nu' }, { kana: 'ね', romaji: 'ne' }, { kana: 'の', romaji: 'no' } ],
    h_ha: [ { kana: 'は', romaji: 'ha' }, { kana: 'ひ', romaji: 'hi' }, { kana: 'ふ', romaji: 'fu' }, { kana: 'へ', romaji: 'he' }, { kana: 'ほ', romaji: 'ho' } ],
    h_ma: [ { kana: 'ま', romaji: 'ma' }, { kana: 'み', romaji: 'mi' }, { kana: 'む', romaji: 'mu' }, { kana: 'め', romaji: 'me' }, { kana: 'も', romaji: 'mo' } ],
    h_ya: [ { kana: 'や', romaji: 'ya' }, { kana: 'ゆ', romaji: 'yu' }, { kana: 'よ', romaji: 'yo' } ],
    h_ra: [ { kana: 'ら', romaji: 'ra' }, { kana: 'り', romaji: 'ri' }, { kana: 'る', romaji: 'ru' }, { kana: 'れ', romaji: 're' }, { kana: 'ろ', romaji: 'ro' } ],
    h_wa: [ { kana: 'わ', romaji: 'wa' }, { kana: 'を', romaji: 'wo' }, { kana: 'ん', romaji: 'n' } ],
    k_a:  [ { kana: 'ア', romaji: 'a' }, { kana: 'イ', romaji: 'i' }, { kana: 'ウ', romaji: 'u' }, { kana: 'エ', romaji: 'e' }, { kana: 'オ', romaji: 'o' } ],
    k_ka: [ { kana: 'カ', romaji: 'ka' }, { kana: 'キ', romaji: 'ki' }, { kana: 'ク', romaji: 'ku' }, { kana: 'ケ', romaji: 'ke' }, { kana: 'コ', romaji: 'ko' } ],
    k_sa: [ { kana: 'サ', romaji: 'sa' }, { kana: 'シ', romaji: 'shi' }, { kana: 'ス', romaji: 'su' }, { kana: 'セ', romaji: 'se' }, { kana: 'ソ', romaji: 'so' } ],
    k_ta: [ { kana: 'タ', romaji: 'ta' }, { kana: 'チ', romaji: 'chi' }, { kana: 'ツ', romaji: 'tsu' }, { kana: 'テ', romaji: 'te' }, { kana: 'ト', romaji: 'to' } ],
    k_na: [ { kana: 'ナ', romaji: 'na' }, { kana: 'ニ', romaji: 'ni' }, { kana: 'ヌ', romaji: 'nu' }, { kana: 'ネ', romaji: 'ne' }, { kana: 'ノ', romaji: 'no' } ],
    k_ha: [ { kana: 'ハ', romaji: 'ha' }, { kana: 'ヒ', romaji: 'hi' }, { kana: 'フ', romaji: 'fu' }, { kana: 'ヘ', romaji: 'he' }, { kana: 'ホ', romaji: 'ho' } ],
    k_ma: [ { kana: 'マ', romaji: 'ma' }, { kana: 'ミ', romaji: 'mi' }, { kana: 'ム', romaji: 'mu' }, { kana: 'メ', romaji: 'me' }, { kana: 'モ', romaji: 'mo' } ],
    k_ya: [ { kana: 'ヤ', romaji: 'ya' }, { kana: 'ユ', romaji: 'yu' }, { kana: 'ヨ', romaji: 'yo' } ],
    k_ra: [ { kana: 'ラ', romaji: 'ra' }, { kana: 'リ', romaji: 'ri' }, { kana: 'ル', romaji: 'ru' }, { kana: 'レ', romaji: 're' }, { kana: 'ロ', romaji: 'ro' } ],
    k_wa: [ { kana: 'ワ', romaji: 'wa' }, { kana: 'ヲ', romaji: 'wo' }, { kana: 'ン', romaji: 'n' } ]
};

// Elementi del DOM
const selectionScreen = document.getElementById('selection-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const startButton = document.getElementById('start-button');
const checkButton = document.getElementById('check-button');
const restartButton = document.getElementById('restart-button');
const backToSelectionButton = document.getElementById('back-to-selection-button');
const characterDisplay = document.getElementById('character-display');
const answerInput = document.getElementById('answer-input');
const feedback = document.getElementById('feedback');
const progressText = document.getElementById('progress-text');
const repetitionsSelect = document.getElementById('repetitions');

let quizCharacters = [];
let currentCharacterIndex = 0;
let score = 0;
let mistakes = [];

// Funzione per mescolare un array (algoritmo di Fisher-Yates)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Funzione per tornare alla selezione delle sillabe
function goBackToSelection() {
    quizScreen.classList.add('hidden');
    resultsScreen.classList.add('hidden');
    selectionScreen.classList.remove('hidden');
}

// Funzione per iniziare l'esercizio
function startQuiz() {
    quizCharacters = [];
    currentCharacterIndex = 0;
    score = 0;
    mistakes = [];

    const checkedBoxes = document.querySelectorAll('.kana-selection input:checked');
    if (checkedBoxes.length === 0) {
        alert("Scegli almeno un gruppo di sillabe, per favore! (o´▽`o)");
        return;
    }

    const repetitions = parseInt(repetitionsSelect.value, 10);
    
    // Raccoglie le selezioni e le ripete
    checkedBoxes.forEach(box => {
        const groupKey = box.value;
        const groupCharacters = kanaDB[groupKey];
        for (let i = 0; i < repetitions; i++) {
            quizCharacters.push(...groupCharacters);
        }
    });

    shuffleArray(quizCharacters);

    selectionScreen.classList.add('hidden');
    resultsScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');

    displayNextCharacter();
}

// Mostra il prossimo carattere dell'esercizio
function displayNextCharacter() {
    if (currentCharacterIndex < quizCharacters.length) {
        const currentKana = quizCharacters[currentCharacterIndex];
        characterDisplay.textContent = currentKana.kana;
        progressText.textContent = `Sillaba ${currentCharacterIndex + 1} di ${quizCharacters.length}`;
        answerInput.value = '';
        feedback.textContent = '';
        feedback.className = '';
        answerInput.focus();
    } else {
        showResults();
    }
}

// Controlla la risposta dell'utente
function checkAnswer() {
    const userAnswer = answerInput.value.trim().toLowerCase();
    const correctAnswer = quizCharacters[currentCharacterIndex].romaji;

    if (userAnswer === '') return;

    if (userAnswer === correctAnswer) {
        score++;
        feedback.textContent = 'Corretto! ✨';
        feedback.className = 'correct';
    } else {
        feedback.textContent = `Sbagliato... era: ${correctAnswer}`;
        feedback.className = 'incorrect';
        mistakes.push({
            kana: quizCharacters[currentCharacterIndex].kana,
            correct: correctAnswer,
            yourAnswer: userAnswer
        });
    }
    
    // Disabilita input e bottone per evitare risposte multiple
    answerInput.disabled = true;
    checkButton.disabled = true;

    currentCharacterIndex++;
    
    setTimeout(() => {
        // Riabilita
        answerInput.disabled = false;
        checkButton.disabled = false;
        displayNextCharacter();
    }, 1200);
}

// Mostra i risultati finali
function showResults() {
    quizScreen.classList.add('hidden');
    resultsScreen.classList.remove('hidden');

    const scoreText = document.getElementById('score-text');
    scoreText.textContent = `Il tuo punteggio: ${score} su ${quizCharacters.length}!`;

    const mistakesList = document.getElementById('mistakes-list');
    mistakesList.innerHTML = '';

    if (mistakes.length > 0) {
        mistakesList.innerHTML += '<h3>Rivedi questi errori:</h3>';
        const ul = document.createElement('ul');
        // Mostra solo errori unici
        const uniqueMistakes = [...new Map(mistakes.map(item => [item.kana, item])).values()];
        
        uniqueMistakes.forEach(mistake => {
            const li = document.createElement('li');
            li.innerHTML = `<span class="kana-char">${mistake.kana}</span> → <strong>${mistake.correct}</strong>`;
            ul.appendChild(li);
        });
        mistakesList.appendChild(ul);
    } else {
         mistakesList.innerHTML = '<p>Nessun errore! Sei un campione! (b≧▽≦)b</p>';
    }
}

// Event Listeners
startButton.addEventListener('click', startQuiz);
checkButton.addEventListener('click', checkAnswer);
restartButton.addEventListener('click', goBackToSelection);
backToSelectionButton.addEventListener('click', goBackToSelection);

answerInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        // Impedisce di controllare se il bottone è già disabilitato
        if (!checkButton.disabled) {
            checkAnswer();
        }
    }
});