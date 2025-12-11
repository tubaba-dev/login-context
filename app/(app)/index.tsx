import ScreenContainer from "@/components/ScreenContainer";
import Spacer from "@/components/Spacer";
import { useAuth } from "@/context/AuthContext";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const {logout, user} = useAuth()

  const handleLogout = async () => {
    await logout()
  }
  return (
    <ScreenContainer >
      <View style={{
        flex:1,
        alignItems:'center',
        justifyContent:'center'
      }}>
        <View style={{flexDirection:'row'}}>
          <Pressable 
            onPress={handleLogout}
            style={({pressed}) => [styles.button, pressed&& {opacity:0.8}]}
          >
            <Text>Logout</Text>
          </Pressable>
          
        </View>
        <Spacer/>
        <Text>Welcome back: {user?.email}</Text>
      </View>
      
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container:{
      flex:1,
      alignItems:'center',
      justifyContent:'center',
      gap:16
    },
  inputWrapper:{
      flexDirection:'row'
    },
  textInput:{
      flex:1,
      paddingHorizontal:12,
      paddingVertical:12,
      backgroundColor:"#ddd",
      borderRadius: 16
    },
  button:{
      backgroundColor:"#aaa",
      borderRadius: 12,
      paddingHorizontal: 16,
      paddingVertical:12
    },
  buttonPressed:{opacity: 0.8}
})
