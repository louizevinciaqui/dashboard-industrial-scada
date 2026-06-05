function validarAcesso() {

    let nome = document.getElementById("nomeOperador").value;
    let mensagem = document.getElementById("mensagemAcesso");

    if (nome.trim() === "") {

        mensagem.innerHTML = "Digite o nome do operador.";
        mensagem.style.color = "red";

    } else {

        mensagem.innerHTML = "Acesso liberado!";
        mensagem.style.color = "lime";

        document.getElementById("painel").style.display = "block";

        gerarListaMaquinas();

        monitorarSensor();
    }
}

function gerarListaMaquinas() {

    let maquinas = [
        "Prensa 1",
        "Torno 2",
        "CNC 3",
        "Esteira 4",
        "Solda 5"
    ];

    let select = document.getElementById("listaMaquinas");

    select.innerHTML = '<option value="">Selecione uma máquina</option>';

    for (let i = 0; i < maquinas.length; i++) {

        let opcao = document.createElement("option");

        opcao.value = maquinas[i];
        opcao.textContent = maquinas[i];

        select.appendChild(opcao);
    }
}

function verificarStatus(maquina) {

    switch (maquina) {

        case "Prensa 1":
            return "Em operação";

        case "Torno 2":
            return "Manutenção necessária";

        case "CNC 3":
            return "Desligada";

        case "Esteira 4":
            return "Em operação";

        case "Solda 5":
            return "Inspeção programada";

        default:
            return "Selecione uma máquina";
    }
}

function atualizarStatus() {

    let maquinaSelecionada =
        document.getElementById("listaMaquinas").value;

    let status = verificarStatus(maquinaSelecionada);

    document.getElementById("statusMaquina").innerHTML =
        "Status: " + status;
}

function monitorarSensor() {

    setInterval(() => {

        let temperatura =
            Math.floor(Math.random() * 101);

        let visor =
            document.getElementById("valorTemperatura");

        visor.innerHTML = temperatura + "°C";

        visor.className = "";

        if (temperatura < 50) {

            visor.classList.add("normal");

        }
        else if (temperatura <= 80) {

            visor.classList.add("alerta");

        }
        else {

            visor.classList.add("perigo");

        }

    }, 2000);
}