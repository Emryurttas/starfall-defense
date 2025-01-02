import Phaser from "phaser";

export default class Bonus extends Phaser.GameObjects.Star {
    constructor(scene, x, y) {
        super(scene, x, y, 5, 20, 40, 0xffff00);
        this.scene = scene;

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.body.setVelocityY(0);
        this.setActive(false);
        this.setVisible(false);
    }

    preUpdate() {
        if (this.y > this.scene.cameras.main.height) {
            this.setActive(false);
            this.setVisible(false);
            this.scene.events.emit("bonusMissed", this);
        }
    }
}
