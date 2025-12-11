import { loginWithEmailAndPassword } from "@/api/auth";
import ScreenContainer from "@/components/ScreenContainer";
import { useAuth } from "@/context/AuthContext";
import { Link } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Index() {
  const {loginWithToken} = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [submitting, setSubmitting] = useState<boolean>(false)
  const [error, setError] = useState<string|null>("")


  const handleLogin = async () => {
    setSubmitting(true)
    setError(null)

    try{
      
      const token = await loginWithEmailAndPassword(email, password)
      
      await loginWithToken(token)
    }catch(error){
      console.log(error)
      setError(`${error}`)
    }finally{
      setSubmitting(false)
    }



  }
  return (
    <ScreenContainer >
      <View style={styles.container}>
        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            style={styles.textInput}
          />
        </View>
        <View style={styles.inputWrapper}>
          <TextInput
            value={password}
            secureTextEntry
            onChangeText={setPassword}
            placeholder="Password"
            style={styles.textInput}
          />
        </View>

        <Pressable
          onPress={handleLogin}
          disabled={submitting}
          style={({pressed}) => [styles.button, pressed && styles.buttonPressed]}>
          <Text>Login</Text>
        </Pressable>

        {error && (
          <Text style={{ color: "red", marginBottom: 8 }}>{error}</Text>
        )}

        <Text>
          Still new?
            <Link href="/register" style={{}}>
              <Text style={{textDecorationLine:'underline'}}> register here</Text>
            </Link>
        </Text>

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
