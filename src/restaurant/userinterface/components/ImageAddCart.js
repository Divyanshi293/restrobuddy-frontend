import { DialogContent,Dialog,DialogActions } from "@mui/material"
import { serverURL } from "../../../services/FetchNodeServices"
import CloseIcon from '@mui/icons-material/Close';
import PlusMinusComponent from "../../userinterface/components/PlusMinusComponent" 
import { useDispatch } from "react-redux";
export default function ImageAddCart({open,setOpen,item,setCartOpen,cartOpen,refresh,setRefresh,qty}){
  var dispatch=useDispatch()
    const handleCloseDialog=()=>{
      setOpen(false)
    }
    const handleQtyChange=(value,item)=>{
if(value>=1)  
{ item['qty']=value

  dispatch({type:'ADD_CART',payload:[item.fooditemid,item]})
  setCartOpen(true)}
else if(value==0)
{dispatch({type:'DELETE_CART',payload:[item.fooditemid]})

}
setRefresh(!refresh)
}

    return(
    <Dialog style={{padding:0}} PaperProps={{ sx: { borderRadius: "20px",width:'100%', maxHeight:'auto' } }} open={open} onClose={handleCloseDialog} maxWidth={'xs'} >
   

    <DialogContent  style={{margin:0,padding:0,display:'flex',justifyContent:'center',alignItems:'center'}}>
       <div style={{ width:'100%',display:'flex',flexDirection:'column',position:'relative'}}>
         <div onClick={handleCloseDialog} style={{cursor:'pointer', background:'#fff',display:'flex',alignItems:'center',justifyContent:'center',position:'absolute',width:30,height:30,borderRadius:15,left:'90%',top:'2%'}}>
          <CloseIcon  style={{color:'#000',fontWeight:400,fontSize:20}}/>
        </div> 

      
     
   
<img src={`${serverURL}/images/${item.icon}`} style={{objectFit:'cover',width:"100%",height:300,borderTopLeftRadius:20,borderTopRightRadius:20}}  />


<div style={{display:'flex'}}>

<div style={{marginLeft:15,marginBottom:25,width:'50%'}}>

<div style={{marginTop:10}}> 
   <img src='/veg.png' style={{width:20,height:20}} />
</div>



<div style={{marginTop:2,fontSize:'18px',fontWeight:670,color:'#000'}}>
  {item.fooditemname}
</div>

<div style={{marginTop:10,fontSize:'16px',fontWeight:670,color:'#000'}}>
    {item.offerprice>0?<div style={{display:'flex'}}><div><s>&#8377;{item?.price}</s></div> <div style={{fontWeight:700,marginLeft:'5%'}}>&#8377;{item?.price-item?.offerprice}</div><div style={{marginLeft:'5%', display:'flex',alignItems:'center',justifyContent:'center',background:'#6ab04c',paddingLeft:2,paddingRight:2,borderRadius:5,color:'#fff',fontSize:12,fontWeight:600}}>Save &#8377;{item.offerprice}</div></div>:<div style={{fontWeight:700}}>&#8377;{item?.price}</div>}

</div>

<div style={{marginTop:10,display:'flex',alignItems:'center'}}>
<div style={{color:'rgb(17, 102, 73)',fontSize:13,fontWeight:800}}>★ 4.9</div>
<div style={{fontSize:12,fontWeight:700,color:'rgba(2, 6, 12, 0.6)'}}>(95)</div>
</div>

<div style={{marginTop:8,color:'rgba(2, 6, 12, 0.6)',fontSize:'16px'}}>
 {item?.ingredients}
</div>
</div>

<div style={{justifyContent:'center',alignItems:'center',width:'50%',display:'flex'}}>
  
  <PlusMinusComponent width="30%" qty={qty} onChange={(value)=>handleQtyChange(value,item)}    qtytype={item.quantitytype}/>

</div>

</div>
    </div>
    
    </DialogContent>
    
    </Dialog> 
   )
}