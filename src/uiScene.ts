import DatosController from "./datos";

export default class UiScene extends Phaser.Scene {
  constructor() {
    super("ui");
  }
  create() {
    this.createScoreText();
    this.createLifesText();
  }
  createScoreText() {
    const scoreText = this.add.text(16, 16, "Score: 0", {
      fontSize: "32px",
      color: "#ffffff",
    });
    const onTick = () => {
      scoreText.setText("Score: " + DatosController.getPoints());
    };
    this.events.on("update", onTick);
  }
  createLifesText() {
    const lifesText = this.add.text(16, 56, "Lifes: 3", {
      fontSize: "32px",
      color: "#ffffff",
    });
    const onTick = () => {
      lifesText.setText("Lifes: " + DatosController.getLifes());
    };
    this.events.on("update", onTick);
  }
}
