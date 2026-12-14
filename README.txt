FORMA — LABORATORIO DE MOVIMIENTO

ARCHIVOS
- index.html: estructura y contenido de la página.
- style.css: identidad visual, diseño adaptable y animaciones CSS.
- script.js: partículas en Canvas, interacción, controles y pausa.

CÓMO ABRIR
1. Descomprime la carpeta.
2. Abre index.html en un navegador moderno.
3. Mueve el cursor sobre el área de partículas.
4. Prueba los controles de velocidad e intensidad.
5. Usa PAUSAR MOVIMIENTO para detener el lienzo y las animaciones CSS.

PUBLICAR EN GITHUB PAGES
1. Crea un repositorio en GitHub.
2. Sube index.html, style.css y script.js a la raíz del repositorio.
3. En Configuración > Pages, selecciona publicar desde una rama.
4. Elige la rama main y la carpeta /(root), y guarda.
5. Espera a que GitHub Pages publique el sitio.

NOTAS TÉCNICAS
- El lienzo crea 80 objetos Partícula almacenados en el arreglo particles.
- requestAnimationFrame mantiene el ciclo de animación.
- Los controles modifican la velocidad y la intensidad.
- La intensidad afecta tanto la interacción JavaScript como variables CSS.
- Hay tres animaciones CSS definidas con @keyframes.
- El botón de pausa detiene requestAnimationFrame y las animaciones CSS.

AUTORÍA
Nicolás Herrera
Diseño Multimedia
Universidad Politécnica Salesiana
