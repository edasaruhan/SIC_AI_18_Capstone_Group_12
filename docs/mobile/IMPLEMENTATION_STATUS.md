# UNHOOK Mobile Implementation Status

## Implemented in this phase
- Expo Router + strict TypeScript Android project under `mobile-app/`.
- Shared UNHOOK design tokens and logo component.
- Demo/real mode separation and persisted app state.
- Welcome, permissions, app selection, goals, review/activation, and 4-tab navigation.
- Home, analytics, goals/progress, settings, intervention, and throttling routes.
- Deterministic demo values clearly labeled in the UI.
- Real mode empty states instead of fabricated device metrics.
- Data-deletion confirmation and local settings reset behavior.

## Current limitations
- Android UsageStatsManager integration is not implemented.
- No native VpnService module or packet forwarding/rate limiter is implemented.
- The throttling screen is a simulation only.
- `expo-notifications` is installed but notification scheduling UI/native background behavior is pending.
- Expo SQLite is installed but repositories/migrations are pending.
- No deployable forecast or clustered-profile artifact exists in this repository.
- The daily Python risk engine is not yet ported with parity tests.

## Scientific safety
Risk labels are presentation concepts only. The current UI must not present them as clinical diagnoses. The mobile code does not invent trained model artifacts or replace the Python reference implementation.
