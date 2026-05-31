import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import CircleIcon from '@mui/icons-material/Circle';
import close from "../../../assests/close.png"
import { Radio } from '@mui/material';
import veg from '../../../assests/veg.png'
export default function AddInfo(){

  const momoData = 
  {
  title: "Veg Momos",
  total_price: 117,
  customize_title: "Customise as per your taste",
  choices_title: "Choice",
  options: [
    { label: "Steamed Momo", price: 0 },
    { label: "Fried Momo", price: 13 }
          ],
  view_text: "View Customized Item"
  }

    return(
    
    <div style={{ width:'600px',height:'350px', margin: "20px auto",background:"#f1f1f6", padding:15, borderRadius:25,marginTop:150 }}>
    <img src={close} style={{width:20,position:'absolute',marginLeft:'37.5%',borderRadius:'50%',background:'#fff',padding:3,boxShadow: '0 0 5px 2px #dcdcdc',cursor:'pointer' }}/>
    <div style={{ fontSize: "15px", color: "rgba(2, 6, 12, 0.6)",fontWeight:600 }}>
    {momoData.title}
    <CircleIcon style={{fontSize:4,marginLeft:7,marginBottom:2}}/>
    <CurrencyRupeeIcon  style={{fontSize:12,marginLeft:6}}/>
    {momoData.total_price}
      </div>

    <div style={{ marginTop:'10px',fontWeight:1000,color:'rgba(2, 6, 12, 0.75)',fontSize:'24px'}}>{momoData.customize_title}</div>
     <hr style={{ margin: "15px 0",color:'#dcdcdc' }} />

    <div style={{ fontWeight:700, marginBottom: "10px" ,marginTop:30,color:'rgba(2, 6, 12, 0.75)'}}>
    {momoData.choices_title}
    </div>

    <div style={{ background: "#fff", borderRadius: "12px", overflow: "hidden", boxShadow: "0 0 8px rgba(0,0,0,0.05)" }}>
        {momoData.options.map((option, index) => (
          <div
            style={{
              padding: "10px 15px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              cursor: "pointer",
              background:'#fff'
            }}
          >
            <div style={{ display: "flex", alignItems: "center"}}>
          <img src={veg} style={{width:20,marginTop:2,marginRight:10,background:'green'}}/>
              <span style={{}}>{option.label}</span>
              {option.price > 0 && <div style={{ color: "#555",marginLeft:370}}>₹{option.price}</div>}
              </div> 
              
              <Radio style={{color:'rgb(255, 82, 0)',display:'flex',alignItems:'flex-end'}}/>
             </div>
           
        ))}
      </div>
     
      <div style={{ marginTop: "20px", display: "flex", justifyContent: "space-between", alignItems: "center",background:'#fff',padding:12,height:50}}>
        <div>
          <div style={{ fontWeight: "bold", fontSize: "18px",marginLeft:5}}>₹{momoData.total_price.toFixed(2)}</div>
          <div style={{ marginLeft:5,color: "#f97316", fontSize: "14px", marginTop: "2px",fontWeight:700}}>{momoData.view_text}</div>
        </div>
        <button
          style={{
            backgroundColor: "#10b981",
            color: "white",
            padding: "15px",
            width:'53%',
            borderRadius: "8px",
            fontWeight:600,
            cursor: "pointer",
            fontSize:18
          }}
        >
          Add Item to cart
        </button>
      </div>
    
    </div>
    )
}