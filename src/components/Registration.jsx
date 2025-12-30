import { NavLink, useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { useState } from "react"
import { useAuth } from "../auth/AuthContext"
import "./style.css"


export default function Registration() {
  const { register, handleSubmit } = useForm()
  const navigate = useNavigate()
  const { registerUser } = useAuth()
  const [error, setError] = useState("")

  const onRegister = async (data) => {
    try {
      
      const success = await registerUser(data.fullName, data.emailAddress, data.mobileNo, data.password)

      if (success) {
        navigate("/dashboard")
      } else {
        console.log(error)
        setError("Registration failed: Email Already Exist.")
      }
    } catch (err) {
      console.error(err)
      setError(err.message || "Something went wrong!")
    }
  }

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit(onRegister)}>
        <h2>Register</h2>

       
        <div className="input-field">
          <label>Name:</label>
          <input {...register("fullName", { required: true })} type="text" required />
        </div>

        <div className="input-field">
          <label>Email:</label>
          <input {...register("emailAddress", { required: true })} type="email" required />
        </div>

        <div className="input-field">
          <label>Mobile No:</label>
          <input {...register("mobileNo", { required: true })} type="number" required />
        </div>

        <div className="input-field">
          <label>Password:</label>
          <input {...register("password", { required: true })} type="password" required />
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit">Register</button>

        <p>
          Already have an account? <NavLink to="/">Login</NavLink>
        </p>
      </form>
    </div>
  )
}