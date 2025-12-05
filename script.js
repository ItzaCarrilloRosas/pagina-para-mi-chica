function mensajeRandom() {
    fetch("mensajes.json")
        .then(res => res.json())
        .then(data => {
            const lista = data.mensajes;
            const mensaje = lista[Math.floor(Math.random() * lista.length)];
            document.getElementById("mensaje").textContent = mensaje;
        })
        .catch(error => {
            console.error("Error cargando mensajes:", error);
        });
}
