import React, {useState, useEffect} from "react";

import { useSelector } from "react-redux";
import { StyleSheet, Text, View } from "react-native";
import { Color } from "../../theme";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const TimerCard = ()=>{
    const user = useSelector((state) => state.auth.user);

    return (
        <View style={styles.rowCard}>
            <View style={styles.colCard}>
                <View style={styles.hourCircle}>
                    <View style={styles.minuteCircle}>
                        <View style={styles.timeCircle}></View>
                    </View>
                </View>
            </View>
            <View style={styles.colCard}><Text>Timer</Text></View>

        </View>
    )
}

export default TimerCard;

const styles = StyleSheet.create({
    rowCard: {
        flexDirection: "row",
        width: "100%"
    },
    colCard: {
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        marginLeft:10,
        position:"relative",
        width:"50%"
    },
});