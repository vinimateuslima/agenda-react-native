import Checkbox from 'expo-checkbox';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableHighlight, View } from 'react-native';


interface cardProps {
    texto: string,
    checked: boolean,
    funcao: Function
}

const Card = ({ texto, checked, funcao }: cardProps) => {





    const [isChecked, setChecked] = useState(checked);

    async function onPressButton() {



        setChecked(!isChecked)


        funcao()

        console.log("Checked:", !isChecked);
    }

    return (
        <View style={styles.card}>
            <View style={styles.cardTextContainer}><Text numberOfLines={1} ellipsizeMode="tail" style={[styles.cardText, isChecked && {textDecorationLine: "line-through"}]}>{texto}</Text></View>
            <TouchableHighlight onPress={onPressButton} underlayColor="white">
                <View style={styles.checkboxContainer} >

                    <Checkbox value={isChecked} />
                </View>
            </TouchableHighlight>
        </View>
    )
}

const styles = StyleSheet.create({

    card: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: "white",
        height: 80,
        borderRadius: 10,
        borderColor: "gray",
        borderWidth: 2,
        paddingLeft: 20,
        paddingTop: 20,
        paddingBottom: 20
    },

    cardTextContainer: {
        width: 250
    },

    cardText: {
        fontSize: 20,

    },

    checkboxContainer: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        width: 60,
        height: "100%",
    }



})

export default Card