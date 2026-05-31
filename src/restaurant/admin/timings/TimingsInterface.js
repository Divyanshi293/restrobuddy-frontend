import { Grid, TextField, FormControl, InputLabel, Select, MenuItem, Button, Switch, FormControlLabel, FormHelperText } from "@mui/material";
import { useState } from "react";
import TitleBar from "../components/TitleBar";
import { useStyles } from "./TimingsInterfaceCss";
import { postData } from "../../../services/FetchNodeServices";
import Swal from "sweetalert2";

export default function TimingsInterface() {
    const classes = useStyles();
    var ADMIN=JSON.parse(localStorage.getItem('ADMIN'))
    const [status, setStatus] = useState(false);
    const [restaurantId, setRestaurantId] = useState(ADMIN.restaurantid);
    const [openTime, setOpenTime] = useState("");
    const [closeTime, setCloseTime] = useState("");
    const [openAmPm, setOpenAmPm] = useState("AM");
    const [closeAmPm, setCloseAmPm] = useState("AM");
    const [error, setError] = useState({});

    const handleReset = () => {
    // setRestaurantId('');
    setOpenTime(null);
    setCloseTime(null);
    setStatus(true);
  };

    const handleError = (field, message) => {
        setError((prev) => ({ ...prev, [field]: message }));
    };

    const validate = () => {
        let err = false;
        setError({});

        if (!restaurantId.trim()) {
            handleError("restaurantId", "Restaurant ID should not be blank");
            err = true;
        }
        
        if (status) {
            if (!openTime) {
                handleError("openTime", "Open time is required");
                err = true;
            }
            if (!closeTime) {
                handleError("closeTime", "Close time is required");
                err = true;
            }
        }

        return err;
    };

    const handleSubmit = async () => {
        if (validate()) return;

        const requestBody = {
            restaurantid: restaurantId,
            status: status ? "Open" : "Close",
            opentime: openTime + " " + openAmPm,
            closetime: closeTime + " " + closeAmPm,
            createdat: new Date().toISOString(),
            updatedat: new Date().toISOString()
        };

        const response = await postData("timings/submit_timings", requestBody);
        Swal.fire({
            icon: response.status ? "success" : "error",
            title: response.message,
            showConfirmButton: false,
            timer: 3000,
            toast: true
        });
    };

    return (
        <div className={classes.root}>
            <div className={classes.box}>
                <TitleBar title="New Timings" url={'/admindashboard/displayalltimings'} />
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <TextField 
                            fullWidth 
                            label="Restaurant ID" 
                            variant="outlined" 
                            value={restaurantId} 
                            onChange={(e) => setRestaurantId(e.target.value)} 
                            error={!!error.restaurantId} 
                            helperText={error.restaurantId}
                        />
                    </Grid>

                    <Grid item xs={12}>
                        <InputLabel>Status</InputLabel>
                        <FormControlLabel
                            control={<Switch checked={status} onChange={(e) => setStatus(e.target.checked)} />}
                            label={status ? "Open" : "Close"}
                        />
                    </Grid>

                    {status && (
                        <>
                            <Grid item xs={2}><InputLabel>Open Timing</InputLabel></Grid>
                            <Grid item xs={5}>
                                <TextField 
                                    fullWidth 
                                    type="time" 
                                    variant="outlined" 
                                    value={openTime} 
                                    onChange={(e) => setOpenTime(e.target.value)} 
                                    error={!!error.openTime} 
                                    helperText={error.openTime}
                                />
                            </Grid>
                            <Grid item xs={5}>
                                <FormControl fullWidth>
                                    <Select value={openAmPm} onChange={(e) => setOpenAmPm(e.target.value)}>
                                        <MenuItem value="AM">AM</MenuItem>
                                        <MenuItem value="PM">PM</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>

                            <Grid item xs={2}><InputLabel>Close Timing</InputLabel></Grid>
                            <Grid item xs={5}>
                                <TextField 
                                    fullWidth 
                                    type="time" 
                                    variant="outlined" 
                                    value={closeTime} 
                                    onChange={(e) => setCloseTime(e.target.value)} 
                                    error={!!error.closeTime} 
                                    helperText={error.closeTime}
                                />
                            </Grid>
                            <Grid item xs={5}>
                                <FormControl fullWidth>
                                    <Select value={closeAmPm} onChange={(e) => setCloseAmPm(e.target.value)}>
                                        <MenuItem value="AM">AM</MenuItem>
                                        <MenuItem value="PM">PM</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>
                        </>
                    )}
                    
                    <Grid item xs={12}>
                        <Button variant="contained" color="primary" onClick={handleSubmit}>
                            Submit
                        </Button>
                    </Grid>
                </Grid>
            </div>
        </div>
    );
}
