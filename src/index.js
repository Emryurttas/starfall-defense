import Phaser from "phaser";

const config = {
  type: Phaser.AUTO,
  physics: { default: "arcade" },
  scale: {
    mode: Phaser.Scale.FIT,
    width: 800,
    height: 600,
  },
  scene: {
    create() {
      const camera = this.cameras.main;

      const keys = this.input.keyboard.addKeys({
        left: Phaser.Input.Keyboard.KeyCodes.LEFT,
        right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
        space: Phaser.Input.Keyboard.KeyCodes.SPACE,
      });

      const rect = this.add
        .rectangle(400, 550, 200, 50, 0x00ff00)
        .setOrigin(0.5);

      this.physics.add.existing(rect);
      rect.body.setCollideWorldBounds(true);

      this.input.keyboard.on("keydown-LEFT", function () {
        rect.body.setVelocityX(-500);
      });
      this.input.keyboard.on("keydown-RIGHT", function () {
        rect.body.setVelocityX(500);
      });

      this.input.keyboard.on("keyup-LEFT", function () {
        if (!keys.right.isDown) rect.body.setVelocityX(0);
      });
      this.input.keyboard.on("keyup-RIGHT", function () {
        if (!keys.left.isDown) rect.body.setVelocityX(0);
      });

      this.input.keyboard.on("keydown-SPACE", function () {
        camera.flash(250);
      });

      this.add.circle(200, 200, 25, 0xff0000);
      this.add.circle(600, 200, 25, 0x0000ff);
      this.add.text(400, 50, "A first scene").setOrigin(0.5, 0.5);
      this.add.star(400, 300, 5, 30, 60, 0xffff00);
    },
  },
};

/* eslint-disable-next-line no-new
 */
new Phaser.Game(config);
