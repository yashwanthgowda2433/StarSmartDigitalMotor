import React, { useState, useEffect } from "react";

import { useSelector } from "react-redux";
import { StyleSheet, Text, View, Dimensions, TouchableOpacity } from "react-native";
import { Color } from "../../theme";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import Svg, { Circle, Line, Polygon, Text as SvgText } from 'react-native-svg';

const { width } = Dimensions.get('window');
const CLOCK_SIZE = 350 * 0.35;
const CENTER = CLOCK_SIZE / 2;
const RADIUS = CENTER - 10;

const TimerCard = () => {
    const user = useSelector((state) => state.auth.user);

    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const getCoordinates = (length, angle) => {
        const rad = (Math.PI / 180) * angle;
        const x = CENTER + length * Math.sin(rad);
        const y = CENTER - length * Math.cos(rad);
        return { x, y };
    };

    const seconds = time.getSeconds();
    const minutes = time.getMinutes();
    const hours = time.getHours() % 12;

    const secAngle = seconds * 6;
    const minAngle = minutes * 6 + seconds * 0.1;
    const hourAngle = hours * 30

    const secPos = getCoordinates(RADIUS * 0.9, secAngle);
    const minPos = getCoordinates(RADIUS * 0.95, minAngle);
    const hourPos = getCoordinates(RADIUS * 0.95, hourAngle);

    const getHandTrianglePoints = (angleDeg, length, width, offsetFromCenter ) => {
        if (offsetFromCenter === undefined) {
            offsetFromCenter = 39;
        }

        const angle = (Math.PI / 180) * angleDeg;

        // Starting base point (on the border instead of center)
        const baseX = CENTER + offsetFromCenter * Math.sin(angle);
        const baseY = CENTER - offsetFromCenter * Math.cos(angle);

        const tipX = CENTER + (offsetFromCenter + length) * Math.sin(angle);
        const tipY = CENTER - (offsetFromCenter + length) * Math.cos(angle);

        const leftX = baseX + width * Math.cos(angle);
        const leftY = baseY + width * Math.sin(angle);

        const rightX = baseX - width * Math.cos(angle);
        const rightY = baseY - width * Math.sin(angle);

        return `${leftX},${leftY} ${tipX},${tipY} ${rightX},${rightY}`;
    };

    return (
        <View style={styles.rowCard}>
            <View style={styles.colCard1}>

                <View style={styles.timeCircle}>
                    <Svg height={CLOCK_SIZE} width={CLOCK_SIZE}>
                        <Circle cx={CENTER} cy={CENTER} r={RADIUS - 8} stroke={Color.secondaryDark} strokeWidth="8" fill="#f9f9f9" />


                        {[...Array(60)].map((_, i) => {
                            const angle = i * 6;
                            const outer = getCoordinates(RADIUS, angle);
                            const inner = getCoordinates(RADIUS + 5, angle);
                            return (
                                <Line
                                    key={i}
                                    x1={inner.x}
                                    y1={inner.y}
                                    x2={outer.x}
                                    y2={outer.y}
                                    stroke="#000"
                                    strokeWidth="2"
                                />
                            );
                        })}

                        {[...Array(12)].map((_, i) => {
                            const angle = i * 30;
                            const outer = getCoordinates(RADIUS, angle);
                            const inner = getCoordinates(RADIUS + 8, angle); // Increased length
                            return (
                                <Line
                                    key={i}
                                    x1={inner.x}
                                    y1={inner.y}
                                    x2={outer.x}
                                    y2={outer.y}
                                    stroke={Color.secondaryDark} // Changed color
                                    strokeWidth="2"
                                />
                            );
                        })}



                        <Circle cx={CENTER} cy={CENTER} r={RADIUS - 12} fill={Color.secondary} />
                        <SvgText
                            x={CENTER}
                            y={CENTER + 6} // +6 to vertically center the text better
                            fontSize="26"
                            fontWeight={800}
                            fill={Color.primaryDark}
                            textAnchor="middle" // horizontal centering
                        >
                            {`${String(time.getHours()).padStart(2, '0')}:${String(time.getMinutes()).padStart(2, '0')}`}
                        </SvgText>
                        <Polygon points={getHandTrianglePoints(hourAngle, RADIUS * 0.12, 4)} fill={Color.primaryDark} />

                        {/* Minute hand triangle */}
                        <Polygon points={getHandTrianglePoints(minAngle, RADIUS * 0.18, 2.5)} fill={Color.primaryDark} />
                    </Svg>
                </View>

            </View>
            <View style={styles.colCard2}>
                <View style={styles.row}>
                    <View style={{width:"100%",flexDirection:"column",alignItems:"center",justifyContent:"center" }}>
                        <Text style={styles.headingText}>Status : <Text style={styles.ansText}>Healthy</Text></Text>
                        
                    </View>
                </View>
                <View style={{...styles.row, marginTop:15, justifyContent:"space-around", alignItems:"center"}}>
                    <TouchableOpacity style={styles.manualButton}>
                        <Text style={{color:Color.white, fontWeight:500}}>Manual</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.autoButton}>
                        <Text style={{color:Color.primaryDark, fontWeight:500}}>Auto</Text>
                    </TouchableOpacity>
                </View>
            </View>

        </View>
    )
}

export default TimerCard;

const styles = StyleSheet.create({
    rowCard: {
        flexDirection: "row",
        width: "100%"
    },
    colCard1: {
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        marginLeft: 10,
        position: "relative",
        width: "42%",
        marginLeft:-1
    },
    colCard2: {
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        marginLeft: 10,
        position: "relative",
        width: "50%"
    },
    row: {
        flexDirection: "row",
        ustifyContent: "center",
        alignItems: "center",
        alignContent: "center",
        width: "100%"
    },
    headingText: {
        fontSize:18,
        fontWeight:600,
        color: Color.primaryDark
    },
    ansText: {
        color: Color.limegreen
    },
    manualButton: {
        padding: 10,
        backgroundColor: Color.primaryDark,
        borderRadius:7,
        minWidth:50,
        alignItems:"center",
        marginRight:15
    },
    autoButton: {
        padding: 10,
        backgroundColor: Color.lightgray,
        borderRadius:7,
        minWidth:70,
        alignItems:"center",


    }
});