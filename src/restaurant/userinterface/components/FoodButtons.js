import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack'
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
export default function FoodButtons({data}){
  var theme=useTheme()
  const matches = useMediaQuery(theme.breakpoints.down('md'));
    const showbuttons = () => {
        return data.map((item, index) => (
        <Button key={index} variant="contained" style={{color: 'rgb(28, 28, 28)',background: '#fff',border: '1px solid rgb(156, 156, 156)',borderRadius: 10,fontSize: 14,textTransform: 'capitalize',padding: '4px 12px',display: 'flex',alignItems: 'center',gap: 6,boxShadow: 'none',fontWeight:100,marginTop:10}}>
        {item.image && (<img src={item.image} style={{ width: 21, height: 21 }}/>)}
        {item.name}
        </Button>
          ));
        };
      
        return (
          <div style={{marginLeft:matches?80:205,overflowX: 'auto',padding:0, whiteSpace: 'nowrap'}}>
            <Stack direction="row" spacing={1.5} style={{display: 'inline-flex',}}>
              {showbuttons()}
            </Stack>
          </div>
        );
      }
      
