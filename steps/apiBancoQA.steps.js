import { expect } from '@playwright/test';
import { Given, When, Then } from '../support/bdd.js';
import { UsuariosApi } from '../api/UsuariosApi.js';
import { ContaApi } from '../api/ContaApi.js';

Given('que faço login pela API', async ({ request, ctx }) => {
  const usuariosApi = new UsuariosApi(request);
  ctx.resposta = await usuariosApi.login(process.env.USUARIO_EMAIL, process.env.USUARIO_SENHA);
  ctx.corpo = await ctx.resposta.json();
  ctx.token = ctx.corpo.accessToken;
});

When('realizo um depósito de {int} pela API', async ({ request, ctx }, valor) => {
  const contaApi = new ContaApi(request);
  ctx.resposta = await contaApi.depositar(ctx.token, valor, 'Depósito desafio Banco QA');
  ctx.corpo = await ctx.resposta.json();
});

Then('o saldo da conta é atualizado', async ({ ctx }) => {
  expect(ctx.resposta.status()).toBe(201);
  expect(ctx.corpo.message).toContain('Saldo adicionado com sucesso.');
});
