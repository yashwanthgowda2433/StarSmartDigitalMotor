import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Image, ImageBackground, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Logo from '../components/Logo';
// import Header from '../components/Header';
import { Color } from '../theme';
import { useNavigation } from '@react-navigation/native';


const SplashScreen = () => {
    const navigation = useNavigation();
    const [showButton, setShowButton] = useState(false);
    useEffect(() => {
        const checkUser = async () => {
            // await AsyncStorage.setItem('user',"");
            const user = await AsyncStorage.getItem('user');
            if (user) {
                navigation.replace('Home')
                // navigation.replace('Home'); // Navigate to Home if user data exists
                // navigation.replace('Login'); // Navigate to Login if no user data

            } else {
                // navigation.replace('Login'); // Navigate to Login if no user data
            }
            setTimeout(() => {
                setShowButton(true)
            }, 2000);
        };

        const timer = setTimeout(checkUser, 2000);

        return () => clearTimeout(timer); // Cleanup timer on unmount
    }, [navigation]);

    return (
        <ImageBackground source={require('../../../assets/images/WaterBackground.png')} style={styles.container}>
            <Logo />
            <View style={styles.textContainer}>
                    <Text style={{textAlign:"center", fontSize:18}}>Smart Electric Starters </Text>
                    <Text style={{textAlign:"center", fontSize:18}}>for Submersible Motors</Text>
            </View>
            <View style={styles.loadingContainer}>
                {showButton ?
                    <TouchableOpacity onPress={()=>{navigation.navigate('AddStarter')}} style={styles.button}>
                            <Text style={{fontSize:18, color:Color.white, textAlign:"center"}}>Get Started</Text>
                    </TouchableOpacity>
                :
                    <>
                        <ActivityIndicator size="large" color={Color.primaryLight} />
                        <Text style={{ textAlign: "center", color:Color.white }}>Loading...</Text>
                    </>
                }
            </View>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        width: "100%",
        height: "100%",
        color: "#fff",
        flex: 1,

    },
    textContainer:{
        width:"100%"
    },
    loadingContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        margin: 30,
        marginBottom:40
    },
    button:{
        backgroundColor: Color.primaryDark,
        padding:12,
        borderRadius:10,

    }
});

export default SplashScreen;
