import React, { useState } from "react";
import { useSelector } from "react-redux";
import { StyleSheet, Text, View } from "react-native";
import { Color } from "../../theme";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';


const VoltValues = () => {
    const user = useSelector((state) => state.auth.user);
    const [simData, setSimData] = useState([{ name: 'AIRTEL', signalStrength: 2 }]);

    return (
        <>
            <View style={styles.rowCard}>
                <View style={{ ...styles.colCard, marginLeft: 4 }}>
                    <View style={styles.iconContainer}>
                        <FontAwesome6 name="bolt-lightning" size={11} color={Color.white} style={{ padding: 2, paddingLeft: 4, paddingRight: 4 }} />
                    </View>
                </View>
                <View style={{ ...styles.colCard, flex: 1, alignItems: "flex-start" }}>
                    <Text style={{...styles.starterName, fontSize:17}}>Volt Status</Text>
                </View>

            </View>

            <View style={styles.rowCard}>
                <View style={styles.row}>
                    <View style={{ ...styles.colCard, flex: 1, alignItems: "flex-start" }}>
                        <Text style={styles.starterName}>I/P    : <Text style={{ ...styles.starterName, color: Color.secondaryDark }}>000 V</Text></Text>
                    </View>
                    <View style={{ ...styles.colCard, flex: 1, alignItems: "flex-start" }}>
                        <Text style={styles.starterName}>SET            : <Text style={{ ...styles.starterName, color: Color.secondaryDark }}>[000]</Text></Text>
                    </View>
                </View>
            </View>

            <View style={styles.rowCard}>
                <View style={styles.row}>
                    <View style={{ ...styles.colCard, flex: 1, alignItems: "flex-start" }}>
                        <Text style={styles.starterName}>iDRY : <Text style={{ ...styles.starterName, color: Color.secondaryDark }}>[00] A</Text></Text>
                    </View>
                    <View style={{ ...styles.colCard, flex: 1, alignItems: "flex-start" }}>
                        <Text style={styles.starterName}>O/p [00] A : <Text style={{ ...styles.starterName, color: Color.secondaryDark }}>00 A</Text></Text>
                    </View>
                </View>
            </View>
        </>
    )
}

export default VoltValues;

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
        minWidth: 30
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