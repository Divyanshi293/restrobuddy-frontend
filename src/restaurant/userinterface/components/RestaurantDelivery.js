import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

export default function RestaurantDelivery({ data }) {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.down('md'));

  const showButtons = () => {
    return data.map((item, index) => (
      <Button
        key={index}
        variant="contained"
        style={{
          color: 'rgb(156, 156, 156)',
          background: '#fff',
          border: '1px solid rgb(207, 207, 207)',
          borderRadius: 10,
          fontSize: 14,
          textTransform: 'capitalize',
          padding: '4px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          boxShadow: 'none',
          fontWeight: 300,
        }}
      >
        {item.image && (
          <img src={item.image} style={{ width: 18, height: 18 }} alt="" />
        )}
        {item.name}
      </Button>
    ));
  };

  return (
    <div
      style={{
        marginLeft: matches ? 0 : 205,
        overflowX: 'auto',
        padding: matches ? 10 : 0,
        whiteSpace: 'nowrap',
        marginBottom:30,
        marginTop:30
      }}
    >
      <Stack direction="row" spacing={1.5} style={{ display: 'inline-flex' }}>
        {showButtons()}
      </Stack>
    </div>
  );
}
