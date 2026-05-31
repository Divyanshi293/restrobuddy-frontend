import { useStyles } from "./RestaurantLoginAdminCss";
import Card from "@mui/material/Card";
import restrologo from "../../../assests/restrologo.png";
import { postData } from "../../../services/FetchNodeServices";
import {
  Grid2,
  FormControl,
  FormLabel,
  TextField,
  Button,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
export default function RestaurantLoginAdmin() {
  const classes = useStyles();
  const [id, setId] = useState();
  const [password, setPassword] = useState();
  const navigate = useNavigate();
  const handleSubmit = async () => {
    var body = { id, password };
    var res = await postData("restaurant/chk_restaurant_login", body);
    if (res.status) {
      localStorage.setItem("ADMIN", JSON.stringify(res.data));
      navigate("/restaurantdashboard");
    } else {
      Swal.fire({
        icon: "error",
        title: res.message,
        showConfirmButton: false,
        timer: 3000,
        toast: true,
      });
    }
  };
  return (
    <div className={classes.root}>
      <Card sx={{ maxWidth: 345, padding: 3 }}>
        <Grid2 container spacing={2}>
          <Grid2 size={12}>
            <img src={restrologo} style={{ width: 120 }} />
          </Grid2>
          <Grid2 size={12}>
            <div style={{ fontSize: 34 }}>Sign in</div>
          </Grid2>
          <Grid2 size={12}>
            <FormControl fullWidth>
              <FormLabel>Email</FormLabel>
              <TextField
                placeholder="your@email.com"
                autoFocus
                onChange={(e) => setId(e.target.value)}
                variant="outlined"
              />
            </FormControl>
          </Grid2>

          <Grid2 size={12}>
            <FormControl fullWidth>
              <FormLabel>Password</FormLabel>
              <TextField
                onChange={(e) => setPassword(e.target.value)}
                variant="outlined"
                type="password"
              />
            </FormControl>
          </Grid2>

          <Grid2 size={12}>
            <Button
              fullWidth
              style={{ color: "#ffff", background: "#000" }}
              variant="contained"
              onClick={handleSubmit}
            >
              Sign in
            </Button>
          </Grid2>
        </Grid2>
      </Card>
    </div>
  );
}
