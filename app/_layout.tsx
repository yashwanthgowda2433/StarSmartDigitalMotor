import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Provider, useDispatch } from 'react-redux';

import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
// import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';
import App from './src/App';
import store from './src/redux/store';
import { StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { login } from './src/redux/features/authSlice';


// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();


// LoginHandler component handles login logic
const LoginHandler = ({ children }) => {
    const dispatch = useDispatch();

    useEffect(() => {
        const checkLogin = async () => {
            try {
                const user = await AsyncStorage.getItem('user');
                if (user) {
                    dispatch(login(JSON.parse(user)));
                }
            } catch (error) {
                console.error('Error checking login:', error);
            }
        };
        checkLogin();
    }, [dispatch]);

    return <>{children}</>; // Render children after login check
};


export default function RootLayout() {
    const colorScheme = useColorScheme();
    const [loaded] = useFonts({
        SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    });

    useEffect(() => {
        if (loaded) {
            SplashScreen.hideAsync();
        }

        if (colorScheme === 'dark') {
            // if(Platform.OS == "android"){
            StatusBar.setBackgroundColor('#666');
            // }
            StatusBar.setBarStyle('light-content')
        } else {
            // if(Platform.OS == "android"){
            StatusBar.setBackgroundColor('#ffff');
            // }
            StatusBar.setBarStyle('dark-content')
        }
    }, [loaded, colorScheme]);

    if (!loaded) {
        return null;
    }

    return (
        // <ThemeProvider value={DefaultTheme}>
            <Provider store={store}>
                <LoginHandler>
                    <App />
                </LoginHandler>
            </Provider>
        // </ThemeProvider>
    );
}
