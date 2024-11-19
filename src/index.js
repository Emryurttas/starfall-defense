import Phaser from "phaser";

const config = {
  type: Phaser.AUTO,
  scale: {
    mode: Phaser.Scale.FIT,
    width: 800,
    height: 600,
  },
  scene: {
    create() {
      this.add.circle(200, 200, 25, 0xff0000);
      this.add.circle(600, 200, 25, 0x0000ff);

      this.add.text(400, 50, "A first scene").setOrigin(0.5, 0.5);

      this.add.star(400, 300, 5, 30, 60, 0xffff00);
      this.add.rectangle(400, 550, 200, 50, 0x00ff00).setOrigin(0.5);
    },
  },
};

/* eslint-disable-next-line no-new
 */
new Phaser.Game(config);
