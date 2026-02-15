  import { createContext, useState } from "react"
   export const AuthContext = createContext (null)
    export function AuthProvider ({children}) {
      
        // DECLARING STATE
       const [user,setUser] = useState (null);
       const [token,setToken] = useState (null);
   
        //   LOGIN FUNCTION
        function login (useData) {
            setUser (useData);
            setToken ('');
   
        }
        //  LOGOUT FUNCTION
        function logout () {
            setToken (null);
            setUser (null);
        }

   return (
      <AuthContext.Provider value={{user,login,logout}}>{children} </AuthContext.Provider>
    )
  
    }