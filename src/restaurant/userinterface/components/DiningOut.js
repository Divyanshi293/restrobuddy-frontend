import RestaurantFilter from "./RestaurantFilter";
import RestaurantComponentFood from "./RestaurantComponentFood";
import filter from "../../../assests/filter.png";
import RestroAdvertisement from "./RestroAdvertisement";
import CollectionCards from "./CollectionCards";
import { postData } from "../../../services/FetchNodeServices";
import { useState,useEffect } from "react";


export default function DiningOut({city,selectedCategory}){
  const [restaurantList,setRestaurantList]=useState([])
  const [restaurantData,setRestaurantData]=useState([])
      const fetchAllRestaurant=async()=>{
        var res=await postData('userinterface/user_fetch_ambience_by_city',{cityid:city?.cityid})
        if(res.status)
        {setRestaurantList(res.data)}
        else
        {alert('Unable to fetch restaurant details')}
      }
  
       const fetchAllRestaurantAmbience=async()=>{
          var res=await postData('userinterface/user_fetch_ambience_by_city_categoryicon',{cityid:100})
          if(res.status)
          {setRestaurantData(res.data)}
          else
          {alert('Unable to fetch restaurant details')}
        }
        useEffect(function(){
          fetchAllRestaurant()
           fetchAllRestaurantAmbience()
        },[])


    
    var options = 
    [
    { name: "Filters", image: filter },
    { name: "Offers",},
    { name: "Rating: 4.5+"},
    { name: "Pet Friendly"},
    { name: "Outdoor Seating"},
    { name: "Serves Alcohol"},
    { name: "Open Now"}
   ]

  const cards = [
    {
      title: "Best Insta-worthy Places",
      image: "c11.avif",
      places: "47 Places"
    },
    {
      title: "Newly Opened Places",
      image: "c12.avif",
      places: "38 Places"
    },
    {
      title: "Best Rooftop Places",
      image: "c13.avif",
      places: "59 Places"
    },
    {
      title: "Romantic Dining Places",
      image: "c14.avif",
      places: "40 Places"
    },
    {
      title: "Secret Speakeasy Bars",
      image: "c15.avif",
      places: "11 Places"
    },
    {
      title: "Must Visit Cafes",
      image: "c16.avif",
      places: "47 Places"
    },
    {
      title: "Top Breakfast Spots",
      image: "c17.avif",
      places: "26 Places"
    },
    {
      title: "Top Trending Spots",
      image: "c18.avif",
      places: "31 Places"
    }
  ];
    return(<div>
     <CollectionCards data={cards}/>
     <RestaurantFilter data={options}/>
     <RestroAdvertisement/>
     <RestaurantComponentFood data={restaurantData}  selectedCategoryId={selectedCategory?.categoryid} />
    </div>)
}