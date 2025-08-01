let videos = [
    'video1.mp4.mp4'

];

const video = document.querySelector(".video"); //const : constante q guarda un mismo dato//
//querySelector consulta al documento y "trae" lo  pedido segun la clase del HTML//
video.src = "./" + videos[0]; //para que muestre el video, lo selecciona de la clase//
const botones = document.querySelectorAll(".boton") //si hay varia info. en una constante es un "arreglo"//


botones[0].addEventListener("click", () => { //espera cierta accion para añadir el evento, en este caso es CLICK//
    if (botones[0].classList.contains("play")) {
        botones[0].classList.replace("play", "pause");
        video.play(); //si se clickea, se reproduce el video (play)//
        setInterval(reproducir,100); //establece un intervalo de cierta función cada cierto tiempo, funcion: reproducir//
    } //SI X ES VERDADERO X CAMBIA A Z//
    else {
        botones[0].classList.replace("pause", "play");
        video.pause();
     //SI Z ES VERDADERO Z CAMBIA A X//
    }


})
function reproducir(){//crea la funcion usada para el intervalo//
    let progreso = document.querySelector(".progreso"); 
    let porcentaje = video.currentTime*100/video.duration;
    progreso.style.width = porcentaje+"%";

}