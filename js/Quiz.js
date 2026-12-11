class Quiz {
  constructor() {}

  getState() {
    var gameStateRef = database.ref("gameState");
    gameStateRef.on("value", function (data) {
      gameState = data.val();
    });
  }

  update(state) {
    if (typeof database !== "undefined" && database) {
      database.ref("/").update({
        gameState: state,
      });
    }
  }

  async start() {
    if (gameState === 0) {
      if (typeof Contestant !== "undefined") {
        contestant = new Contestant();
      }
      if (typeof database !== "undefined" && database && contestant) {
        var contestantCountRef = await database
          .ref("contestantCount")
          .once("value");
        if (contestantCountRef.exists()) {
          contestantCount = contestantCountRef.val();
          contestant.getCount();
        }
      }
      question = new Question();
      question.display();
    }
  }

  play() {
    if (question) {
      question.hide();
      if (question.question) question.question.hide();
      if (question.option1) question.option1.hide();
      if (question.option2) question.option2.hide();
      if (question.option3) question.option3.hide();
      if (question.option4) question.option4.hide();
    }

    background("orange");

    fill("black");
    textSize(24);
    text("Let's see the results", 250, 50);

    if (
      typeof Contestant !== "undefined" &&
      typeof Contestant.getContestantInfo === "function" &&
      typeof database !== "undefined" &&
      database
    ) {
      Contestant.getContestantInfo();
    }

    if (allContestants !== undefined) {
      fill("turquoise");
      textSize(14);
      text(
        "*Correct answers are highlighted in green & wrong answers in red*",
        150,
        90
      );

      var display_position = 130;
      for (var plr in allContestants) {
        var correctAns = "3";
        if (correctAns === allContestants[plr].answer) {
          fill("green");
        } else {
          fill("red");
        }
        display_position += 30;
        textSize(18);
        text(
          allContestants[plr].name + ": " + allContestants[plr].answer,
          200,
          display_position
        );
      }
    }
  }
}
