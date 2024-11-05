import Phaser from "phaser";

const config = {
  type: Phaser.AUTO,
  scale: {
    mode: Phaser.Scale.ScaleModes.FIT,
    width: 800,
    height: 600,
  },
  scene: {},
};

/* eslint-disable no new*/
new Phaser.Game(config);
