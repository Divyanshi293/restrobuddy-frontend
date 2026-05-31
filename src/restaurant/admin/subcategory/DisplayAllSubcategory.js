import MaterialTable from "@material-table/core";
import { useEffect, useState } from "react";
import { Avatar, Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, TextField } from "@mui/material";
import { getData, postData, serverURL } from "../../../services/FetchNodeServices";
import Swal from "sweetalert2";
import TitleBar from "../components/TitleBar";
import { useStyles } from "../category/CategoryInterface.Css";
import { useNavigate } from "react-router-dom";

export default function DisplayAllSubcategory() {
  const classes = useStyles();
  const navigate = useNavigate();
  const [subcategories, setSubcategories] = useState([]);
  const [open, setOpen] = useState(false);
  const [subcategoryId, setSubcategoryId] = useState("");
  const [subcategoryName, setSubcategoryName] = useState("");
  const [icon, setIcon] = useState({ file: "", bytes: "" });
  const [pictureOpen, setPictureOpen] = useState(false);
  const [editPicture, setEditPicture] = useState({ file: "", bytes: "" });
  const [tempPicture, setTempPicture] = useState("");
  const [title, setTitle] = useState("");

  useEffect(() => {
    fetchAllSubcategories();
  }, []);

  const fetchAllSubcategories = async () => {
    const response = await getData("subcategory/display_all");
    setSubcategories(response.data);
  };

  const handleEditSubcategory = async () => {

    if (!subcategoryName.trim()) { 
      Swal.fire("Error", "Subcategory name is required", "error");
      return;
    }
    const formData = new FormData();
    formData.append("subcategoryid", subcategoryId);
    formData.append("subcategoryname", subcategoryName);

    if (icon.bytes) {
      formData.append("icon", icon.bytes); 
    }

    const response = await postData("subcategory/edit_subcategory", formData);
    if (response.status) {
      Swal.fire("Success", "Subcategory updated successfully", "success");
      fetchAllSubcategories();
      setOpen(false);
    } else {
      Swal.fire("Error", "Failed to update subcategory", "error");
    }
  };

  const handleDeleteSubcategory = async () => {
    Swal.fire({
      title: "Are you sure you want to delete this subcategory?",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const response = await postData("subcategory/delete_subcategory", { subcategoryid: subcategoryId });
        if (response.status) {
          Swal.fire("Deleted!", "Subcategory has been deleted.", "success");
          fetchAllSubcategories();
          setOpen(false);
        } else {
          Swal.fire("Error", "Failed to delete subcategory", "error");
        }
      }
    });
  };

  const handleEditPicture = (subcategoryId, picture, title) => {
    setEditPicture({ file: picture, bytes: "" });
    setTempPicture(picture);
    setTitle(title);
    setSubcategoryId(subcategoryId);
    setPictureOpen(true);
  };

  const handleEditImage = async () => {

    if (!editPicture.bytes) { 
      Swal.fire("Error", "Please select an image", "error");
      return;
    }
    const formData = new FormData();
    formData.append("subcategoryid", subcategoryId);
    formData.append("icon", editPicture.bytes);

    const response = await postData("subcategory/edit_subcategory_icon", formData);
    if (response.status) {
      Swal.fire("Success", "Subcategory image updated", "success");
      fetchAllSubcategories();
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

  const displayEditSubcategoryDialog = () => (
    <Dialog open={open} onClose={() => setOpen(false)}>
      <DialogContent sx={{ height: "170px", width: "500px" }}>
        <TitleBar title="Edit Subcategory" />
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Subcategory Name"
              value={subcategoryName}
              onChange={(e) => setSubcategoryName(e.target.value)}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleEditSubcategory} variant="contained">Save</Button>
        <Button onClick={handleDeleteSubcategory} variant="contained" color="error">Delete</Button>
        <Button onClick={() => setOpen(false)}>Close</Button>
      </DialogActions>
    </Dialog>
  );

  return (
    <div className={classes.root}>
      <div className={classes.display_box}>
        <TitleBar title="Subcategory Edit" />
        <MaterialTable
          title="List of Subcategories"
          columns={[
            { title: "Subcategory ID", field: "subcategoryid" },
            { title: "Restaurant ID", field: "restaurantid" },
            { title: "Subcategory Name", field: "subcategoryname" },
            { title: "Category Name", field: "categoryname" },

            {
              title: "Icon",
              render: (rowData) => (
                <img
                  src={`${serverURL}/images/${rowData.icon}`}
                  title="Subcategory Icon"
                  style={{ cursor: "pointer", width: 50, height: 50 }}
                  onClick={() => handleEditPicture(rowData.subcategoryid, `${serverURL}/images/${rowData.icon}`, "Subcategory Icon")}
                />
              ),
            },
          ]}
          data={subcategories}
          actions={[

            {
              icon: "add",
              isFreeAction: true,
              tooltip: "Add New Subcategory",
              onClick: (event, rowData) => navigate('/restaurantdashboard/subcategoryinterface')
            },
            {
              icon: "edit",
              tooltip: "Edit Subcategory",
              onClick: (event, rowData) => {
                setSubcategoryId(rowData.subcategoryid);
                setSubcategoryName(rowData.subcategoryname);
                setIcon({ file: `${serverURL}/images/${rowData.icon}`, bytes: "" });
                setOpen(true);
              },
            },
          ]}
        />
        {displayEditSubcategoryDialog()}
        {displayEditPictureDialog()}
      </div>
    </div>
  );
}
