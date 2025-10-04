const form = document.getElementById('habit-form');
const habitInput = document.getElementById('habit-name');
const habitList = document.getElementById('habit-list');
const xpFill = document.getElementById('xp-fill');
const xpText = document.getElementById('xp-text');

let habits = JSON.parse(localStorage.getItem('habits')) || [];

function saveHabits() {
  localStorage.setItem('habits', JSON.stringify(habits));
}

function renderHabits() {
  habitList.innerHTML = '';
  habits.forEach((habit, index) => {
    const li = document.createElement('li');
    li.className = habit.completed ? 'completed' : '';

    const span = document.createElement('span');
    span.textContent = habit.name;

    span.addEventListener('click', () => toggleComplete(index));

    const delBtn = document.createElement('button');
    delBtn.textContent = '🗑️';
    delBtn.addEventListener('click', () => deleteHabit(index));

    li.appendChild(span);
    li.appendChild(delBtn);
    habitList.appendChild(li);
  });
  updateXP();
}

function updateXP() {
  const completed = habits.filter(h => h.completed).length;
  const total = habits.length;
  const xp = total ? Math.round((completed / total) * 100) : 0;
  xpFill.style.width = `${xp}%`;
  xpText.textContent = `${xp} XP`;
}

function addHabit(name) {
  habits.push({ name, completed: false });
  saveHabits();
  renderHabits();
}

function deleteHabit(index) {
  habits.splice(index, 1);
  saveHabits();
  renderHabits();
}

function toggleComplete(index) {
  habits[index].completed = !habits[index].completed;
  saveHabits();
  renderHabits();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = habitInput.value.trim();
  if (name) {
    addHabit(name);
    habitInput.value = '';
  }
});

renderHabits();