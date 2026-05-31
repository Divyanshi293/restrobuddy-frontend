import { ImageList, ImageListItem } from "@mui/material";
import { serverURL } from "../../../services/FetchNodeServices";
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

export default function ImageComponent({ data }) {
  var theme=useTheme()

 var resimg=data?.pictures?.split(",")
 console.log('Image:',resimg) 

  /*var imgs =
    [
      { cols: 4, rows: 2 },
      { cols: 1, rows: 1 },
      {  cols: 1, rows: 2 }, 
      {  cols: 1, rows: 1 },
    ]*/
      var imgs =
      [
        { cols: 4, rows: 2 },
        { cols: 1, rows: 1 },
        {  cols: 1, rows: 2 }, 
        {  cols: 1, rows: 1 },
      ]
  const matches = useMediaQuery(theme.breakpoints.down('md'));

  
  return (
    <div style={{display: "flex",justifyContent: "center",width:'100%'}}>
    <ImageList style={{width:matches?'80%':'72%',height:'50%',overflow: "hidden"}}
     variant="quilted"
     cols={6}
     rowHeight={160}
    >
    {resimg?.map((item,i) => (
     
    <ImageListItem
    key={i}
    cols={imgs[i].cols}
    rows={imgs[i].rows}
    >
      
    <img src={`${serverURL}/images/${item}`} style={{width: "100%",height:"100%",objectFit: "cover",cursor:'pointer',transition: 'transform 0.5s ease'}}
     onMouseOver={(e) => {
      e.currentTarget.style.transform = 'scale(1.1)'
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.transform = 'scale(1)'
    }}/>
    </ImageListItem>
    ))}
    </ImageList>
  </div>
  );
   
}
