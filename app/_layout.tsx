import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Provider } from 'react-redux';

import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
// import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';
import App from './src/App';
import store from './src/redux/store';
import { StatusBar } from 'react-native';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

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
        <ThemeProvider value={DefaultTheme}>
            <Provider store={store}>
                <App />
            </Provider>

        </ThemeProvider>
    );
}
