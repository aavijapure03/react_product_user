import { Routes, Route, Navigate } from "react-router-dom"
import Login from "./components/Login"
import Registration from "./components/Registration"
import Dashboard from "./components/Dashboard"
import ProtectedRoute from "./routes/ProtectedRoute"
import { useAuth } from "./auth/AuthContext"
import AddProduct from "./components/AddProduct"
import ViewProduct from "./components/ViewProduct"

function App() {
  const { user } = useAuth()

  return (
    <>
      <Routes>

    
      <Route
        path="/"
        element={
          user ? <Navigate to="/dashboard" /> : <Login />
        }
      />
  
      <Route path="/registration" element={<Registration />} />


      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      >
        <Route path="add-product" Component={AddProduct}></Route>
        <Route path="view-product" Component={ViewProduct}></Route>
      </Route>

      </Routes>
    </>
  )
}

export default App
