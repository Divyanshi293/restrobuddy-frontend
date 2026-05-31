import add from "../../../assests/add.png";
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

export default function RestroAdvertisement() {
    const theme = useTheme();
    const matches = useMediaQuery(theme.breakpoints.down('md'));
    return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
    <img src={add} style={{width: matches ? '94%' : '74%',height: matches ? 'auto' : '35vh',objectFit: matches ? 'contain' : 'cover',borderRadius: 15,marginTop: 55,marginBottom: 20,marginLeft: matches ? 0 :1}}/>
    </div>
    );
}
