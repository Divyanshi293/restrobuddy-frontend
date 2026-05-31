import RestaurantDelivery from "./RestaurantDelivery"
import filter from "../../../assests/filter.png"
import RestaurantComponent from "./RestaurantComponent";
import FoodCircleComponent from "./FoodCircleComponent";
import FoodCircleSecond from "./FoodCircleSecond";
import{useEffect,useState} from 'react'
import { postData } from "../../../services/FetchNodeServices";

export default function Delivery({city,text}){
   const [restaurantList,setRestaurantList]=useState([])
   const [restaurantData,setRestaurantData]=useState([])
   const [categoryList, setCategoryList] = useState([]);

  const fetchAllRestaurant=async()=>{
    var res=await postData('userinterface/user_fetch_restaurant_by_city',{cityid:city?.cityid})
    if(res.status)
    {setRestaurantList(res.data)}
    else
    {alert('Unable to fetch restaurant details')}
  }

  const fetchAllCategories = async () => {
  var res = await postData('userinterface/fetch_category_count', {restaurantid: 22});
  if (res.status) {
    setCategoryList(res.data);
  } else {
    alert('Unable to fetch category details');
  }
};


       const fetchAllRestaurantAmbience=async()=>{
               var res=await postData('userinterface/user_fetch_restaurant_by_city_category',{cityid:city?.cityid,category:city?.text})
               if(res.status)
               {setRestaurantData(res.data)}
               else
               {alert('Unable to fetch restaurant details')}
             }
        useEffect(function(){
          fetchAllRestaurant()
           fetchAllRestaurantAmbience()
           fetchAllCategories();
        },[])
    var options = 
    [
    { name: "Filters", image: filter },
    { name: "Pure Veg",},
    { name: "Cuisines"}
    ]

    return(<div>
         <RestaurantDelivery data={options}/>
         <FoodCircleComponent data={categoryList}/>
         <FoodCircleSecond data={restaurantList}/>
         <RestaurantComponent data={restaurantData}/>
       
    </div>)
}