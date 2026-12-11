class Contestant {
  constructor() {
    this.index = null;
    this.answer = 0;
    this.name = null;
  }

  getCount() {
    if (typeof database !== "undefined" && database) {
      var contestantCountRef = database.ref("contestantCount");
      contestantCountRef.on("value", (data) => {
        contestantCount = data.val();
      });
    }
  }

  updateCount(count) {
    if (typeof database !== "undefined" && database) {
      database.ref("/").update({
        contestantCount: count,
      });
    }
  }

  update() {
    if (
      typeof database !== "undefined" &&
      database &&
      this.index !== null
    ) {
      var contestantIndex = "contestants/contestant" + this.index;
      database.ref(contestantIndex).set({
        name: this.name,
        answer: this.answer,
      });
    }
  }

  static getContestantInfo() {
    if (typeof database !== "undefined" && database) {
      var contestantInfoRef = database.ref("contestants");
      contestantInfoRef.on("value", (data) => {
        allContestants = data.val();
      });
    }
  }

  static getPlayerInfo() {
    Contestant.getContestantInfo();
  }
}
