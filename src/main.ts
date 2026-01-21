import Phaser from "phaser";
import "./style.css";
import MainScene from "./mainScene";
import { isMobile } from "./utils";
import { minHeight, minWidth, scaleFactor } from "./values";
import UiScene from "./uiScene";

const config = {
  type: Phaser.WEBGL,
  parent: document.getElementById("app"),
  ...getDimensions(),
  scale: {
    mode: Phaser.Scale.FIT,
  },

  scene: [MainScene, UiScene],
};
const game = new Phaser.Game(config);

function getDimensions() {
  if (isMobile()) {
    return {
      width: window.innerWidth * scaleFactor,
      height: window.innerHeight * scaleFactor,
    };
  }
  return { width: minWidth * scaleFactor, height: minHeight * scaleFactor };
}
