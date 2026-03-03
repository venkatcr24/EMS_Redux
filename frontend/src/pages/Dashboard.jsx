import { useState,useEffect, useRef } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import CustomModal from '../components/Modal';
import {useSelector,useDispatch} from "react-redux";
import {logout} from "../store/authSlice";

const Dashboard = () => {
  const dispatch = useDispatch();
  const {token} = useSelector((state)=>state.auth);
  const config = {headers:{Authorization:`Bearer ${token}`}};
  const [form,setForm] = useState({name:"",email:"",phone:"",image:null});
  const [employees,setEmployees] = useState([]);
  const [page,setPage] = useState(1);
  const [totalPages,setTotalPages] = useState(1);
  const fileInputRef = useRef(null);
  const [viewData,setViewData] = useState({});
  const [showViewModal,setShowViewModal] = useState(false);
  const [editId,setEditId] = useState(null);
  const [showEditModal,setShowEditModal] = useState(false);

  const fetchEmployees = async()=>{
     try {
       const res = await axios.get(`http://localhost:8080/employees?page=${page}`,config);
       setEmployees(res.data.employees);
       setTotalPages(res.data.totalPages);
     } catch (error) {
        toast.error("Failed to fetch Employees");
     }
  }

  const resetForm = ()=>{
    setForm({name:"",email:"",phone:"",image:null});
    setEditId(null);
    if(fileInputRef.current){
      fileInputRef.current.value = null;
    }
  }

  useEffect(()=>{
    fetchEmployees();
  },[page]);

  // handle Input Change
  const handleChange =(e)=>{
    if(e.target.name == "image"){
      setForm({...form,image:e.target.files[0]})
    }else{
      setForm({...form,[e.target.name]:e.target.value});
    }
  }

  // AddEmployee Handler
  const handleAdd = async(e)=>{
    e.preventDefault();
    if(!form.image || form.image.size == 0){
      toast.error("Please select a valid image file");
      return;
    }

    const data = new FormData();
    data.append("name",form.name);
    data.append("email",form.email);
    data.append("phone",form.phone);
    data.append("image",form.image);

    try {
      await axios.post("http://localhost:8080/employees",data,config);
      resetForm();
      fetchEmployees();
    }catch(err){
      if(err.response?.data?.errors){
        toast.error(err.response?.data?.errors[0]);
      }else{
        toast.error(err.response?.data?.message || 'Failed to add Employee');
      }
    }
  }
  
  // Delete Handler
  const handleDelete =async (id)=>{
    if(!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await axios.delete(`http://localhost:8080/employees/${id}`,config);
      toast.success("Employee Deleted");
      fetchEmployees();
    }catch(err){
      if(err.response?.data?.errors){
        toast.error(err.response?.data?.errors[0]);
      }else{
        toast.error(err.response?.data?.message || 'Failed to Delete');
      }
    }
  }

  // LogOut Handler
  const handleLogout = ()=>{
    dispatch(logout());
  }

  //View Modal
  const handleView = (emp)=>{
    setViewData(emp);
    setShowViewModal(true);
  }

  // Edit Modal
  const handleEdit = (emp)=>{
    setForm({name:emp.name,email:emp.email,phone:emp.phone,image:null});
    setEditId(emp._id)
    setShowEditModal(true);
  }

  const handleUpdate = async ()=>{
    const data = new FormData();
    data.append("name",form.name);
    data.append("email",form.email);
    data.append("phone",form.phone);

    if(form.image && form.image.size > 0){
      data.append("image",form.image);
    }

    try {
      await axios.put(`http://localhost:8080/employees/${editId}`,data,config);
      toast.success("Employee Updated Successfully");
      setShowEditModal(false);
      resetForm();
      fetchEmployees();
    } catch (err) {
      if(err.response?.data?.errors){
        toast.error(err.response?.data?.errors[0]);
      }else{
        toast.error(err.response?.data?.message || 'Failed to Update Employee');
      }
    }
  }

  return (
    <div className='container mt-4'>
      <div className='d-flex justify-content-between align-items-center mb-4'>
        <h1>Employee Management System</h1>
        <button className='btn btn-danger' onClick={handleLogout}>Logout</button>
      </div>
      <div className='row g-3'>
        <div className='col-md-4'>
          <div className='card shadow p-3'>
             <h5 className='mb-3'>Add Employee</h5>
             <form onSubmit={handleAdd} encType="multipart/form-data">
              <div className='mb-3'>
                <input type='text' className='form-control' value={form.name} onChange={handleChange} name='name' placeholder='Name' />
              </div>
              <div className='mb-3'>
                <input type='email' className='form-control' value={form.email} onChange={handleChange} name='email' placeholder='Email' />
              </div>
              <div className='mb-3'>
                <input type='text' className='form-control' value={form.phone} onChange={handleChange} name='phone' placeholder='Phone' />
              </div>
              <div className='mb-3'>
                <input type='file' name='image' className='form-control' onChange={handleChange} ref={fileInputRef}/>
              </div>
              <button className='btn btn-success w-100'>Add</button>
             </form>
          </div>
        </div>
        <div className='col-md-8'>
          <div className='card shadow p-2'>
             <div className='table-responsive'>
                <table className='table table-bordered table-striped mb-0'>
                  <thead className='table-dark'>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Image</th>
                      <th width="180">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      employees.length > 0 ? (
                        employees.map((emp) => (
                          <tr key={emp._id}>
                            <td>{emp.name}</td>
                            <td>{emp.email}</td>
                            <td>{emp.phone}</td>
                            <td>
                              {emp.image && (
                                <img
                                  src={`http://localhost:8080/uploads/${emp.image}`}
                                  width={50}
                                  alt="employee"
                                />
                              )}
                            </td>
                            <td>
                              <button className='btn btn-info btn-sm me-2' onClick={()=>handleView(emp)}>View</button>
                              <button className='btn btn-warning btn-sm me-2' onClick={()=>handleEdit(emp)}>Edit</button>
                              <button
                                className='btn btn-danger btn-sm'
                                onClick={() => handleDelete(emp._id)}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} align="center">
                            No Employees Found
                          </td>
                        </tr>
                      )
                    }
                  </tbody>
                </table>
             </div>
             {/* Pagination */}
             <div className='text-center mt-3'>
                {
                  [...Array(totalPages)].map((_,i)=>(
                    <button key={i} className={`btn btn-sm mx-1 ${page === i+1 ? "btn-primary":"btn-outline-primary"}`} onClick={()=>setPage(i+1)}>
                       {i+1}
                    </button>
                  ))
                }
             </div>
          </div>
        </div>
      </div>
      {/* View modal */}
      <CustomModal show={showViewModal} handleClose={()=>setShowViewModal(false)} 
      title="Employee Details" readOnly={true}>
        <div className='mb-2'><strong>Name: </strong>{viewData.name}</div>
        <div className='mb-2'><strong>Email: </strong>{viewData.email}</div>
        <div className='mb-2'><strong>Phone: </strong>{viewData.phone}</div>
        <div className='mb-2'><strong>Image: </strong>
         {viewData.image && <img src={`http://localhost:8080/uploads/${viewData.image}`} alt='emp' width={100}/>}
        </div>
      </CustomModal>

      {/* Edit Modal */}
      <CustomModal show={showEditModal} handleClose={()=>{setShowEditModal(false);resetForm();}} 
      title="Edit Employee" onSave={handleUpdate}>
         <input type='text' className='form-control mb-2' value={form.name} name="name" onChange={handleChange} />
         <input type='email' className='form-control mb-2' value={form.email} name="email" onChange={handleChange} />
         <input type='text' className='form-control mb-2' value={form.phone} name="phone" onChange={handleChange} />
         <input type='file' className='form-control' name="image" onChange={handleChange} />
      </CustomModal>
    </div>
  )
}

export default Dashboard
