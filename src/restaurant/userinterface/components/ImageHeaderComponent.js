import food from '../../../assests/food.jpg'
import logo_r from '../../../assests/logo_r.png'
import Header from './Header'
import SearchBarComponent from './SearchBarComponent'
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
export default function ImageHeaderComponent({city})
{
    var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('sm'));
    
    return(<div style={{width:'100%',position:'relative'}}>
        <img src={food} style={{objectFit:'cover',width:'100%',height:'50%'}}/>
        <div style={{position:'absolute',left:0,top:0,width:'100%'}}>
            <Header/>
        </div>
        
        <div style={{position:'absolute',left:'35%',top:'7%',width:'25%'}}>
        <img src={logo_r} style={{objectFit:'contain',width:'100%'}}/>
        </div>
        
       <div style={{position:'absolute',left:'24%',top:'34%',color:'#fff',fontSize:'2.5vw',fontWeight:700}}>
        Discover the best food & drinks in Gwalior
        </div>
        
       <div style={{position:'absolute',left:'25%',top:'50%', width:'50%'}}>
         <SearchBarComponent city={city}/>

        </div> 
    </div>)

}