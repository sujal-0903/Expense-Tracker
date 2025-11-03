import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import BottomTabs from './BottomTabs'

const Appnavigator = () => {
  return (
    <NavigationContainer>
        <BottomTabs />
    </NavigationContainer>
  )
}

export default Appnavigator