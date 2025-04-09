import React, { useState, useEffect } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Color } from '../theme';
import Icon from 'react-native-vector-icons/FontAwesome';
import Icon6 from 'react-native-vector-icons/FontAwesome6';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import showToast from './ShowToast';


const Header = ({ isOpened, setIsOpened }) => {

    useEffect(() => {
        // showToast(isOpened)
    }, [])
    return (
        <View style={styles.container}>
            <View style={styles.headerRow}>
                <TouchableOpacity style={styles.navBar} onPress={() => { setIsOpened(!isOpened) }}>
                    <View>
                        {isOpened ?
                            <MaterialCommunityIcons name="close" size={28} color={Color.primaryDark} />
                            :
                            <Icon name="bars" size={26} color={Color.primaryDark} />
                        }
                    </View>
                </TouchableOpacity>
                <Image style={styles.logo} source={require('../../../assets/images/Star_logo.png')} />
            </View>

        </View>
    )
}

export default Header;

const styles = StyleSheet.create({
    container: {
        width: "100%",
        backgroundColor: Color.white,
        paddingLeft: 20,
        paddingRight: 20,
        padding: 10,
        position: "absolute",
        top: 0,
        height: 60,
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
    headerRow: {
        flexDirection: "row",
        width: "100%",
        position: "relative",
        justifyContent: "center",
        position: "relative",
        alignContent: "center",
        alignItems: "center"
    },
    logo: {
        height: 40,
        resizeMode: 'contain',
    },
    navBar: {
        position: "absolute",
        left: 0,
        zIndex: 99
    }
})