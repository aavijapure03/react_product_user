import { NavLink, Outlet, useNavigate } from "react-router-dom"
import "./style.css"
import { useAuth } from "../auth/AuthContext"

export default function Dashboard() {
  const navigate = useNavigate()

  const { user, logout } = useAuth()

  const onLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <>
      <div className="header">
        <h2>Welcome, {user.fullName}</h2>
        <div className="links">
            <NavLink to='add-product'>Add Product</NavLink>
            <NavLink to='view-product'>View Products</NavLink>
            <button onClick={onLogout}>Logout</button>
        </div>
      </div>
      <Outlet/>
    </>
  )
}