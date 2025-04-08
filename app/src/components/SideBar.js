import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Color } from "../theme";

import Icon from 'react-native-vector-icons/FontAwesome';
import Icon6 from 'react-native-vector-icons/FontAwesome6';
import MaterialCommunity from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const sideBar = ({})=>{

    return (
        <View style={styles.bodyContainer}>
            <TouchableOpacity style={styles.card}>
                <View style={styles.iconContainer}>
                    <MaterialCommunity name="app-settings-alt" size={22} color={Color.white} />
                </View>
                <Text style={styles.tabText}>System</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.card}>
                <View style={styles.iconContainer}>
                    <MaterialCommunity name="access-time" size={22} color={Color.white} />
                </View>
                <Text style={styles.tabText}>Daily Timers</Text>
            </TouchableOpacity>


            <TouchableOpacity style={styles.card}>
                <View style={styles.iconContainer}>
                    <Icon name="book" size={22} color={Color.white} />
                </View>
                <Text style={styles.tabText}>Activity Report</Text>
            </TouchableOpacity>


            <TouchableOpacity style={styles.card}>
                <View style={styles.iconContainer}>
                    <MaterialCommunityIcons name="cellphone-information" size={24} color={Color.white} />
                </View>
                <Text style={styles.tabText}>System Info</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.card}>
                <View style={styles.iconContainer}>
                    <MaterialCommunity name="shield" size={22} color={Color.white} />
                </View>
                <Text style={styles.tabText}>Protection</Text>
            </TouchableOpacity>

           
        </View>
    )
}

export default sideBar;

const styles = StyleSheet.create({
    bodyContainer:{
        width:"100%",
        height:"100%",
        alignContent:"center",
        // justifyContent:"center",
        flexDirection:"column",
        padding:30
    },
    card:{
        padding:10,
        borderRadius:8,
        marginBottom:15,
        flexDirection:"row",
        justifyContent:"flex-start",
        alignContent:"center",
        alignItems:"center"
    },
    iconContainer:{
        marginRight:10
    },
    tabText:{
        fontSize:18,
        fontWeight:700,
        color:Color.white
    }
})