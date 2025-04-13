import React,{ useState } from "react";
import { useSelector } from "react-redux";
import { StyleSheet, Text, View } from "react-native";
import { Color } from "../../theme";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const TitleCard = ()=>{
    const user = useSelector((state) => state.auth.user);
    const [simData, setSimData] = useState([{ name: 'AIRTEL', signalStrength: 2 }]);

    return (
        <View style={styles.rowCard}>
                    <View style={{...styles.colCard, marginLeft:4}}>
                        <View style={styles.iconContainer}>
                            <MaterialCommunityIcons name="pump" size={16} color={Color.white} />
                        </View>
                    </View>
                    <View style={{ ...styles.colCard, flex: 1, alignItems: "flex-start" }}>
                        <Text style={styles.starterName}>{user?.starterName}</Text>
                    </View>
                    <View style={{...styles.colCard,alignItems:"flex-end"}}>
                        <MaterialIcons name="battery-6-bar" size={40} style={styles.batteryCont} color={Color.limegreen} />

                        <Text style={styles.batteryText}>{"90%"}</Text>
                    </View>
                    <View style={styles.colCard}>
                        {simData?.map((sim, index) => (
                            <View key={index} style={styles.simContainer}>
                                <Text style={styles.simLabel}>{sim.name}</Text>
                                <View style={styles.networkBars}>
                                    {[...Array(4)].map((_, i) => (
                                        <View
                                            key={i}
                                            style={[
                                                styles.bar,
                                                { opacity: i < sim.signalStrength ? 1 : 0.3 },
                                                { height: i == 0 ? 6 : i == 1 ? 8.5 : i == 2 ? 11.5 : 14 }
                                            ]}
                                        />
                                    ))}
                                </View>
                            </View>
                        ))}
                    </View>
            </View>
    )
}

export default TitleCard;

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
        minWidth:30
    },
    iconContainer:{
        padding:5,
        backgroundColor:Color.primaryDark,
        borderRadius:5
    },
    starterName:{
        fontSize: 18,
        fontWeight: 600,
        color: Color.primaryDark
    },
    batteryCont: {
        position:"absolute",
        right:0

    },
    batteryText:{
        fontSize:7.5,
        marginTop:5,
        marginRight:2
    },
    simContainer: {
        alignItems: 'center',
        marginHorizontal: 10,
    },
    simLabel: {
        fontSize: 12,
        fontWeight: 'bold',
    },
    networkBars: {
        flexDirection: 'row',
        alignItems: "baseline",
        marginTop: 5,
    },
    bar: {
        width: 5,
        height: 25,
        backgroundColor: Color.primaryDark,
        marginHorizontal: 2,
    },
})