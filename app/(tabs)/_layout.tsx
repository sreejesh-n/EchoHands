import React from 'react';
import {Image, Text, View} from 'react-native';
import {Tabs} from "expo-router";
import {icons} from "@/constants/icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TabIcon = ({focused, icon, title}: any) => {
    if (focused) {
        return (
            <View
                className="justify-center items-center p-1 mt-8 rounded-xl bg-light-300 h-[64] w-28"
            >
                <Image
                    source={icon}
                    tintColor="#4F39F6"
                    className="size-9"
                />
                <Text
                    className="text-accent text-base font-medium"
                >
                    {title}
                </Text>
            </View>
        )
    }
    return (
        <View className="size-full justify-center items-center mt-8 rounded-full p-1 h-16 w-28">
            <Image
                source={icon}
                tintColor="#A8B5DB"
                className="size-9"
            />
            <Text
                className="text-light-200 text-base font-medium"
            >
                {title}
            </Text>
        </View>
    )
}

const _Layout = () => {
    const insets = useSafeAreaInsets();
    return (
        <Tabs
            screenOptions={{
                tabBarShowLabel: false,
                tabBarItemStyle: {
                    width: '100%',
                    height: '100%',
                    justifyContent: 'center',
                    alignItems: 'center',
                },
                tabBarStyle: {
                    height: 70 + insets.bottom,
                    paddingTop: 4,
                    paddingBottom: insets.bottom,
                }
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Translate',
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon
                            focused={focused}
                            icon={icons.translate}
                            title="Translate"
                        />
                    )
                }}
            />
            <Tabs.Screen
                name="history"
                options={{
                    title: 'History',
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon
                            focused={focused}
                            icon={icons.clock}
                            title="History"
                        />
                    )
                }}
            />
            <Tabs.Screen
                name="settings"
                options={{
                    title: 'Settings',
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon
                            focused={focused}
                            icon={icons.settings}
                            title="Settings"
                        />
                    )
                }}
            />
        </Tabs>
    );
};

export default _Layout;