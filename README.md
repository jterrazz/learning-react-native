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

Job search application with complex state management, navigation, and external API integration.

**Key Technologies:**

- Redux + Thunk
- React Navigation
- Facebook Authentication
- Offline persistence
- Geolocation services
- External job APIs

## Getting Started

Each project is self-contained with its own dependencies and setup instructions. Navigate to individual project directories for specific README files and installation steps.

All projects use Expo for development:

```bash
cd [project-name]
expo start
```

## Architecture Patterns Explored

- **Animation Patterns**: Gesture-driven animations, interpolation
- **Authentication Flows**: OAuth, phone verification, session management
- **State Management**: Redux patterns, async actions, persistence
- **Navigation**: Stack and tab navigation, deep linking
- **API Integration**: REST clients, error handling, offline support
