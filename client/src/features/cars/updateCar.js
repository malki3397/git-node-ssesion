import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Card } from 'primereact/card';
import { useAddCarMutation, useUpdateCarMutation ,useGetCarByIdQuery} from "./carsApiSlice";
import { useEffect, useState } from "react";
import {useNavigate, useParams} from "react-router-dom"

const UpdateCar = () => {
    const {id}=useParams()
    //console.log("ID שהגיע:", id);
    const {data: carServer, isLoading: isLoadingCar, isError: isErrorCar, error: errorCar} = useGetCarByIdQuery(id);
const [updateCarFunc, {isError, isSuccess, isLoading, data,error}] = useUpdateCarMutation()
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
   if(carServer){
      setCarData(carServer)
    }
},[carServer])

useEffect(() => {
    if (isSuccess) {
      navigate("/get-cars");
    }
  }, [isSuccess, navigate]);

const handleChange = (e) => {
    const { name, value } = e.target;
    setCarData({
        ...carData,
        [name]: value
    })
}
const handleSubmit = (e) => {
    e.preventDefault();
    
    updateCarFunc(carData)
    
 
    };
    if (isLoadingCar) return <p>🔄 טוען נתונים...</p>;
     if (isErrorCar) return <p>❌ שגיאה בטעינת הנתונים:</p>
       
    if (!carServer) return <p>🚫 לא נמצאו נתונים</p>;
    return (
        <div   style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            //backgroundColor: 'black'
          }}>
        <div className="flex justify-content-center mt-5" style={{
           textAlign: 'center'
          }}
        >
        <Card title="update car" className="w-full md:w-4 flex flex-column gap-3">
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

                <Button type="submit" label="update" severity="secondary " loading={isLoading}  style={{ marginTop: '1rem' }} />
            </form>
        </Card>
    </div>
    </div>
);
    
}
export default UpdateCar