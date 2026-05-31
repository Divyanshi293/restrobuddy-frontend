import { Grid2, TextField, FormControl, InputLabel, Select, Avatar, Button, FormHelperText } from "@mui/material";
import { MenuItem } from "@mui/material";
import { useStyles } from "./SubcategoryInterfaceCss";
import { useState, useEffect } from "react";
import { getData, postData } from "../../../services/FetchNodeServices";
import fssaipic from "../../../assests/fssai.png";
import Swal from "sweetalert2";
import TitleBar from "../components/TitleBar";
import { CloudUpload } from "@mui/icons-material";

export default function SubcategoryInterface() {
    const classes = useStyles();
    var ADMIN=JSON.parse(localStorage.getItem('ADMIN'))
    const [icon, setIcon] = useState({ file: fssaipic, bytes: "" });
    const [categoryIds, setCategoryIds] = useState([]);
    const [categoryId, setCategoryId] = useState("");
    const [restaurantId, setRestaurantId] = useState(ADMIN.restaurantid);
    const [subcategoryName, setSubcategoryName] = useState("");
    const [error, setError] = useState({});

    const handleError = (label, errorMessage) => {
        setError((prev) => ({ ...prev, [label]: errorMessage }));
    };

    const validate = () => {
        let err = false;
        
        if (restaurantId.length==0) {
            handleError("restaurantId", "Restaurant ID should not be blank");
            err = true;
        }
        if (categoryId.length==0) {
            handleError("categoryId", "Please select a Category ID");
            err = true;
        }
        if (subcategoryName.length==0) {
            handleError("subcategoryName", "Subcategory Name should not be blank");
            err = true;
        }
        if (icon.bytes.length==0) {
            handleError("icon", "Please upload an icon");
            err = true;
        }
        
        return err;
    };

    const fetchAllCategoryId = async () => {
        const response = await getData("category/display_all_category");
        setCategoryIds(response.data);
    };

    useEffect(() => {
        fetchAllCategoryId();
    }, []);

    const handleIconChange = (event) => {
        setIcon({
            file: URL.createObjectURL(event.target.files[0]),
            bytes: event.target.files[0],
        });
    };

    const handleCategoryIdChange = (event) => {
        setCategoryId(event.target.value);
    };

    const fillCategoryIds = () => {
        return categoryIds.map((item) => (
            <MenuItem key={item.categoryid} value={item.categoryid}>{item.categoryname}</MenuItem>
        ));
    };

    const handleReset = () => {
        setIcon({ file: fssaipic, bytes: "" });
        setCategoryId("");
        // setRestaurantId("");
        setSubcategoryName("");
        setError({});
    };

    const handleSubmit = async () => {
        if (!validate()) {
            const formData = new FormData();
            formData.append("restaurantid", restaurantId);
            formData.append("categoryid", categoryId);
            formData.append("subcategoryname", subcategoryName);
            formData.append("icon", icon.bytes);

            const response = await postData("subcategory/submit_subcategory", formData);
            if (response.status) {
                Swal.fire({
                    icon: "success",
                    title: response.message,
                    showConfirmButton: false,
                    timer: 3000,
                    toast: true
                });
                handleReset();
            } else {
                Swal.fire({
                    icon: "error",
                    title: response.message,
                    showConfirmButton: false,
                    timer: 3000,
                    toast: true
                });
            }
        }
    };

    return (
        <div className={classes.root}>
            <div className={classes.box}>
                <TitleBar title="New Subcategory" url={'/admindashboard/displayallsubcategory'} />
                <Grid2 container spacing={2}>
                    <Grid2 item size={12}>
                        <TextField
                            error={!!error.restaurantId}
                            helperText={error.restaurantId}
                            value={restaurantId}
                            onFocus={() => handleError("restaurantId", "")}
                            onChange={(e) => setRestaurantId(e.target.value)}
                            fullWidth
                            label="Restaurant ID"
                        />
                    </Grid2>
                    <Grid2 item size={12}>
                        <FormControl fullWidth error={!!error.categoryId}>
                            <InputLabel>Category Name</InputLabel>
                            <Select
                                onFocus={() => handleError("categoryId", "")}
                                onChange={handleCategoryIdChange}
                                value={categoryId}
                                label="Category ID"
                            >
                                {fillCategoryIds()}
                            </Select>
                            <FormHelperText>{error.categoryId}</FormHelperText>
                        </FormControl>
                    </Grid2>
                    <Grid2 item size={12}>
                        <TextField
                            error={!!error.subcategoryName}
                            helperText={error.subcategoryName}
                            onFocus={() => handleError("subcategoryName", "")}
                            onChange={(e) => setSubcategoryName(e.target.value)}
                            value={subcategoryName}
                            fullWidth
                            label="Subcategory Name"
                        />
                    </Grid2>
                    <Grid2 item size={6} className={classes.center}>
                        <Avatar
                            alt="Icon"
                            src={icon.file}
                            sx={{ width: 56, height: 56 }}
                            variant="rounded"
                        />
                        {error.icon && <FormHelperText error>{error.icon}</FormHelperText>}
                    </Grid2>
                    <Grid2 item size={6} className={classes.center}>
                        <Button
                            variant="contained"
                            startIcon={<CloudUpload />}
                            component="label"
                            fullWidth
                        >
                            Upload
                            <input
                                type="file"
                                onChange={handleIconChange}
                                accept="image/*"
                                hidden
                            />
                        </Button>
                    </Grid2>
                    <Grid2 size={6}>
                        <Button onClick={handleSubmit} fullWidth variant="contained">
                            Submit
                        </Button>
                    </Grid2>
                    <Grid2 size={6}>
                        <Button onClick={handleReset} fullWidth variant="contained">
                            Reset
                        </Button>
                    </Grid2>
                </Grid2>
            </div>
        </div>
    );
}
