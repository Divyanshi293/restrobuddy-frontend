import {
  Switch,
  TextField,
  Grid2,
  FormControl,
  InputLabel,
  Select,
  Button,
  Avatar,
  FormControlLabel,
  Radio,
  RadioGroup,
  FormLabel,
  MenuItem,
} from "@mui/material";
import TitleBar from "../components/TitleBar";
import { useStyles } from "./FoodInterfaceCss";
import { CloudUpload } from "@mui/icons-material";
import { useState, useEffect } from "react";
import dish from "../../../assests/dish.png";
import { getData, postData } from "../../../services/FetchNodeServices";
import Swal from "sweetalert2";

export default function FoodInterface() {
  const classes = useStyles();
  var ADMIN = JSON.parse(localStorage.getItem("ADMIN"));
  const [error, setError] = useState({});
  const [icon, setIcon] = useState({ file: dish, bytes: "" });
  const [foodType, setFoodType] = useState(true);
  const [foodLabel, setFoodLabel] = useState("Vegetarian");
  const [restaurantId, setRestaurantId] = useState(ADMIN.restaurantid);
  const [categoryId, setCategoryId] = useState("");
  const [subcategoryId, setSubcategoryId] = useState("");
  const [foodName, setFoodName] = useState("");
  const [price, setPrice] = useState("");
  const [states, setStates] = useState("Available");
  const [statusType, setStatusType] = useState(true);
  const [quantityType, setQuantityType] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [offerPrice, setOfferPrice] = useState("");
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const handleError = (label, errorMessage) => {
    setError((prev) => ({ ...prev, [label]: errorMessage }));
  };
  const validate = () => {
    var err = false;
    if (restaurantId.length == 0) {
      handleError("restaurantName", "Restaurant name should not blank");
      err = true;
    }
    if (categoryId.length == 0) {
      handleError("categoryId", "Please select the category ");
      err = true;
    }

    if (subcategoryId.length == 0) {
      handleError("subcategoryId", "Please select the subcategory");
      err = true;
    }

    if (foodName.length == 0) {
      handleError("foodName", "Food name should not blank ");
      err = true;
    }

    if (price.length == 0) {
      handleError("price", "Price should not blank ");
      err = true;
    }

    if (offerPrice.length == 0) {
      handleError("offerPrice", "Offer Price should not blank ");
      err = true;
    }

    if (states.length == 0) {
      handleError("states", "Status should not blank ");
      err = true;
    }

    if (foodType.length == 0) {
      handleError("foodType", "FoodType should not blank ");
      err = true;
    }

    if (ingredients.length == 0) {
      handleError("ingredients", "Ingredients should not blank ");
      err = true;
    }

    if (icon.bytes == 0) {
      handleError("icon", "Please select the Food Image ");
      err = true;
    }
    return err;
  };

  const handleRadioChange = (event) => {
    setStates(event.target.value);
  };

  const fetchAllCategoryId = async () => {
    var response = await getData("category/display_all_category");
    setCategories(response.data);
  };

  useEffect(() => {
    fetchAllCategoryId();
  }, []);

  const handleCategoryIdChange = async (event) => {
    setCategoryId(event.target.value);
    fetchAllSubcategoryId(event.target.value);
  };

  const fetchAllSubcategoryId = async (categoryid) => {
    var response = await getData("subcategory/display_all", {
      categoryid: categoryid,
    });
    setSubcategories(response.data);
  };

  const handleSubcategoryIdChange = (event) => {
    setSubcategoryId(event.target.value);
  };

  const fillCategoryIds = () => {
    return categories.map((item) => {
      return (
        <MenuItem key={item.categoryid} value={item.categoryid}>
          {item.categoryname}
        </MenuItem>
      );
    });
  };

  const fillSubcategoryIds = () => {
    return subcategories.map((item) => {
      return (
        <MenuItem key={item.subcategoryid} value={item.subcategoryid}>
          {item.subcategoryname}
        </MenuItem>
      );
    });
  };

  const handleIconChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setIcon({ file: URL.createObjectURL(file), bytes: file });
    }
  };

  const handleChange = (event) => {
    setQuantityType(event.target.value);
  };

  const handleSwitchChange = (event) => {
    const isChecked = event.target.checked;
    setFoodType(isChecked);
    setFoodLabel(isChecked ? "Vegitarian" : "Non-Vegitarian");
  };
  const handleSubmit = async () => {
    var err = validate();
    if (err == false) {
      var formData = new FormData();
      formData.append("restaurantid", restaurantId);
      formData.append("categoryid", categoryId);
      formData.append("subcategoryid", subcategoryId);
      formData.append("fooditemname", foodName);
      formData.append("price", price);
      formData.append("offerprice", offerPrice);
      formData.append("status", states);
      formData.append("foodtype", foodLabel);
      formData.append("ingredients", ingredients);
      formData.append("icon", icon.bytes);
      formData.append("createdat", new Date());
      formData.append("updatedat", new Date());
      formData.append("quantitytype", quantityType);

      var response = await postData("food/food_submit", formData);
      if (response.status) {
        Swal.fire({
          icon: "success",
          title: response.message,
          showConfirmButton: false,
          timer: 3000,
          toast: true,
        });
      } else {
        Swal.fire({
          icon: "error",
          title: response.message,
          showConfirmButton: false,
          timer: 3000,
          toast: true,
        });
      }
    }
  };
  const handleReset = () => {
    // setRestaurantId('');
    setCategoryId("");
    setSubcategoryId("");
    setFoodName("");
    setPrice("");
    setOfferPrice("");
    setStates("Available");
    setIngredients("");
    setIcon({ file: dish, bytes: "" });
    setFoodType(true);
    setFoodLabel("Vegetarian");
  };

  return (
    <div className={classes.root}>
      <div className={classes.box}>
        <TitleBar title="Add Food" url={"/admindashboard/displayallfood"} />
        <Grid2 container spacing={2}>
          <Grid2 item size={4}>
            <TextField
              onFocus={() => handleError("restaurantId", "")}
              error={error.restaurantId}
              helperText={error.restaurantId}
              value={restaurantId}
              onChange={(e) => setRestaurantId(e.target.value)}
              fullWidth
              label="Restaurant Id"
            />
          </Grid2>

          <Grid2 item size={4}>
            <FormControl fullWidth error={error.categoryId}>
              <InputLabel>Category Name</InputLabel>
              <Select
                onFocus={() => handleError("categoryId", "")}
                label="Category"
                value={categoryId}
                onChange={handleCategoryIdChange}
              >
                {fillCategoryIds()}
              </Select>
            </FormControl>
          </Grid2>

          <Grid2 item size={4}>
            <FormControl fullWidth error={error.subcategoryId}>
              <InputLabel>Subcategory Name</InputLabel>
              <Select
                onFocus={() => handleError("subcategoryId", "")}
                label="Subcategory"
                value={subcategoryId}
                onChange={handleSubcategoryIdChange}
              >
                {fillSubcategoryIds()}
              </Select>
            </FormControl>
          </Grid2>

          <Grid2 item size={12}>
            <TextField
              onFocus={() => handleError("foodName", "")}
              error={error.foodName}
              value={foodName}
              onChange={(e) => setFoodName(e.target.value)}
              fullWidth
              label="Food Name"
            />
          </Grid2>

          <Grid2 item size={4}>
            <FormControl>
              <FormLabel id="demo-form-control-label-placement">
                Status
              </FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-form-control-label-placement"
                name="position"
                defaultValue="top"
                onChange={handleRadioChange}
                value={states}
              >
                <FormControlLabel
                  value="available"
                  control={<Radio />}
                  label="Available"
                />
                <FormControlLabel
                  value="non-Available"
                  control={<Radio />}
                  label="Non-Available"
                />
              </RadioGroup>
            </FormControl>
          </Grid2>

          <Grid2 item size={4}>
            <TextField
              onFocus={() => handleError("price", "")}
              error={error.price}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              fullWidth
              label="Price"
            />
          </Grid2>

          <Grid2 item size={4}>
            <TextField
              onFocus={() => handleError("offerPrice", "")}
              error={error.offerPrice}
              value={offerPrice}
              onChange={(e) => setOfferPrice(e.target.value)}
              fullWidth
              label="Offer Price"
            />
          </Grid2>

          <Grid2 item size={12}>
            <TextField
              onFocus={() => handleError("ingredients", "")}
              error={error.ingredients}
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              fullWidth
              label="Ingredients"
            />
          </Grid2>

          <Grid2 item size={4}>
            <FormControlLabel
              control={
                <Switch
                  sx={{ width: 70 }}
                  checked={foodType}
                  onChange={handleSwitchChange}
                  onFocus={() => handleError("foodType", "")}
                />
              }
              label={foodLabel}
            />
          </Grid2>

          <Grid2 item size={3}>
            <FormControl fullWidth>
              <InputLabel>Quantity Type</InputLabel>
              <Select
                value={quantityType}
                label="Quantity Type"
                onChange={handleChange}
              >
                <MenuItem value="Fixed">Fixed</MenuItem>
                <MenuItem value="Half,Full">Half,Full</MenuItem>
                <MenuItem value="250g,500g,1kg">250g,500g,1kg</MenuItem>
              </Select>
            </FormControl>
          </Grid2>

          <Grid2 item size={4} className={classes.center}>
            <Avatar
              alt="Icon"
              src={icon.file}
              sx={{ width: 90, height: 70, marginBottom: 1 }}
              variant="rounded"
              fullWidth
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
                hidden
                onFocus={() => handleError("icon", "")}
              />
            </Button>
            <div className={classes.errorText}>{error.icon}</div>
          </Grid2>

          <Grid2 item size={6}>
            <Button variant="contained" onClick={handleSubmit} fullWidth>
              Submit
            </Button>
          </Grid2>

          <Grid2 item size={6}>
            <Button variant="contained" onClick={handleReset} fullWidth>
              Reset
            </Button>
          </Grid2>
        </Grid2>
      </div>
    </div>
  );
}
