class OrdemServico {

    constructor(cliente, equipamento, valor, avista) {

        this.cliente = cliente;
        this.equipamento = equipamento;
        this.valor = valor;
        this.avista = avista;

    }

    calcularValorFinal() {

        if (this.avista) {

            return this.valor * 0.90;

        }

        return this.valor;
    }


    gerarCard() {

        const valorFinal = this.calcularValorFinal();

        const pagamento = this.avista
            ? "Pagamento à vista"
            : "Pagamento normal";

        return `
            <div class="card">

                <h3>Ordem de Serviço</h3>

                <p>
                    <strong>Cliente:</strong>
                    ${this.cliente}
                </p>

                <p>
                    <strong>Equipamento:</strong>
                    ${this.equipamento}
                </p>

                <p>
                    <strong>Valor bruto:</strong>
                    R$ ${this.valor.toFixed(2)}
                </p>

                <p>
                    <strong>Pagamento:</strong>
                    ${pagamento}
                </p>

                <p>
                    <strong>Valor final:</strong>
                    R$ ${valorFinal.toFixed(2)}
                </p>

            </div>
        `;
    }
}

const cliente = document.getElementById("cliente");
const equipamento = document.getElementById("equipamento");
const valor = document.getElementById("valor");
const avista = document.getElementById("avista");

const btnCadastrar = document.getElementById("btnCadastrar");
const listaOrdens = document.getElementById("listaOrdens");

btnCadastrar.addEventListener("click", function() {

    const nomeCliente = cliente.value;
    const nomeEquipamento = equipamento.value;
    const valorServico = Number(valor.value);
    const pagamentoAvista = avista.checked;

    if (
        nomeCliente === "" ||
        nomeEquipamento === "" ||
        valorServico <= 0
    ) {

        alert("Preencha todos os campos corretamente.");

        return;
    }

    const novaOrdem = new OrdemServico(
        nomeCliente,
        nomeEquipamento,
        valorServico,
        pagamentoAvista
    );

    listaOrdens.innerHTML += novaOrdem.gerarCard();

    cliente.value = "";
    equipamento.value = "";
    valor.value = "";
    avista.checked = false;

});