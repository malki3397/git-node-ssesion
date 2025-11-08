
import { useEffect } from 'react';
import useAuth from '../auth/useAuth';
import { DataView, DataViewLayoutOptions } from 'primereact/dataview';
import { OrderList } from 'primereact/orderlist';
import { useGetCartQuery, useDeleteMutation } from "./cartApiSlice"
import { useNavigate } from 'react-router-dom';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';

const CartList = () => {
    const { isError, isLoading, data: cartItems = [] } = useGetCartQuery()
    const navigate = useNavigate()

    const [deleteProduct] = useDeleteMutation()
    const handleDelete = (id) => {
        deleteProduct(id)
        navigate("/get-cart")
    }
    if (isLoading) return <p>loading....</p>
    if (isError) return <p>error</p>

    cartItems.forEach((product) => {
        console.log("product:", product);
    });

//     return (
//         <div className="cart-container">
//           <div className="grid">
//             {cartItems
//               .filter((product) => product.car !== null)
//               .map((product) => (
//                 <div key={product.productId}>
//                   <div>
//                     <h3>Model {product.car.model}</h3>
//                     <img src={`../img/${product.car.img}`} alt={product.car.model} />
//                     <h3>quantity {product.quantity}</h3>
//                   </div>
      
//                   <button
//                     onClick={() => {
//                       console.log("deletcart " + product.productId);
//                       handleDelete(product.productId);
//                     }}
//                   >
//                     delete
//                   </button>
//                 </div>
//               ))}
//           </div>
//         </div>
//       );
// }
return (
  <div
  style={{
    display: "flex",
    flexWrap: "wrap",
    gap: "1rem",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    
  }}
>
    {cartItems.filter((product) => product.car !== null).map((item) => (
      <div
      key={item.productId}
      className="p-col-fixed"
      style={{ width: "250px",margin:"15px" }}
    >
      <Card
        key={item.productId}
        title={item.car.model}
        className="p-mb-3 p-shadow-2"
      >
        <img
          src={`../img/${item.car.img}`}
          alt={item.car.model}
          style={{ width: "100%", borderRadius: "6px" }}
        />
        <div className="p-mt-2">
          <p><strong>price:</strong> ${item.car.price}</p>
          <p><strong>quantity:</strong> {item.quantity}</p>
        </div>
        <Button
          icon="pi pi-trash"
          className="p-button-danger p-mt-2"
          onClick={() => handleDelete(item.productId)}
        />
      </Card>
      </div>
    ))}
  </div> 
);
};
export default CartList
