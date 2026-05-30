# Creator Hub

A mobile app combining a **social feed**, **real-time 1:1 chat**, and a **mini product marketplace**, built with **React Native (CLI)** and **Firebase**.

> Built for the Mobile Application Developer assignment. The focus is clean architecture, correct logic, and a practical real-world approach rather than feature volume.

---

## Tech Stack

| Concern | Choice | Why |
| --- | --- | --- |
| Framework | React Native **CLI** + **TypeScript** | Bare workflow, full native access, type safety |
| Auth | `@react-native-firebase/auth` | Native SDK; **session persists automatically** across restarts |
| Database | Cloud **Firestore** (`onSnapshot`) | Real-time listeners power the feed, chat, and products |
| Storage | Firebase **Storage** | Post & product image uploads |
| State management | **Zustand** | Tiny, hook-based, no boilerplate; lives outside the UI tree |
| Navigation | **React Navigation** (tabs + native stacks) | Standard, typed routes |
| Images | `react-native-image-picker` | Pick from gallery |
| Connectivity | `@react-native-community/netinfo` | Offline banner / no-internet handling |

---

## Features Implemented

### 1. Authentication
- Login & signup screens with **email + password validation** (inline field errors).
- **Session persists** after closing/reopening the app (handled natively by RN Firebase Auth; restored via `onAuthStateChanged`).
- Friendly mapping of Firebase auth error codes to human messages.
- A `users/{uid}` profile doc is created on signup so people are discoverable for chat.

### 2. Social Feed
- Live feed loaded from **Firestore in real time** (not static data).
- Create a post with **text and an optional image** (uploaded to Storage).
- **Like / unlike** posts with atomic `arrayUnion` / `arrayRemove` + `increment`.
- Loading, empty, and error states.

### 3. Real-Time Chat
- One-to-one chat with a **deterministic chat id** so both users resolve the same conversation.
- Messages **update live** via `onSnapshot` — no manual refresh.
- Shows sender/receiver bubbles, **message time**, and a **sending state**.
- Message + chat preview written in a single Firestore **batch** (atomic).

### 4. Mini Product Module
- Add a product with **title, price, and image**.
- Live product grid.
- **Buy Now** triggers a **mock purchase** (writes an order doc) — no real payment.

### 5. State Management
- **Zustand** stores (`authStore`, `feedStore`, `productStore`) hold client state.
- **All Firebase access is isolated in `src/services/`** — UI and stores never import Firebase directly.

### 6. UI / UX
- Centralized **theme** (colors, spacing scale, typography).
- Reusable components (`AppButton`, `AppInput`, `Avatar`, `PostCard`, etc.).
- **Loading**, **empty**, **error**, and **offline** states throughout.

---

## Project Structure

```
src/
├── config/        # Single Firebase entry point + collection constants
├── services/      # ALL Firebase logic (auth, posts, chat, products, storage)
├── store/         # Zustand stores (client/global state)
├── hooks/         # useConnectivity, useImagePicker
├── components/    # Reusable UI (Button, Input, Avatar, cards, states)
├── navigation/    # Root / auth / tab navigators + typed route params
├── screens/       # auth · feed · chat · products
├── theme/         # colors, spacing, typography
├── utils/         # validators, formatters
└── types.ts       # Shared domain types
```

**Separation of concerns:** `screens → stores/hooks → services → Firebase`. Business logic stays out of UI files.

---

## Setup Instructions

> This repo contains the application source (`src/`, `App.tsx`, configs). React Native CLI's native folders (`android/`, `ios/`) are generated per machine — generate them, then drop this code in.

### 1. Create the native project & add the code
```bash
npx @react-native-community/cli init CreatorHub
# Copy this repo's App.tsx, index.js, src/, and config files into the new project,
# then merge the dependencies from this package.json:
npm install
```

### 2. Set up Firebase
1. Create a Firebase project at <https://console.firebase.google.com>.
2. Enable **Authentication → Email/Password**, **Firestore Database**, and **Storage**.
3. Add an **Android app** → download `google-services.json` → place in `android/app/`.
4. Add an **iOS app** → download `GoogleService-Info.plist` → add to the Xcode project.

### 3. Native wiring for `@react-native-firebase`

**Android** — `android/build.gradle`:
```gradle
buildscript {
  dependencies {
    classpath 'com.google.gms:google-services:4.4.2'
  }
}
```
`android/app/build.gradle` (top):
```gradle
apply plugin: 'com.google.gms.google-services'
```

**iOS:**
```bash
cd ios && pod install && cd ..
```
Add Firebase initialization in `ios/CreatorHub/AppDelegate` per the official docs.

> Follow the current official guide for exact steps: <https://rnfirebase.io/>

### 4. Deploy security rules (optional but recommended)
`firestore.rules` and `storage.rules` are included. Deploy via the Firebase console or CLI.

### 5. Run
```bash
npm start            # Metro
npm run android      # or: npm run ios
```

---

## Screenshots / Demo

> _Add your screenshots or a short screen recording here after running on a device/emulator._

| Auth | Feed | Chat | Marketplace |
| --- | --- | --- | --- |
| _img_ | _img_ | _img_ | _img_ |

---

## Assumptions & Pending Work

**Assumptions**
- Email/password is the only auth method (no social login).
- The chat contact list shows **all registered users** (fine for a demo; a production app would use a friends/follow graph).
- "Buy Now" records an order doc; there is **no payment gateway** (per the brief).
- Images compressed to `quality: 0.7` on pick to keep uploads light.

**Pending / nice-to-have (out of scope for the time box)**
- Pagination / infinite scroll on the feed (currently capped at 50).
- Comments on posts.
- Push notifications for new messages (FCM).
- Unit tests for stores/services (validators are written to be easily testable).
- Optimistic UI for sending chat messages (the `pending` flag exists in the type for this).

---

## Notes for the technical discussion

- **Why Zustand over Redux?** Server state already lives in Firestore listeners; Zustand only holds the thin client state (current user, UI flags), so Redux's boilerplate isn't justified here.
- **Why the native SDK over the Firebase JS SDK?** Auth session persistence is automatic, performance is better, and it's the idiomatic choice for a bare RN app.
- **Real-time** is driven entirely by Firestore `onSnapshot`; stores expose `start()`/`stop()` so listeners are tied to screen lifecycles and cleaned up on unmount.
# creater
# creater
