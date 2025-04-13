import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Color } from "../../theme";
import { useSelector } from "react-redux";

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import TitleCard from './TitleCard';
import TimerCard from './TimerCard';
import VoltValues from './VoltValues';
import StartCard from './StartCard';

const Home = () => {
    
    return (
        <View style={styles.bodyContainer}>
            <View style={styles.card}>
                <TitleCard />
            </View>

            <View style={styles.card}>
                <TimerCard />
            </View>

            <View style={styles.card}>
                <StartCard />
            </View>

            <View style={styles.card}>
                <VoltValues />
            </View>

        </View>
    )
}

export default Home;

const styles = StyleSheet.create({
    bodyContainer: {
        width: "100%",
        flexDirection: "column",
        padding: 20
    },
    card: {
        backgroundColor: Color.white,
        paddingTop: 15,
        paddingBottom: 15,

        paddingLeft: 15,
        paddingRight: 15,
        margin: 5,
        marginBottom: 15,
        borderRadius: 10,
        // iOS shadow
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        // Android shadow
        elevation: 5,
    },
    
})