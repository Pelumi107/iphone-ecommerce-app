# iPhone Ecommerce App

A premium native mobile e-commerce application built with React Native (Expo) and TypeScript.

## Features

- **Authentication**: Login, Signup, Forgot Password (Mocked).
- **Product Browsing**: Home grid, Product Details, Variant Selection.
- **Cart & Checkout**: Cart management, Receiver Details Form, Map Location Picker.
- **Orders**: Order history and status tracking.
- **Profile**: User profile, saved addresses, logout.
- **Chatbot**: AI support chat interface.
- **Admin Dashboard**: Role-based access to view and manage orders.

## Tech Stack

- **Framework**: Expo (React Native)
- **Language**: TypeScript
- **Navigation**: Expo Router v3
- **State Management**: TanStack Query (Server), React Context (Auth/Cart).
- **UI**: Custom StyleSheet implementation for premium feel.
- **Maps**: `react-native-maps` + `expo-location`.
- **Forms**: `react-hook-form` + `zod`.

## Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```
   > Note: Ensure you have `expo-cli` installed or use `npx expo`.

2. **Run the App**:
   ```bash
   npx expo start
   ```
   - Press `i` for iOS simulator.
   - Press `a` for Android emulator.

## Environment Variables

Access to Google Maps requires an API key in `app.json` or `.env` if configured. Current implementation uses mock geocoding for demonstration.

## Mock Accounts

- **User**: `test@user.com` / `password`
- **Admin**: `admin@store.com` / `admin123`
