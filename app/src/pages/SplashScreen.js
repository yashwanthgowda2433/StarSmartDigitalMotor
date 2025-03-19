import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Image, ImageBackground } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Logo from '../components/Logo';
// import Header from '../components/Header';
import { Color } from '../theme';

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    const checkUser = async () => {
      const user = await AsyncStorage.getItem('user');
      if (user) {
        // navigation.replace('Home'); // Navigate to Home if user data exists
        // navigation.replace('Login'); // Navigate to Login if no user data

      } else {
        // navigation.replace('Login'); // Navigate to Login if no user data
      }
    };

    const timer = setTimeout(checkUser, 2000);

    return () => clearTimeout(timer); // Cleanup timer on unmount
  }, [navigation]);

  return (
    <ImageBackground source={require('../../../assets/images/icon.png')} style={styles.container}>
      <Logo/>
      <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Color.primaryDark} />
          <Text style={{textAlign:"center"}}>Loading...</Text>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    width:"100%",
    height:"100%",
    color:"#fff",
    flex: 1,
    
  },
  loadingContainer:{
    position:'absolute',
    bottom:0,
    left:0,
    right:0,
    margin:20
  }
});

export default SplashScreen;
