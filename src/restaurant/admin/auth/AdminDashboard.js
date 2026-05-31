import { useStyles } from "./AdminDashboardCss"
import restrologo from '../../../assests/restrologo.png';
import { Grid2} from "@mui/material";
import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import res from '../../../assests/res.png';
import category from '../../../assests/category.png';
import sub from '../../../assests/sub.png';
import food from '../../../assests/food.png';
import time from '../../../assests/time.png';
import picture from '../../../assests/picture.png'
import logout from '../../../assests/user-logout.png';
import dashboard from '../../../assests/ui.png';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import { Route,Routes } from "react-router-dom";
import RestaurantInterface from "../restaurant/RestaurantInterface";
import DisplayAllRestaurant from "../restaurant/DisplayAllRestaurant";
import CategoryInterface from "../category/CategoryInterface";
import DisplayAllCategory from "../category/DisplayAllCategory";
import SubcategoryInterface from "../subcategory/SubcategoryInterface";
import DisplayAllSubcategory from "../subcategory/DisplayAllSubcategory";
import FoodInterface from "../food/FoodInterface";
import DisplayAllFood from "../food/DisplayAllFood";
import TimingsInterface from "../timings/TimingsInterface";
import InsertPicture from "../pictures/InsertPicture"
import DisplayAllTimings from "../timings/DisplayAllTimings";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { serverURL } from "../../../services/FetchNodeServices";

export default function AdminDashboard() {
  const classes = useStyles();
  //const location=useLocation()
  //const admin=location.state
 // console.log("Admin:",admin)
 const admin=JSON.parse(localStorage.getItem("ADMIN"))
  const navigate=useNavigate()
  return (
    <div className={classes.root}>
      <div className={classes.box}>
        <Box sx={{ flexGrow: 1, marginBottom: 3 }}>
          <AppBar position="static" style={{ background: "#fff" }}>
            <Toolbar>
              <div style={{ flexGrow: 1 }}>
                <img src={restrologo} style={{ width: 120 }} />
              </div>
              <div style={{display:'flex',flexDirection:'column',alignItems:'center', justifyContent:'center',width:'10%'}}>
                <img src={`${serverURL}/images/${admin?.picture}`}  style={{borderRadius:10,maxWidth:35,objectFit:'contain'}}/>
                <div style={{fontSize:12, color:'#000'}}>{admin?.adminname}</div>
              </div>
            </Toolbar>
          </AppBar>
        </Box>


     <Grid2 container spacing={2}>
        <Grid2 size={2} >
        <List>
         <ListItem>
         
          <ListItemIcon>
          <img src={dashboard} style={{width:30}}/>
          </ListItemIcon>  
          <ListItemText>
           DashBoard
         </ListItemText>  
         </ListItem>
         <Divider/> 

         <ListItem>
         <ListItemButton onClick={()=>navigate("/admindashboard/displayallrestaurant")}>
          <ListItemIcon>
          <img src={res} style={{width:30}}/>
          </ListItemIcon>  
          <ListItemText>
           Restaurant
         </ListItemText> 
         </ListItemButton> 
         </ListItem>
         
         <ListItem>
         <ListItemButton onClick={()=>navigate("/admindashboard/displayallcategory")}>
          <ListItemIcon>
          <img src={category} style={{width:30}}/>
          </ListItemIcon>  
          <ListItemText>
            Category
         </ListItemText> 
         </ListItemButton> 
         </ListItem>
         
         <ListItem>
         <ListItemButton onClick={()=>navigate("/admindashboard/displayallsubcategory")}>
          <ListItemIcon>
          <img src={sub} style={{width:30}}/>
          </ListItemIcon>  
          <ListItemText>
            SubCategory
         </ListItemText> 
         </ListItemButton> 
         </ListItem>

         <ListItem>
         <ListItemButton onClick={()=>navigate("/admindashboard/displayallfood")}>
          <ListItemIcon>
          <img src={food} style={{width:30}}/>
          </ListItemIcon>  
          <ListItemText>
            Food
         </ListItemText> 
         </ListItemButton> 
         </ListItem>
         
         <ListItem>
         <ListItemButton onClick={()=>navigate("/admindashboard/displayalltimings")}>
          <ListItemIcon>
          <img src={time} style={{width:30}}/>
          </ListItemIcon>  
          <ListItemText>
             Time
         </ListItemText> 
         </ListItemButton> 
         </ListItem>

          <ListItem>
         <ListItemButton onClick={()=>navigate("/admindashboard/insertpicture")}>
          <ListItemIcon>
          <img src={picture} style={{width:30}}/>
          </ListItemIcon>  
          <ListItemText>
          Add Images
         </ListItemText> 
         </ListItemButton> 
         </ListItem>

         <Divider/>
         <ListItem>
         <ListItemButton onClick={()=>navigate("/loginadmin")}>
          <ListItemIcon>
          <img src={logout} style={{width:30}}/>
          </ListItemIcon>  
          <ListItemText>
           Logout
         </ListItemText> 
         </ListItemButton> 
         </ListItem>
         
         
         


        </List>
        </Grid2>
        <Grid2 size={10} >
        <Routes>
          <Route>
          <Route element={<RestaurantInterface />} path="/restaurantinterface"/>
          <Route element={<CategoryInterface />} path="/categoryinterface"/>
          <Route element={<DisplayAllRestaurant />} path="/displayallrestaurant"/>
          <Route element={<DisplayAllCategory />} path="/displayallcategory"/>
          <Route element={<DisplayAllSubcategory />} path="/displayallsubcategory"/>
          <Route element={<SubcategoryInterface />} path="/subcategoryinterface"/>
          <Route element={<FoodInterface />} path="foodinterface"/>
          <Route element={<DisplayAllFood />} path="displayallfood"/>
          <Route element={<TimingsInterface />} path="timingsinterface"/>
          <Route element={<DisplayAllTimings />} path="displayalltimings"/>
           <Route element={<InsertPicture />} path="insertpicture"/>
          </Route>
        </Routes>
        </Grid2>


     </Grid2>
    </div>
    </div>)}
