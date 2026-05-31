import React, { useState } from "react";
import PhoneAndroidOutlinedIcon from "@mui/icons-material/PhoneAndroidOutlined";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import Login from "./userslogin/Login";
import SignUp from "./userslogin/SignUp";
import Otp from "./userslogin/Otp";

export default function Header() {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.down("sm"));
  const [loginOpen, setLoginOpen] = useState(false);
  const [signOpen, setSignOpen] = useState(false);
  const [otpOpen, setOtpOpen] = useState(false);
  const [otpValue, setOtpValue] = useState("");
  const [userData, setUserData] = useState({});
  const [statusScreen, setStatusScreen] = useState("");

  return (
    <>
      <div
        style={{
          display: "flex",
          width: "100%",
          height: 50,
          alignItems: "center",
          position: "relative",
          zIndex: 10,
        }}
      >
        <div
          style={{
            alignItems: "center",
            display: "flex",
            width: "20%",
            justifyContent: "right",
          }}
        >
          <PhoneAndroidOutlinedIcon
            style={{ color: "#fff", fontSize: 12, marginRight: 5 }}
          />
          <div style={{ color: "#fff", fontSize: 12 }}>Get the App</div>
        </div>

        <div
          style={{
            paddingRight: "3%",
            color: "#fff",
            width: "30%",
            display: "flex",
            marginLeft: "auto",
          }}
        >
          <div
            style={{
              cursor: "pointer",
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            {!matches && <div>Add restaurant</div>}
            <div onClick={() => setLoginOpen(true)}>Log in</div>
            <div onClick={() => setSignOpen(true)}>Sign up</div>
          </div>
        </div>
      </div>
      <Login
        setOtpOpen={setOtpOpen}
        otpOpen={otpOpen}
        loginOpen={loginOpen}
        setLoginOpen={setLoginOpen}
        setOtpValue={setOtpValue}
        otpValue={otpValue}
        userData={userData}
        setUserData={setUserData}
        setStatusScreen={setStatusScreen}
        statusScreen={statusScreen}
      />
      <SignUp
        setOtpOpen={setOtpOpen}
        otpOpen={otpOpen}
        signOpen={signOpen}
        setSignOpen={setSignOpen}
        setOtpValue={setOtpValue}
        otpValue={otpValue}
        userData={userData}
        setUserData={setUserData}
        setStatusScreen={setStatusScreen}
        statusScreen={statusScreen}
      />
      <Otp
        setOtpOpen={setOtpOpen}
        otpOpen={otpOpen}
        setOtpValue={setOtpValue}
        otpValue={otpValue}
        userData={userData}
        setUserData={setUserData}
        setStatusScreen={setStatusScreen}
        statusScreen={statusScreen}
      />
    </>
  );
}
