import { useAddMutation } from "../cart/cartApiSlice";
import { useGetAllCarsQuery } from "./carsApiSlice";
import { useDeleteCarMutation } from "./carsApiSlice"
import { useUpdateCarMutation } from "./carsApiSlice"
import { useNavigate } from "react-router-dom"
import { DataView, DataViewLayoutOptions } from 'primereact/dataview';
import { ProgressSpinner } from "primereact/progressspinner";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import useAuth from "../auth/useAuth"
//import Add from "../cart/Add";
const GetAllCars = () => {
  const [obj] = useAuth()
  const isAdmin = obj.roles === "Admin"
  const { isError, isLoading, data: cars = [], error } = useGetAllCarsQuery()
  const navigate = useNavigate()
  const [addProduct] = useAddMutation();
  const [deleteProduct] = useDeleteCarMutation();
  const [updateProduct] = useUpdateCarMutation();
  // const handleAddProduct = (product) => {
  //     addProduct(product)
  //  }

  // const handleDeleteProduct = (product) => {
  //     deleteProduct(product)
  //         navigate("/get-cart")

  // }
  // const handleUpdateProduct = (product) => {
  //     updateProduct(product)
  //         navigate("/get-cart")

  // }

  const itemTemplate = (car) => {
    return (
      <div
        key={car._id}
        style={{
          backgroundImage: `url(../img/${car.img})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          width: "100%",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          padding: "2rem",
          boxSizing: "border-box"
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.75)",
            padding: "1rem",
            borderRadius: "8px",
            maxWidth: "300px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.2)"
          }}
        >
          <h2 style={{ margin: "0 0 1rem 0" }}>{car.model}</h2>
          <p><strong>Year:</strong> {car.modelYear}</p>
          <p><strong>Color:</strong> {car.color}</p>
          <p><strong>Price:</strong> {car.price}</p>
          <p><strong>Capacity:</strong> {car.capacity}</p>
          <p><strong>Top Speed:</strong> {car.topSpeed}</p>
          <p><strong>Charging Time:</strong> {car.chargingTime}</p>
          <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
            {!isAdmin && (
              <Button
                icon="pi pi-shopping-cart"
                className="p-button-rounded p-button-sm p-button-secondary"
                onClick={() => addProduct({ productId: car._id })}
              />)}
            {isAdmin && (
              <Button
                icon="pi pi-trash"
                className="p-button-rounded p-button-sm p-button-danger"
                onClick={() => deleteProduct(car._id)}
              />)}
            {isAdmin && (
              <Button
                icon="pi pi-pencil"
                className="p-button-rounded p-button-sm p-button-warning"
                onClick={() => navigate(`/update-car/${car._id}`)}
              />)}
          </div>
        </div>
      </div>

      //         <div className="col-12 md:col-4 p-2">
      //             <Card
      //                 title={`Model ${car.model}`}
      //                 subTitle={car.brand}
      //                 header={
      //                     <img
      //                         alt="Car"
      //                         src={`../img/${car.img}`}
      //                         style={{ width: '100%', height: '200px', objectFit: 'cover' }}
      //                     />
      //                 }
      //                 className="shadow-2"
      //             >
      //                 <p><strong>Year:</strong> {car.modelyear}</p>
      //                 <p><strong>Color:</strong> {car.color}</p>
      //                 <p><strong>Price:</strong> ${car.price}</p>
      //                 <div className="flex justify-content-between mt-3">
      //                     <Button
      //                         label="הוספה לסל"
      //                         icon="pi pi-info-circle"
      //                         onClick={() => addProduct({ productId: car._id })}
      //                         className="p-button-info"
      //                     />
      //                     <Button
      //                         label=" 🗑 מחיקה"
      //                         icon="pi pi-info-garbage"
      //                         onClick={() => { deleteProduct(car._id) }}
      //                         className="p-button-info"
      //                     />
      //                     <Button
      //                         label="עריכה"
      //                         icon="pi pi-pencil"
      //                         onClick={() => navigate(`/update-car/${car._id}`)} //updateProduct(car)}
      //                         className="p-button-warning"
      //                     />
      //                 </div>
      //             </Card>
      //         </div>
    );
  };
  return (
    <div>
      {cars.map((car) => itemTemplate(car))}
    </div>
  );

  // if (isLoading) return <ProgressSpinner />;
  // if (isError) return <div>שגיאה: {error?.message}</div>;

  
}
export default GetAllCars