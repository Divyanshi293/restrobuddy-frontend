import MaterialTable from "@material-table/core";
import { useEffect, useState } from "react";
import { getData, postData } from "../../../services/FetchNodeServices";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, TextField, FormControlLabel, Switch } from "@mui/material";
import Swal from "sweetalert2";
import TitleBar from "../components/TitleBar";
import { useStyles } from "./TimingsInterfaceCss";
import { useNavigate } from "react-router-dom";

export default function DisplayAllTimings() {
    const classes = useStyles();
    const navigate = useNavigate();
    const [timings, setTimings] = useState([]);
    const [open, setOpen] = useState(false);
    const [selectedTiming, setSelectedTiming] = useState(null);
    const [status, setStatus] = useState(false);
    const [openTime, setOpenTime] = useState("");
    const [closeTime, setCloseTime] = useState("");

    useEffect(() => {
        fetchAllTimings();
    }, []);

    const fetchAllTimings = async () => {
        const response = await getData("timings/display_timings");
        if (response.status) {
            setTimings(response.data);
        } else {
            Swal.fire({ icon: "error", title: "Failed to fetch timings!", toast: true, timer: 3000, showConfirmButton: false });
        }
    };

    const handleOpenDialog = (rowData) => {
        setSelectedTiming(rowData);
        setStatus(rowData.status === "Open");
        setOpenTime(rowData.opentime);
        setCloseTime(rowData.closetime);
        setOpen(true);
    };

    const handleSubmit = async () => {
        if (!openTime || !closeTime) {
            Swal.fire({ icon: "warning", title: "Please enter both Open and Close time!", toast: true, timer: 3000, showConfirmButton: false });
            return;
        }

        const requestBody = {
            status: status ? "Open" : "Close",
            opentime: openTime,
            closetime: closeTime,
            updatedat: new Date().toISOString()
        };

        const response = await postData("timings/edit_timings", requestBody);
        if (response.status) {
            Swal.fire({ icon: "success", title: response.message, toast: true, timer: 3000, showConfirmButton: false });
            fetchAllTimings();
        } else {
            Swal.fire({ icon: "error", title: response.message, toast: true, timer: 3000, showConfirmButton: false });
        }
        setOpen(false);
    };

    const handleDelete = async () => {
        const response = await postData("timings/delete_timing", { updatedat: selectedTiming.updatedat });
        if (response.status) {
            Swal.fire({ icon: "success", title: "Timing deleted successfully!", toast: true, timer: 3000, showConfirmButton: false });
            fetchAllTimings();
        } else {
            Swal.fire({ icon: "error", title: "Failed to delete timing!", toast: true, timer: 3000, showConfirmButton: false });
        }
        setOpen(false);
    };

    return (
        <div className={classes.root}>
            <div className={classes.display_box}>
                <TitleBar title="All Timings" />
                <MaterialTable
                    title="List of Timings"
                    columns={[
                        { title: "Status", field: "status" },
                        { title: "Open Time", field: "opentime" },
                        { title: "Close Time", field: "closetime" }
                    ]}
                    data={timings}
                    actions={[
                        
                 {
                icon: "add",
                 isFreeAction: true,
                 tooltip: "Add New Timing",
                 onClick: (event, rowData) => navigate('/restaurantdashboard/timingsinterface')
                },
            {   icon: "edit", 
                tooltip: "Edit Timing",
                 onClick: (event, rowData) => handleOpenDialog(rowData) 
            }
            ]}
                />
                <Dialog open={open} onClose={() => setOpen(false)}>
                    <DialogTitle>Edit Timing</DialogTitle>
                    <DialogContent>
                        <Grid container spacing={2}>
                            <Grid item xs={12}>
                                <FormControlLabel
                                    control={<Switch checked={status} onChange={(e) => setStatus(e.target.checked)} />}
                                    label={status ? "Open" : "Close"}
                                />
                            </Grid>
                            <Grid item xs={6}>
                                <TextField fullWidth type="time" label="Open Time" value={openTime} onChange={(e) => setOpenTime(e.target.value)} disabled={!status} />
                            </Grid>
                            <Grid item xs={6}>
                                <TextField fullWidth type="time" label="Close Time" value={closeTime} onChange={(e) => setCloseTime(e.target.value)} disabled={!status} />
                            </Grid>
                        </Grid>
                    </DialogContent>
                    <DialogActions>
                        <Button variant="contained" color="secondary" onClick={handleDelete}>Delete</Button>
                        <Button variant="contained" color="primary" onClick={handleSubmit}>Save</Button>
                    </DialogActions>
                </Dialog>
            </div>
        </div>
    );
}
