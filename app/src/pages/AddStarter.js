import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Image, ImageBackground, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import { useDispatch } from 'react-redux';

import Logo from '../components/Logo';
// import Header from '../components/Header';
import { Color } from '../theme';
import { login } from '../redux/features/authSlice';
import showToast from '../components/ShowToast';

const AddStarter = ({ navigation }) => {
    const dispatch = useDispatch();
    const [showButton, setShowButton] = useState(false);
    const [focusedField, setFocusedField] = useState(null);
    const [formValues, setFormValues] = useState({});
    const [formErrors, setFormErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const checkUser = async () => {
            const user = await AsyncStorage.getItem('user');
            if (user) {
                navigation.replace('Home'); // Navigate to Home if user data exists
                // navigation.replace('Login'); // Navigate to Login if no user data

            }

        };
        checkUser();

    }, [navigation]);

    function handleChange(key, value) {
        var data = {};
        data[key] = value;
        setFormValues(prev => ({ ...prev, [key]: value }))

    }

    async function handleSubmit() {
        try {

            if (formValues) {
                if (formValues.starterType == "" || formValues.starterType == null) {
                    setFormErrors(prev => ({ ...prev, starterType: "Please select Starter type!" }))
                    return;
                }else{
                    setFormErrors(prev => ({ ...prev, starterType: ""}))
                }
                console.log(formValues)
                if (formValues.starterName == "" || formValues.starterName == null) {
                    setFormErrors(prev => ({ ...prev, starterName: "Please enter Starter name!" }))
                    return;
                }else{
                    setFormErrors(prev => ({ ...prev, starterName: "" }))
                }

                console.log(formValues.starterName.toString().length)
                if (formValues.starterName.toString().length > 30) {
                    setFormErrors(prev => ({ ...prev, starterName: "You can enter upto 30 characters!" }))
                    return;
                }else{
                    setFormErrors(prev => ({ ...prev, starterName: "" }))
                }

                if (formValues.gsmNumber == "" || formValues.gsmNumber == null || formValues.gsmNumber.toString().length != 10) {
                    setFormErrors(prev => ({ ...prev, gsmNumber: "Please enter a valid 10-digit Phone number!" }))
                    return;
                }else{
                    setFormErrors(prev => ({ ...prev, gsmNumber: "" }))
                }
                setIsLoading(true);

                await AsyncStorage.setItem('user', JSON.stringify(formValues)); // Save user to storage
                const user = formValues;

                dispatch(login(user)); // Save user to Redux
                navigation.replace('Home'); // Redirect to Home
                setIsLoading(false);
                showToast("Successfully Loggedin!");

            }
        } catch (err) {
            console.log(err)
            setIsLoading(false);

            showToast("Failed to Login!");

        }

    }

    return (
        <ScrollView style={styles.container}>
            <Logo />

            <View style={styles.formContainer}>
                <View style={styles.inputRow}>
                    <Text style={styles.label}>Starter Type <Text style={styles.required}>*</Text></Text>
                    <View style={{ ...styles.inputDropdown, borderColor: focusedField === 'starterType' ? Color.primaryDark : formErrors?.starterType?Color.red:Color.lightgray, }}
                    >
                        <Picker
                            selectedValue={formValues?.starterType}
                            onValueChange={(itemValue) =>{
                                    handleChange('starterType', itemValue)
                                }
                            }
                            style={{ marginTop: -5, height: 54, marginBottom: -5 }}
                            onFocus={() => setFocusedField('starterType')}
                            onBlur={() => setFocusedField(null)}
                            itemStyle={{ borderRadius: 15, color: Color.primaryDark, fontSize: 17 }}
                        >
                            <Picker.Item label="Select" value="" />
                            <Picker.Item label="Single Phase Starter" value="Single Phase Starter" />
                            <Picker.Item label="Combined Starters" value="Combined Starters" />
                            <Picker.Item label="3 Phase Starters" value="3 Phase Starters" />

                        </Picker>
                    </View>
                    {formErrors?.starterType?<Text style={styles.required}>{formErrors?.starterType}</Text>:<></>}

                </View>

                <View style={styles.inputRow}>
                    <Text style={styles.label}>Starter Name <Text style={styles.required}>*</Text></Text>
                    <TextInput
                        style={{ ...styles.inputText, borderColor: focusedField === 'starterName' ? formErrors?.starterName?Color.red:Color.primaryDark : formErrors?.starterName?Color.red:Color.lightgray, }}
                        value={formValues?.starterName}
                        placeholder='Enter Starter Name'
                        onChangeText={(val) => { handleChange('starterName', val) }}
                        onFocus={() => setFocusedField('starterName')}
                        onBlur={() => setFocusedField(null)}
                    />
                    {formErrors?.starterName?<Text style={styles.required}>{formErrors?.starterName}</Text>:<></>}

                </View>

                <View style={styles.inputRow}>
                    <Text style={styles.label}>Starter GSM Number <Text style={styles.required}>*</Text></Text>
                    <TextInput
                        style={{ ...styles.inputText, borderColor: focusedField === 'gsmNumber' ? formErrors?.gsmNumber?Color.red:Color.primaryDark : formErrors?.gsmNumber?Color.red : Color.lightgray, }}
                        value={formValues?.gsmNumber}
                       keyboardType="number-pad"
                        placeholder='Enter Starter GSM Number'
                        onChangeText={(val) => { handleChange('gsmNumber', val) }}
                        onFocus={() => setFocusedField('gsmNumber')}
                        onBlur={() => setFocusedField(null)}
                    />
                    {formErrors?.gsmNumber?<Text style={styles.required}>{formErrors?.gsmNumber}</Text>:<></>}

                </View>

                <View style={styles.inputRow}>
                    <TouchableOpacity onPress={() => { isLoading?"":handleSubmit(); }} style={styles.button}>
                        <Text style={{ fontSize: 18, color: Color.white, textAlign: "center" }}>Add Starter</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        width: "100%",
        height: "100%",
        color: "#fff",
        flex: 1,
        backgroundColor: Color.secondary

    },
    textContainer: {
        width: "100%"
    },
    formContainer: {
        flex: 1,
        margin: 30,
        marginBottom: 20
    },
    inputRow: {
        flexDirection: "column",
        marginBottom: 20
    },
    label: {
        fontSize: 16,
        fontWeight: 500,
        color: "#444",
        marginLeft: 10,
        marginBottom: 3
    },
    inputDropdown: {
        backgroundColor: Color.white,
        borderColor: Color.lightgray,
        borderWidth: 2,
        paddingLeft: 10,
        paddingRight: 10,
        fontSize: 16,
        borderRadius: 10
    },
    inputText: {
        backgroundColor: Color.white,
        paddingTop: 12,
        paddingBottom: 12,
        padding: 20,
        borderColor: Color.lightgray,
        borderWidth: 2,
        fontSize: 16,
        borderRadius: 10
    },
    required: {
        color: Color.red
    },
    button: {
        backgroundColor: Color.primaryDark,
        padding: 12,
        borderRadius: 10,
        marginTop: 10

    }
});

export default AddStarter;
