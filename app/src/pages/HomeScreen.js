import React, { useState, useMemo } from "react";
import { ScrollView, StyleSheet, Text, View, PanResponder, Animated } from "react-native";
import { Color } from "../theme";

import Header from "../components/Header";
import SideBar from "../components/SideBar";
import Home from "../components/Home";
const HomeScreen = () => {
    const [isOpened, setIsOpened] = useState(false);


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

    return (

        <View 
           {...panResponder.panHandlers}
           style={isOpened ? { ...styles.rowContainer, width: "160%" } : { ...styles.rowContainer, width: "100%", }}
           >
            {isOpened ?
                <View style={styles.sideBar}>
                    <SideBar />
                </View>
                : <></>
            }

            <View style={styles.container}>
                <Header isOpened={isOpened} setIsOpened={setIsOpened} />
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
        backgroundColor: Color.primaryDark
    },
    container: {
        position: "relative",
        width: "100%",
        height: "100%",
        flex: 1,
        backgroundColor: Color.primaryLight
    },
    scrollContainer: {
        marginTop: 60,
        flex: 1,
        width: "100%",
        height: "100%"
    },


})

