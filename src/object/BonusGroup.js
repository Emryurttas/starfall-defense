import Phaser from "phaser";

export default class BonusGroup extends Phaser.GameObjects.Group {
    constructor(scene) {
        super(scene);
        this.scene = scene;
        this.isActive = true;
    }

    start() {
        if (this.isActive) {
            this.#setTimeout();
        }
    }

    stop() {
        this.isActive = false;
    }

    #setTimeout() {
        if (!this.isActive) return;

        const delay = Phaser.Math.Between(1000, 4000);
        setTimeout(() => {
            this.createBonus();
            this.#setTimeout();
        }, delay);
    }

    createBonus() {
        if (!this.isActive) return;

        const x = Phaser.Math.Between(50, this.scene.cameras.main.width - 50);
        const y = 0;

        const bonus = this.scene.add.star(x, y, 5, 30, 60, 0xffff00);

        this.scene.physics.world.enable(bonus);
        bonus.body.setVelocityY(500);
        bonus.setDepth(1);

        this.add(bonus);

        bonus.preUpdate = () => {
            if (bonus.y > this.scene.cameras.main.height) {
                bonus.setActive(false).setVisible(false);
                this.scene.events.emit('bonusMissed', bonus);
            }
        };

        bonus.on('collide', () => {
            bonus.setActive(false).setVisible(false);
            this.scene.events.emit('bonusCollected', bonus);
        });
    }
}
