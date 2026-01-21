# Endless Runner con Phaser

Proyecto desarrollado con **Phaser 3** que implementa las mecánicas clásicas de un **endless runner**, donde el jugador se desplaza automáticamente hacia adelante y puede **cambiar de carril**, **recoger ítems** y **evitar obstáculos** que aparecen de forma continua.


link youtube explicacion: https://youtu.be/aJgfjUalAxY

s
## 🎮 Características principales

* 🛣️ **Sistema de carriles** (izquierda / centro / derecha)
* ⏩ Movimiento continuo tipo *endless runner*
* 🎯 Recolección de ítems en tiempo real
* ♻️ **Object Pooling** para optimizar rendimiento 
* 🧠 Código Basico y escalable
* 💻 Desarrollado en **TypeScript**

## 🕹️ Mecánicas de juego

* El personaje avanza automáticamente.
* El jugador puede cambiar de carril usando el teclado.
* Los ítems aparecen en el camino y pueden ser recolectados.
* Los objetos se reutilizan mediante un sistema de pool para evitar crear y destruir instancias constantemente.
* El juego continúa indefinidamente no hay muerte.

## ⌨️ Controles

* ⬅️ **Flecha izquierda**: cambiar al carril izquierdo
* ➡️ **Flecha derecha**: cambiar al carril derecho
* ➡️ **Flecha arriba**: salta y esquiva obstaculo


*(Opcional: puede adaptarse fácilmente a controles táctiles)*

## 🧱 Tecnologías usadas

* [Phaser 3](https://phaser.io/)
* TypeScript
* Vite / Webpack *(según tu configuración)*
 
 

## 🚀 Instalación y ejecución

```bash
# instalar dependencias
npm install

# ejecutar en modo desarrollo
npm run dev

# build de producción
npm run build
```

Luego abre el navegador en:

```
http://localhost:5173
```

*(puerto puede variar según configuración)*

## 🧠 Conceptos implementados
 
* Cambio de carril
* Tweening y movimiento por curvas
* Pool de objetos reutilizables
* Separación de lógica y render

## 📌 Posibles mejoras
 
* 🏆 Sistema de puntuación
* 🔊 Sonido y música
* 🎨 Mejores efectos visuales
* 🌍 Generación procedural del camino

