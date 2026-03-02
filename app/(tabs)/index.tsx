import React, { useRef, useState } from 'react';
import TopBar from "@/components/TopBar";
import SignToText from "@/components/SignToText";
import TextToSign from "@/components/TextToSign";
import { Text, TouchableOpacity, View, Animated, Easing } from "react-native";
import {Feather, MaterialCommunityIcons} from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function Index() {
    const rotateAnim = useRef(new Animated.Value(0)).current;
    const [mode, setMode] = useState("signToText");

    const handlePress = () => {
        rotateAnim.setValue(0);

        Animated.timing(rotateAnim, {
            toValue: 1,
            duration: 500,
            easing: Easing.linear,
            useNativeDriver: true,
        }).start();

        setMode(prev =>
            prev === "signToText" ? "textToSign" : "signToText"
        );
    };

    const spin = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ["0deg", "180deg"],
    });

    const gradientColors: [string, string] =
        mode === "signToText"
            ? ["#00BC7E", "#00BBA5"]
            : ["#BA4AF2", "#F039A5"];
    return (
        <>
            <TopBar/>
            <View className="flex-row mx-4 my-[10px] justify-between">
                <LinearGradient
                    colors={gradientColors}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    className="h-[76px] p-4 rounded-3xl overflow-hidden"
                >
                    <Text className={`text-sm font-medium justify-start ${
                        mode === "signToText"
                            ? "text-[#D0F6CD]"
                            : "text-[#EBE8FF]"
                    }`}>
                        Current Mode
                    </Text>
                    <TouchableOpacity
                        onPress={handlePress}
                        activeOpacity={0.58}
                        className="flex-row pb-2 items-start justify-between"
                    >
                        <View className="flex-row items-center gap-2">
                            <Text className="text-white text-xl font-semibold">
                                {mode === "signToText" ? "Sign Language" : "Text"}
                            </Text>
                            <View className="rotate-45">
                                <MaterialCommunityIcons name="arrow-top-right" size={28} color="white"/>
                            </View>
                            <Text className="text-white text-xl font-semibold">
                                {mode === "signToText" ? "Text" : "Sign Language"}
                            </Text>
                        </View>
                        <View
                            className={`bottom-[22px] ml-2 rounded-2xl h-16 w-16 justify-center items-center ${
                                mode === "signToText"
                                    ? "bg-[#0E8F74]"
                                    : "bg-[#C918A0]"
                            }`}
                        >
                            <Animated.View style={{ transform: [{ rotate: spin }] }}>
                                <Feather
                                    name="repeat"
                                    size={35}
                                    color="white"
                                />
                            </Animated.View>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>
                <LinearGradient
                    colors={['#715DFF', '#A24BFF']}
                    start={{ x: 0, y: 0.2 }}
                    end={{ x: 1, y: 0.8 }}
                    className="h-[76px] p-4 rounded-3xl overflow-hidden items-center justify-center"
                >
                    <TouchableOpacity className="justify-center items-center">
                        <Feather name="globe" size={30} color="white" />
                        <Text className="text-white font-semibold">English</Text>
                    </TouchableOpacity>
                </LinearGradient>
            </View>
            {mode === "signToText" ? (
                <SignToText/>
            ) : (
                <TextToSign/>
            )}
        </>
    );
}
