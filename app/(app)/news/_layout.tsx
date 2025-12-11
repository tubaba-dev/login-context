import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

const NewsLayout = () => {
  return (
    <Stack screenOptions={{}}>
        <Stack.Screen 
            name="index"
            options={{
                title:"News List"
            }}
        />
        <Stack.Screen
            name="news_detail"
            options={{
                title:"New Detail"
            }}
        />

    </Stack>
  )
}

export default NewsLayout

const styles = StyleSheet.create({})