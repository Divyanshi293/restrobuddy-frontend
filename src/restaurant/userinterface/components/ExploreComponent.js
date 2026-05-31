import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionActions from '@mui/material/AccordionActions';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Button from '@mui/material/Button';
import { Explore } from '@mui/icons-material';

export default function ExploreComponent({data,title})
{
  var heading=Object.keys(data)
  const sublist=(item,index)=>{
  
   return data[item].map((items)=>{
     return( <span style={{display:'flex',width:'auto'}}>
     {index<=1?<div style={{display:'flex',flexDirection:'row',alignItems:'center',justifyContent:'center'}}><span style={{fontSize:16,fontWeight:300,color:'grey'}}>{items} near me</span><span style={{fontSize:22,marginLeft:5,marginRight:5,paddingBottom:10}}>.</span></div>:<span style={{marginRight:15,fontSize:16,fontWeight:300,color:'grey'}}>{items}</span>}  
     </span>)


   })
    
  }
  const listExplore=()=>{
   return heading.map((item,index)=>{
    return(<div style={{marginBottom:20}}>
    <Accordion>
       <AccordionSummary
         expandIcon={<ExpandMoreIcon />}
         
       >
         <div style={{fontSize:20, fontFamily:'Open Sans',fontWeight:380}} >{item}</div>
       </AccordionSummary>
       <AccordionDetails style={{display:'flex'}}>
        {sublist(item,index)}
       </AccordionDetails>
     </Accordion>
     </div>
     )

   })
  }

   return(

<div style={{width:'72%',display:'flex',justifyContent:'center',flexDirection:'column',marginTop:25}}>
 <div style={{fontSize:28,fontWeight:550,marginBottom:15}}>
   {title}
 </div>
   {listExplore()}
     </div>
   )
}