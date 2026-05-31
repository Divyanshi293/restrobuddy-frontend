import FoodCircleComponent from "../FoodCircleComponent"
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { useState } from "react";
import RestroSearchBar  from "../RestroSearchBar"
import DiningOut from "../DiningOut"
import Delivery from "../Delivery"
import CategoryRestaurants from "../CategoryRestaurants";
import { useEffect } from "react";
import { postData, serverURL } from "../../../../services/FetchNodeServices";
import { useParams } from "react-router-dom";
export default function DiningAndDelivery()
{   
    const [categories, setCategories] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [selectedCategory, setSelectedCategory] = useState(null);


const fetchCategories = async () => {
  const result = await postData("userinterface/fetch_category_count", { restaurantid: 22 });
  if (result.status) {
    setCategories(result.data);
  }
};

useEffect(() => {
    fetchCategories();
  }, [params?.categoryid, params?.categoryname]);

     var params=useParams()
     const [value, setValue] = useState(params?.tabvalue==undefined?0:parseInt(params?.tabvalue));
  
    
const handleChange = (event, newValue) => {
    
    setValue(newValue);
      setSelectedCategory(null);
  };
  

 const iconStyle=(icon,bk)=>{
    return<div style={{background:`${bk}`,width:60,height:60,display:'flex',justifyContent:'center',alignItems:'center',borderRadius:30}}>

<img src={`${serverURL}/images/${icon}`}   style={{width:30,height:30}}/>
    </div>
 } 

const tabBar=()=>{
  return( 
    <div style={{width:'100%',display:'flex',justifyContent:'center',marginTop:10}}>
    <div style={{width:'72%'}}>
    <Tabs
      value={value}
      onChange={handleChange}
      TabIndicatorProps={{
        style: {
          backgroundColor: "red",
        }
      }}
      
    >
      <Tab icon={iconStyle('do.avif',value==0?'rgb(229, 243, 243)':'rgb(248, 248, 248)')} label="Dining Out" iconPosition="start" />
      <Tab icon={iconStyle('dl.webp',value==1?'rgb(252, 238, 192)':'rgb(248, 248, 248)')} label="Delivery" iconPosition="start" />
      <Tab icon={iconStyle('nl.webp',value==2?'rgb(237, 244, 255)':'rgb(248, 248, 248)')} label="Nightlife" iconPosition="start" />
    </Tabs>
    </div>
    </div>)
}

    return(
    <div style={{width:"100%",display:'flex',flexDirection:'column'}}>
    
  <RestroSearchBar categories={categories} searchText={searchText} setSearchText={setSearchText}  onCategorySelect={setSelectedCategory} />

    {tabBar()}
    <div style={{margin:15}}>
      {value==0? (
    selectedCategory ? (
      <CategoryRestaurants
        category={selectedCategory}
        onBack={() => setSelectedCategory(null)}
      />
    ) : ( <DiningOut city={params}  />)):value==1?<Delivery city={params}  text={params?.text==undefined?'':params?.text}/>:<></>}
    </div>
    </div>
    )
}