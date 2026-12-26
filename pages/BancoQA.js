export class BancoQA{
    constructor(page){
        this.page = page;
        this.valorDoDeposito = page.getByLabel('Valor do depósito');
        this.depositar = page.getByRole('button', { name: 'Adicionar saldo' });
        this.mensagemSucesso = page.getByText('Saldo adicionado com sucesso.');

     }
      async realizarDeposito(valor) {
    await this.valorDoDeposito.fill(String(valor));
    await this.depositar.click();
    }
}