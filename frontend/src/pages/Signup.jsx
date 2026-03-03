import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'
import {toast} from "react-toastify"
import axios from "axios";

const Signup = () => {
  const [form,setForm] = useState({
    name:"",
    email:"",
    password:""
  });

  const navigate = useNavigate();

  const handleChange = (e)=>{    
    setForm({...form,[e.target.name]:e.target.value});
  }

  const handleSubmit = async(e)=>{
    e.preventDefault();
    try{
      await axios.post('http://localhost:8080/auth/signup',form);
      toast.success("Signup Successful");
      navigate('/login');
    }catch(err){
       if(err.response?.data?.errors){
        toast.error(err.response?.data?.errors[0]);
      }else{
        toast.error(err.response?.data?.message || 'Signup Failed');
      }
    }
  }  
  return (
    <div className='container mt-4 col-md-4'>
        <div className='card shadow p-4'>
          <h3 className='mb-3 text-center'>Signup</h3>
          <form onSubmit={handleSubmit}>
            <input type='text' className='form-control mb-3'
             onChange={handleChange}
             placeholder='Name' name='name'/>
            <input type='email' className='form-control mb-3'
            onChange={handleChange}
            placeholder='Email' name='email'/>
            <input type='password' className='form-control mb-3'
             onChange={handleChange}
             placeholder='Password' name='password'/>
            <button type='submit' className='btn btn-success w-100'>Signup</button>
          </form>
          <p className='mt-3 text-center'>
            Already have account? <Link to="/login">Login</Link>
          </p>
        </div>
    </div>
  )
}

export default Signup
