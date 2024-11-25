import Phaser from "phaser";

/**
 *
 */
export default class Player extends Phaser.GameObjects.Rectangle {
  constructor(scene,laserGroup , width = 50, height = 20, color = 0xffffff) {
    const canvas = scene.game.canvas;
    const x = canvas.width / 2;
    const y = canvas.height - height / 2;
    super(scene, x, y, width, height, color);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.body.setCollideWorldBounds(true);
    this.speed = 500;
    this.laserGroup = laserGroup;
  }
  handleKeys(keys) {
    this.keys = keys;
    this.keys.left.on("down", () => this.#handleMove(this));
    this.keys.left.on("up", () => this.#handleMove(this));
    this.keys.right.on("down", () => this.#handleMove(this));
    this.keys.right.on("up", () => this.#handleMove(this));
    this.keys.space.on("down", () => this.#fireLaser());

  }

  #handleMove() {
    const isLeftDown = this.keys.left.isDown;
    const isRightDown = this.keys.right.isDown;
    if (isLeftDown && !isRightDown) {
      this.body.setVelocityX(-this.speed);
    } else if (isRightDown && !isLeftDown) {
      this.body.setVelocityX(this.speed);
    } else {
      this.body.setVelocityX(0);
    }
  }
  #fireLaser() {
    if (this.laserGroup) {
      this.laserGroup.shoot(this.x, this.y - this.height / 2);
    }}
}
