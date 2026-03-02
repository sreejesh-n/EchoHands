import {View, Text, Pressable, TouchableOpacity} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useState, useEffect, useCallback } from "react";
import {LinearGradient} from "expo-linear-gradient";
import {Ionicons} from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/core";

export default function SignToText() {
    const [facing, setFacing] = useState<"back" | "front">("back");
    const [permission, requestPermission] = useCameraPermissions();
    const [isActive, setIsActive] = useState(true);

    useEffect(() => {
        setIsActive(false);
    }, []);

    useFocusEffect(
        useCallback(() => {
            return () => {
                setIsActive(false);
            };
        }, [])
    );


    if (!permission) {
        return <View className="flex-1 bg-black" />;
    }

    if (!permission.granted) {
        return (
            <View className="flex-1 justify-center items-center px-6">
                <Text className="text-white text-lg mb-4">
                    Camera permission required
                </Text>
                <Pressable
                    onPress={requestPermission}
                    className="bg-blue-500 px-6 py-3 rounded-xl"
                >
                    <Text className="text-white font-semibold">
                        Grant Permission
                    </Text>
                </Pressable>
            </View>
        );
    }

    return (
        <View className="flex-1">
            <LinearGradient
                colors={['#1A2539', '#10182C']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="flex-1 mx-4 mb-[110px] rounded-3xl overflow-hidden"
            >
                {isActive && (
                    <CameraView
                        style={{ flex: 1 }}
                        facing={facing}
                    />
                )}

                {!isActive && (
                    <View className="absolute inset-0 justify-center items-center">
                        <Ionicons
                            name="videocam-outline"
                            color="#314158"
                            size={84}
                        />
                    </View>
                )}

            </LinearGradient>

            {/* Controls */}
            <View className="absolute bottom-[126px] flex-row w-full justify-center items-center gap-4">
                {isActive && (
                    <TouchableOpacity
                        onPress={() =>
                            setFacing((current) =>
                                current === "back" ? "front" : "back"
                            )
                        }
                        className="absolute left-28 w-14 h-14 rounded-full bg-white/20 justify-center items-center"
                    >
                        <Ionicons
                            name="camera-reverse-outline"
                            size={32}
                            color="white"
                        />
                    </TouchableOpacity>
                )}
                <Pressable
                    onPress={() => setIsActive(!isActive)}
                    className="w-[78px] h-[78px] rounded-full bg-white/20 items-center justify-center"
                >
                    <Ionicons
                        name={isActive ? "stop-circle-outline" : "radio-button-on"}
                        size={80}
                        color={isActive ? "red" : "white"}
                        style={{
                            transform: [
                                { translateX: -1 },
                                { translateY: -2 }
                            ],
                        }}
                    />
                </Pressable>
            </View>
        </View>
    );
}