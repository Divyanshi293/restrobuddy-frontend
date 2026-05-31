import { Paper } from "@mui/material"
import KeyboardArrowRightOutlinedIcon from '@mui/icons-material/KeyboardArrowRightOutlined';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
export default function PopularRestaurant({data,title})
{ 
  var theme=useTheme()
   const matches = useMediaQuery(theme.breakpoints.down('sm'));
  const showList=()=>{
    return data.map((item)=>{
     return(<Paper style={{width:320,height:'auto',padding:15,margin:10,display:'flex'}}>
        <div>
        <div style={{fontSize:18}}>{item.restaurantname}</div>
        <div style={{fontSize:14,color:'grey',marginTop:5}}>{item.address}</div>
        </div>
        <div style={{alignSelf:'center',marginLeft:'auto'}}>
        <KeyboardArrowRightOutlinedIcon style={{fontSize:16,fontWeight:100}}/>
        </div>
     </Paper>)

    })
  }

    return(
    <div  style={{ width:'100%',justifyContent:'center',alignItems:'center',display:'flex',flexDirection:'column'}}>
      <div style={{width:'72%',marginLeft:10,marginTop:10,marginBottom:10,fontSize:matches?18:28,fontWeight:550}}>
      {title}  
      </div>
    
    <div style={{display:'flex',flexWrap:'wrap',width:'86%',justifyContent:'center'}}>
     {showList()}
    </div>
    </div>
    )
}