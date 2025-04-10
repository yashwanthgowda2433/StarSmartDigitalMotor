import React, { useState, useMemo, useEffect } from "react";
import { ScrollView, StyleSheet, Text, View, PanResponder, Animated } from "react-native";
import { Color } from "../theme";

import Header from "../components/Header";
import SideBar from "../components/SideBar";
import Home from "../components/Home/Home";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useDispatch } from "react-redux";
import { logout } from '../redux/features/authSlice';
import { useNavigation } from "@react-navigation/native";

const HomeScreen = () => {
    const [isOpened, setIsOpened] = useState(false);
    const navigation = useNavigation();
    const dispatch = useDispatch();

    useEffect(() => {
        const checkUser = async () => {
            // await AsyncStorage.setItem('user',"");
            const user = await AsyncStorage.getItem('user');
            if (!user){
                navigation.replace('AddStarter'); // Navigate to Login if no user data
            }
            
        };

        checkUser()
        
    }, []);

    const panResponder = useMemo(() => PanResponder.create({
        onMoveShouldSetPanResponder: (_, gestureState) => {
          return Math.abs(gestureState.dx) > 20;
        },
        onPanResponderRelease: (_, gestureState) => {
          if (gestureState.dx > 30) {
            setIsOpened(true);
          } else if (gestureState.dx < -30) {
            setIsOpened(false);
          }
        },
    }), [setIsOpened]);

    const handleLogout = async () => {
        try{
            console.log(true);
            await AsyncStorage.removeItem('user');
            dispatch(logout());
            navigation.replace('AddStarter');
        }catch(err){
            console.log(err)
        }
    };

    return (

        <View 
           {...panResponder.panHandlers}
           style={isOpened ? { ...styles.rowContainer, width: "160%" } : { ...styles.rowContainer, width: "100%", }}
           >
            {isOpened ?
                <View style={styles.sideBar}>
                    <SideBar handleLogout={handleLogout}/>
                </View>
                : <></>
            }

            <View style={styles.container}>
                <Header isOpened={isOpened} setIsOpened={setIsOpened}/>
                <ScrollView style={styles.scrollContainer}>
                    <Home />
                </ScrollView>

            </View>
        </View>
    )
}

export default HomeScreen;

const styles = StyleSheet.create({
    rowContainer: {
        flexDirection: "row",
        height: "100%"
    },
    sideBar: {
        position: "relative",
        height: "100%",
        flex: 1,
        backgroundColor: "#2b355f"
    },
    container: {
        position: "relative",
        width: "100%",
        height: "100%",
        flex: 1,
        backgroundColor: Color.secondary
    },
    scrollContainer: {
        marginTop: 60,
        flex: 1,
        width: "100%",
        height: "100%"
    },


})

