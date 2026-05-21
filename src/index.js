import Phaser from "phaser";
import config from "./config";
import Play from "./scene/Play";

const game = new Phaser.Game(config);

game.scene.add("Play", Play);
game.scene.start("Play");
