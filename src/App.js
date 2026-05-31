import { Route,Routes,BrowserRouter as Router } from "react-router-dom";
import LoginAdmin from "./restaurant/admin/auth/LoginAdmin";
import AdminDashboard from "./restaurant/admin/auth/AdminDashboard";
import HomePage from "./restaurant/userinterface/components/screens/HomePage";
import DiningAndDelivery from "./restaurant/userinterface/components/screens/DiningAndDelivery";
import InsertPicture from "./restaurant/admin/pictures/InsertPicture"
import MenuTab from "./restaurant/userinterface/components/screens/MenuTab"
import AddInfo from "./restaurant/userinterface/components/AddInfo";
import RestaurantDashboard from "./restaurant/admin/restaurant_admin/RestaurantDashboard";
import RestaurantLoginAdmin from "./restaurant/admin/restaurant_admin/RestaurantLoginAdmin";
import ViewCart from "./restaurant/userinterface/components/screens/ViewCart";





function App() {
  return (
    <div style={{fontFamily:'Open Sans'}}>
      <Router>
        <Routes>
          <Route element={<LoginAdmin />} path="/loginadmin/"/>
          <Route element={<RestaurantLoginAdmin />} path="/restaurantloginadmin/"/>
          <Route element={<InsertPicture/>} path="/insertpicture"/>
          <Route element={<AdminDashboard />} path="/admindashboard/*"/>
          <Route element={<RestaurantDashboard />} path="/restaurantdashboard/*"/>
          <Route element={<HomePage/>} path="/"/>
         <Route element={<DiningAndDelivery/>} path="/dininganddelivery/:cityid/:cityname/:text?/:tabvalue?"/>
         <Route element={<MenuTab/>} path="/menutab/:restaurantid/:restaurantname"/>
         <Route element={<ViewCart/>} path="/viewcart"/>
         
        </Routes>
      </Router>

    

    </div>

  );
}

export default App;

