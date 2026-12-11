# 💡 Thinking Area — Riddle Quiz

A browser-based riddle quiz built with JavaScript, **p5.js**, and **Firebase Realtime Database**. Players enter their name and answer option to test their riddle-solving skills and view results.

🔗 **[View the Live Demo](https://anushreya-satish.github.io/My-Quiz-Game/)**

## 🎮 Gameplay & Flow
* **Riddle & Options (`Question`):** Displays the riddle prompt and choices (`1: Luxury`, `2: Brain`, `3: Nothing`, `4: Kindness`).
* **Submit Answer:** Type your name and option number, then click **Submit** to store your response (`name`, `answer`) and update `contestantCount`.
* **Results View (`Quiz.play()`):** Hides the question form and shows quiz results once active (`gameState === 1`).

## 💡 What I Practiced
* Creating and managing DOM elements (`createInput`, `createButton`, `createElement`) in p5.js.
* Coordinating game flow across `Quiz` and `Question` classes (`gameState`, `contestantCount`, `allContestants`).
* Connecting p5.js apps to Firebase Realtime Database.
