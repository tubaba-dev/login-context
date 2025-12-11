import ScreenContainer from '@/components/ScreenContainer'
import { useAuth } from '@/context/AuthContext'
import { Redirect, Stack } from 'expo-router'
import React from 'react'
import { ActivityIndicator, StyleSheet, View } from 'react-native'

const AuthLayout = () => {
    const {status} = useAuth()

    if (status == "checking"){
        return (
            <ScreenContainer>
                <View style={{
                    flex:1,
                    alignItems: 'center',
                    justifyContent:'center'
                }}>
                    <ActivityIndicator/>
                </View>
            </ScreenContainer>
        )
    }

    if (status == "authenticated"){
        return <Redirect href={"/"} />
    }


    return (
        <Stack/>
    )
}

export default AuthLayout

const styles = StyleSheet.create({})