document.getElementById("addHabit").addEventListener("click", function() {
    const habitInput = document.getElementById("habitInput");
    const habitList = document.getElementById("habitList");

    if (habitInput.value) {
        const li = document.createElement("li");
        li.textContent = habitInput.value;
        habitList.appendChild(li);
        habitInput.value = '';

        saveHabits();
    }
});

function saveHabits() {
    const habits = [];
    const habitList = document.getElementById("habitList");
    
    for (let li of habitList.children) {
        habits.push(li.textContent);
    }
    
    localStorage.setItem('habits', JSON.stringify(habits));
}

function loadHabits() {
    let habits;
    try {
        const stored = localStorage.getItem('habits');
        habits = stored === null ? [] : JSON.parse(stored);
        if (!Array.isArray(habits) || habits.some(habit => typeof habit !== 'string')) {
            throw new Error('Invalid habits');
        }
    } catch (error) {
        document.getElementById('addHabit').disabled = true;
        document.getElementById('habitList').textContent =
            'Could not load habits. Stored data was left unchanged.';
        return;
    }
    const habitList = document.getElementById("habitList");

    habits.forEach(habit => {
        const li = document.createElement("li");
        li.textContent = habit;
        habitList.appendChild(li);
    });
}

loadHabits();
