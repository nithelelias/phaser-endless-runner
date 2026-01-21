export default class Road {
  tracks = [
    [
      { x: 0, y: 0 },
      { x: 0, y: 0 },
      { x: 0, y: 0 },
    ],
    [
      { x: 0, y: 0 },
      { x: 0, y: 0 },
      { x: 0, y: 0 },
    ],
    [
      { x: 0, y: 0 },
      { x: 0, y: 0 },
      { x: 0, y: 0 },
    ],
  ];
  center = { x: 0, y: 0 };
  startY = 100;
  endY = 200;
  workingWidth = 0;
  scene: Phaser.Scene;
  static current: Road;
  constructor(
    scene: Phaser.Scene,
    centerX: number,
    centerY: number,
    workingWidth: number,
    startY: number,
    endY: number,
  ) {
    Road.current = this;
    this.scene = scene;
    this.center.x = centerX;
    this.center.y = centerY;
    this.workingWidth = workingWidth;
    this.startY = startY;
    this.endY = endY;
    this.initTracks();
    this.behavior();
  }

  behavior() {
    const startY = this.startY;
    const distX = this.workingWidth / 3;
    const distStartX = distX / 2;
    const tracks = this.tracks;
    const minX = this.center.x - this.workingWidth / 2;
    const maxX = this.center.x + this.workingWidth / 2;
    const initCenterX = this.center.x + 0;
    const distHorizon = this.workingWidth / 2 - distStartX - 20;
    const centerPositions = [
      initCenterX - distHorizon,
      initCenterX,
      initCenterX + distHorizon,
    ];
    let centerXIndex = 1;
    let waitToChange = 100;
    const moveCenter = () => {
      const currentCenterX = centerPositions[centerXIndex];
      const difx = currentCenterX - this.center.x;
      const dirX = Phaser.Math.Clamp(difx, -1, 1);

      this.center.x += dirX;
      if (dirX === 0) {
        waitToChange--;
        if (waitToChange < 0) {
          waitToChange = 300;
          centerXIndex = Phaser.Math.Between(0, 2);
        }
      }
    };
    const updateCenterXTracks = () => {
      tracks[0][0] = {
        x: this.center.x - distStartX,
        y: startY,
      };
      tracks[0][1] = { x: this.center.x, y: startY };
      tracks[0][2] = {
        x: this.center.x + distStartX,
        y: startY,
      };

      tracks[0].forEach((p) => {
        p.x = Phaser.Math.Clamp(p.x, minX, maxX);
      });
    };
    const onTick = () => {
      moveCenter();
      updateCenterXTracks();
    };
    this.scene.events.on("update", onTick);
  }
  initTracks() {
    const startY = this.startY;
    const endY = this.endY;
    const distX = this.workingWidth / 3;
    const distStartX = distX / 2;

    this.tracks[0][0] = { x: this.center.x - distStartX, y: startY };
    this.tracks[0][1] = { x: this.center.x, y: startY };
    this.tracks[0][2] = { x: this.center.x + distStartX, y: startY };

    this.tracks[1][0] = { x: this.center.x - distX, y: this.center.y };
    this.tracks[1][1] = { x: this.center.x, y: this.center.y };
    this.tracks[1][2] = { x: this.center.x + distX, y: this.center.y };

    this.tracks[2][0] = { x: this.center.x - distX, y: endY };
    this.tracks[2][1] = { x: this.center.x, y: endY };
    this.tracks[2][2] = { x: this.center.x + distX, y: endY };
  }
}
