// 1. Obtener referencias a los elementos del DOM usando sus IDs
const button = document.getElementById('triggerButton');
const audio = document.getElementById('explosionSound');

// 2. Agregar un "escuchador de eventos" para el clic en el botón
button.addEventListener('click', () => {
    // 3. Reproducir el sonido
    
    // Si el sonido está siendo reproducido, lo reseteamos para poder volver a tocarlo rápidamente.
    audio.currentTime = 0; 
    
    // Finalmente, reproducimos el audio.
    audio.play()
         .catch(error => {
             // Esto es útil para depurar si el navegador bloquea la reproducción.
             console.error("Error al intentar reproducir el audio:", error);
         });
});