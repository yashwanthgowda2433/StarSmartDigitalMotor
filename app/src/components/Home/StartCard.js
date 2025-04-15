import React,{ useState } from "react";
import { useSelector } from "react-redux";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Color } from "../../theme";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const StartCard = ()=>{
    const user = useSelector((state) => state.auth.user);
    const [simData, setSimData] = useState([{ name: 'AIRTEL', signalStrength: 2 }]);

    return (
        <View style={styles.rowCard}>
                    <View style={{...styles.colCard, marginLeft:0, alignItems:"flex-end", marginRight:10 }}>
                        <TouchableOpacity style={styles.startButton}>
                            <FontAwesome name="power-off" size={32} color={Color.white} />
                            <Text style={{color:Color.white, fontWeight:600}}>ON</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={{ ...styles.colCard, alignItems:"flex-start", marginLeft:10 }}>
                        <TouchableOpacity style={styles.stopButton}>
                            <FontAwesome name="power-off" size={32} color={Color.white} />
                            <Text style={{color:Color.white, fontWeight:600}}>OFF</Text>
                        </TouchableOpacity>
                    </View>
                    
            </View>
    )
}

export default StartCard;

const styles = StyleSheet.create({
    rowCard: {
        flexDirection: "row",
        width: "100%"
    },
    colCard: {
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        position:"relative",
        width:"47%"
    },
    startButton:{
        width:90,
        height:90,
        paddingTop:10,
        justifyContent:"center",
        flexDirection:"column",
        alignItems:"center",
        backgroundColor: Color.limegreen,
        borderRadius:"50%",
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
    stopButton: {
        width:90,
        height:90,
        paddingTop:10,
        marginRight:25,
        justifyContent:"center",
        flexDirection:"column",
        alignItems:"center",
        backgroundColor: Color.indianred,
        borderRadius:"50%",
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        // Android shadow
        elevation: 5,
    }
    
})