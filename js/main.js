// ==================== CONFIGURACIÓN DEL CANVAS ====================

// Obtiene el elemento <canvas> desde el documento HTML por su id="canvas"
const canvas = document.getElementById("canvas");                       // Referencia al canvas

// Obtiene el contexto de renderizado en 2D para poder dibujar
let ctx = canvas.getContext("2d");                                      // Contexto 2D del canvas

// Definimos un tamaño fijo y más pequeño para el canvas (no ocupa toda la pantalla)
const window_height = 500;                                              // Alto fijo del canvas en píxeles
const window_width  = 800;                                              // Ancho fijo del canvas en píxeles

// Asigna el tamaño definido al elemento canvas
canvas.height = window_height;                                          // Aplica el alto
canvas.width  = window_width;                                           // Aplica el ancho

// Estilos visuales del canvas (fondo y centrado)
canvas.style.background = "#ff8";                                       // Color de fondo (amarillo claro)
canvas.style.display   = "block";                                       // Lo muestra como bloque (permite centrado con margin)
canvas.style.margin    = "20px auto";                                   // Centra horizontalmente y agrega margen superior/inferior

// ==================== UTILIDAD: COLOR ALEATORIO ====================

// Función que genera un color aleatorio en formato RGB
function getRandomColor() {                                             // Declara la función
  const r = Math.floor(Math.random() * 256);                            // Número aleatorio 0..255 para rojo
  const g = Math.floor(Math.random() * 256);                            // Número aleatorio 0..255 para verde
  const b = Math.floor(Math.random() * 256);                            // Número aleatorio 0..255 para azul
  return `rgb(${r},${g},${b})`;                                         // Devuelve una cadena "rgb(r,g,b)"
}

// ==================== CLASE: CÍRCULO ====================

class Circle {                                                          // Define la clase Circle
  constructor(x, y, radius, color, text, speed) {                       // Constructor con posición, tamaño, color, texto y velocidad
    this.posX   = x;                                                    // Posición inicial en el eje X (centro del círculo)
    this.posY   = y;                                                    // Posición inicial en el eje Y (centro del círculo)
    this.radius = radius;                                               // Radio del círculo en píxeles
    this.color  = color;                                                // Color del borde del círculo
    this.text   = text;                                                 // Texto a mostrar en el centro del círculo
    this.speed  = speed;                                                // Factor de velocidad (magnitud base de movimiento)
    this.dx     = 1 * this.speed;                                       // Componente horizontal de la velocidad (positivo → derecha)
    this.dy     = 1 * this.speed;                                       // Componente vertical de la velocidad (positivo → abajo)
  }

  draw(context) {                                                       // Método para dibujar el círculo y su texto
    context.beginPath();                                                // Inicia una nueva ruta de dibujo
    context.strokeStyle  = this.color;                                  // Establece el color del borde
    context.textAlign    = "center";                                    // Centra el texto horizontalmente respecto a posX
    context.textBaseline = "middle";                                    // Centra el texto verticalmente respecto a posY
    context.font         = "20px Arial";                                // Define la fuente y tamaño del texto
    context.fillText(this.text, this.posX, this.posY);                  // Dibuja el texto en el centro del círculo
    context.lineWidth    = 2;                                           // Grosor de la línea del borde
    context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2, false); // Traza un círculo completo
    context.stroke();                                                   // Dibuja el contorno del círculo
    context.closePath();                                                // Cierra la ruta de dibujo actual
  }

  update(context) {                                                     // Método para mover el círculo y gestionar rebotes
    this.draw(context);                                                 // Dibuja el círculo en su posición actual

    // Si el círculo toca el borde izquierdo o derecho, invierte la dirección horizontal
    if (this.posX + this.radius > window_width || this.posX - this.radius < 0) {
      this.dx = -this.dx;                                               // Cambia el signo de dx para "rebotar"
    }

    // Si el círculo toca el borde superior o inferior, invierte la dirección vertical
    if (this.posY + this.radius > window_height || this.posY - this.radius < 0) {
      this.dy = -this.dy;                                               // Cambia el signo de dy para "rebotar"
    }

    // Actualiza la posición sumando la velocidad en cada eje
    this.posX += this.dx;                                               // Nueva posición X
    this.posY += this.dy;                                               // Nueva posición Y
  }
}

// ==================== CREACIÓN DE 10 CÍRCULOS ALEATORIOS ====================

let arrayCircle = [];                                                   // Arreglo que contendrá los 10 círculos

for (let i = 0; i < 10; i++) {                                          // Bucle que itera 10 veces (i = 0..9)
  const randomRadius = Math.floor(Math.random() * 50 + 20);             // Radio aleatorio entre 20 y 70 píxeles
  const randomX = Math.random() * (window_width  - 2 * randomRadius) + randomRadius; // X aleatoria dentro de los bordes
  const randomY = Math.random() * (window_height - 2 * randomRadius) + randomRadius; // Y aleatoria dentro de los bordes
  const randomSpeed = Math.floor(Math.random() * 4) + 1;                // Velocidad aleatoria entre 1 y 4
  const randomColor = getRandomColor();                                  // Color aleatorio distinto para cada círculo
  const text = i + 1;                                                   // Texto con el índice humano (1..10)

  const miCirculo = new Circle(                                         // Crea una nueva instancia de Circle
    randomX,                                                            // Posición X inicial
    randomY,                                                            // Posición Y inicial
    randomRadius,                                                       // Radio
    randomColor,                                                        // Color del borde (aleatorio)
    text,                                                               // Texto a mostrar (número de círculo)
    randomSpeed                                                         // Velocidad base
  );

  arrayCircle.push(miCirculo);                                          // Agrega el círculo creado al arreglo
}

// ==================== BUCLE DE ANIMACIÓN ====================

let updateCircle = function () {                                        // Declara la función de actualización por frame
  requestAnimationFrame(updateCircle);                                  // Programa la siguiente ejecución (60fps aprox.)
  ctx.clearRect(0, 0, window_width, window_height);                     // Limpia todo el canvas (evita estelas de dibujo)
  for (let i = 0; i < arrayCircle.length; i++) {                        // Recorre el arreglo de círculos
    arrayCircle[i].update(ctx);                                         // Mueve y redibuja cada círculo
  }
};

updateCircle();                                                         // Inicia la animación llamando por primera vez a la función
