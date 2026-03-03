import {Routes,Route,Navigate} from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import {ToastContainer} from "react-toastify";
import PrivateRoute from "./components/PrivateRoute";
import PublicRoute from "./components/PublicRoute";
const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/login"/>}/>
        <Route path="/login" element={
          <PublicRoute>
            <Login />
          </PublicRoute>
          }/>
        <Route path="/signup" element={
          <PublicRoute>
            <Signup />
          </PublicRoute>
          }/>
          <Route path="/dashboard" element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }/>
      </Routes>
    
      <ToastContainer position="top-right" autoClose={3000}/>
    </>

  )
}

export default App