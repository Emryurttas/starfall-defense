import Phaser from "phaser";

export default class Enemy extends Phaser.GameObjects.Arc {
    constructor(scene, x, y, radius = 20, color = 0xff0000) {
        super(scene, x, y, radius, 0, 360, false, color);

        scene.add.existing(this);
        scene.physics.add.existing(this);
        this.body.setAllowGravity(false);
    }
}