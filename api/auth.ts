export const API_BASE_URL = "http://10.7.215.43:3000";

const handleError = async (res:any) => {
    const contentType = res.headers.get("content-type") || "";
        if (contentType.includes("application/json")) {
            const data = await res.json();
            throw data.message ?? "Unknown error"
        } else {
            const text = await res.text();  // fallback
            throw text || "Unknown error"
        }
}

export const fetchApi = async <T>(path:string, options:RequestInit = {}): Promise<T> => {

    const res = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers: {"Content-Type": "application/json", ...(options.headers|| {})}
    })
    if(!res.ok){
        await handleError(res)
    }

    const data = await res.json()
    return data
}


type LoginResponse = {
    token:string
}

export const loginWithEmailAndPassword = async (email:string, password:string):Promise<string> => {
    const data:LoginResponse = await fetchApi<LoginResponse>("/login", {
        body: JSON.stringify({email,password}),
        method: "POST"
    })

    return data.token
}



export const registerWithEmailAndPassword = async (email:string, password:string):Promise<void> => {
    await fetchApi<void>("/register", {
        method:"POST",
        body:JSON.stringify({
          "email": email,
          "password": password
        })
      })
     
}