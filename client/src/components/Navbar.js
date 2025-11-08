
import { Menubar } from 'primereact/menubar';
import { Link, useNavigate } from 'react-router-dom';
import {useSelector,useDispatch} from "react-redux"
import {clearToken} from "../features/auth/authSlice"
import useAuth from '../features/auth/useAuth';


const Navbar = () => {
  let isAdmin=false
  const [obj]=useAuth()
  if(obj.roles=="Admin")
    isAdmin=true
  const {isUserLoggedIn} =useSelector((state)=>state.auth)
  const dispatch=useDispatch();
  const navigate=useNavigate();

  const handleLogout=()=>{
    dispatch(clearToken());
    navigate("/login")
  }

  const items = [
    {
      label: 'Home',
      icon: 'pi pi-home',
      command:()=>navigate("/")
    },
    !isUserLoggedIn && {
      label: 'login',
      icon: 'pi pi-user',
      command:()=>navigate("/login")
    },
    !isUserLoggedIn && {
      label: 'register',
      icon: 'pi pi-user-plus',
      command:()=>navigate("/register")
    },

    isUserLoggedIn && !isAdmin && {
      label: 'cart',
      icon: 'pi pi-shopping-cart',
      command:()=>navigate("/get-cart")
    },
    {
      label: 'cars',
      icon: 'pi pi-list',
      command:()=>navigate("/get-cars")
    },
    isAdmin &&{
      label: 'add car',
      icon: 'pi pi-car',
      command:()=>navigate("/add-car")
    },
    isUserLoggedIn && {
      label: 'Logout',
      icon: 'pi pi-sign-out',
      command: handleLogout,
      
    }
    
].filter(Boolean);
const start = <img src="img/i4.png" alt="Logo" height="40" />;
 
// const start = <img alt="logo" src="https://primefaces.org/cdn/primereact/images/logo.png" height="40" className="mr-2"></img>;
// const end = (
//     <div className="flex align-items-center gap-2">
//         <InputText placeholder="Search" type="text" className="w-8rem sm:w-auto" />
//         <Avatar image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png" shape="circle" />
//     </div>
// );

  return (
    <Menubar model={items} start={start}  style={{ backgroundColor: 'black', color: 'white' }}/>
  );
};

export default Navbar;





// import { Menubar } from 'primereact/menubar';
// import { useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { clearToken } from '../features/auth/authSlice';

// const Navbar = () => {
//   const { isUserLoggedIn } = useSelector((state) => state.auth);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     dispatch(clearToken());
//     navigate("/login");
//   };

//   const items = [
//     {
//       label: 'Home',
//       icon: 'pi pi-home',
//       command: () => navigate('/')
//     },
//     !isUserLoggedIn && {
//       label: 'Login',
//       icon: 'pi pi-sign-in',
//       command: () => navigate('/login')
//     },
//     !isUserLoggedIn && {
//       label: 'Register',
//       icon: 'pi pi-user-plus',
//       command: () => navigate('/register')
//     },
//     isUserLoggedIn && {
//       label: 'My Blogs',
//       icon: 'pi pi-book',
//       command: () => navigate('/my-blogs')
//     },
//     isUserLoggedIn && {
//       label: 'Add Blog',
//       icon: 'pi pi-plus',
//       command: () => navigate('/add-blog')
//     },
//     isUserLoggedIn && {
//       label: 'Logout',
//       icon: 'pi pi-sign-out',
//       command: handleLogout
//     }
//   ].filter(Boolean); // מסנן את הערכים הריקים אם המשתמש לא מחובר

//   const start = <span className="font-bold text-xl">My App</span>;

//   return (
//     <Menubar model={items} start={start} />
//   );
// };

// export default Navbar;