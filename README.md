# Expo App with Supabase Authentication 👋

This is an [Expo](https://expo.dev) project with integrated Supabase authentication, user profiles, and avatar upload functionality.

## Features

- 🔐 **Authentication**: Email/password sign-up and sign-in
- 👤 **User Profiles**: Manage username, website, and profile information
- 📸 **Avatar Upload**: Upload and manage profile pictures
- 🎨 **Themed UI**: Dark/light mode support with custom themed components
- 📱 **Tab Navigation**: Clean tab-based navigation structure

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Configure Supabase

   ```bash
   # Copy the example environment file
   cp .env.example .env
   ```
   
   Edit `.env` and replace with your actual Supabase credentials:
   ```
   EXPO_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```

3. Set up Supabase Database

   Apply the database migrations in the `supabase/migrations/` directory to your Supabase project.

4. Start the app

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

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
