import React, { useEffect } from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useDispatch, useSelector } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Updates from 'expo-updates';

import SplashScreen from './pages/SplashScreen';
import AddStarter from './pages/AddStarter';
import HomeScreen from './pages/HomeScreen';


const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function AppNavigator() {
  

    return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen}/>
        <Stack.Screen name="AddStarter" component={AddStarter} />
        <Stack.Screen name="Home" component={HomeScreen} />

        {/* <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Valve" component={ValveScreen} />
  
        <Stack.Screen name="Map" component={MapScreen} />
        <Stack.Screen name="Report" component={ReportScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="Notifications" component={Notifications} /> */}
      </Stack.Navigator>
    )
}

export default function App() {
    const dispatch = useDispatch();
    const user = useSelector((state) => state.auth.user);

    const checkForUpdates = async () => {
        try {
            const update = await Updates.checkForUpdateAsync();
            //   Alert.alert('IS Update available?', '::'+update.isAvailable, [
            //     { text: 'ok', onPress: () => {console.log('OK pressed')} }
            //   ]);
            if (update.isAvailable) {
                await Updates.fetchUpdateAsync();
                await Updates.reloadAsync();
                // Alert.alert('Update available', 'Restart the app to apply the update.', [
                //   { text: 'Restart', onPress: () => Updates.reloadAsync() }
                // ]);
            }
        } catch (e) {
            console.log(e);
            
        }
    };

    useEffect(() => {

        checkForUpdates();

        const checkLogin = async () => {
            const userData = await AsyncStorage.getItem('user');
            if (userData) {
                dispatch(login(JSON.parse(userData)));
            }
        };
        checkLogin();
    }, [dispatch]);
    return (
        
        <AppNavigator />
           
    );
}