import DatosController from "./datos";
import ItemPool, { Item, ItemType } from "./items";
import PaintRoad from "./paintRoad";
import { Player } from "./player";
import Road from "./road";
import { isMobile } from "./utils";
import { minWidth } from "./values";

export default class MainScene extends Phaser.Scene {
  working_width: number = 0;
  working_height: number = 0;

  constructor() {
    super("main");
  }
  preload() {
    this.load.spritesheet("player", "./resources/sonic.png", {
      frameWidth: 36,
      frameHeight: 48,
    });
  }
  create() {
    this.textures.get("player").setFilter(Phaser.Textures.FilterMode.NEAREST);
    this.scene.run("ui");
    this.calcBoundBox();
    /*  this.drawBoundBox(); */
    this.initTracks();
    this.renderTrack();
    this.initItems();
    const player = this.createPlayer();
    this.itemsPlayerBehavior(player);
  }
  calcBoundBox() {
    this.working_width = isMobile() ? this.scale.width : minWidth;
    this.working_height = this.scale.height;
    ///
  }
  initItems() {
    const road = Road.current;
    const itemPool = new ItemPool(this);
    const spawn = (col: number = 0) => {
      const path = [
        road.tracks[0][col],
        road.tracks[1][col],
        road.tracks[2][col],
      ];
      const type = Phaser.Utils.Array.GetRandom(Object.values(ItemType));
      const item = itemPool.spawn(path[0].x, path[0].y - 10, type);
      if (item) this.defineItemBehavior(item, path);
    };
    const spawnRow = () => {
      const positions = [0, 1, 2, -1, -1, -1, -1, -1];
      const colsToUse = Phaser.Utils.Array.Shuffle(positions).slice(0, 3);

      colsToUse.forEach((col) => {
        if (col >= 0) spawn(col);
      });
    };
    this.time.addEvent({
      delay: 500,
      callback: spawnRow,
      repeat: -1,
    });
  }
  defineItemBehavior(item: Item, path: { x: number; y: number }[]) {
    item.setScale(0.4);
    const moveDuration = 1200;
    const curve = new Phaser.Curves.QuadraticBezier(
      new Phaser.Math.Vector2(path[0].x, path[0].y),
      new Phaser.Math.Vector2(path[1].x, path[1].y),
      new Phaser.Math.Vector2(path[2].x, path[2].y),
    );
    this.tweens.chain({
      targets: item,
      tweens: [
        {
          scale: 1,
          duration: moveDuration * 0.3,
          ease: "sine.inOut",
        },
        { scale: 1.4, duration: moveDuration * 0.5, ease: "sine.inOut" },
      ],
    });
    this.tweens.addCounter({
      from: 0,
      to: 1,
      duration: moveDuration,
      ease: "Linear",
      onUpdate: (tween) => {
        if (!item.active) {
          tween.stop();
          return;
        }
        const t = Number(tween.getValue());
        const point = curve.getPoint(t);
        item.x = point.x;
        item.y = point.y;
      },
      onComplete: () => {
        item.release();
      },
    });
  }
  initTracks() {
    new Road(
      this,
      this.scale.width / 2,
      this.scale.height / 2,
      this.working_width,
      this.scale.height / 4,
      this.scale.height,
    );
  }
  drawBoundBox() {
    const center = {
      x: this.scale.width / 2,
      y: this.scale.height / 2,
    };
    this.add
      .rectangle(
        center.x,
        center.y,
        this.working_width,
        this.working_height,
        0xffffff,
        0.1,
      )
      .setStrokeStyle(4, 0xff0000);
  }
  renderTrack() {
    const startY = this.scale.height / 4;
    const sky = this.add
      .rectangle(0, 0, this.scale.width, startY, 0x4682b4)
      .setOrigin(0);
    const green = this.add
      .rectangle(
        0,
        startY,
        this.scale.width,
        this.scale.height - startY,
        0x3cb371,
      )
      .setOrigin(0);
    const paintRoad = new PaintRoad(this, Road.current);
    const onTick = () => {
      paintRoad.paint();
    };
    this.events.on("update", onTick);
  }
  createPointersOfTrails() {
    const tracks = Road.current.tracks;
    const firstRow = tracks[0].map((point) => {
      return this.add.circle(point.x, point.y, 10, 0x00ff00).setOrigin(0.5);
    });
    const centerRow = tracks[1].map((point) => {
      return this.add.circle(point.x, point.y, 10, 0xffff00);
    });
    const bottomRow = tracks[2].map((point) => {
      return this.add.circle(point.x, point.y, 10, 0xff0000);
    });
    const onTick = () => {
      tracks[0].forEach((point, idx) => {
        firstRow[idx].setPosition(point.x, point.y);
      });
      tracks[1].forEach((point, idx) => {
        centerRow[idx].setPosition(point.x, point.y);
      });
      tracks[2].forEach((point, idx) => {
        bottomRow[idx].setPosition(point.x, point.y);
      });
    };
    this.events.on("update", onTick);
  }
  createInputListeners() {
    const touch = true;
    const holder = {
      velx: 0,
      vely: 0,
      listenKeyBoard: () => {
        return { x: 0, y: 0 };
      },
      listenTouch: () => {
        return { x: 0, y: 0 };
      },
    };
    if (this.input.keyboard) {
      const keyboard = this.input.keyboard;
      const keyboardCursor = keyboard.createCursorKeys();
      holder.listenKeyBoard = () => {
        let velX = 0;
        let velY = 0;
        if (keyboardCursor.left.isDown) {
          velX = -1;
        } else if (keyboardCursor.right.isDown) {
          velX = +1;
        }
        if (keyboardCursor.up.isDown) {
          velY = -1;
        }
        return { x: velX, y: velY };
      };
    }
    if (touch) {
      /// LISTEN MOUSE
      const gesture = { active: false, startX: 0, startY: 0, velx: 0, vely: 0 };
      const thresholdX = 52;
      const thresholdY = 52;
      const onPointerDown = (pointer: Phaser.Input.Pointer) => {
        gesture.active = true;
        gesture.startX = pointer.x;
        gesture.startY = pointer.y;
      };
      const onPointerUp = () => {
        gesture.active = false;
        gesture.startX = 0;
        gesture.startY = 0;
        gesture.velx = 0;
        gesture.vely = 0;
      };
      const onPointerMove = (pointer: Phaser.Input.Pointer) => {
        if (!gesture.active) return;
        const difx = pointer.x - gesture.startX;
        const dify = pointer.y - gesture.startY;
        let dx = 0;
        let dy = 0;
        if (Math.abs(difx) > thresholdX) {
          dx = Phaser.Math.Clamp(pointer.x - gesture.startX, -1, 1);
        }
        if (Math.abs(dify) > thresholdY) {
          dy = Phaser.Math.Clamp(pointer.y - gesture.startY, -1, 1);
        }
        gesture.velx = dx;
        gesture.vely = dy;
      };
      this.input.on("pointerdown", onPointerDown);
      this.input.on("pointerup", onPointerUp);
      this.input.on("pointermove", onPointerMove);

      holder.listenTouch = () => ({ x: gesture.velx, y: gesture.vely });
    }
    const onTick = () => {
      const velKeyBoard = holder.listenKeyBoard();
      const velTouch = holder.listenTouch();

      holder.velx = velTouch.x || velKeyBoard.x;
      holder.vely = velTouch.y || velKeyBoard.y;
    };
    this.events.on("update", onTick);
    return holder;
  }
  createPlayer() {
    const center = {
      x: this.scale.width / 2,
      y: this.scale.height - 300,
    };

    this.anims.create({
      key: "player-run",
      frames: this.anims.generateFrameNumbers("player", { start: 4, end: 7 }),
      frameRate: 12,
      repeat: -1,
    });
    this.anims.create({
      key: "player-turn-right",
      frames: this.anims.generateFrameNumbers("player", { start: 0, end: 3 }),
      frameRate: 12,
      repeat: -1,
    });
    this.anims.create({
      key: "player-turn-left",
      frames: this.anims.generateFrameNumbers("player", { start: 8, end: 12 }),
      frameRate: 12,
      repeat: -1,
    });

    const player = new Player(this, center.x, center.y);

    this.createPlayerMoveBehavior(player);
    return player;
  }
  createPlayerMoveBehavior(player: Player) {
    const tracks = Road.current.tracks;
    const positionX = [tracks[2][0].x, tracks[2][1].x, tracks[2][2].x];
    const playerVelocity = this.createInputListeners();
    let trackIndex = 1;

    const switchTrack = (dirX: number) => {
      if (!player.isIdle()) return;
      const newIndex = Phaser.Math.Clamp(trackIndex + dirX, 0, 2);
      if (newIndex === trackIndex) return;
      trackIndex = newIndex;
      player.setJumpingState();
      const newX = positionX[newIndex];
      player.sprite.play("player-turn-" + (dirX > 0 ? "right" : "left"));
      this.tweens.add({
        targets: player,
        x: newX,
        duration: 200,
        hold: 100,
        onComplete: () => {
          player.setIdleState();
          player.sprite.play("player-run");
        },
      });
    };
    const jump = () => {
      if (!player.isIdle()) return;
      player.setJumpingState();
      this.tweens.chain({
        targets: player,
        tweens: [
          {
            rotation: "+=360",
            y: "-=100",
            scale: 1.3,
            duration: 300,
            ease: "quint.inOut",
          },
          {
            rotation: 0,
            scale: 1,
            y: "+=100",
            ease: "Power3",
            duration: 200,
          },
        ],
        onComplete: () => {
          player.setIdleState();
        },
      });
    };
    const onTick = () => {
      switchTrack(playerVelocity.velx);
      if (playerVelocity.vely < 0) {
        jump();
      }
    };
    this.events.on("update", onTick);
  }
  addScore(points: number) {
    DatosController.addPoints(points);
  }
  loseLife() {
    if (!Player.current.canLoseLife()) return;
    Player.current.setInvincible();
    this.cameras.main.shake(200, 0.01);
    this.cameras.main.flash(300, 255, 0, 0);
    DatosController.loseLife();
  }
  grabItem(item: Item) {
    if (!Player.current.canGrabItem()) return;
    item.release();
    if (item.type === ItemType.coin) this.addScore(5);
    if (item.type === ItemType.gem) this.addScore(20);
    if (item.type === ItemType.obstacle) {
      this.loseLife();
    }
  }
  itemsPlayerBehavior(player: Player) {
    const areaRadius = 40;
    const validateCollision = () => {
      ItemPool.current.getActiveItems().forEach((item) => {
        const dist = Phaser.Math.Distance.Between(
          item.x,
          item.y,
          player.x,
          player.y,
        );
        if (dist < areaRadius) {
          this.grabItem(item);
        }
      });
    };

    const onTick = () => {
      validateCollision();
    };
    this.events.on("update", onTick);
  }
}
