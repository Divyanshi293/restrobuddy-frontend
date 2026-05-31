import { serverURL } from "../../../services/FetchNodeServices"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import { useRef } from "react";
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

export default function FoodCircleComponent({data}){
   var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('md'));
    
    const sliderRef=useRef()
    var settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 6,
        slidesToScroll: 1,
        arrows:false
      };
 const showFoodList=()=>{
    return data.map((item)=>{
       return <div style={{display:'flex',flexDirection:'column',padding:5,margin:5,justifyContent:'center',alignItems:'center'}}>
        {/* <div style={{width:'100%',display:'flex',justifyContent:'center'}}>
            <img src={`${serverURL}/images/${item.icon}`} style={{objectFit:'cover',width:'90%',height:'90%',borderRadius:'50%'}} />
        </div> */}
        <div
  style={{
    width:'80%',
    height: '80%',
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "0.5px solid rgb(232, 232, 232)",
    boxShadow: "rgba(0, 0, 0, 0.08) 0px 3px 12px",
    borderRadius: "50%",
    overflow: "hidden",
    backgroundColor: "#fff",
  }}
>
  <img
    loading="lazy"
    src={`${serverURL}/images/${item.icon}`}
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
    }}
    alt={item.categoryname}
  />
</div>

        <div style={{
        color: 'rgb(54, 54, 54)',
        fontSize: '1.5vw',
        lineHeight: '2.2rem',
        fontWeight: '500',
        textAlign:'center',
        width:'100%',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
       }}>
            {item.categoryname}
        </div>
       </div>
    })
 }
 const handleRight=()=>{

   sliderRef.current.slickNext()
 }

 const handleLeft=()=>{

   sliderRef.current.slickPrev()
 }

 return(<div style={{position:'relative', width:'100%',display:'flex',justifyContent:'center',alignItems:'center',background:'rgb(248,248,248)',flexDirection:'column',height:'25%',paddingTop:'3%',paddingBottom:'3%'}}>
   <div style={{color:'rgb(28, 28, 28)',
    fontSize: '2.2vw',
    lineHeight: 1.2,
    fontWeight:matches?'bold':450,
    margin: '0px 0px 1.8rem',width:'77%'}}>
      Inspiration for your first order
   </div>

   {matches?<></>:<div onClick={handleLeft} style={{cursor:'pointer',left:'10.6%',top:'50%',zIndex:2,position:'absolute',boxShadow:'1.5px 1.5px 1.5px grey',width:34,height:34,borderRadius:17,background:'#ffffff',display:'flex',justifyContent:'center',alignItems:'center'}}>
     <KeyboardArrowLeftIcon />
    </div>}

    <div style={{width:'80%'}}>
    <Slider {...settings} ref={sliderRef}>
    {showFoodList()}
    </Slider>
    </div>

    {matches?<></>:<div onClick={handleRight} style={{cursor:'pointer',right:'10.6%',top:'50%',zIndex:2,position:'absolute',boxShadow:'1.5px 1.5px 1.5px grey',width:34,height:34,borderRadius:17,background:'#ffffff',display:'flex',justifyContent:'center',alignItems:'center'}}>
     <KeyboardArrowRightIcon />
    </div>}
 </div>)

}