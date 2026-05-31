import MaterialTable from "@material-table/core";
import { useEffect, useState } from "react";
import { Avatar, Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, TextField } from "@mui/material";
import { getData, postData, serverURL } from "../../../services/FetchNodeServices";
import Swal from "sweetalert2";
import TitleBar from "../components/TitleBar";
import Grid2 from "@mui/material";
import { useStyles } from "./CategoryInterface.Css";
import { useNavigate } from "react-router-dom";

export default function DisplayAllCategory() {
  const classes = useStyles();
  const navigate=useNavigate();
  const [categories, setCategories] = useState([]);
  const [open, setOpen] = useState(false);
  const [categoryId, setCategoryId] = useState("");
  const [categoryName, setCategoryName] = useState("");
  const [icon, setIcon] = useState({ file: "", bytes: "" });
  const [error, setError] = useState({});
  const [pictureOpen, setPictureOpen] = useState(false);
  const [editPicture, setEditPicture] = useState({ file: "", bytes: "" });
  const [tempPicture, setTempPicture] = useState("");
  const [title, setTitle] = useState("");

  useEffect(() => {
    fetchAllCategories();
  }, []);

  const fetchAllCategories = async () => {
    const response = await getData("category/display_all_category");
    setCategories(response.data);
  };

  const handleEditCategory = async () => {
    if (!categoryName.trim()) {
      setError({ categoryName: "Category name should not be blank" });
      return;
    }
    const body = { categoryid: categoryId, categoryname: categoryName };
    const response = await postData("category/edit_category", body);
    if (response.status) {
      Swal.fire("Success", "Category updated successfully", "success");
      fetchAllCategories();
      setOpen(false);
    } else {
      Swal.fire("Error", "Failed to update category", "error");
    }
  };

  const handleDeleteCategory = async () => {
    Swal.fire({
      title: "Are you sure you want to delete this category?",
      showDenyButton:true,
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const response = await postData("category/delete_category", { categoryid: categoryId });
        if (response.status) {
          Swal.fire("Deleted!", "The category has been deleted.", "success");
          fetchAllCategories();
          setOpen(false);
        } else {
          Swal.fire("Error", "Failed to delete category", "error");
        }
      }
    });
  };

  const handleEditPicture = (categoryId, picture, title) => {
    setEditPicture({ file: picture, bytes: "" });
    setTempPicture(picture);
    setTitle(title);
    setCategoryId(categoryId);
    setPictureOpen(true);
  };

  const handleEditImage = async () => {
  
   if (!editPicture.bytes) {
  Swal.fire("Error", "Please select an image to upload", "error");
  return;
}
    const formData = new FormData();
    formData.append("categoryid", categoryId);
    formData.append("icon", editPicture.bytes);

    const response = await postData("category/edit_category_icon", formData);
    if (response.status) {
      Swal.fire("Success", "Category image updated", "success");
      fetchAllCategories();
      setPictureOpen(false);
    } else {
      Swal.fire("Error", "Failed to update image", "error");
    }
  };

  const displayEditPictureDialog = () => (
    <Dialog open={pictureOpen} onClose={() => setPictureOpen(false)}>
      <DialogTitle>Edit {title}</DialogTitle>
      <DialogContent>
        <div style={{ width: 400 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} className="center">
              <Avatar
                alt={title}
                src={editPicture.file}
                sx={{ width: 56, height: 56, marginBottom: 1 }}
                variant="rounded"
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  setEditPicture({
                    file: URL.createObjectURL(e.target.files[0]),
                    bytes: e.target.files[0],
                  });
                }}
                style={{ display: 'none' }}
                id="file-upload"
              />
              <label htmlFor="file-upload">
                <Button variant="contained" component="span" fullWidth>
                  Upload Image
                </Button>
              </label>
            </Grid>
          </Grid>
        </div>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleEditImage} variant="contained">Save</Button>
        <Button onClick={() => setPictureOpen(false)} variant="contained">Close</Button>
      </DialogActions>
    </Dialog>
  );

  const displayEditCategoryDialog = () => (
    <Dialog open={open} onClose={() => setOpen(false)}>
      <DialogContent sx={{ height: "170px", width: "500px" }}>
        <TitleBar title="Edit Category" />
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Category Name"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              error={error.categoryName}
              helperText={error.categoryName}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleEditCategory} variant="contained">Edit</Button>
        <Button onClick={handleDeleteCategory} variant="contained" color="error">Delete</Button>
        <Button onClick={() => setOpen(false)}>Close</Button>
      </DialogActions>
    </Dialog>
  );

  return (
    <div className={classes.root}>
      <div className={classes.display_box}>
      <TitleBar title="Edit Category" />
      <MaterialTable
        title="List of Categories"
        columns={[
          { title: "Id", field: "categoryid" },
          { title: "Name", field: "categoryname" },
          {
            title: "Icon",
            render: (rowData) => (
              <img
                src={`${serverURL}/images/${rowData.icon}`}
                title="Category Icon"
                style={{ cursor: "pointer", width: 50, height: 50 }}
                onClick={() => handleEditPicture(rowData.categoryid, `${serverURL}/images/${rowData.icon}`, "Category Icon")}
              />
            ),
          },
        ]}
        data={categories}
        actions={[
          
          {
            icon: "add",
            isFreeAction: true,
            tooltip: "Add New Category",
            onClick: (event, rowData) => navigate('/restaurantdashboard/categoryinterface')
          },
          {
            icon: "edit",
            tooltip: "Edit Category Details",
            onClick: (event, rowData) => {
              setCategoryId(rowData.categoryid);
              setCategoryName(rowData.categoryname);
              setIcon({ file: `${serverURL}/images/${rowData.icon}`, bytes: "" });
              setOpen(true);
            },
            
            
          },
        ]}
      />
      {displayEditCategoryDialog()}
      {displayEditPictureDialog()}
    </div>
    </div>
  );
}
