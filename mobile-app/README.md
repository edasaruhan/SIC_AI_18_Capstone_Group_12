# UNHOOK Mobile MVP

## Commands

```powershell
cd mobile-app
npm install
npm start
npm run android
npx tsc --noEmit
npx expo-doctor
npx expo export --platform android
```

## Development build

Expo Go is not sufficient for the native Android goals. In the future, install and use an Expo development build:

```powershell
npx expo install expo-dev-client
npx expo prebuild --platform android
npx expo run:android
```

For EAS:

```powershell
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android --profile development
```

## Modes
- **Demo mode:** deterministic sample screens and no native authorization claims.
- **Real Device mode:** empty states until Android usage access and native modules are implemented.

## Native integrations pending
- UsageStatsManager
- Notification permission and scheduling
- VpnService consent lifecycle
- Whitelist-prioritized packet forwarding/rate limiting
- SQLite migrations and typed repositories
- TypeScript parity port/tests for `src/risk.py`
