export const PlayerStates: Record<string, string> = {
  idle: "idle",
  switching: "switching",
  jumping: "jumping",
  invencible: "invencible",
};
type TPlayerState = keyof typeof PlayerStates;
export class Player extends Phaser.GameObjects.Container {
  static current: Player;
  sprite: Phaser.GameObjects.Sprite;

  state: TPlayerState = PlayerStates.idle;
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y);
    Player.current = this;
    this.sprite = scene.add.sprite(0, 0, "player", 4).setOrigin(0.5);
    const desireWidth = 128;
    this.sprite.setScale(desireWidth / this.sprite.width);
    this.add(this.sprite);

    this.sprite.play("player-run");
    scene.add.existing(this);
  }
  isIdle() {
    return this.state === PlayerStates.idle;
  }
  setIdleState() {
    this.state = PlayerStates.idle;
  }
  setJumpingState() {
    this.state = PlayerStates.jumping;
  }
  setSwitchingState() {
    this.state = PlayerStates.switching;
  }
  canLoseLife() {
    return (
      [PlayerStates.invencible, PlayerStates.jumping].includes(this.state) ===
      false
    );
  }
  canGrabItem() {
    return [PlayerStates.jumping].includes(this.state) === false;
  }
  setInvincible() {
    if (this.state === PlayerStates.invencible) return;
    this.state = PlayerStates.invencible;

    this.scene.tweens.add({
      targets: this.sprite,
      alpha: 0.3,
      yoyo: true,
      repeat: 3,
      duration: 100,
      onComplete: () => {
        this.setIdleState();
      },
    });
  }
}
