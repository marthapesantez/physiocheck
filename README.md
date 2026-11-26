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

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

# PhysioCheck

App móvil de check-in diario de bienestar. La persona registra su nivel de
dolor, las zonas afectadas, su energía y su ánimo, y consulta su evolución.
Está pensada como base para compartir un resumen con un fisioterapeuta.

> Proyecto de portafolio en desarrollo. No es un dispositivo médico y no
> ofrece diagnóstico ni tratamiento.

## Capturas

| Check-in | Historial |
|---|---|
| ![Check-in](docs/screenshots/checkin.png) | ![Historial](docs/screenshots/history.png) |

## Qué hace hoy

- Check-in diario: dolor (0-10), zonas del cuerpo, energía, ánimo y notas
- Historial con lista y gráfico de dolor de los últimos 7 registros
- Datos guardados en el dispositivo (sin cuenta, sin servidor)

## Stack

- React Native con Expo y TypeScript
- Expo Router (navegación por pestañas)
- AsyncStorage para persistencia local
- ESLint y Prettier

## Estructura

```
src/
├── app/         pantallas y rutas
├── components/  piezas de interfaz reutilizables
├── hooks/       estado y lógica (useCheckIns)
├── storage/     lectura y escritura de datos
├── types/       tipos de TypeScript
├── constants/   listas fijas
└── utils/       funciones auxiliares
```

## Decisiones de diseño

- **Gráfico hecho con `View`:** sin librerías externas, para controlar la
  accesibilidad. El gráfico se anuncia como una sola imagen con un resumen
  en texto para lectores de pantalla.
- **Accesibilidad:** botones de al menos 48 dp, encabezados marcados,
  etiquetas descriptivas y pruebas con TalkBack.
- **Almacenamiento local:** por privacidad, los datos de salud no salen
  del teléfono en esta etapa.

## Limitaciones conocidas

- AsyncStorage no cifra los datos. Mejora prevista: almacenamiento cifrado.

## Cómo ejecutarlo

```bash
npm install
npx expo start
```

## Hoja de ruta

- [ ] Módulo nativo en Kotlin: autenticación biométrica
- [ ] Módulo nativo en Kotlin: contador de pasos
- [ ] Pruebas con Jest y flujo de extremo a extremo con Maestro
- [ ] Almacenamiento cifrado
- [ ] Resumen semanal para el fisioterapeuta