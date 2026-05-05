const elementoTexto = document.getElementById('texto-mensaje');
const zonaClick = document.getElementById('zona-click');
const flecha = document.getElementById('flecha');
const musica = document.getElementById('musica-fondo');

// AQUI VAN TUS MENSAJES DE DISCULPA
const mensajes = [
    "OLI LISS",
    "HACE RATO LA CAGUE CON MI COMENTARIO",
    "Y SE QUE NO TUVISTE UN BUEN DIA",
    "Y SALGO CON MI COMENTARIO, BABOSO YO",
    "SOLO QUERIA DECIRTE QUE TE AMOU Y PERDON POR LO QUE DIJE",
    "PERDONAME PORFIS :(",
    "TEAMOAMORBESOTEYTEEXTRAÑO :(",
    "BAI",
    "LA CANCION DE FONDO TE LA DEDICO XD",
    "SE LLAMA IMPERFECT GIRL DE THXSOMUCH",
    "JUTO ONDE DICE",
    "SHE´S AN IMPERFECT GIRL",
    "THE PERFECT GIRL FOR ME",
    "QUE SIGNIFICA",
    "ELLA ES UNA CHICA IMPERFECTA",
    "LA CHICA PERFECTA PARA MI <3",
    "BESO LISS"
];

let indiceMensaje = 0;
let indiceLetra = 0;
let escribiendo = false;
let musicaIniciada = false;

function escribir() {
    if (indiceLetra < mensajes[indiceMensaje].length) {
        escribiendo = true;
        flecha.classList.add('oculto'); 
        
        elementoTexto.innerHTML += mensajes[indiceMensaje].charAt(indiceLetra);
        indiceLetra++;
        
        setTimeout(escribir, 60); // Un poco más lento para que sea más dramático
    } else {
        escribiendo = false;
        flecha.classList.remove('oculto'); 
    }
}

zonaClick.addEventListener('click', () => {
    // Iniciar la música en el primer clic
    if (!musicaIniciada) {
        musica.play();
        musica.volume = 0.4; // Volumen bajito para que se escuche relajante
        musicaIniciada = true;
    }

    // Si está escribiendo, terminar la frase rápido
    if (escribiendo) {
        indiceLetra = mensajes[indiceMensaje].length;
        elementoTexto.innerHTML = mensajes[indiceMensaje];
    } 
    // Si ya terminó, pasar a la siguiente
    else if (indiceMensaje < mensajes.length - 1) {
        indiceMensaje++;
        indiceLetra = 0;
        elementoTexto.innerHTML = "";
        escribir();
    }
});

// Iniciamos el primer mensaje
escribir();