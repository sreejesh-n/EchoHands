import { Stack } from "expo-router";
import './globals.css';
import {StatusBar} from "expo-status-bar";
import { useEffect } from "react";
import * as NavigationBar from "expo-navigation-bar";

export default function RootLayout() {
    useEffect(() => {
        async function setNavBar() {
            await NavigationBar.setButtonStyleAsync('dark');       // bottom icons dark
        }
        setNavBar();
    }, []);
    return (
        <>
            <StatusBar style="light"/>
            <Stack>
                <Stack.Screen
                    name="(tabs)"
                    options={{ headerShown: false }}
                />
            </Stack>
        </>
    );
}
