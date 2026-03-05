
import { StackNavigator } from './src/navigator/StackNavigator';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

const App = () => {
  return (
    <NavigationContainer >
      <StackNavigator />
    </NavigationContainer>
  );
}
export default App; 
