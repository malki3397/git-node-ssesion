import { useEffect ,useState} from 'react';
import { useLoginMutation } from './authApiSlice';
import { setToken } from './authSlice';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FloatLabel } from 'primereact/floatlabel';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
const Login = () => {
const dispatch = useDispatch()
const navigate=useNavigate()
const [loginFunc, {isError, error, isSuccess,data}] =
useLoginMutation()

const [formData, setFormData] = useState({
  username: '',
  password: ''
})

useEffect(()=>{
if(isSuccess){
  dispatch(setToken(data))
  navigate("/")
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
  loginFunc(formData)
  };
  
 
  return (
    <div
  style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    //backgroundColor: '#111111'
  }}
>
    <div  style={{
      background: '#fefefe',
      padding: '2rem',
      borderRadius: '8px',
      boxShadow: '0 0 10px rgba(0,0,0,0.1)',
      textAlign: 'center'
    }}>
    <h2>Login</h2>
      {isError&&JSON.stringify(error)}
      <form onSubmit={(e)=>handleSubmit(e)} className="register-form">
        <div className="form-group">
          <FloatLabel>
            <InputText
             id="username" name="username" value={formData.username} onChange={handleChange} required/>
          <label htmlFor="username">userName</label>
          </FloatLabel> 
       </div>
        <div className="form-group" style={{ marginTop: '1rem' }}>
          <FloatLabel>
            <InputText id="password" name="password" type="password" value={formData.password} onChange={handleChange} required />
          <label htmlFor="password">Password</label>
          </FloatLabel>
        </div>
        <div className="card flex justify-content-center" style={{ marginTop: '1rem' ,}} >
            <Button label="Login" severity="secondary "/>
        </div>
        </form>
    </div></div>
    );
}
export default Login;


