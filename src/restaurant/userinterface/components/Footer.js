import { Grid2,MenuItem,Button,Menu } from "@mui/material";
import logo from "../../../assests/restrologo.png";
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import YouTubeIcon from '@mui/icons-material/YouTube';
import XIcon from '@mui/icons-material/X';
import googleplay from "../../../assests/googleplay.webp";
import appstore from "../../../assests/appstore.webp";
import flag from "../../../assests/indianflag.jpg";
import flag2 from "../../../assests/uae.webp";
import global from "../../../assests/global.jpg";
import { styled, alpha } from '@mui/material/styles';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useState } from "react";
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

export default function Footer() {
   var theme=useTheme()
   const matches = useMediaQuery(theme.breakpoints.down('sm'));
   const matches_md = useMediaQuery(theme.breakpoints.down('md'));
  const bottomitems = [
    { id: "1", headingname: "ABOUT RESTROBUDDY", subheadingname: ["Who We Are", "Blog", "Work With Us", "Investor Relations", "Report Fraud", "Press Kit", "Contact Us"] },
    { id: "2", headingname: "RESTROVERSE", subheadingname: ["Zomato", "Blinkit", "District", "Feeding India", "Hyperpure", "Zomato Live", "Zomaland", "Weather Union"] },
    { id: "3", headingname: "FOR RESTAURANT", subheadingname: ["Partners With Us", "Apps For You"] },
    { id: "4", headingname: "LEARN MORE", subheadingname: ["Privacy", "Security", "Terms"] }
  ];

  const StyledMenu = styled((props) => (
    <Menu elevation={0}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      {...props}
    />
  ))(({ theme }) => ({
    '& .MuiPaper-root': {
      borderRadius: 6,
      marginTop: theme.spacing(1),
      minWidth: 180,
      color: 'rgb(55, 65, 81)',
      boxShadow:
        'rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px',
      '& .MuiMenu-list': {
        padding: '4px 0',
      },
      '& .MuiMenuItem-root': {
        '& .MuiSvgIcon-root': {
          fontSize: 18,
          color: theme.palette.text.secondary,
          marginRight: theme.spacing(1.5),
        },
        '&:active': {
          backgroundColor: alpha(
            theme.palette.primary.main,
            theme.palette.action.selectedOpacity,
          ),
        },
      },
      ...theme.applyStyles('dark', {
        color: theme.palette.grey[300],
      }),
    },
  }));
  
  const [countryAnchorEl, setCountryAnchorEl] = useState(null);
  const [languageAnchorEl, setLanguageAnchorEl] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState({ name: 'India', flag: flag });
  const [selectedLanguage, setSelectedLanguage] = useState({ languagename: 'English', languageflag:global });
  const isCountryMenuOpen = Boolean(countryAnchorEl);
  const isLanguageMenuOpen = Boolean(languageAnchorEl);
 
  const handleCountryClick = (event) => 
{
  setCountryAnchorEl(event.currentTarget);
};
const handleCountryClose = () => 
{
    setCountryAnchorEl(null);
};

const handleLanguageClick = (event) => 
{
    setLanguageAnchorEl(event.currentTarget);
};
const handleLanguageClose = () => 
{
    setLanguageAnchorEl(null);
};

const handleCountryChange = (country) => 
{
    setSelectedCountry(country);
    handleCountryClose();
};

const handleLanguageChange = (language) => 
{
    setSelectedLanguage(language);
    handleLanguageClose();
};


  return (
  <div style={{ background: '#f8f8f8', padding: '50px 14%', width: '100%',height:'auto',marginTop:50 }}>
    <div style={{display: 'flex',alignItems: 'center',justifyContent: 'flex-start',marginBottom: matches_md ? 20 : 0,}}>
    <img
    src={logo} alt="RestroBuddy Logo" style={{width: matches_md ? 120 : 150,height: 'auto',objectFit: 'contain',}}/>
    </div>
      
    <div style={{display:'flex',justifyContent:'flex-end',alignItems:'flex',marginLeft:'auto'}}>
    <Button  variant="contained" style={{background:'#fff',color:'#000',border:'1px solid gray',borderRadius:'1.5',marginRight:10}}  onClick={handleCountryClick} endIcon={<KeyboardArrowDownIcon />}><img src={selectedCountry.flag} style={{width:20,marginRight:10}}/>{selectedCountry.name}</Button> 
    <StyledMenu  id="country-menu"  MenuListProps={{    'aria-labelledby': 'demo-customized-button',   }}   anchorEl={countryAnchorEl} open={isCountryMenuOpen}  onClose={handleCountryClose}    >
    <MenuItem onClick={() => handleCountryChange({ name: 'India', flag: flag })} disableRipple>
    <img src={flag} style={{width:20,marginRight:10}}/>India
    </MenuItem>
    <MenuItem onClick={() => handleCountryChange({ name: 'UAE', flag: flag2 })} disableRipple>
    <img src={flag2} style={{width:20,marginRight:10}}/>UAE
    </MenuItem>
    </StyledMenu>

    <Button  variant="contained" style={{background:'#fff',color:'#000',border:'1px solid gray',borderRadius:'1.5',marginLeft:10}}  onClick={handleLanguageClick} endIcon={<KeyboardArrowDownIcon />}><img src={selectedLanguage.languageflag} style={{width:20,marginRight:10}}/>{selectedLanguage.languagename}</Button> 
    <StyledMenu  id="demo-customized-menu"  MenuListProps={{    'aria-labelledby': 'demo-customized-button',   }}   anchorEl={languageAnchorEl} open={isLanguageMenuOpen}  onClose={handleLanguageClose}    >
    <MenuItem onClick={() => handleLanguageChange({ languagename: 'English', languageflag: global })} disableRipple>
    <img src={global} style={{width:20,marginRight:10}}/>English
    </MenuItem>
     <MenuItem onClick={() => handleLanguageChange({ languagename: 'Hindi', languageflag: global })} disableRipple>
    <img src={global} style={{width:20,marginRight:10}}/>Hindi
    </MenuItem>
    </StyledMenu>
    </div>

     
    <Grid2 xs={12} container spacing={5} width="100%">
    {bottomitems.map((item) => (
    matches_md ? <></> :(
    <Grid2 item xs={2} key={item.id}>
    <div style={{ color: "#000", fontSize: 16, fontWeight: 600, marginBottom: 10, marginTop:50, letterSpacing:1,marginRight:42  }}>{item.headingname}</div>
    <ul style={{ listStyleType: "none", padding: 0, color: 'rgb(105, 105, 105)', fontSize: 15 }}>
    {item.subheadingname.map((subitem, index) => (
    <li key={index} style={{ marginBottom: 5 }}>{subitem}</li>))}
    </ul>
    </Grid2>) ))}

  <Grid2 item xs={2}>
    <div style={{ color: "#000", fontSize: 16, fontWeight: 600, marginBottom: 10, marginTop:50, letterSpacing:1}}>SOCIAL LINKS</div>
    <div
  style={{display: 'flex',flexDirection: matches_md ? 'row' : 'row',justifyContent: 'flex-start',alignItems: 'center',gap: 15,marginBottom: 20}}>
   <LinkedInIcon style={{ fontSize: 24, cursor: "pointer" }} />
   <InstagramIcon style={{ fontSize: 24, cursor: "pointer" }} />
   <XIcon style={{ fontSize: 24, cursor: "pointer" }} />
   <YouTubeIcon style={{ fontSize: 24, cursor: "pointer" }} />
   <FacebookIcon style={{ fontSize: 24, cursor: "pointer" }} />
   </div>
  
  <Grid2 container direction="column" alignItems="flex-start">
  <div style={{display: 'flex',flexDirection: matches_md ? 'row' : 'column',justifyContent: 'center',alignItems: 'center',gap: 10,marginTop: 20,width: '100%',}}>
  <img src={appstore} style={{ width: 140, height: 'auto' }} alt="App Store" />
  <img src={googleplay} style={{ width: 140, height: 'auto' }} alt="Google Play" />
  </div>
  </Grid2>
 </Grid2>
  
  <div style={{width:'100%',display:"flex",justifyContent:'center',border:'0.5px solid #dcdcdc',marginRight:60,marginBottom:0}}></div>
  <div style={{textAlign:'left',fontSize:13,color:'#777',width:'100%',display:"flex",justifyContent:'left'}}>
  <p style={{ marginTop: 0, paddingTop: 0 }}>By continuing past this page, you agree to our Terms of Service, Cookie Policy, Privacy Policy and Content Policies. All trademarks are properties of their respective owners. 2008-2025 © RestroBuddy™ Ltd. All rights reserved.</p>
  </div>
  </Grid2>
  </div>
  );
}
