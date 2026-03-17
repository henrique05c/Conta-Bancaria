import { Conta } from "../model/Conta";
import { ContaRepository } from "../repository/ContaRepository";
import { colors } from "../util/Colors";

export class ContaController implements ContaRepository{

    private listaContas: Array<Conta> = new Array<Conta>();
    numero: number = 0;


    procurarPorNumero(numero: number): void {
        let buscaConta = this.buscaNoArray(numero);

        if (buscaConta != null){
            buscaConta.visualizar();
        }else{
            console.log(colors.fg.red, "\nA Conta número: " + numero +
                " não foi encontrada", colors.reset);
        }
}
    listarTodas(): void {
        for (let conta of this.listaContas){
            conta.visualizar()
        }
    }
    cadastrar(conta: Conta): void {
        this.listaContas.push(conta);
        console.log(colors.fg.green, "\nA Conta número: " + conta.numero +
            " foi criada com sucesso", colors.reset);
    }
    atualizar(conta: Conta): void {
        let buscaConta = this.buscaNoArray(conta.numero);

        if(buscaConta != null){
            this.listaContas[this.listaContas.indexOf(buscaConta)] = conta;
            console.log(colors.fg.green, "\nA Conta número: " + conta.numero +
                " foi atualizada com sucesso", colors.reset);
        }else{
            console.log(colors.fg.red, "\nA Conta número: " + conta.numero +
                " não foi encontrada", colors.reset);
        }
    }
    deletar(numero: number): void {
        let buscaConta = this.buscaNoArray(numero);

        if(buscaConta != null){
            this.listaContas.splice(this.listaContas.indexOf(buscaConta), 1);
            console.log(colors.fg.green, "\nA Conta número: " + numero +
                " foi deletada com sucesso", colors.reset);
        }else{
            console.log(colors.fg.red, "\nA Conta número: " + numero +
                " não foi encontrada", colors.reset);
        }
    }
    public sacar(numero: number, valor: number): void {
        let conta = this.buscaNoArray(numero);

        if(conta != null){
            if(conta.sacar(valor) == true){
            console.log(colors.fg.green, "\nSaque de R$ " + valor +
                 " realizado com sucesso na Conta número: " + numero, colors.reset);
        }else{
            console.log(colors.fg.red, "\nA Conta numero: " + numero +
                " não foi encontrada ", colors.reset);
        }
    }
    }
    depositar(numero: number, valor: number): void {
        let conta = this.buscaNoArray(numero);

        if(conta != null){
            conta.depositar(valor);
            console.log(colors.fg.green, "\nDeposito na Conta número: " + numero +
                " realizado com sucesso (R$ " + valor + ")", colors.reset);
        }else{
            console.log(colors.fg.red, "\nA Conta número: " + numero +
                " não foi encontrada", colors.reset);
        }
    }
    transferir(numeroOrigem: number, numeroDestino: number, valor: number): void {
        let contaOrigem = this.buscaNoArray(numeroOrigem);
        let contaDestino = this.buscaNoArray(numeroDestino);

        if(contaOrigem != null && contaDestino != null){
            if(contaOrigem.sacar(valor) == true){
                contaDestino.depositar(valor);
                console.log(colors.fg.green, "\nTransferência da Conta numero " + numeroOrigem +
                     " para a Conta numero: " + numeroDestino +
                      " foi efetuada com sucesso", colors.reset);
            }
    }else{
        console.log(colors.fg.red, "\nA Conta número: " + numeroOrigem +
            " e/ou a Conta número: " + numeroDestino + " não foi encontrada", colors.reset);
    }
}
    public gerarNumero(): number{
        return ++ this.numero;
    }

    public buscaNoArray(numero: number): Conta | null{
        for (let conta of this.listaContas){
            if (conta.numero === numero)
                return conta;
        }
        return null;
    }
}