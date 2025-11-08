import { FloatLabel } from 'primereact/floatlabel';
import { InputText } from "primereact/inputtext";
import { Password } from 'primereact/password'; 
import { Button } from 'primereact/button';
import { useEffect, useState } from "react";
import { useRegisterMutation } from './authApiSlice';
import {useNavigate} from "react-router-dom"
const Register = () => {
const [registerFunc, {isError, isSuccess, isLoading, data,error}] = useRegisterMutation()
const navigate=useNavigate()
const [formData, setFormData] = useState({
    username: '',
    password: '',
    name: '',
    email: ''
})

useEffect(()=>{
   if(isSuccess){
        navigate("/login")
    }
},[isSuccess])

const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
        ...formData,
        [name]: value
    })
}
const handleSubmit = (e) => {
    e.preventDefault();
    
    registerFunc(formData)
    };
    return (
        <div  style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            //backgroundColor: '#111111'
          }}
        >
        <div className="flex justify-content-center align-items-center" style={{
            background: '#fefefe',
            padding: '2rem',
            borderRadius: '8px',
            boxShadow: '0 0 10px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <h2 className="text-2xl text-center mb-4">Register</h2>
            {isError&&JSON.stringify(error)}
            <form onSubmit={(e)=>handleSubmit(e)} className="card p-4 w-full md:w-1/2 flex flex-column gap-4">
                <FloatLabel>
                    <InputText id="name" name="name" value={formData.name} onChange={handleChange} style={{ width: '100%'}}  />
                    <label htmlFor="name">Name</label>
                </FloatLabel>

                <FloatLabel>
                    <InputText id="username" name="username" value={formData.username} onChange={handleChange} style={{ marginTop: '1rem',width: '100%'}}   />
                    <label htmlFor="username">Username</label> 
                </FloatLabel>

                <FloatLabel>
                    <InputText id="email" name="email" value={formData.email} onChange={handleChange}  style={{ marginTop: '1rem',width: '100%' }}/>
                    <label htmlFor="email">Email</label>
                </FloatLabel>

                <FloatLabel>
                    <Password id="password" name="password" value={formData.password} onChange={handleChange} toggleMask style={{ marginTop: '1rem' ,width: '100%'}}/>
                    <label htmlFor="password">Password</label>
                </FloatLabel>

                <Button type="submit" label="Register"  severity="secondary " loading={isLoading} style={{ marginTop: '1rem' }} />
            </form>
        </div></div>
    );
}
export default Register