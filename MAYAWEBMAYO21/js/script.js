const contenedor = document.getElementById('game-container');
const pantallaInicio = document.getElementById('pantalla-inicio');
const pantallaJuego = document.getElementById('pantalla-juego');
const pantallaDerrota = document.getElementById('pantalla-derrota');
const pantallaVictoria = document.getElementById('pantalla-victoria');
const dientesContainer = document.getElementById('dientes-container');
const lblJuego = document.getElementById('lblJuego');

// Variables de control
let dienteQueMuerde = 0;
let dientesPresionados = 0;
let btnDientes = [];

// === SISTEMA DE ESCALADO DINÁMICO ===
const gameArea = document.getElementById('game-area');

function ajustarEscala() {
    // Escala basada en el espacio sobrante (gameArea), no en toda la ventana
    const scaleX = gameArea.clientWidth / 1280;
    const scaleY = gameArea.clientHeight / 870;
    
    contenedor.style.transform = `scale(${scaleX}, ${scaleY})`;
}

window.addEventListener('resize', ajustarEscala);
// Un pequeño retraso para asegurar que el menú ya cargó antes de medir
setTimeout(ajustarEscala, 50);

// === COORDENADAS UNIFORMES Y SIMÉTRICAS ===
// Se ajustaron para crear una curva perfecta basándonos en el centro (X = 627)
const coordenadasDientes = [
    // Dientes de Arriba (10)
    {x: 348, y: 380}, {x: 382, y: 394}, {x: 428, y: 408}, {x: 500, y: 408}, 
    {x: 590, y: 393}, {x: 683, y: 393}, {x: 772, y: 408}, {x: 840, y: 408}, 
    {x: 888, y: 394}, {x: 923, y: 380}, 
    
    // Dientes de Abajo (12)
    {x: 372, y: 527}, {x: 395, y: 567}, {x: 428, y: 600}, {x: 490, y: 670}, 
    {x: 546, y: 697}, {x: 603, y: 697}, {x: 670, y: 697}, {x: 728, y: 697}, 
    {x: 784, y: 670}, {x: 845, y: 600}, {x: 877, y: 567}, {x: 899, y: 527}
];

function generarDientes() {
    coordenadasDientes.forEach((pos, i) => {
        const btn = document.createElement('button');
        btn.className = 'diente';
        btn.style.left = pos.x + 'px';
        btn.style.top = pos.y + 'px';
        btn.onclick = () => eventoDienteClick(btn, i);
        dientesContainer.appendChild(btn);
        btnDientes.push(btn);
    });
}

// === FUNCIONES AUXILIARES ===
function ocultarTodo() {
    pantallaInicio.style.display = 'none';
    pantallaJuego.style.display = 'none';
    pantallaDerrota.style.display = 'none';
    pantallaVictoria.style.display = 'none';
}

function cargarFondo(nombreArchivo) {
    // ¡AQUÍ ESTÁ LA CORRECCIÓN! Apuntando a tu carpeta "ig"
    contenedor.style.backgroundImage = `url('img/${nombreArchivo}')`;
}

const delay = ms => new Promise(res => setTimeout(res, ms));

function desactivarDientes() {
    btnDientes.forEach(btn => btn.disabled = true);
}

// === MANEJADORES DE ESTADOS ===
function mostrarPantallaInicio() {
    ocultarTodo();
    cargarFondo('cocoinicio.png');
    pantallaInicio.style.display = 'block';
}

function iniciarPartida() {
    ocultarTodo();
    cargarFondo('Cocodrilomjuego.png');
    pantallaJuego.style.display = 'block';
    
    dientesPresionados = 0;
    dienteQueMuerde = Math.floor(Math.random() * 22); 
    
    lblJuego.innerText = "A jugar";
    lblJuego.style.color = "black";
    
    btnDientes.forEach(btn => {
        btn.style.backgroundColor = '#f0f0f0'; 
        btn.disabled = false;
    });
}

async function eventoDienteClick(btn, indice) {
    if (indice === dienteQueMuerde) {
        await secuenciaDerrota(btn);
    } else {
        btn.style.backgroundColor = '#0000FF'; 
        btn.disabled = true;
        dientesPresionados++;

        if (dientesPresionados === 21) {
            await secuenciaVictoria();
        }
    }
}

async function secuenciaDerrota(btnDientePresionado) {
    desactivarDientes();
    btnDientePresionado.style.backgroundColor = '#FF0000'; 
    
    // Aquí cambiamos el texto y aseguramos que el color sea negro
    lblJuego.innerText = "OH NO!";
    lblJuego.style.color = "black"; 

    await delay(1000); 
    
    ocultarTodo(); 
    cargarFondo('cocodrilo_mordiendo.png');

    await delay(1000); 

    cargarFondo('cocodriloorgulloso.png');
    pantallaDerrota.style.display = 'block';
}

async function secuenciaVictoria() {
    desactivarDientes();
    btnDientes[dienteQueMuerde].style.backgroundColor = '#FF0000'; 
    lblJuego.innerText = "OOOOOOHHHHH";

    await delay(1000); 

    ocultarTodo();
    cargarFondo('cocodrilotriste.png');
    pantallaVictoria.style.display = 'block';
}

// === ASIGNAR EVENTOS A BOTONES PRINCIPALES ===
document.getElementById('btnIniciarJuego').onclick = iniciarPartida;
document.getElementById('btnIntentarLose').onclick = iniciarPartida;
document.getElementById('btnReiniciarLose').onclick = mostrarPantallaInicio;
document.getElementById('btnReiniciarWin').onclick = mostrarPantallaInicio;

// === INICIAR ===
generarDientes();
mostrarPantallaInicio();