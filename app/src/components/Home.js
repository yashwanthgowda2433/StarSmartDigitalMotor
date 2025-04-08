import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Color } from "../theme";

const Home  = ()=>{

    return (
        <View style={styles.bodyContainer}>
            <View style={styles.card}>
                <Text>Welcome</Text>
            </View>
            
        </View>
    )
}

export default Home;

const styles = StyleSheet.create({
    bodyContainer:{
        width:"100%",
        flexDirection:"column",
        padding:20
    },
    card:{
        backgroundColor:Color.white,
        padding:10,
        borderRadius:8,
    }
})