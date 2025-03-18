import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import Logo from '../components/Logo';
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
    <View style={styles.container}>
      {/* <Logo/> */}
      <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#0000ff" />
      <Text>Loading...</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width:"100%",
    height:"100%",
    color:"#fff",
    flex: 1,
    backgroundColor:Color.primaryLight,
    justifyContent: 'center',
    position:'relative',
    alignItems: 'center',
  },
  loadingContainer:{
    position:'absolute',
    bottom:0,
    margin:20
  }
});

export default SplashScreen;
