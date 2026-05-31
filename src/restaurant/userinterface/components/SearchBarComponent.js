import gps from "../../../assests/gps.png"
import search from "../../../assests/search.png"
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { Grid2 } from "@mui/material";
import { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";
export default function SearchBarComponent({city})
{ 
  
   const [text,setText]=useState('')
   const navigate=useNavigate()
  var theme=useTheme()
    const matches = useMediaQuery('(min-width:1000px)');
     const handleClick=(e)=>{
    if(e.key=="Enter" || e.key==13)
    {
     navigate(`/dininganddelivery/${city?.cityid}/${city?.cityname}/${text}/1`)
    }

 }

   return(<div>{matches?<div style={{padding:10,width:'100%',height:40,borderRadius:5,border:'1px solid grey',display:'flex',alignItems:'center',background:'#fff'}}>
   <div>
  <img src={gps} style={{objectFit:'contain',maxWidth:30}}/>
   </div>
   <div>
  <input onKeyDown={handleClick} onChange={(e)=>setText(e.target.value)} type="text" style={{width:'100%',height:30,fontSize:14,color:'grey',outline:'none',border:0}}/>
   </div>
   <div>
   <div style={{width:0.1,height:30,border:'0.5px solid #dcdcdc'}}></div>
   </div>
   <div>
   <img src={search} style={{objectFit:'contain',maxWidth:25,marginLeft:10}}/>
   </div>
    <div >
   <input onKeyDown={handleClick} onChange={(e)=>setText(e.target.value)} type="text" placeholder="Search for restaurant, cuisine or a dish" style={{marginLeft:15,width:'90%',height:30,fontSize:14,color:'grey',outline:'none',border:0}}/>
    </div>
    </div>:
    <div style={{width:'100%'}}>   
    <Grid2 container spacing={1}>  
      <Grid2 size={12} >
      <div style={{padding:8,width:'100%',height:15,borderRadius:5,border:'1px solid grey',display:'flex',alignItems:'center',background:'#fff'}}>
        <div>
          <img src={gps} style={{objectFit:'contain',maxWidth:25}}/>
        </div>
        <div>
            <input type="text" style={{width:"90%",height:15,fontSize:14,color:'grey',outline:'none',border:0}}/>
        </div>
        </div>
      </Grid2>  
      <Grid2 size={12}>
      <div style={{padding:8,width:'100%',height:15,borderRadius:5,border:'1px solid grey',display:'flex',alignItems:'center',background:'#fff'}}>
        <div>
          <img src={search} style={{objectFit:'contain',maxWidth:15,marginLeft:2}}/>
        </div>
        <div >
            <input type="text" placeholder="Search for restaurant,cuisine..." style={{marginLeft:5,width:'100%',height:20,fontSize:12,color:'grey',outline:'none',border:0}}/>
        </div>
        </div>
      </Grid2>
     </Grid2>   
    </div>}
    </div>)
}