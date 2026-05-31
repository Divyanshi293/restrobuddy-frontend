import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { Star } from '@mui/icons-material';
export default function Reviews({data}){
    return(
    <div style={{ width: "80%", marginLeft:'15%', display: "flex",flexDirection:'column' }}>
    <h2 style={{ fontSize: "26px", fontWeight: 600 }}>KFC Reviews</h2>
    <h2 style={{ fontSize: "18px", fontWeight:400 }}>All Reviews</h2>
    
    {data.map((item, index) => (
    <div
    style={{
    display: "flex",
    gap: "10px",
    padding: "4px",
    background: "#fff",
    borderRadius: "8px",
    marginBottom:'10%'
  
   }}>

    <div
    style={{
     width: "30px",
     height: "30px",
     borderRadius: "50%",
     backgroundColor:'#9C9C9C'}}/>
        
     <div style={{ display: "flex", gap: "6px",flexDirection:'column' }}>
     <div>
     <div>{item.name}</div>

     <div style={{ fontSize: "13px", color: "gray",display:'flex',flexDirection:'row' }}>
      0 reviews
      <FiberManualRecordIcon style={{fontSize:'6px',marginTop:6,marginLeft:4,marginRight:4}}/> 
      0 Followers
      </div>


     </div>
      
    
     <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "gray" }}>
     <span
     style={{ 
      backgroundColor: "#f8b400",
      color: "white",
      fontWeight: "bold",
      borderRadius: "4px",
      padding: "2px 6px",
      fontSize: "12px",
      display:'flex',
      flexDirection:'row'
      }}>
      {item.rating}
      <Star style={{fontSize:'16px'}}/>
      </span>
     <span>{item.mode}</span>
     <span>{item.time}</span>
     </div>
    
     <div style={{ fontSize: "14px", color: "#333" }}>
     {item.review.map((line, i) => (
     <p >{line}</p>
    ))}
     </div>
</div>
</div>
  ))}
</div>
);

}