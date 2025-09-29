// src/App.tsx
import React from 'react';
import { AuthProvider } from './src//context/AuthContext';
import RootNavigator from './src/navigation/RootNavigator';
import { enableScreens } from 'react-native-screens';

enableScreens();

const App = () => {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
};

export default App;
