import Phaser from "phaser";

export default class Laser extends Phaser.GameObjects.Ellipse {
    constructor(scene, x, y, width = 10, height = 20, color = 0xff0000) {
        super(scene, x, y, width, height, color);
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.body.setCollideWorldBounds(true);
        this.body.onWorldBounds = true;
        this.body.setAllowGravity(false);
        this.setActive(false);
        this.setVisible(false);
    }

    reset(x, y) {
        this.setPosition(x, y);
        this.setActive(true);
        this.setVisible(true);
        this.body.setVelocityY(- 500);
    }

    preUpdate() {
        if (this.y < 0) {
            this.setActive(false);
            this.setVisible(false);
            this.body.setVelocityY(0);
        }
    }
}
