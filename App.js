import React, { useState, useEffect } from "react";
import { View, ActivityIndicator, Text } from "react-native";
import { auth } from "./firebaseConfig";
import LoginScreen from "./LoginScreen";
import SignupScreen from "./SignupScreen";
import HomeScreen from "./HomeScreen";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLoginScreen, setIsLoginScreen] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const handleAuthSuccess = (authUser) => {
    if (authUser) {
      setUser(authUser);
    } else {
      setIsLoginScreen(!isLoginScreen);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoginScreen(true);
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f3f4f6" }}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={{ marginTop: 10, color: "#666" }}>Loading...</Text>
      </View>
    );
  }

  if (!user) {
    return isLoginScreen ? (
      <LoginScreen onLoginSuccess={handleAuthSuccess} />
    ) : (
      <SignupScreen onSignupSuccess={handleAuthSuccess} />
    );
  }

  return <HomeScreen user={user} onLogout={handleLogout} />;
}
