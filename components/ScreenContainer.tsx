import React from 'react'
import { KeyboardAvoidingView, StyleSheet, View, ViewProps } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

type Props = ViewProps & {
    children: React.ReactNode
}

const ScreenContainer = ({children, style, ...rest}:Props) => {
  return (
    <SafeAreaView style={{flex:1}}>
        <KeyboardAvoidingView style={{flex:1}}>
            <View style={[styles.container, style]} {...rest}>
                {children}
            </View>
        </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default ScreenContainer

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal:16, 
        paddingTop:8,
        paddingBottom:12
    }
})