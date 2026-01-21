const DATOS = {
  score: 0,
  lifes: 3,
};

const DatosController = {
  getPoints: () => DATOS.score,
  getLifes: () => DATOS.lifes,
  addPoints: (p: number) => {
    DATOS.score += p;
  },
  loseLife: () => {
    DATOS.lifes = Math.max(0, DATOS.lifes - 1);
  },
  addLife: () => {
    DATOS.lifes += 1;
  },
};
export default DatosController;
