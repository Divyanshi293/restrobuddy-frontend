import { Grid2 } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import info from "../../../assests/info.png";
import { Star } from "@mui/icons-material";
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
export default function FoodComplex({ data }) {
  var item=data
  var theme=useTheme()
  const matches = useMediaQuery(theme.breakpoints.down('md'));
  return (
    <Grid2 container spacing={4} style={{ padding: "30px 5%", borderBottom: '1px solid #eee' }}>
     
      <Grid2 item>
    <Grid2 container spacing={2} justifyContent="space-between" alignItems="flex-start">
     <Grid2 item xs={8}>
    <div style={{ fontSize:matches?'5vw':'2.4vw', fontWeight: 500,marginLeft:matches?'15%':'30%' }}>{item.restaurantname}</div>
    <div style={{color:'rgb(105, 105, 105)' ,marginLeft:matches?'15%':'30%', fontSize:matches?'2.5vw':'1.1vw', fontWeight:'30%'}}>
      {item?.listcategory?.split(",")?.slice(0,3)+""}
    </div>
    <div style={{color: 'rgb(156, 156, 156)', marginBottom: 10, fontWeight: 380, fontSize:matches?'2vw':'1vw',marginLeft:matches?'15%':'30%',width:matches?'100%':'80%'}}>
      {item.address}
    </div>

    <div style={{display: 'flex', alignItems: 'center', gap: '1vw', fontSize:matches?'2vw':'1vw', marginBottom: '10px',marginLeft:matches?'13%':'28%',width:'100%'}}>
      <div style={{display: 'flex', alignItems: 'center', border: '1px solid #ccc', borderRadius: '25px', padding: '4px 10px', color: 'rgb(244, 162, 102)'}}>
        <span style={{ marginRight: 8 }}>Open now - {item.opentime}</span>
        <span style={{ color: 'rgb(156,156,156)' }}>- {item.closetime}</span>
        <img src={info} style={{ width:matches?'2.2vw':'1vw', height:matches?'2.2vw': '1vw', marginLeft: '0.5vw', marginTop:matches?'0.2vw':'0.1vw' }} />
      </div>

      <div style={{ width: 1, height: 15, backgroundColor: '#9C9C9C' }}></div>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <PhoneIcon fontSize="small" style={{ color: 'crimson' }} />
        <span style={{ color: 'rgb(130, 130, 130)', textDecoration: 'underline' }}>{item.mobilenumber}</span>
      </div>
    </div>
  </Grid2>

  <Grid2 item xs={4} style={{ display: 'flex', justifyContent: 'flex-end',marginLeft:matches?'10vw':'25vw'}}>
    <div style={{ display: 'flex', gap: matches?'3vw':'1.5vw' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6vw' }}>
        <div style={{ backgroundColor: '#f4c150', padding: '2px 8px', borderRadius: '6px', fontWeight: 'bold', color: '#fff', fontSize:matches?'2.5vw':'1vw'}}>
          {4.2}
          <Star style={{ fontSize: "16px", marginLeft: "4px" }} />
        </div>
        <div>
          <div style={{ fontWeight: 500, fontSize:matches?'2vw':'1vw' }}>{348}</div>
          <div style={{ fontSize: matches?'2vw':'0.9vw', color: '#333', borderBottom: '2px dotted #ccc', width: '100%' }}>
           Dining Rating
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6vw' }}>
        <div style={{ backgroundColor: '#3c763d', padding: '2px 8px', borderRadius: '6px', fontWeight: 'bold', color: '#fff', fontSize:matches?'2.5vw':'1vw' }}>
          {4.1}
          <Star style={{ fontSize: "16px", marginLeft: "4px" }} />
        </div>
        <div>
          <div style={{ fontWeight: 500, fontSize:matches?'2vw':'1vw' }}>{487}</div>
          <div style={{ fontSize:matches?'2vw': '0.9vw', color: '#333', borderBottom: '2px dotted #ccc', width: 'fit-content' }}>
           Delivery Rating
          </div>
        </div>
      </div>
    </div>
  </Grid2>
</Grid2>

        </Grid2>
   
      
    </Grid2>
    
    
  );
}
