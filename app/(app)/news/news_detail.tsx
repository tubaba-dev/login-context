import ScreenContainer from '@/components/ScreenContainer'
import { useLocalSearchParams, useNavigation } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'
import { WebView } from "react-native-webview";

const NewsDetail = () => {
const navigation = useNavigation();
  useEffect(() => {
    // Hide tab bar when screen is focused
    navigation.getParent()?.setOptions({ tabBarStyle: { display: "none" } });

    // Restore tab bar on exit
    return () => {
      navigation.getParent()?.setOptions({ tabBarStyle: undefined });
    };
  }, [navigation]);

  const params = useLocalSearchParams<{url:string, title:string}>()
  return (
    <ScreenContainer>
        <View style={{flex:1}}>
            <Text style={{fontWeight:'bold',fontSize:16, marginBottom:16}} >{params.title}</Text>
            <WebView 
                source={{ uri: params.url }}
                startInLoadingState
                style={{flex:1}}
                renderLoading={() => {
                    return (
                        <ActivityIndicator/>
                    )
                }}
            />
        </View>
    </ScreenContainer>
  )
}

export default NewsDetail

const styles = StyleSheet.create({})