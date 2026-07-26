//--------------------------------------
// Elementos da interface
//--------------------------------------

const joystick = document.getElementById("joystick");
const manche = document.getElementById("stick");

const valorX = document.getElementById("xValue");
const valorY = document.getElementById("yValue");

const ultimoComando = document.getElementById("lastCommand");

const valorVelocidade = document.getElementById("speedValue");

const botaoAumentarVelocidade =
    document.getElementById("botaoAumentarVelocidade");

const botaoDiminuirVelocidade =
    document.getElementById("botaoDiminuirVelocidade");

const botaoAprenderRota =
    document.getElementById("botaoAprenderRota");

const botaoFinalizarRota =
    document.getElementById("botaoFinalizarRota");

const listaRotas =
    document.getElementById("listaRotas");

const botaoExecutar =
    document.getElementById(
        "executarRota"
    );

botaoExecutar.onclick =
    executarRota;

const botaoRenomearRota =
    document.getElementById(
        "botaoRenomearRota"
    );

botaoRenomearRota.onclick =
    renomearRota;

const botaoExcluirRota =
    document.getElementById(
        "botaoExcluirRota"
    );

botaoExcluirRota.onclick =
    excluirRota;

listaRotas.onchange =
    mostrarInformacoesRota;

const nomeRota =
    document.getElementById("nomeRota");

const duracaoRota =
    document.getElementById("duracaoRota");

const comandosRota =
    document.getElementById("comandosRota");

const dataRota =
    document.getElementById("dataRota");

const botaoPararRota =
    document.getElementById(
        "botaoPararRota"
    );

botaoPararRota.onclick =
    pararRota;

//--------------------------------------
// Configurações
//--------------------------------------

const TAMANHO_JOYSTICK = 250;
const TAMANHO_MANCHE = 80;

const CENTRO = TAMANHO_JOYSTICK / 2;
const RAIO_MANCHE = TAMANHO_MANCHE / 2;

// Raio máximo que o manche pode alcançar
const RAIO_MAXIMO = CENTRO - RAIO_MANCHE;


//--------------------------------------
// Estado da aplicação
//--------------------------------------

let velocidade = 100;

let idPonteiro = null;


//--------------------------------------
// Controle de velocidade
//--------------------------------------

botaoAumentarVelocidade.onclick = aumentarVelocidade;

botaoDiminuirVelocidade.onclick = diminuirVelocidade;

botaoAprenderRota.onclick = iniciarGravacaoRota;

botaoFinalizarRota.onclick = finalizarGravacaoRota;

function aumentarVelocidade() {

    velocidade = Math.min(100, velocidade + 10);

    valorVelocidade.textContent = velocidade + "%";

}

function diminuirVelocidade() {

    velocidade = Math.max(0, velocidade - 10);

    valorVelocidade.textContent = velocidade + "%";

}

async function iniciarGravacaoRota() {

    ultimoComando.textContent =
        "Gravando rota...";

    await iniciarGravacaoServidor();

}

async function finalizarGravacaoRota() {

    ultimoComando.textContent =
        "Gravação finalizada.";

    await finalizarGravacaoServidor();

    await abrirRotas();

}

function atualizarListaRotas(rotas) {

    listaRotas.innerHTML = "";

    for (const rota of rotas) {

        const opcao =
            document.createElement("option");

        opcao.value = rota;

        opcao.textContent = rota;

        listaRotas.appendChild(opcao);

    }

}

async function executarRota() {

    const rotaSelecionada =
        listaRotas.value;

    await fetch(

        "/rota/executar",

        {

            method: "POST",

            headers: {

                "Content-Type":
                    "application/json"

            },

            body: JSON.stringify({

                rota: rotaSelecionada

            })

        }

    );

}

async function carregarRotasServidor() {

    try {

        const resposta =
            await fetch("/rotas");

        return await resposta.json();

    }

    catch (erro) {

        console.log(erro);

        return [];

    }

}

async function renomearRota() {

    const rotaAtual =
        listaRotas.value;

    const novoNome =
        prompt("Novo nome da rota:");

    if (novoNome == null)
        return;

    if (novoNome.trim() == "")
        return;

    await fetch("/rota/renomear", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify({

            rota: rotaAtual,

            novo_nome: novoNome

        })

    });

    await abrirRotas();

}

