import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Card } from 'primereact/card';
import { useAddCarMutation } from "./carsApiSlice";
import { useEffect, useState } from "react";
import {useNavigate} from "react-router-dom"
const AddCar = () => {
const [addCarFunc, {isError, isSuccess, isLoading, data,error}] = useAddCarMutation()
const navigate=useNavigate()
const [carData, setCarData] = useState({
    model:'', 
    modelYear:'',
    color:'',
    price:'',
    capacity:'',
    topSpeed:'',
    chargingTime:'',
    img:''
})
useEffect(()=>{
   if(isSuccess){
      navigate("/get-cars")
    }
},[isSuccess])

const handleChange = (e) => {
    const { name, value } = e.target;
    setCarData({
        ...carData,
        [name]: value
    })
}
const handleSubmit = (e) => {
    e.preventDefault();
    
    addCarFunc(carData)
    };
    return (
    <div  style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        //backgroundColor: '#111111'
      }}>
        <div className="flex justify-content-center mt-5" style={{
            //background: '#fefefe',
            padding: '2rem',
            //borderRadius: '8px',
            //boxShadow: '0 0 10px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}> 
        <Card title="add car" className="w-full md:w-4 flex flex-column gap-3">
            <form onSubmit={handleSubmit} className="flex flex-column gap-3">
                <span className="p-float-label">
                    <InputText id="model" name="model" value={carData.model} onChange={handleChange} />
                    <label htmlFor="model">Model</label>
                </span>

                <span className="p-float-label">
                    <InputText id="modelYear" name="modelYear" value={carData.modelYear} onChange={handleChange} />
                    <label htmlFor="modelYear">modelYear</label>
                </span>

                <span className="p-float-label">
                    <InputText id="color" name="color" value={carData.color} onChange={handleChange} />
                    <label htmlFor="color">color</label>
                </span>
                <span className="p-float-label">
                    <InputText id="price" name="price"  value={carData.price} onChange={handleChange} />
                    <label htmlFor="price">price</label>
                </span>
                <span className="p-float-label">
                    <InputText id="capacity" name="capacity"  value={carData.capacity} onChange={handleChange} />
                    <label htmlFor="capacity">capacity</label>
                </span>
                <span className="p-float-label">
                    <InputText id="topSpeed" name="topSpeed"  value={carData.topSpeed} onChange={handleChange} />
                    <label htmlFor="topSpeed">topSpeed</label>
                </span>
                <span className="p-float-label">
                    <InputText id="chargingTime" name="chargingTime"  value={carData.chargingTime} onChange={handleChange} />
                    <label htmlFor="chargingTime">chargingTime</label>
                </span>
                <span className="p-float-label">
                    <InputText id="img" name="img"  value={carData.img} onChange={handleChange} />
                    <label htmlFor="img">img</label>
                </span>

                <Button type="submit" label="add" severity="secondary " loading={isLoading}  style={{ marginTop: '1rem' }}/>
            </form>
        </Card>
    </div>
    </div>
);
    
}
export default AddCar