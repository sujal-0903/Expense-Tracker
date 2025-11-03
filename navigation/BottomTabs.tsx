import { View, Text } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import HomeScreen from '../screens/HomeScreen'
import HistoryScreen from '../screens/HistoryScreen'
import AddExpenseScreen from '../screens/AddExpenseScreen'
import { Ionicons } from '@expo/vector-icons'

const Tab = createBottomTabNavigator()

const BottomTabs = () =>(
      <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarShowLabel: false,
      tabBarActiveTintColor: '#007AFF',
    }}
  >
    <Tab.Screen
      name="Home"
      component={HomeScreen}
      options={{
        tabBarIcon: ({ color }) => <Ionicons name="home" size={22} color={color} />,
      }}
    />
    <Tab.Screen
      name="Add"
      component={AddExpenseScreen}
      options={{
        tabBarIcon: ({ color }) => <Ionicons name="add-circle" size={28} color={color} />,
      }}
    />
    <Tab.Screen
      name="History"
      component={HistoryScreen}
      options={{
        tabBarIcon: ({ color }) => <Ionicons name="time" size={22} color={color} />,
      }}
    />
  </Tab.Navigator>
)

export default BottomTabs