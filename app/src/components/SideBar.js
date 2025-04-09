import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Color } from "../theme";

import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { Menu, MenuItem } from 'react-native-material-menu';

import Icon from 'react-native-vector-icons/FontAwesome';
import Icon6 from 'react-native-vector-icons/FontAwesome6';
import MaterialCommunity from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import AsyncStorage from "@react-native-async-storage/async-storage";

const sideBar = ({ handleLogout }) => {
    const navigation = useNavigation();
    const dispatch = useDispatch();

    const user = useSelector((state) => state.auth.user);
    console.log(user)
    const [menuVisible, setMenuVisible] = useState(false);

    useEffect(() => {

    }, [user, navigation])


    return (

        <ScrollView style={styles.bodyContainer}>
            <View style={styles.starterContainer}>
                <View style={styles.starterText}>
                    <Text style={{ color: "#808bba", fontSize: 18, fontWeight: 600 }}>Starter</Text>
                </View>
                <View style={styles.starterButton}>
                    <View style={styles.starterIcon}>
                        <View style={styles.starterIconCont}>
                            <MaterialCommunityIcons name="pump" size={22} color={Color.white} />
                            <Entypo name="dot-single" style={styles.starterIcon2} size={32} color={Color.green} />
                        </View>
                    </View>
                    <Text style={{ color: Color.white, textAlign: "center", fontWeight: 600, fontSize: 19 }}>{user?.starterName ? user?.starterName : "Empty"}</Text>

                    <View style={styles.arrowDown}>
                        <Menu
                            visible={menuVisible}
                            anchor={
                                <TouchableOpacity
                                    onPress={() => setMenuVisible(true)}
                                >
                                    {menuVisible ?
                                        <MaterialCommunity name="keyboard-arrow-up" size={20} color={Color.white} />
                                        :
                                        <MaterialCommunity name="keyboard-arrow-down" size={20} color={Color.white} />
                                    }

                                </TouchableOpacity>
                            }
                            onRequestClose={() => setMenuVisible(false)}
                            style={{ marginTop: 20, marginLeft: -100 }}
                        >
                            <MenuItem onPress={handleLogout}>
                                <View style={{ flexDirection:"row", alignItems:"center" }}>
                                    <MaterialCommunity name="delete" size={16} color={Color.red} />
                                    <Text style={{ color: Color.red, textAlign: "center", fontSize:16}}> Delete</Text>
                                </View>
                            </MenuItem>
                        </Menu>
                    </View>

                </View>


            </View>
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


        </ScrollView>
    )
}

export default sideBar;

const styles = StyleSheet.create({
    bodyContainer: {
        width: "100%",
        height: "100%",
        alignContent: "center",
        // justifyContent:"center",
        flexDirection: "column",
        padding: 30
    },
    starterContainer: {
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column"
    },
    starterIcon: {
        position: "absolute",
        left: 0,
        marginLeft: 10
    },
    starterIconCont: {
        position: "relative"
    },
    starterIcon2: {
        position: "absolute",
        left: 0,
    },
    arrowDown: {
        position: "absolute",
        right: 0,
        marginRight: 10
    },
    starterButton: {
        position: "relative",
        marginTop: 15,
        marginBottom: 20,
        padding: 20,
        paddingTop: 10,
        paddingBottom: 10,
        backgroundColor: Color.secondaryDark,
        width: "100%",
        justifyContent: "center",
        borderRadius: 9,
        textAlign: "center"
    },
    card: {
        padding: 10,
        borderRadius: 8,
        marginBottom: 15,
        flexDirection: "row",
        justifyContent: "flex-start",
        alignContent: "center",
        alignItems: "center"
    },
    iconContainer: {
        marginRight: 10
    },
    tabText: {
        fontSize: 18,
        fontWeight: 700,
        color: Color.white
    }
})