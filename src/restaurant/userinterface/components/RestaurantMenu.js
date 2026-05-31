import { serverURL } from "../../../services/FetchNodeServices";
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

export default function RestaurantMenu({ data }) {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.down('md'))

  const menuImages = data.filter((item) => item.picturetype === "Menu")

  return (
    <div style={{ padding: '20px 0', width: '72%',
     margin: 'auto',marginBottom:'1%' }}>
      <h2 style={{ fontSize: matches?'5vw':'1.8vw', marginBottom: 20, fontWeight: 600 }}>Menu</h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gap: '15px',
      }}>
        {menuImages.map((item) => {
  const images = item.pictures.split(',');
  return images.map((pic, i) => (
    <img
      key={`${item.pictureid}-${i}`}
      src={`${serverURL}/images/${pic.trim()}`}
      alt="Menu"
      style={{
        width: '100%',
        height: '180px',
        objectFit: 'cover',
        borderRadius: '8px',
        boxShadow: '0px 0px 5px rgba(0,0,0,0.1)'
      }}
    />
  ));
})}
      </div>
    </div>
  );
}
