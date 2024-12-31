import Phaser from 'phaser';
import Enemy from './Enemy';

export default class EnemyGroup extends Phaser.GameObjects.Group {
    constructor(scene, maxSize = 60, enemySize = 20) {
        super(scene, { classType: Enemy, maxSize, runChildUpdate: true });
        this.scene = scene;
        this.enemySize = enemySize;
    }

    start() {
        const timerEvent = new Phaser.Time.TimerEvent({
            delay: 2000,
            callback: this.spawnEnemies,
            callbackScope: this,
            loop: true
        });
        this.scene.time.addEvent(timerEvent);
    }

    spawnEnemies() {
        const enemyCount = Phaser.Math.Between(2, 6);

        for (let i = 0; i < enemyCount; i++) {
            const x = Phaser.Math.Between(50, this.scene.game.canvas.width - 50);
            const y = -this.enemySize;
            const radius = Phaser.Math.Between(15, 30);
            const color = Phaser.Display.Color.RandomRGB().color;

            const newEnemy = new Enemy(this.scene, x, y, radius, color);
            this.add(newEnemy);

            this.scene.tweens.add({
                targets: newEnemy,
                y: this.scene.game.canvas.height + 1.25 * radius,
                duration: 1000,
                ease: 'Quadratic.InOut',
                onUpdate: (tween, target, key, current, previous) => {
                    const deltaY = current - previous;
                    newEnemy.y += deltaY;
                },
                onComplete: () => {
                    newEnemy.setActive(false);
                    newEnemy.setVisible(false);
                }
            });
        }
    }
}
