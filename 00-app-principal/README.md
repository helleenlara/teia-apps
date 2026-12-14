# App Principal (Meus Apps)

Um único app com **tela principal (menu)** que abre os 5 apps, todos com o mesmo design.

```
App.js            -> navegação principal (Menu + 5 apps)
src/theme.js      -> cor e estilos compartilhados (design único)
src/Menu.js       -> tela principal com os cards
src/apps/         -> um arquivo por app (Tarefas, Cep, Moedas, Pomodoro, Senhas)
```

## Como rodar

```bash
npm install
npx expo start
```

Leia o QR Code com o **Expo Go**, ou aperte `w` no terminal para abrir no navegador.
