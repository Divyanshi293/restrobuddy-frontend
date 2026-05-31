import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

export default function RestaurantCategory({data}) {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.down('md'));
  const showcategory = () => {
    return data.map((item, index) => {
      return (<div key={index} style={{width: matches?'10vh':'25vh',height:180,marginLeft:55,display: "flex",alignItems:'start',marginTop:1}}>
        <div style={{width:60,height:60,borderRadius:'50%',background:'rgb(242, 242,242)',display:'flex',justifyContent:'center',alignItems:'center',marginTop:60,cursor:'pointer'}}>
        <img src={item.icon}  style={{ width:35, height:35,marginTop:3}} />
        </div>
        <div style={{ marginLeft:10,cursor:'pointer' }}>
        <div style={{fontSize: matches?10:18 ,fontWeight:'600',color:'rgb(105, 105, 105)',letterSpacing:0.5,marginTop:80}}>{item.categoryname}</div>
        </div>
        </div>
        );
      });
    };
  
    return (
      <div style={{ display: "flex", width: "100%", justifyContent: "center", flexDirection: "column", alignItems: "center" }}>
        <div style={{ display: "flex", width: "80%",gap:'1px'}}>{showcategory()}</div>
      </div>
    );
  }
  