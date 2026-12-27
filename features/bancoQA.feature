# language: pt
@desafio1
Funcionalidade: Depósito no Banco QA
  Como aluno da academia
  Quero realizar um depósito válido na minha conta
  Para confirmar a mensagem de sucesso na tela

  Contexto:
    Dado que acesso a plataforma e faço login

  Cenário: Depósito com sucesso pela tela
    Quando acesso o módulo Banco QA
    E realizo um depósito de 100
    Então devo ver a mensagem "Saldo adicionado com sucesso."
