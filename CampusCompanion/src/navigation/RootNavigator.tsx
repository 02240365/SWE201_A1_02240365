import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import BottomTabNavigator from './BottomTabNavigator';
import ContactDetailsScreen from '../screens/ContactDetailsScreen';
import NoticeDetailsScreen from '../screens/NoticeDetailsScreen';
import { Contact, Notice } from '../types';
import { useTheme } from '../context/ThemeContext';

export type RootStackParamList = {
  MainTabs: undefined;
  ContactDetails: { contact: Contact };
  NoticeDetails: { notice: Notice };
};

const Stack = createStackNavigator<RootStackParamList>();

const RootNavigator: React.FC = () => {
  const { theme } = useTheme();

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
        <Stack.Screen 
          name="ContactDetails" 
          component={ContactDetailsScreen}
          options={{
            headerShown: true,
            title: 'Contact Details',
            headerStyle: { backgroundColor: theme.colors.surface },
            headerTintColor: theme.colors.text,
          }}
        />
        <Stack.Screen 
          name="NoticeDetails" 
          component={NoticeDetailsScreen}
          options={{
            headerShown: true,
            title: 'Notice Details',
            headerStyle: { backgroundColor: theme.colors.surface },
            headerTintColor: theme.colors.text,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;