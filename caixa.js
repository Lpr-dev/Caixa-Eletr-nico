class ContaBancaria {
    constructor() {
        this.saldo = 0; // saldo inicial
    }

    depositar(valor) {
        if (valor > 0) {
            this.saldo += valor;
        }
    }

    sacar(valor) {
        if (this.temSaldoParaSacar(valor)) {
            this.saldo -= valor;
        }
    }

    temSaldoParaSacar(valor) {
        return valor > 0 && valor <= this.saldo;
    }
}

class CaixaEletronico {
    constructor(conta) {
        this.conta = conta;
    }

    depositar() {
        const valorDeposito = parseFloat(document.getElementById("valorDeposito").value);
        this.conta.depositar(valorDeposito);
        this.mostrarSaldo(this.conta.saldo);
    }

    sacar() {
        const valorSaque = parseFloat(document.getElementById("valorSaque").value);
        if (this.conta.temSaldoParaSacar(valorSaque)) {
            this.conta.sacar(valorSaque);
            this.mostrarSaldo(this.conta.saldo);
        } else {
            this.mostrarSaldo("Saldo insuficiente!");
        }
    }

    mostrarSaldo(saldo) {
        document.getElementById("saldo").textContent = `Saldo: R$ ${saldo}`;
        document.getElementById("valorDeposito").value = '';
        document.getElementById("valorSaque").value = '';
    }
}

// Criar instâncias
const conta = new ContaBancaria();
const caixa = new CaixaEletronico(conta);
