# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Tests

Les tests unitaires sont exécutés avec Jest et peuvent être lancés indépendamment de
l'application Expo.

```bash
npm test
```

Sur Windows, si les scripts PowerShell sont bloqués, utiliser :

```bash
npm.cmd test -- --runInBand
```

### Convention

- Les tests se trouvent à côté du code métier qu'ils vérifient, dans `src/features/`.
- Le fichier de test reprend le nom du fichier testé avec le suffixe `.test.ts` ou
  `.test.tsx`, par exemple `calculateProgress.test.ts`.
- Chaque suite commence par `describe` et contient des cas `it` ou `it.each` isolés.
- Chaque cas suit autant que possible la structure Arrange -> Act -> Assert.
- Les tests métier ne démarrent pas Expo et ne dépendent pas de l'interface React Native.
- Les dépendances externes, comme Supabase, sont mockées uniquement dans les tests
  qui en ont besoin. Les mocks restent locaux au fichier de test.
- Les comportements attendus sont vérifiés avec `expect`, sans appeler de vraie API
  ou de base de données.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
