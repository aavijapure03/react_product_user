import { createContext, useState, useContext } from "react"
import Cookies from "js-cookie"
import axiosInstance from "../utils/axiosInstance"
import axios from "axios"
import { backEndURL } from "../utils/api"

export const AuthContext = createContext()

//Creating Service
export const AuthProvider = ({ children }) => {
  
  const [user, setUser] = useState(
    Cookies.get("user") ? JSON.parse(Cookies.get("user")) : null
  )


  const login = async (emailAddress, password) => {
    try {
      const res = await axios.post(`${backEndURL}/api/login`, { emailAddress, password })

      if (res.data.status) {
        const userData = { ...res.data.message, token: res.data.token }
        Cookies.set("token", res.data.token);
        Cookies.set("user", JSON.stringify(userData))
        setUser(userData)
        return true
      }
      return false
    } 
    catch (err) {
      console.error(err)
      return false
    }
  }


  const logout = () => {
    Cookies.remove("token")
    Cookies.remove("user")
    setUser(null)
  }

  const registerUser = async (fullName, emailAddress, mobileNo, password) => {
    try {
      const res = await axiosInstance.post("/api/register", {
        fullName,
        emailAddress,
        mobileNo,
        password,
      })

      if (res.data.status) {
      
        const userData = { ...res.data.message, token: res.data.token }
        Cookies.set("token", res.data.token)
        Cookies.set("user", JSON.stringify(userData))
        setUser(userData)
        return true
      }
      return false
    } catch (err) {
      console.error(err)
      throw new Error(err.response?.data?.message || "Registration failed")
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, registerUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)