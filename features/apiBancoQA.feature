# language: pt
@desafio2
Funcionalidade: Depósito no Banco QA via API
  Como aluno da academia
  Quero realizar um depósito válido pela API
  Para confirmar o status e o saldo atualizado da conta

  Contexto:
    Dado que faço login pela API

  Cenário: Depósito com sucesso pela API
    Quando realizo um depósito de 100 pela API
    Então a API responde com o status 201
    E o saldo da conta é atualizado
