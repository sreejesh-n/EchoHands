import { Text } from 'react-native'
import React from 'react';
import {SafeAreaView} from "react-native-safe-area-context";
import { LinearGradient } from 'expo-linear-gradient'

const TopBar = () => {
    return (
        <LinearGradient
            colors={['#5139F6', '#9711FA']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            className="h-32 items-center"
        >
            <SafeAreaView className="items-center pt-3">
                <Text className="text-white text-3xl font-semibold leading-tight tracking-wider">
                    EchoHands
                </Text>

                <Text className="text-[#D3D1FE] text-sm leading-tight tracking-wide">
                    Where Every Hand Speaks
                </Text>
            </SafeAreaView>
        </LinearGradient>
    );
};

export default TopBar;