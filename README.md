# Projeto Mobile — 5 apps com React Native + Expo

**Equipe:** Evelyn Teles, Lara Hellen Marques, Rafaela Lembrança
**Turma:** 103513 — SENAI Dendezeiros

| # | App | Pasta |
|---|-----|-------|
| 00 | **App principal** (menu que abre os 5 apps, design único) | `00-app-principal/` |
| 01 | Lista de Tarefas | `01-lista-de-tarefas/` |
| 02 | Buscador de CEP | `02-buscador-de-cep/` |
| 03 | Conversor de Moedas | `03-conversor-de-moedas/` |
| 04 | Timer Pomodoro | `04-timer-pomodoro/` |
| 05 | Gerador de Senhas Seguras | `05-gerador-de-senhas/` |

A pasta `00-app-principal` reúne os 5 apps em um só, com tela principal. As pastas 01 a 05 são os mesmos apps de forma independente.

Todos os apps usam **navegação entre telas** (React Navigation – Native Stack).

## Como rodar qualquer app

```bash
cd 00-app-principal  # troque pela pasta desejada
npm install
npx expo start
```

Depois abra o **Expo Go** no celular e leia o QR Code. Se alguma dependência reclamar de versão, rode `npx expo install --fix`.

> Os apps 2 e 3 precisam de internet (APIs ViaCEP e open.er-api.com).
