import MaterialTable from "@material-table/core";
import TitleBar from "../components/TitleBar";
import { CloudUpload } from "@mui/icons-material";
import { useStyles } from "./FoodInterfaceCss";
import { serverURL, getData, postData } from "../../../services/FetchNodeServices";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Avatar,
  Switch,
  TextField,
  Grid,
  FormControl,
  InputLabel,
  Select,
  Button,
  FormControlLabel,
  Radio,
  RadioGroup,
  FormLabel,
  MenuItem,
} from "@mui/material";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
export default function DisplayAllFood() {
    const classes = useStyles();
    const navigate= useNavigate();
    const [foods, setFoods] = useState([]);
    const [open, setOpen] = useState(false);
    const [quantityType,setQuantityType]=useState('')
    const [foodItemId, setFoodItemId] = useState("");
    const [foodDetails, setFoodDetails] = useState({
      foodName: "",
      price: "",
      offerPrice: "",
      states: "Available",
      ingredients: "",
      foodType: true,
      quantitytype: "" 
    });
    const [icon, setIcon] = useState({ file: "", bytes: "" });
    const [pictureOpen, setPictureOpen] = useState(false);
    const [editPicture, setEditPicture] = useState({ file: "", bytes: "" });
  
    useEffect(() => {
      fetchAllFood();
    }, []);
  
    const fetchAllFood = async () => {
      const response = await getData("food/display_all");
      setFoods(response.data);
    };
      const handleChange = (event) => {
      setQuantityType(event.target.value);
    };
  
    const handleEditFood = async () => {
      const response = await postData("food/edit_food", { ...foodDetails, fooditemid: foodItemId });
      if (response.status) {
        Swal.fire("Success", "Food updated successfully!", "success");
        fetchAllFood();
        setOpen(false);
      } else {
        Swal.fire("Error", "Failed to update food", "error");
      }
    };
  
    const handleDeleteFood = async () => {
      Swal.fire({
        title: "Are you sure you want to delete this food item?",
        showDenyButton: true,
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "Cancel",
      }).then(async (result) => {
        if (result.isConfirmed) {
          const response = await postData("food/delete_food", { fooditemid: foodItemId });
          if (response.status) {
            Swal.fire("Deleted!", "Food has been deleted.", "success");
            fetchAllFood();
            setOpen(false);
          } else {
            Swal.fire("Error", "Failed to delete food", "error");
          }
        }
      });
    };
  
    const handleEditPicture = (foodId, picture) => {
      setEditPicture({ file: picture, bytes: "" });
      setFoodItemId(foodId);
      setPictureOpen(true);
    };
  
    const handleEditImage = async () => {
      const formData = new FormData();
      formData.append("fooditemid", foodItemId);
      formData.append("icon", editPicture.bytes);
  
      const response = await postData("food/edit_food_icon", formData);
      if (response.status) {
        Swal.fire("Success", "Food image updated successfully!", "success");
        fetchAllFood();
        setPictureOpen(false);
      } else {
        Swal.fire("Error", "Failed to update image", "error");
      }
    };
  
    const displayEditFoodDialog = () => (
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogContent sx={{ height: "300px", width: "500px" }}>
          <TitleBar title="Edit Food Item" />
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Food Name"
                value={foodDetails.foodName}
                onChange={(e) => setFoodDetails({ ...foodDetails, foodName: e.target.value })}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Price"
                value={foodDetails.price}
                onChange={(e) => setFoodDetails({ ...foodDetails, price: e.target.value })}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Offer Price"
                value={foodDetails.offerPrice}
                onChange={(e) => setFoodDetails({ ...foodDetails, offerPrice: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Ingredients"
                value={foodDetails.ingredients}
                onChange={(e) => setFoodDetails({ ...foodDetails, ingredients: e.target.value })}
              />
            </Grid>

            <Grid item xs={12}>
  <FormControl fullWidth>
    <InputLabel>Quantity Type</InputLabel>
    <Select
      value={foodDetails.quantitytype || ""}
      label="Quantity Type"
      onChange={(e) =>
        setFoodDetails({ ...foodDetails, quantitytype: e.target.value })
      }
    >
      <MenuItem value="Fixed">Fixed</MenuItem>
      <MenuItem value="Half,Full">Half,Full</MenuItem>
      <MenuItem value="250g,500g,1kg">250g,500g,1kg</MenuItem>
    </Select>
  </FormControl>
</Grid>

            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={foodDetails.states === "Available"}
                    onChange={(e) => setFoodDetails({ ...foodDetails, states: e.target.checked ? "Available" : "Non-Available" })}
                  />
                }
                label="Available"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleEditFood} variant="contained">Save</Button>
          <Button onClick={handleDeleteFood} variant="contained" color="error">Delete</Button>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    );
  
    const displayEditPictureDialog = () => (
      <Dialog open={pictureOpen} onClose={() => setPictureOpen(false)}>
        <DialogTitle>Edit Food Image</DialogTitle>
        <DialogContent>
          <Avatar src={editPicture.file} sx={{ width: 300, height: 200 }} />
          <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            setEditPicture({
              file: URL.createObjectURL(e.target.files[0]),
              bytes: e.target.files[0],
            });
          }}
          style={{ display: "none" }}
          id="file-upload"
        />
        <label>
          <Button variant="contained" component="span" onClick={() => document.getElementById('file-upload').click()}>Upload Image</Button>
        </label>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleEditImage} variant="contained">Save</Button>
          <Button onClick={() => setPictureOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    );
  
    return (
      <div className={classes.root}>
        <div className={classes.display_box}>
          <TitleBar title="Food Edit" />
          <MaterialTable
            title="List of Foods"
            columns={[
              { title: "Food ID", field: "fooditemid" },
              { title: "Food Name", field: "fooditemname" },
              { title: "Price", field: "price" },
               { title: "Quantity Type", field: "quantitytype" },
              {
                title: "Icon",
                render: (rowData) => (
                  <img
                    src={`${serverURL}/images/${rowData.icon}`}
                    style={{ cursor: "pointer", width: 60, height: 60 }}
                    onClick={() => handleEditPicture(rowData.fooditemid, `${serverURL}/images/${rowData.icon}`)}
                  />
                ),
              },
            ]}
            data={foods}
            actions={[
              
            {
              icon: "add",
              isFreeAction: true,
              tooltip: "Add New Food",
              onClick: (event, rowData) => navigate('/restaurantdashboard/foodinterface')
            },
              {
                icon: "edit",
                tooltip: "Edit Food",
                onClick: (event, rowData) => {
                  setFoodItemId(rowData.fooditemid);
                   setFoodDetails({
    foodName: rowData.fooditemname,
    price: rowData.price,
    offerPrice: rowData.offerprice,
    states: rowData.status,
    ingredients: rowData.ingredients,
    foodType: rowData.foodtype,
    quantitytype: rowData.quantitytype  
  });
                  setOpen(true);
                },
              },
            ]}
          />
          {displayEditFoodDialog()}
          {displayEditPictureDialog()}
        </div>
      </div>
    );
  }
  