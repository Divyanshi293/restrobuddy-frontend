import { Button, Grid2 } from "@mui/material"
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
export default function OrderOnline({data,setCategoryId,categoryId,refresh,setRefresh}){


  var theme=useTheme()
  const matches = useMediaQuery(theme.breakpoints.down('md'));
  const handleCategoryChange=(categoryid)=>{
   setCategoryId(categoryid)

  }
    return(
     <div style={{width:matches?'80%':'17%',marginLeft:'15%'}}>
      <List>
      {data.map((item, index) => (
       
          <ListItem disablePadding>
          <ListItemButton onClick={()=>handleCategoryChange(item.categoryid)}>
             <ListItemText id={item.categoryid} primary={ `${item.categoryname} (${item.count_category})`} />  
           </ListItemButton>
        </ListItem>
       
      ))}
      </List>
   </div>
)
}