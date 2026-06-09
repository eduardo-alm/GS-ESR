let temperatura = 45;
let energia = 80;
let comunicacao = "ONLINE";
let historico = [];
let contadorEventos = 1;


function calcularRisco(temperatura, energia) {

    if ((temperatura > 80 || temperatura < -20)&& energia < 20){
        return "ALTO";
    }
    else if ( temperatura > 80 || temperatura < -20 || energia < 20){
        return "MÉDIO";
    }
    else {
        return "BAIXO";
    }
}

function statusMissao(temperatura, energia, comunicacao) {

    if (temperatura > 80 && energia < 20 && comunicacao === "OFFLINE"){
        return " CRÍTICA";
    }
    else if (temperatura > 80 || energia < 20 || comunicacao === "OFFLINE"){
        return " ATENÇÃO";
      }
       else {
        return " OPERACIONAL";
       }
}

function adicionarEvento(mensagem) {

    historico.unshift("Evento " + contadorEventos +": " + mensagem);

    contadorEventos++;
     if (historico.length > 5) {
        historico.pop();
     }
}

function modoEmergencia() {

    energia += 20;
    if (energia > 100) {
        energia = 100;
    }

    adicionarEvento("Modo Emergência Ativado");
    atualizarDados();
}

function atualizarDados() {

    
    temperatura += Math.floor(Math.random() * 7) - 3;
    energia += Math.floor(Math.random() * 21) - 10;
    temperatura = Math.max(-100, Math.min(120, temperatura));
    energia = Math.max(0, Math.min(100, energia));

    if (Math.random() < 0.1) {

        if (comunicacao === "ONLINE") {
            comunicacao = "OFFLINE";
        }
         else {
            comunicacao = "ONLINE";
          }
    }

   

    document.getElementById("temperatura").textContent = temperatura + " °C";

    document.getElementById("energia").textContent =
        energia + " %";



    let barra = document.getElementById("energiaBarra");

    if (barra) {
        barra.style.width = energia + "%";

    if (energia > 60) {
            barra.style.background = "#4dff88";
    }
     else if (energia > 30) {
            barra.style.background = "#ffd93d";
      }
      else {
            barra.style.background = "#ff4d4d";
       }

    }

    let producaoSolar;

    if (energia < 30) {
        producaoSolar = " GERAÇÃO MÁXIMA";
    }
     else if (energia < 70) {
           producaoSolar = " GERAÇÃO NORMAL";
      }
        else {
            producaoSolar = " BATERIAS CARREGADAS";
    }

document.getElementById("solar").textContent =
    producaoSolar;

   

    document.getElementById("comunicacao").textContent =
        comunicacao;

   

    let alertas = [];

    if (temperatura > 80) {
        alertas.push("Temperatura Muito Alta");
        adicionarEvento("Temperatura Muito Alta");
    }
    else if (temperatura < -20){
        alertas.push("Temperatura Muito Baixa");
        adicionarEvento("Temperatura Muito Baixa");
    }

    if (energia < 20) {
        alertas.push("Energia Baixa");
        adicionarEvento("Energia Baixa");
    }

    if (comunicacao === "OFFLINE") {
        alertas.push(" Comunicação Perdida");
        adicionarEvento("Comunicação Perdida");
    }

    document.getElementById("alerta").textContent = alertas.length > 0? alertas.join(" | "): "Nenhum alerta";

    
    document.getElementById("risco").textContent = calcularRisco(temperatura,energia);

    

    let modo;

    if (energia < 30) {
        modo = " ECONOMIA DE ENERGIA";
    }
    else {
        modo = " NORMAL";
    }

    document.getElementById("sustentavel").textContent = modo;

    

    document.getElementById("statusMissao").textContent = statusMissao(
            temperatura,
            energia,
            comunicacao
        );

    

    let lista = "";
    for (let i = 0; i < historico.length; i++) {
         lista += "<li>" + historico[i] +"</li>";
    }

    document.getElementById("historico").innerHTML = lista;

}

atualizarDados();

setInterval(atualizarDados, 3000);