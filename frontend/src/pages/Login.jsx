import axios from 'axios';
import { useState } from 'react'
import {Link, useNavigate} from "react-router-dom";
import {toast} from "react-toastify";
import {useDispatch} from "react-redux"
import {loginSuccess} from "../store/authSlice";

const Login = () => {
  const [form,setForm] = useState({
    email:"",
    password:""
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  }

  const handleLogin = async(e)=>{
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8080/auth/login',form);
      // localStorage.setItem("token",res.data.jwtToken);
      dispatch(loginSuccess(res.data.jwtToken));
      toast.success('Login Successful');
      navigate("/dashboard");
    }catch(err){
      if(err.response?.data?.errors){
        toast.error(err.response?.data?.errors[0]);
      }else{
        toast.error(err.response?.data?.message || 'Login Failed');
      }
    } 
  } 
  return (
    <div className='container mt-4 col-md-4'>
        <div className='card shadow p-4'>
          <h3 className='mb-3 text-center'>Login</h3>
          <form onSubmit={handleLogin}>
            <input type='email' className='form-control mb-3'
            onChange={handleChange}
            placeholder='Email' name='email'/>
            <input type='password' className='form-control mb-3'
             onChange={handleChange}
             placeholder='Password' name='password'/>
            <button type='submit' className='btn btn-success w-100'>Login</button>
          </form>
          <p className='mt-3 text-center'>
            No account? <Link to="/signup">Signup</Link>
          </p>
        </div>
    </div>
  )
}

export default Login