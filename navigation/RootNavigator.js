import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View } from 'react-native';

import LandingScreen from '../screens/LandingScreen';
import HomeScreen from '../screens/HomeScreen';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import ReportScreen from '../screens/ReportScreen';
import MessageDetailScreen from '../screens/MessageDetailScreen';
import { colors } from '../styles/colors';

const Stack = createNativeStackNavigator();

// ---------------------------
// HOME STACK (no tabs)
// ---------------------------
const HomeStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      animationEnabled: true,
      cardStyle: { backgroundColor: colors.lightGray },
    }}
  >
    <Stack.Screen name="HomeMain" component={HomeScreen} />
    <Stack.Screen name="MessageDetail" component={MessageDetailScreen} />
    <Stack.Screen name="Report" component={ReportScreen} />
    {/* Optional: keep Analytics accessible via navigation.navigate */}
    <Stack.Screen name="AnalyticsMain" component={AnalyticsScreen} />
  </Stack.Navigator>
);

// ---------------------------
// ROOT NAVIGATOR
// ---------------------------
export const RootNavigator = () => {
  const [initialRoute, setInitialRoute] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  const checkOnboardingStatus = async () => {
    try {
      // Always show the Landing page
      setInitialRoute('Landing');
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      setInitialRoute('Landing');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: colors.lightGray,
        }}
      >
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animationEnabled: true,
          cardStyle: { backgroundColor: colors.lightGray },
        }}
        initialRouteName={initialRoute}
      >
        <Stack.Screen
          name="Landing"
          component={LandingScreen}
          options={{
            animationEnabled: false,
            gestureEnabled: false,
          }}
        />

        <Stack.Screen
          name="MainApp"
          component={HomeStack}
          options={{
            animationEnabled: false,
            gestureEnabled: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};