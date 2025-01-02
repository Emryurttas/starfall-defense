import Phaser from "phaser";
import Player from "../object/Player";
import LaserGroup from "../object/LaserGroup.js";
import EnemyGroup from "../object/EnemyGroup.js";

export default class Play extends Phaser.Scene {
  constructor() {
    super({ key: "Play" });
  }
  create() {
    this.laserGroup = new LaserGroup(this, 5);
    this.player = new Player(this, this.laserGroup);
    this.enemyGroup = new EnemyGroup(this, 60, 20);

    this.score = 0;
    this.lives = 3;

    this.scoreText = this.add.text(16, 16, 'Score: 0', {
      fontSize: '32px',
      fill: '#FFF'
    }).setDepth(1);

    const keys = this.input.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.LEFT,
      right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
      space: Phaser.Input.Keyboard.KeyCodes.SPACE,
    });
    this.player.handleKeys(keys);

    this.enemyGroup.start();

    this.physics.add.overlap(
        this.laserGroup,
        this.enemyGroup,
        this.#handleLaserEnemyCollision,
        null,
        this
    );

    this.events.on('bottomReached', this.#handleEnemyBottomReached, this);
  }

  update(time, delta) {
    this.enemyGroup.getChildren().forEach(enemy => {
      if (enemy.active) {
        enemy.y += delta * 0.1;

        if (enemy.body.y >= this.cameras.main.height - 50) {
          this.events.emit('bottomReached');
          enemy.setActive(false);
        }
      }
    });
  }

  #handleLaserEnemyCollision(laser, enemy) {
    if (laser.active && enemy.active) {
      laser.setPosition(laser.x, this.game.config.height + 100);
      laser.setActive(false);
      laser.setVisible(false);

      enemy.setPosition(enemy.x, -100);
      enemy.setActive(false);
      enemy.setVisible(false);

      this.score += 10;
      this.scoreText.setText('Score: ' + this.score);
    }
  }

  #handleEnemyBottomReached()
  {
    if (this.lives > 0)
    {
      this.lives -= 1;
    }

    if (this.lives <= 0)
    {
      this.lives = 0;
      this.gameOver();
    }
  }

  gameOver() {
    this.add.text(this.cameras.main.centerX, this.cameras.main.centerY, 'Game Over', {
      fontSize: '64px',
      fill: '#FF0000'
    }).setOrigin(0.5, 0.5);
    this.scene.pause();
  }
}
