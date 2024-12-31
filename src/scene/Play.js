import Phaser from "phaser";
import Player from "../object/Player";
import LaserGroup from "../object/LaserGroup.js";
import EnemyGroup from "../object/EnemyGroup.js";
/**
 *
 */
export default class Play extends Phaser.Scene {
  constructor() {
    super({ key: "Play" });
  }
  create() {
    this.laserGroup = new LaserGroup(this, 5);
    this.player = new Player(this, this.laserGroup);
    const keys = this.input.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.LEFT,
      right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
      space: Phaser.Input.Keyboard.KeyCodes.SPACE,
    });
    this.player.handleKeys(keys);
    this.add.circle(200, 200, 25, 0xff0000);
    this.add.circle(600, 200, 25, 0x0000ff);
    this.add
        .text(400, 50, "Play Scene", { color: "#ffffff" })
        .setOrigin(0.5, 0.5);
    this.add.star(400, 300, 5, 30, 60, 0xffff00);

    this.enemyGroup = new EnemyGroup(this, 60, 20);
    this.enemyGroup.start();

    this.physics.add.overlap(
        this.laserGroup,
        this.enemyGroup,
        this.#handleLaserEnemyCollision,
        null,
        this
    );
  }
  #handleLaserEnemyCollision(laser, enemy) {

    if (laser.active) {
      laser.setPosition(laser.x, this.game.config.height + 100);
      laser.setActive(false);
      laser.setVisible(false);
    }

    if (enemy.active) {
      enemy.setPosition(enemy.x, -100);
      enemy.setActive(false);
      enemy.setVisible(false);
    }
  }
}
