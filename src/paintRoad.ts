import type Road from "./road";

export default class PaintRoad {
  scene: Phaser.Scene;
  road: Road;
  graphics: Phaser.GameObjects.Graphics;
  constructor(scene: Phaser.Scene, road: Road) {
    this.scene = scene;
    this.road = road;
    this.graphics = scene.add.graphics();
  }

  paint() {
    const graphics = this.graphics;
    const tracks = this.road.tracks;
    const trackSize = this.road.workingWidth / 3;
    const distX = trackSize / 2;
    const leftTrack = [tracks[0][0], tracks[1][0], tracks[2][0]];
    const centerTrack = [tracks[0][1], tracks[1][1], tracks[2][1]];
    const rightTrack = [tracks[0][2], tracks[1][2], tracks[2][2]];
    graphics.clear();

    const drawCurve = (track: { x: number; y: number }[], dx = 0) => {
      const point1 = new Phaser.Math.Vector2(track[0].x + dx / 2, track[0].y);
      const point2 = new Phaser.Math.Vector2(track[1].x + dx, track[1].y);
      const point3 = new Phaser.Math.Vector2(track[2].x + dx, track[2].y);
      const curve = new Phaser.Curves.QuadraticBezier(point1, point2, point3);

      return curve;
    };

    const leftCurve = drawCurve(leftTrack, -distX);
    const leftCurve2 = drawCurve(leftTrack, distX);
    const rightCurve2 = drawCurve(rightTrack, -distX);
    const rightCurve = drawCurve(rightTrack, distX);

    const streetColor = 0x484848;
    const totalPoints = 30;
    graphics.lineStyle(2, streetColor, 1);
    graphics.fillStyle(streetColor, 1);
    graphics.beginPath();
    leftCurve.getPoints(totalPoints).forEach((p) => {
      graphics.lineTo(p.x, p.y);
    });
    rightCurve
      .getPoints(totalPoints)
      .reverse()
      .forEach((p) => {
        graphics.lineTo(p.x, p.y);
      });

    graphics.closePath();
    graphics.fillPath();
    graphics.strokePath();
    ///

    graphics.lineStyle(2, 0xffffff, 1);
    leftCurve.draw(graphics, totalPoints);
    leftCurve2.draw(graphics, totalPoints);
    rightCurve.draw(graphics, totalPoints);
    rightCurve2.draw(graphics, totalPoints);
  }
}
