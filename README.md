# 🌮 O-Takos Varios

![O-Takos Varios](portada.jpg)

**Atiende el puesto de tacos, maneja tu camión y recorre toda la colonia.**

O-Takos Varios es un juego en 3D que corre directo en el navegador, en computadora o en celular. Eres parte del equipo de un puesto de tacos de guisado: arma los tacos, cobra con el cambio exacto, despacha órdenes para llevar y no dejes que los choferes se vayan enojados. Cuando quieras, te subes al camión o sales a caminar por la colonia.

### 👉 [Jugar ahora](https://dreamhazecash.github.io/o-takos-varios/)

No hay que instalar nada. Se puede jugar en español o en inglés (botón ESP / ENG).

---

## Cómo se juega

| | |
|---|---|
| 🌮 **Cocina** | Tortilla, base (arroz o frijol, si lleva), guisado y al plato. Toca la comanda para entregar. |
| 💵 **Caja** | Cobra y da el cambio exacto. Recoge los platos y ponles bolsita. |
| 🥡 **Para llevar** | Traste, comida, aluminio con 4 dobleces, bolsa y servilletas. Esos clientes esperan más. |
| ❤️ **Paciencia** | Verde deja 20% de propina, amarillo 10% y rojo nada. Con 3 clientes enojados, pierdes. |
| 🚻 **Baño** | Cuando te den ganas, corre. Si te aguantas 2 minutos, no llegas: se van los choferes y te toca pagar pantalón nuevo. |
| 💘 **El Chino** | Si está Verónica, llega enamorado y la fila espera más tranquila. Si no está, viene a echar carrilla. |
| 🚌 **Manejar** | Cuando quieras. Gira el volante y acelera mientras tu pareja cuida el puesto. Párate en las paradas azules para que suban pasajeros y paguen (la morada es solo para mujeres). |
| 🔧 **Taller** | Los golpes dañan el camión. Arréglalo en el taller amarillo de la calle. |
| 🚶 **Caminar** | Recorre toda la colonia, el parque, y saluda a perros y gatos. |

## Turnos

| Turno | De qué se trata |
|---|---|
| **Fácil** | Dos tacos por chofer y mucha paciencia. |
| **Medio** | Empiezan los pedidos para llevar. |
| **Difícil** | Tacos distintos y poca paciencia. |
| **Taquero Pro** | Hasta 6 choferes a la vez. Se acaban los guisados y los platos. |
| **Todo el día** | Modo libre, sin límite de clientes. |

## Guisados

Arrancas con seis: **chile relleno, milanesa de pollo, papas, chicharrón en salsa roja, huevo en salsa y pollo en crema verde**. Los demás se desbloquean con las mejoras.

## Mejoras del puesto

Todo lo que ganas se va al cochinito para mejorar el puesto.

| Mejora | Costo | Qué hace |
|---|---:|---|
| Picadillo | $150 | Guisado nuevo. +5% de propina a quien lo pida. |
| Rajas con crema | $150 | Guisado nuevo. +5% de propina a quien lo pida. |
| Pechuga en crema de chipotle | $200 | Guisado nuevo. +5% de propina a quien lo pida. |
| Bistec en salsa | $200 | Guisado nuevo. +5% de propina a quien lo pida. |
| Más platos | $200 | 9 platos en vez de 6. |
| Barra de salsas | $250 | +5% de propina en verde y amarillo. |
| Aguas frescas | $300 | Jamaica y horchata: venta extra de $25. |
| Mejores mesas y sillas | $350 | 6 lugares en vez de 4 y 15% más de paciencia. |
| Carrito más grande | $400 | Caben los 10 guisados y se acaban a la mitad de velocidad. |
| Compañero más rápido | $600 | Una cafetera para el equipo: el que trabaja solo va 50% más rápido. |

## Controles

### Teclado

| Tecla | En el puesto |
|---|---|
| `1` | Tortilla |
| `Q` `W` `E` `A` `S` `D` | Guisados |
| `R` | Arroz |
| `F` | Frijol |
| `Espacio` | Plato |
| `Enter` | Entregar o cobrar |
| `1` a `6` | Dar monedas y billetes (en la caja) |
| `X` | Cambiar de personaje |
| `C` | Cámara |
| `B` | Ir al baño |
| `V` | Salir a caminar |
| `N` | Manejar el camión |
| `P` o `Esc` | Pausa |

| Tecla | En la calle |
|---|---|
| `W` `A` `S` `D` | Manejar o caminar |
| `Espacio` | Claxon (manejando) |
| `E` `F` `G` | Los botones de en medio (caminando) |

### Mouse y pantalla táctil

- **Arrastra** para girar la vista y **pellizca** para acercarte.
- Manejando en el celular hay volante, freno y acelerador en pantalla.

## Personajes

- **Verónica**: la jefa. Cobra y manda.
- **Yorsh**: el fundador. Puro sabor.
- **El Chino**, **Zaira**, **Doña Lichita** y más de 20 choferes y vecinos de la colonia, cada quien con su carácter y su paciencia.

## Correrlo en tu computadora

Todo el juego vive en un solo archivo, `index.html`. Three.js y las fuentes ya vienen incluidos adentro, así que no hay dependencias ni paso de compilación.

```bash
git clone https://github.com/dreamhazecash/o-takos-varios.git
cd o-takos-varios
```

Luego abre `index.html` en Chrome o Safari actualizado. Si prefieres un servidor local:

```bash
python3 -m http.server 8000
# y abre http://localhost:8000
```

Necesita un navegador con WebGL. Si el 3D no abre, prueba con Chrome o Safari en su versión más reciente.

## Detalles técnicos

- **3D:** [Three.js](https://threejs.org/), incluido dentro de `index.html`.
- **Fuentes:** Lilita One y Baloo 2, incluidas dentro del mismo archivo.
- **Sonido:** Web Audio API (se puede silenciar desde el juego).
- **Avance guardado:** se queda en el navegador (`localStorage`). Desde la ayuda del juego puedes borrarlo y empezar de nuevo.
- **Celular:** se puede agregar a la pantalla de inicio y abre como app, a pantalla completa.
- **Hosting:** GitHub Pages. El archivo `.nojekyll` evita que GitHub procese el sitio con Jekyll.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | El juego completo |
| `portada.jpg` | Imagen de portada (1200 × 630) para cuando se comparte el link |
| `icono.png` | Ícono del sitio y de la pantalla de inicio |
| `.nojekyll` | Configuración para GitHub Pages |

---

Hecho por [@dreamhazecash](https://github.com/dreamhazecash). ¡A vender muchos tacos! 🌮
