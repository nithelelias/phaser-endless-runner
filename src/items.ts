export const ItemType: Record<string, string> = {
  coin: "coin",
  gem: "gem",
  obstacle: "obstacle",
};
export class Item extends Phaser.GameObjects.Container {
  sprite: Phaser.GameObjects.Rectangle;
  type: string = ItemType.Coin;
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y);
    scene.add.existing(this);
    this.sprite = scene.add.rectangle(0, 0, 32, 32, 0x0000ff).setOrigin(0.5);
    this.add(this.sprite);
  }
  setType(type: keyof typeof ItemType) {
    this.type = ItemType[type];
    if (this.type === ItemType.coin) {
      this.sprite.setFillStyle(0xffff00);
    }
    if (this.type === ItemType.gem) {
      this.sprite.setFillStyle(0xff00ff);
    }
    if (this.type === ItemType.obstacle) {
      this.sprite.setFillStyle(0xff0000);
    }
  }
  release() {
    this.setActive(false);
    this.setVisible(false);
  }
}

export default class ItemPool {
  private pool: Phaser.GameObjects.Group;
  static current: ItemPool;

  constructor(scene: Phaser.Scene, max = 20) {
    ItemPool.current = this;
    this.pool = scene.add.group({
      classType: Item,
      maxSize: max,
      runChildUpdate: false,
    });

    // Pre-crear los items
    this.pool.createMultiple({
      key: "x",
      quantity: max,
      active: false,
      visible: false,
    });
  }
  getActiveItems(): Item[] {
    return this.pool.getChildren().filter((item) => item.active) as Item[];
  }
  spawn(x: number, y: number, itemType: keyof typeof ItemType): Item | null {
    const item = this.pool.getFirstDead(false) as Item | null;

    if (!item) return null;

    item.setActive(true);
    item.setVisible(true);
    item.setPosition(x, y);
    item.setType(itemType);
    return item;
  }

  release(item: Item) {
    item.release();
  }
}