async function abrirRotas() {

    const rotas =
        await carregarRotasServidor();

    atualizarListaRotas(rotas);

    if (rotas.length > 0)
        await mostrarInformacoesRota();

}

async function excluirRota() {

    const rota =
        listaRotas.value;

    if (!confirm("Excluir rota?"))
        return;

    await fetch("/rota/excluir", {

        method: "POST",

        headers: {

            "Content-Type":
                "application/json"

        },

        body: JSON.stringify({

            rota: rota

        })

    });

    await abrirRotas();

}

async function mostrarInformacoesRota() {

    console.log(obterRotaSelecionada());

    const rota =
        obterRotaSelecionada();

    const resposta =
        await fetch(
            "/rota?nome=" + rota
        );

    const dados =
        await resposta.json();

    nomeRota.textContent =
        dados.nome;

    duracaoRota.textContent =
        dados.duracao + " s";

    comandosRota.textContent =
        dados.quantidade_comandos;

    dataRota.textContent =
        new Date(
            dados.data_criacao
        ).toLocaleString();

}

function obterRotaSelecionada() {

    return listaRotas.value;

}


//--------------------------------------
// Comunicação com o servidor
//--------------------------------------

async function enviarComando(x, y, velocidade) {

    try {

        await fetch("/command", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                x: x,
                y: y,
                speed: velocidade

            })

        });

    }

    catch (erro) {

        console.log(erro);

    }

}

async function iniciarGravacaoServidor() {

    try {

        await fetch("/rota/iniciar", {

            method: "POST"

        });

    }

    catch (erro) {

        console.log(erro);

    }

}


async function finalizarGravacaoServidor() {

    try {

        await fetch("/rota/finalizar", {

            method: "POST"

        });

    }

    catch (erro) {

        console.log(erro);

    }

}

abrirRotas();

async function pararRota() {

    await fetch("/rota/parar", {

        method: "POST"

    });

}


//--------------------------------------
// Eventos
//--------------------------------------

joystick.addEventListener("pointerdown", iniciarControle);

document.addEventListener("pointermove", processarMovimento);

document.addEventListener("pointerup", encerrarControle);


//--------------------------------------
// Funções do joystick
//--------------------------------------

function iniciarControle(evento) {

    idPonteiro = evento.pointerId;

    joystick.setPointerCapture(idPonteiro);

    atualizarJoystick(evento);

}

function processarMovimento(evento) {

    if (evento.pointerId != idPonteiro)
        return;

    atualizarJoystick(evento);

}

function encerrarControle(evento) {

    if (evento.pointerId != idPonteiro)
        return;

    idPonteiro = null;

    manche.style.left = (CENTRO - RAIO_MANCHE) + "px";

    manche.style.top = (CENTRO - RAIO_MANCHE) + "px";

    valorX.textContent = "0.00";
    valorY.textContent = "0.00";

    ultimoComando.textContent = "Parado";

    enviarComando(0, 0, 0);

}

function atualizarJoystick(evento) {

    const areaJoystick =
        joystick.getBoundingClientRect();

    let deslocamentoX =
        evento.clientX -
        areaJoystick.left -
        CENTRO;

    let deslocamentoY =
        evento.clientY -
        areaJoystick.top -
        CENTRO;

    const distancia =
        Math.sqrt(
            deslocamentoX * deslocamentoX +
            deslocamentoY * deslocamentoY
        );

    if (distancia > RAIO_MAXIMO) {

        deslocamentoX =
            deslocamentoX / distancia * RAIO_MAXIMO;

        deslocamentoY =
            deslocamentoY / distancia * RAIO_MAXIMO;

    }

    manche.style.left =
        (CENTRO + deslocamentoX - RAIO_MANCHE) + "px";

    manche.style.top =
        (CENTRO + deslocamentoY - RAIO_MANCHE) + "px";

    let x =
        deslocamentoX / RAIO_MAXIMO;

    let y =
        -deslocamentoY / RAIO_MAXIMO;

    valorX.textContent =
        x.toFixed(2);

    valorY.textContent =
        y.toFixed(2);

    let intensidade =
        Math.min(
            Math.sqrt(x * x + y * y),
            1
        );

    let velocidadeAtual =
        Math.round(
            intensidade * velocidade
        );

    ultimoComando.textContent =
        "X: " +
        x.toFixed(2) +
        "  Y: " +
        y.toFixed(2);

    enviarComando(
        x,
        y,
        velocidadeAtual
    );

}