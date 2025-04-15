import React, { useState } from "react";
import { useSelector } from "react-redux";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Color } from "../../theme";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import FontAwesome from 'react-native-vector-icons/FontAwesome';


const RefreshCard = () => {
    const user = useSelector((state) => state.auth.user);
    const [simData, setSimData] = useState([{ name: 'AIRTEL', signalStrength: 2 }]);

    return (
        <>
            <View style={styles.rowCard}>
                <TouchableOpacity style={{ ...styles.colCard, alignItems:"flex-start",flex: 1, marginLeft: 0 }}>
                    {/* <View style={{...styles.iconContainer, backgroundColor:Color.transparent}}> */}
                        <MaterialIcons name="headset-mic" size={36} color={Color.primaryDark} style={{ fontWeight:"bold" }} />
                    {/* </View> */}
                </TouchableOpacity>
                <TouchableOpacity style={{ ...styles.colCard, alignItems: "flex-start", marginRight:10 }}>
                    <Text style={{...styles.starterName, fontSize:12}}>Last Refreshed : 16/Apr 12:06</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{ ...styles.colCard, marginLeft: 4 }}>
                    <View style={{...styles.iconContainer, backgroundColor:Color.secondaryDark}}>
                        <FontAwesome name="refresh" size={24} color={Color.white} style={{ padding: 2, paddingLeft: 4, paddingRight: 4 }} />
                    </View>
                </TouchableOpacity>

            </View>
        </>
    )
}

export default RefreshCard;

const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
        marginTop: 10
    },
    rowCard: {
        flexDirection: "row",
        width: "100%"
    },
    colCard: {
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        marginLeft: 10,
        position: "relative",
        minWidth: 30,
        
    },
    iconContainer: {
        padding: 5,
        backgroundColor: Color.primaryDark,
        borderRadius: 5
    },
    starterName: {
        fontSize: 15,
        fontWeight: 600,
        color: Color.black
    },

})