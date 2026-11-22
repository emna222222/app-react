import { View, Text } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import List from './Home/List';
import Group from './Home/Group';
import Setting from './Home/Setting';
const Tab=createBottomTabNavigator();
export default function Home(props) {
const UID =props.route.params.UID;

  return (
    <Tab.Navigator>
<Tab.Screen component={List} name='List' initialParams={{UID:UID}} />
<Tab.Screen component={Group}  name='Group'/>
<Tab.Screen component={Setting} name='Setting' initialParams={{UID:UID}} />
    </Tab.Navigator>
  )
}