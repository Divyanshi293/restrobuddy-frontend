import { 
  Avatar,
  Button,
  Grid2,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from "@mui/material";
import { useStyles } from "./CategoryInterface.Css";
import TitleBar from "../components/TitleBar";
import { CloudUpload } from "@mui/icons-material";
import { useState } from "react";
import fssai from "../../../assests/fssai.png";
import { postData } from "../../../services/FetchNodeServices";
import Swal from "sweetalert2";

export default function CategoryInterface() {
  const classes = useStyles();
  var ADMIN=JSON.parse(localStorage.getItem('ADMIN'))
  const [icon, setIcon] = useState({ file: fssai, bytes: "" });
  const [restaurantId, setRestaurantId] = useState(ADMIN.restaurantid);
  const [categoryName, setCategoryName] = useState("");
  const [error, setError] = useState({});


  const handleError = (label, errorMessage) => {
    setError((prev) => ({ ...prev, [label]: errorMessage }));
  };

  const validate = () => {
    let err = false;

    if (restaurantId.length === 0) {
      handleError("restaurantId", "Restaurant ID should not be blank");
      err = true;
    }

    if (categoryName.length === 0) {
      handleError("categoryName", "Category name should not be blank");
      err = true;
    }

    if (icon.bytes.length === 0) {
      handleError("icon", "Please select an icon");
      err = true;
    }

    return err;
  };

  const handleIconChange = (event) => {
    setIcon({
      file: URL.createObjectURL(event.target.files[0]),
      bytes: event.target.files[0],
    });
  };

  const handleReset = () => {
    // setRestaurantId("");
    setCategoryName("");
    setIcon({ file: fssai, bytes: "" });
    setError({});
  };

  const handleSubmit = async () => {
    if (validate()) return;

    const formData = new FormData();
    formData.append("restaurantid", restaurantId);
    formData.append("categoryname", categoryName);
    formData.append("icon", icon.bytes);

    const response = await postData("category/submit_category", formData);

    if (response.status) {
      Swal.fire({
        icon: "success",
        title: response.message,
        showConfirmButton: false,
        timer: 3000,
        toast: true,
      });
      handleReset();
    } else {
      Swal.fire({
        icon: "error",
        title: response.message,
        showConfirmButton: false,
        timer: 3000,
        toast: true,
      });
    }
  };

  return (
    <div className={classes.root}>
      <div className={classes.box}>
        <TitleBar title="New Category" url={'/admindashboard/displayallcategory'} />
        <Grid2 container spacing={2}>
          <Grid2 item size={12}>
            <TextField
              value={restaurantId}
              onChange={(e) => setRestaurantId(e.target.value)}
              label="Restaurant ID"
              fullWidth
              error={!!error.restaurantId}
              helperText={error.restaurantId}
            />
          </Grid2>

          <Grid2 item size={12}>
            <TextField
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              label="Category Name"
              fullWidth
              error={!!error.categoryName}
              helperText={error.categoryName}
            />
          </Grid2>

          <Grid2 item size={4} className={classes.center}>
            <Avatar
              alt="Icon"
              src={icon.file}
              sx={{ width: 56, height: 56, marginBottom: 1 }}
              variant="rounded"
            />
          </Grid2>

          <Grid2 item size={4}>
            <Button
              variant="contained"
              component="label"
              fullWidth
              startIcon={<CloudUpload />}
            >
              Upload Icon
              <input
                type="file"
                onChange={handleIconChange}
                multiple
                hidden
              />
            </Button>
            <div className={classes.errorText}>{error.icon}</div>
          </Grid2>

          <Grid2 item size={6}>
            <Button
              onClick={handleSubmit}
              fullWidth
              variant="contained"
            >
              Submit
            </Button>
          </Grid2>

          <Grid2 item size={6}>
            <Button
              onClick={handleReset}
              fullWidth
              variant="contained"
            >
              Reset
            </Button>
          </Grid2>
        </Grid2>
      </div>
    </div>
  );
}
