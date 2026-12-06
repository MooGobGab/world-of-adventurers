
import Phaser from 'phaser';

class WorldScene extends Phaser.Scene {
  constructor() {
    super('WorldScene');
  }

  create() {
    this.add.text(400, 180, 'WORLD OF ADVENTURERS', {
      fontSize: '28px',
      color: '#f5c76b',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.add.text(400, 240, 'Adventure begins here!', {
      fontSize: '18px',
      color: '#ffffff'
    }).setOrigin(0.5);
  }
}

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 450,
  backgroundColor: '#17202b',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  scene: [WorldScene]
};

new Phaser.Game(config);
