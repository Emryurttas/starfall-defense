import Phaser from "phaser";
import Player from "../object/Player";
/**
 *
 */
export default class Play extends Phaser.Scene {
  constructor() {
    super({ key: "Play" });
  }
  create() {
    this.player = new Player(this);
    const keys = this.input.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.LEFT,
      right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
    });
    this.player.handleKeys(keys);
    this.add.circle(200, 200, 25, 0xff0000);
    this.add.circle(600, 200, 25, 0x0000ff);
    this.add
      .text(400, 50, "Play Scene", { color: "#ffffff" })
      .setOrigin(0.5, 0.5);
    this.add.star(400, 300, 5, 30, 60, 0xffff00);
  }
}
