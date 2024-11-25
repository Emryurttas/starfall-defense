import Phaser from "phaser";
import Laser from "./Laser";

export default class LaserGroup extends Phaser.Physics.Arcade.Group {
    constructor(scene, maxSize = 5) {
        super(scene.physics.world, scene);

        this.scene = scene;

        for (let i = 0; i < maxSize; i++) {
            const laser = new Laser(scene, -50, -50);
            this.add(laser);
        }
    }

    shoot(x, y) {
        const laser = this.getFirstDead(false);
        if (laser) {
            laser.reset(x, y);
        }
    }
}
