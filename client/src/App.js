import 'primereact/resources/themes/lara-light-blue/theme.css'; // או כל ערכת נושא אחרת
import 'primereact/resources/primereact.min.css'; 
import 'primeicons/primeicons.css';
import Login from './features/auth/Login';
import Register from './features/auth/Register';
import Home from './components/Home';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import GetAllCars from './features/cars/getAllCars';
import CartList from './features/cart/cartList';
import AddCar from './features/cars/addCar';
import UpdateCar from './features/cars/updateCar';
function App() {
  return (
    
    <div className="App">
      
      <Router>
   <Routes>
      <Route path="/" element={<Layout></Layout>} > 
      <Route index element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/get-cars" element={<GetAllCars/>} />
      <Route path="/add-car" element={<AddCar/>} />
      <Route path="/get-cart" element={<CartList/>} />
      <Route path="/update-car/:id" element={<UpdateCar />} />
      </Route>
        
   </Routes>
   </Router>
   
    </div>
    
  );
}

export default App;
