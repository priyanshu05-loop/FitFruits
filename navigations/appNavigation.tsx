import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Screens
import OnboardingScreen from "../screens/OnboardingScreens";
import RegisterScreen from "../screens/registerScreen";
import LoginScreen from "../screens/loginScreen";

// Stack Param List (Type Safety)
export type RootStackParamList = {
  Onboarding: undefined;
  Signup: undefined;
  Signin: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigation: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Onboarding"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Signin" component={LoginScreen} />
      <Stack.Screen name="Signup" component={RegisterScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigation;
