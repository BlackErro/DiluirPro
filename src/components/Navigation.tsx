import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

// Importar as telas
import HomeScreen from '../screens/HomeScreen';
import DilutionScreen from '../screens/DilutionScreen';
import ConsumptionScreen from '../screens/ConsumptionScreen';
import CoatPlanningScreen from '../screens/CoatPlanningScreen';
import TimeControlScreen from '../screens/TimeControlScreen';
import ProductsScreen from '../screens/ProductsScreen';

import { TabParamList, RootStackParamList } from '../types/index';

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createStackNavigator<RootStackParamList>();

// Navegador de abas para as funcionalidades principais
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Calculator') {
            iconName = focused ? 'calculator' : 'calculator-outline';
          } else if (route.name === 'Planning') {
            iconName = focused ? 'layers' : 'layers-outline';
          } else if (route.name === 'Products') {
            iconName = focused ? 'library' : 'library-outline';
          } else if (route.name === 'Timer') {
            iconName = focused ? 'timer' : 'timer-outline';
          } else {
            iconName = 'help-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2196F3',
        tabBarInactiveTintColor: 'gray',
        headerStyle: {
          backgroundColor: '#2196F3',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen 
        name="Calculator" 
        component={HomeScreen} 
        options={{ title: 'Calculadora' }}
      />
      <Tab.Screen 
        name="Planning" 
        component={CoatPlanningScreen} 
        options={{ title: 'Planejamento' }}
      />
      <Tab.Screen 
        name="Products" 
        component={ProductsScreen} 
        options={{ title: 'Produtos' }}
      />
      <Tab.Screen 
        name="Timer" 
        component={TimeControlScreen} 
        options={{ title: 'Cronômetro' }}
      />
    </Tab.Navigator>
  );
}

// Navegador principal com stack
export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#2196F3',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={TabNavigator} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Dilution" 
          component={DilutionScreen} 
          options={{ title: 'Cálculo de Diluição' }}
        />
        <Stack.Screen 
          name="Consumption" 
          component={ConsumptionScreen} 
          options={{ title: 'Cálculo de Consumo' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}