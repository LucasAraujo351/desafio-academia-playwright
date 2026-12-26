import { expect } from '@playwright/test';
import { Given, When, Then } from '../support/bdd.js';
import { LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/HomePage.js';
import { BancoQA } from '../pages/BancoQA.js';

Given('que acesso a plataforma e faço login', async ({page}) => {
  const loginPage = new LoginPage(page);
  await loginPage.acessar();
  await loginPage.fazerLogin(process.env.USUARIO_EMAIL, process.env.USUARIO_SENHA);
});

When('acesso o módulo Banco QA', async ({page}) => {
  const homePage = new HomePage(page);
  await homePage.abrirBancoQA();
});

When('realizo um depósito de {int}', async ({ page }, valor) => {
  const bancoQA = new BancoQA(page);
  await bancoQA.realizarDeposito(valor);
});

Then('devo ver a mensagem {string}', async ({page}, mensagem) => {
  const bancoQA = new BancoQA(page);
  await expect(bancoQA.mensagemSucesso).toContainText(mensagem);
});