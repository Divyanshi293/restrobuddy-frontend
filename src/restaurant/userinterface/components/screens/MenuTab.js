
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import FoodComplex from "../FoodComplex"
import ImageComponent from '../ImageComponent';
import FoodButtons from '../FoodButtons';
import OrderOnline from "../OrderOnline"
import OrderOnlineFood from "../OrderOnlineFood"
import Reviews from "../Reviews"
import RestaurantPhotos from "../RestaurantPhotos"
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import RestaurantMenu from '../RestaurantMenu';
import {useState,useEffect} from "react"
import { postData } from '../../../../services/FetchNodeServices';
import Direction from '../../../../assests/traffic-sign.png';
import Share from '../../../../assests/share.png'
import Review from '../../../../assests/chatting.png'
import RestroSearchBar  from "../RestroSearchBar"
import { useParams } from 'react-router-dom';

export default function MenuTab(){
  var theme=useTheme()
  var params=useParams()
  const matches = useMediaQuery(theme.breakpoints.down('md'));
  const [restaurantList,setRestaurantList]=useState({})
  const [categoryList,setCategoryList]=useState({})
  const [categoryId,setCategoryId]=useState('')
  const [photoList, setPhotoList] = useState([]);
  const [foodList,setFoodList]=useState([])
  const [cartOpen,setCartOpen]=useState(false)
  const [refresh,setRefresh]=useState(false)
  const [categories, setCategories] = useState([]);
  const [searchText, setSearchText] = useState("");
  
  const fetchAllFood=async()=>{
      var res=await postData('userinterface/fetch_all_food_by_category',{restaurantid:params?.restaurantid,categoryid:categoryId})

      if(res.status)
      {setFoodList(res.data)}
      else
      {alert('Unable to fetch restaurant details')}
    }
   useEffect(function(){fetchAllFood()},[categoryId])

    const fetchAllCategory=async()=>{
      var res=await postData('userinterface/fetch_category_count',{restaurantid:params?.restaurantid})

      if(res.status)
      {setCategoryList(res.data)
       setCategoryId(res?.data[0]?.categoryid)
        setCategories(res.data)

      }
      else
      {alert('Unable to fetch restaurant details')}
    }
  
    useEffect(function(){ fetchAllCategory()}, [])
 

    const fetchAllPhotos = async () => {
  const res = await postData("userinterface/user_fetch_all_photos_by_restaurantid", {
    restaurantid: params?.restaurantid,
  });

  if (res.status) {
    setPhotoList(res.data);
  } else {
    alert("Unable to fetch photo list");
  }
};

useEffect(() => {
  fetchAllPhotos();
}, []);



  const fetchAllRestaurant=async()=>{
    var res=await postData('userinterface/user_fetch_ambience_by_restaurantid',{restaurantid:params?.restaurantid})
    console.log("Fetch:",res.data)
    if(res.status)
    {setRestaurantList(res.data)}
    else
    {alert('Unable to fetch restaurant details')}
  }

  

  useEffect(function(){ fetchAllRestaurant()}, [])
  const [value, setValue] = useState(0);
    var fooditem=[
      {
       'name':'Wednesday Chicken Bucket',
       'price': '₹1141.35',
       'description':'Enjoy Special Wednesday Bucket with flat 37% off on 10 pcs of Hot & Crispy Chicken',
       'image':'k1.avif',
       'time':'32min'
       },
      {'name':'Wednesday Chicken Strips Bucket',
      'price': '₹831.26',
        'description':'12 pc Peri Peri chicken strips & 4 delicious dips (20gm each)',
        'image':'k2.avif',
      }

    ]
    var switches = 
    [
    { foodname:'KFC Photos',name: "All",count:254 },
    { name: "Food",count:201},
    { name: "Ambience",count:18}
    ]
    var buttons = 
    [
    { name: "Directions", image:Direction },
    { name: "Share",image:Share},
    { name: "Reviews",image:Review}
    ]
    var reviews = [
      {
        name: "Shruti",
        rating: 3,
        time: "9 hours ago",
        mode: "DELIVERY",
        review: [
          "french fries were not crunchy",
          "and there was no sauce provided with the chicken zingy burger",
          "Although burger and choco lava cake tastes good but not the french fries"
               ]
      }
    ]

    
  
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <div style={{ display: 'flex', marginTop: 10,flexDirection:'column' }}>
        <div>
             <RestroSearchBar categories={categories} searchText={searchText} setSearchText={setSearchText}  onCategoryChange={setCategoryId} />
        </div>
        
        <div>

        <FoodComplex data={restaurantList} />
        <ImageComponent data={restaurantList}/>
        <FoodButtons data={buttons}/>
        

        </div>
        <div style={{ width:'80%',marginLeft:'14%'}}>
          
        <Tabs
          value={value}
          onChange={handleChange}
          variant={matches ? 'scrollable' : 'standard'}
          scrollButtons={matches ? 'auto' : false} 
          TabIndicatorProps={{
            style: {
              backgroundColor: 'red',
          
            },
          }}
        >
          {/* <Tab
            label="Overview"
            style={{
              color: value === 0 ? 'rgb(239, 79, 95)' : 'grey',
              textTransform: 'capitalize',
              fontSize: '1.2rem',
            }}
          /> */}
          <Tab
            label="Order Online"
            style={{
              color: value === 0 ? 'rgb(239, 79, 95)' : 'grey',
              textTransform: 'capitalize',
              fontSize: '1.2rem',
            }}
          />
          <Tab
            label="Reviews"
            style={{
              color: value === 1 ? 'rgb(239, 79, 95)' : 'grey',
              textTransform: 'capitalize',
              fontSize: '1.2rem',
            }}
          />
          <Tab
            label="Photos"
            style={{
              color: value === 2 ? 'rgb(239, 79, 95)' : 'grey',
              textTransform: 'capitalize',
              fontSize: '1.2rem',
            }}
          />
          <Tab
            label="Menu"
            style={{
              color: value === 3 ? 'rgb(239, 79, 95)' : 'grey',
              textTransform: 'capitalize',
              fontSize: '1.2rem',
            }}
          />
        </Tabs>
      </div>
      <div style={{ marginTop: 20 }}>
        <div style={{display:'flex',flexDirection:'row'}}>
          {value === 0 && categoryList?.length > 0 && (
            <>
              <OrderOnline refresh={refresh} setRefresh={setRefresh} data={categoryList} setCategoryId={setCategoryId} categoryId={categoryId} />
              <OrderOnlineFood refresh={refresh} setRefresh={setRefresh}  cartOpen={cartOpen} setCartOpen={setCartOpen} data={foodList} />
            </>
          )}
          </div> 
          {value === 1 && <Reviews data={reviews}/>}
          {value === 2 && <RestaurantPhotos data={photoList}/>}
          {value === 3 && <RestaurantMenu data={photoList}/>}
        </div>
       
    </div>
  );
}
