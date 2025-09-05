import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import React from 'react';

import Camara from './pages/Camara';
import Mapa from './pages/Mapa';
import Acelerometro from './pages/Acelerometro';
import Gradient from './pages/Gradient';

export default function Navegacion() {
  const Tab = createBottomTabNavigator();

  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Camara" component={Camara} />
        <Tab.Screen name="Mapa" component={Mapa} />
        <Tab.Screen name="Acelerometro" component={Acelerometro} />
        <Tab.Screen name="Gradient" component={Gradient} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
