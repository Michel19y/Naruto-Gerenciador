# Naruto Gerenciador (Mobile)

Aplicativo mobile em React Native/Expo para gerenciar uma coleção de ninjas — cadastro, edição, exclusão, filtro e ordenação — com dados persistidos no Firebase Firestore. É a versão mobile do [Naruto-Gerenciador-web](https://github.com/Michel19y/Naruto-Gerenciador-web).

## Funcionalidades

- Listagem dos ninjas cadastrados, com card individual mostrando nome, elemento, estrelas, preço e progresso de fragmentos (atual/total)
- Cadastro de novo ninja (modal de adição)
- Edição completa dos dados de um ninja (nome, preço, fragmentos, saldo, estrelas, elemento, coleção)
- Exclusão com modal de confirmação
- Filtro por texto, estrelas, elemento e coleção
- Ordenação da lista (`SortOption`)
- Organização por "coleções" temáticas: Pontos da Guilda, Pontos Mensais, Pontos Lua, Pontos Sol e Treino Sobrevivência

## Stack

- **React Native** + **Expo** (Expo Router para navegação por abas)
- **TypeScript**
- **Firebase** (Firestore) como backend de dados

## Como rodar

```bash
npm install
npx expo start
```

No terminal do Expo, escolha abrir em emulador Android/iOS, ou no navegador (`w`) ou app Expo Go no celular.

> Configure suas próprias credenciais do Firebase em `services/firebase.js` antes de rodar.
