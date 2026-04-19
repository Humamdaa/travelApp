# 📱 Travel App (React Native + Expo)

A simple travel application built with React Native using Expo Router.

---

## 🚀 Features

- Browse trips by categories
- View trip details
- Save / remove bookmarks
- Real-time updates across devices

---

## 🔥 Real-Time Feature (Firebase)

This app uses **Firebase Firestore** to enable real-time updates.

### Where it's used:

- When a user saves a trip → it appears instantly for all users
- When a user removes a trip → it disappears instantly for all users

### How it works:

- Firestore `onSnapshot` listener is used
- Changes (add / remove) are tracked in real time
- Notifications are triggered based on changes

---

## 🧠 Main Concepts Used

- React Native components
- Expo Router navigation
- Context API for global state
- Firebase Firestore (real-time database)

---

## 📦 Libraries Used

- Expo Router
- Firebase
- Expo Vector Icons
- React Native Reanimated

---

## 🎯 Key Learning

- Building a full mobile app structure
- Working with real-time data
- Managing global state
- Designing clean UI/UX

---