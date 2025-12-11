import { API_BASE_URL } from "@/api/auth";
import * as SecureStore from "expo-secure-store";
import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from "react";

const TOKEN_KEY = "auth_token";

type AuthStatus = "checking" | "authenticated" | "unauthenticated"

export interface User{
    id:string,
    email:string,
}

interface AuthContextValue {
  status: AuthStatus;
  user: User | null;
  token: string | null;
  checkAuth: () => Promise<void>;
  loginWithToken: (token: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue|undefined>(undefined)

export const AuthProvider = ({children}: {children:ReactNode}) => {
    const [status, setStatus] = useState<AuthStatus>("checking")
    const [user, setUserState] = useState<User|null>(null)
    const [token, setToken] = useState<string|null>(null)

    const setUser = (user:User|null) => {
        setUserState(user)
        setStatus(user? "authenticated": "unauthenticated")
    }

    const clearAuth = useCallback(async () => {
        setUserState(null)
        setToken(null)
        setUser(null)
        await SecureStore.deleteItemAsync(TOKEN_KEY)
    }, [])

    const checkAuth = useCallback(async () => {
        try{
            let currentToken = token;
            
            if(!currentToken){
                currentToken = await SecureStore.getItemAsync(TOKEN_KEY)
                if(currentToken){
                    setToken(currentToken)
                }
            }


            if(!currentToken){
                await clearAuth()
                return
            }

            const res = await fetch(`${API_BASE_URL}/me`, {
                method: 'GET',
                headers: {
                    Accept: "application/json",
                    Authorization: `Bearer ${currentToken}`
                },
                
            })

            if (!res.ok) {
                console.log(await res.json())
                // invalid / expired token
                await clearAuth();
                return;
            }

            const data = (await res.json()).user as User
            
            setUser(data)
            setStatus("authenticated")

        }catch (error){
            console.log(error)
            await clearAuth()
        }
    }, [token, clearAuth])

    const loginWithToken = useCallback(async (newToken:string) =>{
        await SecureStore.setItemAsync(TOKEN_KEY, newToken);
        setToken(newToken)
        setStatus("checking")
        await checkAuth()
    },[checkAuth])

    const logout = useCallback(async () => {
            await clearAuth()
        },[clearAuth])

    useEffect(() => {
        checkAuth();
    }, [checkAuth]);


      return (
            <AuthContext.Provider
                value={{ status, user, token, checkAuth, loginWithToken, logout }}
                >
                {children}
            </AuthContext.Provider>
        );

}

export const useAuth = (): AuthContextValue => {
    const cxt = useContext(AuthContext)

    if(!cxt) {
        throw new Error("useAuth must be within AuthProvider")
    }

    return cxt;
}