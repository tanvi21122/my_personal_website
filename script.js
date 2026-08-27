const questions = [
  { kicker: 'The social temperature', title: 'How many people are you with?', answers: [['1', 'Just me'], ['2', 'Two of us'], ['👥', 'A small group'], ['🎉', 'A whole crew']] },
  { kicker: 'Your time window', title: 'How much time do you have?', answers: [['⚡', 'Under 30 min'], ['🕰️', '1–2 hours'], ['☀️', 'A whole afternoon'], ['🌙', 'All day energy']] },
  { kicker: 'Pick your scene', title: 'Are you indoors or outdoors?', answers: [['🏠', 'Indoors'], ['🌿', 'Outdoors'], ['🔀', 'Either is fine']] },
  { kicker: 'Keep it real', title: 'What is your budget?', answers: [['🪙', 'Free'], ['💳', 'A little spend'], ['💰', 'Treat yourself']] },
  { kicker: 'Choose a feeling', title: 'What kind of energy sounds good?', answers: [['🫧', 'Relaxing'], ['🏃', 'Active'], ['🎨', 'Creative'], ['😄', 'Just fun']] },
  { kicker: 'Set the mood', title: 'What time of day is it?', answers: [['🌅', 'Morning'], ['☀️', 'Afternoon'], ['🌆', 'Evening'], ['🌙', 'Late night']] }
];

const activities = [
  { title: 'Make a snack board', icon: '🍓', text: 'Turn whatever is in the kitchen into a tiny, delicious tasting menu.', tags: ['1', '2', 'indoors', 'free', 'creative', 'relaxing', 'fun', 'afternoon', 'evening'] },
  { title: 'Take a new-route walk', icon: '🌿', text: 'Pick a street you have never taken and see what you discover.', tags: ['1', '2', 'group', 'crew', 'outdoors', 'free', 'active', 'morning', 'afternoon', 'evening'] },
  { title: 'Movie roulette', icon: '🎬', text: 'Everyone chooses a number. Watch the first film that matches it.', tags: ['2', 'group', 'crew', 'indoors', 'free', 'spend', 'relaxing', 'fun', 'evening', 'late'] },
  { title: 'Café crawl', icon: '☕', text: 'Try a new café and order the thing you would usually scroll past.', tags: ['2', 'group', 'crew', 'outdoors', 'spend', 'fun', 'morning', 'afternoon'] },
  { title: 'Make something messy', icon: '🎨', text: 'Draw, collage, bake, or build. The only rule is no perfect results.', tags: ['1', '2', 'group', 'crew', 'indoors', 'free', 'spend', 'creative', 'afternoon', 'evening'] },
  { title: 'Game night, now', icon: '🎲', text: 'Grab a card game, invent a challenge, and let the winner pick dessert.', tags: ['2', 'group', 'crew', 'indoors', 'free', 'spend', 'fun', 'evening', 'late'] },
  { title: 'Pocket adventure', icon: '🗺️', text: 'Choose a nearby place at random and go explore it for an hour.', tags: ['1', '2', 'group', 'crew', 'outdoors', 'spend', 'active', 'fun', 'afternoon', 'evening'] },
  { title: 'Stretch & reset', icon: '🧘', text: 'Put on three songs, stretch slowly, and let your brain catch up.', tags: ['1', 'indoors', 'free', 'relaxing', 'active', 'morning', 'late'] }
];

const state = { step: 0, answers: [] };
const questionCard = document.querySelector('#question-card');
const answerGrid = document.querySelector('#answer-grid');
const results = document.querySelector('#results');

function renderQuestion() {
  const question = questions[state.step];
  document.querySelector('#question-kicker').textContent = question.kicker;
  document.querySelector('#question-number').textContent = String(state.step + 1).padStart(2, '0');
  document.querySelector('#question-title').textContent = question.title;
  document.querySelector('#progress-label').textContent = `Question ${state.step + 1} of ${questions.length}`;
  document.querySelector('#progress-bar').style.width = `${((state.step + 1) / questions.length) * 100}%`;
  answerGrid.innerHTML = question.answers.map(([icon, label]) => `<button class="answer-button" type="button" data-answer="${label}"><span class="answer-icon" aria-hidden="true">${icon}</span>${label}</button>`).join('');
  answerGrid.querySelectorAll('.answer-button').forEach((button) => button.addEventListener('click', () => chooseAnswer(button.dataset.answer)));
}

function chooseAnswer(answer) {
  state.answers[state.step] = answer.toLowerCase();
  if (state.step < questions.length - 1) { state.step += 1; renderQuestion(); return; }
  showResults();
}

function showResults() {
  const matches = activities.map((activity) => ({ activity, score: activity.tags.filter((tag) => state.answers.some((answer) => answer.includes(tag) || tag.includes(answer))).length })).sort((a, b) => b.score - a.score).slice(0, 4);
  document.querySelector('#result-summary').textContent = `A few ideas for ${state.answers[0]} ${state.answers[4]} energy, with ${state.answers[1]} on the clock.`;
  document.querySelector('#suggestion-grid').innerHTML = matches.map(({ activity }) => `<article class="suggestion"><span class="suggestion-icon" aria-hidden="true">${activity.icon}</span><h3>${activity.title}</h3><p>${activity.text}</p></article>`).join('');
  questionCard.hidden = true;
  document.querySelector('.intro-copy').hidden = true;
  results.hidden = false;
  results.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.querySelector('#try-again').addEventListener('click', () => {
  state.step = 0;
  state.answers = [];
  results.hidden = true;
  questionCard.hidden = false;
  document.querySelector('.intro-copy').hidden = false;
  renderQuestion();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

renderQuestion();
