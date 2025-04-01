import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Image, ImageBackground, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Logo from '../components/Logo';
// import Header from '../components/Header';
import { Color } from '../theme';

const AddStarter = ({ navigation }) => {
    const [showButton, setShowButton] = useState(false);
    useEffect(() => {
        const checkUser = async () => {
            const user = await AsyncStorage.getItem('user');
            if (user) {
                // navigation.replace('Home'); // Navigate to Home if user data exists
                // navigation.replace('Login'); // Navigate to Login if no user data

            }
            
        };

    }, [navigation]);

    return (
        <View style={styles.container}>
            <Logo />
            
            <View style={styles.loadingContainer}>
                
                    <TouchableOpacity onPress={()=>{}} style={styles.button}>
                            <Text style={{fontSize:18, color:Color.white, textAlign:"center"}}>Add Starter</Text>
                    </TouchableOpacity>
               
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: "100%",
        height: "100%",
        color: "#fff",
        flex: 1,
        backgroundColor: Color.secondary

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

export default AddStarter;
