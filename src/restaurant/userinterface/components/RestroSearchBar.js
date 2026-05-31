import { useState ,useEffect} from "react";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import gps from "../../../assests/gps.png";
import search from "../../../assests/search.png";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { useSelector } from "react-redux";
import { serverURL } from "../../../services/FetchNodeServices";
import Login from './userslogin/Login';
import SignUp from "./userslogin/SignUp"
import Otp from "./userslogin/Otp"
import { useNavigate } from "react-router-dom";

export default function RestroSearchBar({ screen, categories, searchText, setSearchText, onCategorySelect   }) {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.down("md"));
  const user = useSelector((state) => state.user);
  const [loginOpen, setLoginOpen] = useState(false);
  const [signOpen, setSignOpen] = useState(false);
  const [otpOpen, setOtpOpen] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [userData, setUserData] = useState({});
  // const [userData, setUserData] = useState(() => {
  //   const storedUser = localStorage.getItem("userData");
  //   return storedUser ? JSON.parse(storedUser) : {};
  // });

  const [statusScreen, setStatusScreen] = useState('');
  const navigate = useNavigate();

  

//  useEffect(() => {
//     const storedUser = localStorage.getItem("userData");
//     if (storedUser) {
//       setUserData(JSON.parse(storedUser));
//       setStatusScreen("Login");
//     }
//   }, []);
   
  const searchBar = () => (
    <div style={{padding: 10, width: matches ? '70%' : '60%', height: 32, border: '1px solid #dcdcdc',display: 'flex', alignItems: 'center', background: '#fff', boxShadow: '0px 0px 8px #ddd', borderRadius: 10 }}>
    <div>
        <img src={gps} style={{ objectFit: 'contain', maxWidth: '2rem' }} />
    </div>
      <div>
       <input type="text" style={{width: '10vw', height: 30, fontSize: 14, color: 'grey', outline: 'none', border: 0}}/>
      </div>
      <div style={{ width: 0.1, height: 28, border: '0.5px solid #dcdcdc' }}></div>
      <div>
        <img src={search} style={{ objectFit: 'contain', maxWidth: '1.4rem', marginLeft: '2vw', marginTop: '0.3vw' }} />
      </div>
      <div style={{ width: '100%' }}>
        <Autocomplete
    options={categories.filter((item) =>
      item.categoryname.toLowerCase().includes(searchText.toLowerCase())
    )}
    getOptionLabel={(option) => option.categoryname}
    // onChange={(event, selectedCategory) => {
    //   // selectedCategory is the full object from categories
    //   if (selectedCategory && onCategorySelect) {
    //     onCategorySelect(selectedCategory);
    //   }
    // }}
    onInputChange={(event, newInputValue) => setSearchText(newInputValue)}
    renderOption={(props, option) => (
            <Box component="li" {...props} sx={{ display: "flex", alignItems: "center" }}>
              <img
                src={`${serverURL}/images/${option.icon}`}
                alt=""
                style={{ width: 60, height: 60, marginRight: 10 }}
              />
              {option.categoryname}
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder="Search for restaurant cuisine or a dish"
              variant="standard"
              InputProps={{
                ...params.InputProps,
                disableUnderline: true,
                style: {
                  fontSize: 14,
                  color: "grey",
                  height: 30,
                  paddingLeft: 10,
                },
              }}
            />
          )}
          sx={{ width: "100%" }}
        />
      </div>
    </div>
  );

  return (
    <div>
      <div style={{ display: 'flex', width: '100%', marginTop: 10, flexGrow: 1, marginBottom: 5 }}>
        <div style={{ display: 'flex', width: '75%', justifyContent: 'space-between' }}>
          <span style={{ marginLeft: '14%', fontSize: 28, fontWeight: '900', marginTop: 10 }}>RestroBuddy</span>
          {screen === 'ViewCart' ? null : matches ? null : searchBar()}
        </div>
        <div style={{marginLeft: '5%', width: matches ? '35%' : '10%',display: 'flex', justifyContent: 'space-between',marginRight: matches ? 15 : 0, alignItems: 'center', marginTop: 10}}>
        {!user || !user.username ? (
          <>
          <span onClick={() => setLoginOpen(true)} style={{ color: '#828282', fontSize: 18, cursor: 'pointer' }}>Log in</span>
          <span onClick={() => setSignOpen(true)} style={{ color: '#828282', fontSize: 18, cursor: 'pointer' }}>Sign up</span>
           </>) : (<span style={{ color: '#828282', fontSize: 18 }}>{user?.username}</span>)}
        </div>
      </div>
      {screen === 'ViewCart' ? null : (
        <div style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
          {matches ? searchBar() : null}
        </div>
      )}

      {screen === 'ViewCart' ? null : (
        <div style={{ marginLeft: '4%', marginTop: '2vw' }}>
          <span style={{ marginLeft: '10vw', color: '#828282', cursor: 'pointer', fontSize: 12 }}>Home</span>
          <span style={{ marginLeft: '0.5vw', fontSize: 12, color: '#696969' }}>/</span>
          <span style={{ marginLeft: '0.5vw', color: '#828282', cursor: 'pointer', fontSize: 12 }}>India</span>
          <span style={{ marginLeft: '0.5vw', fontSize: 12, color: '#696969' }}>/</span>
          <span style={{ marginLeft: '0.5vw', color: '#9C9C9C', fontSize: 12 }}>Delhi NCR Restaurant</span>
        </div>
      )}
     <Login setOtpOpen={setOtpOpen} otpOpen={otpOpen} loginOpen={loginOpen} setLoginOpen={setLoginOpen} setOtpValue={setOtpValue} otpValue={otpValue} userData={userData} setUserData={setUserData} setStatusScreen={setStatusScreen} statusScreen={statusScreen}/>
     <SignUp setOtpOpen={setOtpOpen} otpOpen={otpOpen} signOpen={signOpen} setSignOpen={setSignOpen} setOtpValue={setOtpValue} otpValue={otpValue} userData={userData} setUserData={setUserData} setStatusScreen={setStatusScreen} statusScreen={statusScreen} />
     <Otp setOtpOpen={setOtpOpen} otpOpen={otpOpen} setOtpValue={setOtpValue} otpValue={otpValue} userData={userData} setUserData={setUserData} setStatusScreen={setStatusScreen} statusScreen={statusScreen} />
    </div>
  );
}
