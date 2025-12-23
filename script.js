let horarioAlarme = null;
let tocando = false;

function ativarAlarme() {
    const input = document.getElementById("horaAlarme").value;

    if (!input) {
        alert("Escolha um horário!");
        return;
    }

    horarioAlarme = input;
    document.getElementById("status").innerText = "Alarme ativado para " + input;
}

function pararAlarme() {
    const som = document.getElementById("som");
    som.pause();
    som.currentTime = 0;
    tocando = false;
    document.getElementById("status").innerText = "Alarme desligado";
}

setInterval(() => {
    if (!horarioAlarme || tocando) return;

    const agora = new Date();
    const horaAtual =
        agora.getHours().toString().padStart(2, "0") + ":" +
        agora.getMinutes().toString().padStart(2, "0");

    if (horaAtual === horarioAlarme) {
        const som = document.getElementById("som");
        som.play();
        tocando = true;
        document.getElementById("status").innerText = "⏰ ALARME TOCANDO!";
    }
}, 1000);