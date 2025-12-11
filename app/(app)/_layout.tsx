import { useAuth } from '@/context/AuthContext'
import { Redirect, Tabs } from 'expo-router'
import React from 'react'
import { ActivityIndicator, StyleSheet, View } from 'react-native'

const AppLayout = () => {
    const {status} = useAuth()

    if (status == "checking"){
        return (
            <View style={{
                flex:1,
                alignItems:'center',
                justifyContent:'center'
            }}>
                <ActivityIndicator/>
            </View>
        )
    }

    if (status == "unauthenticated"){
        return <Redirect href={"/login"} />
    }

    return (
        <Tabs>
            <Tabs.Screen
                name='index'
                options={{
                    title:"Homepage"
                }}
            />
            <Tabs.Screen
                name="news"
                options={{
                    headerShown:false,
                    title:"News List"
                }}
            />

        </Tabs>
    )
}

export default AppLayout

const styles = StyleSheet.create({})