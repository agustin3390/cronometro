const cronometro = document.getElementById('cronometro');
const botonInicioPausa = document.getElementById('btn-inicio-pausa');
const botonReiniciar = document.getElementById('btn-reiniciar');

let [horas,minutos,segundos] = [0,0,0];
let intervaloTiempo;
let estado = 'pausado';

// funcion para actualizar el cronometro
function actualizarCronometro(){

    segundos ++;

    if (segundos/60 === 1){
        segundos = 0;
        minutos ++;
        if (minutos/60 === 1){
            minutos = 0;
            horas ++;
        }
    }

    const segundosConFormato = tiempoFormato(segundos);
    const minutosConFormato = tiempoFormato(minutos);
    const horasConFormato = tiempoFormato(horas);

    cronometro.innerText= `${horasConFormato}:${minutosConFormato}:${segundosConFormato}`

}

// funcion para darle un formato con 0 al tiempo
function tiempoFormato(unidadTiempo){
    return unidadTiempo < 10 ? '0'+ unidadTiempo : unidadTiempo;
}

botonInicioPausa.addEventListener('click',()=>{
    if (estado === 'pausado'){
        intervaloTiempo = window.setInterval(actualizarCronometro, 1000);
        botonInicioPausa.innerHTML = '<i class="bi bi-pause-fill"></i>';
        botonInicioPausa.classList.remove('iniciar');
        botonInicioPausa.classList.add('pausar');
        estado = 'andando'

    } else {
        window.clearInterval(intervaloTiempo);
        botonInicioPausa.innerHTML = '<i class="bi bi-play-fill"></i>';
        botonInicioPausa.classList.remove('pausar');
        botonInicioPausa.classList.add('iniciar');
        estado = 'pausado';
    }

})

botonReiniciar.addEventListener('click',()=>{
    window.clearInterval(intervaloTiempo);
    horas = 0;
    minutos = 0;
    segundos = 0;

    cronometro.innerText = '00:00:00';

    botonInicioPausa.innerHTML= '<i class="bi bi-play-fill"></i>';
    botonInicioPausa.classList.remove('pausar');
    botonInicioPausa.classList.add('iniciar');
    estado = 'pausado';
})