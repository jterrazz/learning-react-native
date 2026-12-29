*Hey there – I’m Jean-Baptiste, just another developer doing weird things with code. All my projects live on [jterrazz.com](https://jterrazz.com) – complete with backstories and lessons learned. Feel free to poke around – you might just find something useful!*

# Learning React Native 

A collection of React Native applications exploring different aspects of mobile development, from animations to authentication and state management.

## Projects

### 🎭 [react-native-animated](./react-native-animated/)

**Focus**: Animations & Gesture Handling

Tinder-like swipe deck with smooth animations demonstrating React Native's animation capabilities.

**Key Technologies:**

- React Native Animations
- Gesture handling
- React Native Elements

---

### 🔐 [react-native-authentication](./react-native-authentication/)

**Focus**: Authentication & Backend Integration

Complete authentication system with phone number verification using Firebase and Twilio.

**Key Technologies:**

- Firebase Authentication
- Firebase Functions (TypeScript)
- Twilio SMS integration
- React Native Elements

**Setup Requirements:**

- Place `service_account.json` in functions folder
- Create `env.json` with Twilio credentials

---

### 💼 [react-native-jobs](./react-native-jobs/)

**Focus**: State Management & Navigation

Job search example with a map, a swipe deck, and persistent favorites. The deck uses a local sample response.

**Key Technologies:**

- Redux + Thunk
- React Navigation
- Facebook Authentication
- Offline persistence
- Geolocation services
- Expo notifications

## Getting Started

Use Node.js 24 and Yarn Classic. Each Expo SDK 58 example has its own lockfile.
From `react-native-animated`, `react-native-authentication/app`, or `react-native-jobs`, run

```sh
yarn install --frozen-lockfile
yarn start
```

For a local bundle check, run `npx expo export --platform ios --platform android`.
The repository's `make check` lints and builds the Firebase functions separately.

Facebook sign-in in the jobs example uses a native development build and the
app scheme in `app.json`. To opt in to push registration on a device, configure
an EAS project ID and set `EXPO_PUBLIC_PUSH_ENDPOINT` to an HTTPS endpoint you control.

## Architecture Patterns Explored

- **Animation Patterns**: Gesture-driven animations, interpolation
- **Authentication Flows**: OAuth, phone verification, session management
- **State Management**: Redux patterns, async actions, persistence
- **Navigation**: Stack and tab navigation, deep linking
- **API Integration**: REST clients, error handling, offline support
