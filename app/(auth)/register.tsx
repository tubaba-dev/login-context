import { registerWithEmailAndPassword } from '@/api/auth'
import ScreenContainer from '@/components/ScreenContainer'
import { Link, router } from 'expo-router'
import { useState } from 'react'
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'

const register = () => {
  const [email, setEmail] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const [submitting, setSubmitting] = useState<boolean>(false)
  const [error, setError] = useState<string|null>(null)

  const handleRegister = async () => {
    setSubmitting(false)
    setError(null)

    try{
      await registerWithEmailAndPassword(email, password)

      router.push("/login")

    }catch(error){
        setError(`${error}`)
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
            keyboardType='email-address'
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

        <Pressable onPress={handleRegister} style={({pressed}) => [styles.button, pressed && styles.buttonPressed]}>
          <Text>Register</Text>
        </Pressable>

        {error && <Text style={{color:"red"}}>{error}</Text>}

        <Text>
          Already got an account? 
            <Link href="/">
              <Text style={{textDecorationLine:'underline'}}> Login here</Text>
            </Link>
        </Text>

      </View>
      
    </ScreenContainer>
  )
}

export default register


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
