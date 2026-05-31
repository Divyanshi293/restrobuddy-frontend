import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { serverURL } from "../../../services/FetchNodeServices";
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import { useRef } from "react";
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import ArrowRightIcon from '@mui/icons-material/ArrowRight';

export default function CollectionCards({ data }) {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.down("md"));
  const sliderRef = useRef();

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: matches ? 2: 4,
    slidesToScroll: 1,
    arrows: false,
  };

  const handleRight = () => {
    sliderRef.current.slickNext();
  };

  const handleLeft = () => {
    sliderRef.current.slickPrev();
  };

  const renderCards = () =>
    data.map((item, index) => (
      <div>
        <div
          style={{
            overflow: "hidden",
            position: "relative",
            borderRadius:'0.4rem',
            cursor: "pointer",
            marginRight:'20px', 
            

          }}
        >
          <img
           src={`${serverURL}/images/${item.image}`}
            alt={item.title}
            style={{
              width: "100%",
              height: "320px",
              objectFit: "cover",
              
              
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              padding: "12px",
              background: "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0))",
              color: "white",
            }}
          >
            <div style={{ fontSize: "1.1rem", fontWeight: 400 }}>{item.title}</div>
            <div style={{ fontSize: "0.95rem", marginTop: 4,display:'flex',alignItems:'center'}}>
           {item.places}
           <ArrowRightIcon style={{ fontSize: "1.3rem", marginLeft: 6 }}/>
           </div>
          </div>
        </div>
      </div>
    ));

  return (
    <div style={{ position: "relative", padding:matches?"12px 5%":"12px 13%", background: "rgb(248, 248, 248)" }}>
     <div style={{color:'rgb(28, 28, 28)',fontSize: matches?'4vw':'2vw',lineHeight: 1.2,fontWeight:matches?'bold':500,margin: '0px 0px 1.8rem',width:'77%'}}>
    Collections
    </div>
    <div style={{ 
  display: 'flex', 
  justifyContent: 'space-between', 
  alignItems: 'center', 
  marginBottom: '1rem', 
  width: '100%' 
}}>
  <div style={{ 
    color: 'rgb(28, 28, 28)', 
    fontSize: matches?'3vw':'1.1vw', 
    lineHeight: 1.2, 
    fontWeight: matches ? 500 : 360, 
    letterSpacing: 0.8,
    width: '77%' 
  }}>
    Explore curated lists of top restaurants, cafes, pubs, and bars in Delhi NCR, based on trends
  </div>
  <div style={{ 
    color: 'rgb(239, 79, 95)', 
    fontSize: matches?'2.5vw':'1vw', 
    cursor: 'pointer', 
    display: 'flex', 
    alignItems: 'center',
    fontWeight: 500 
  }}>
    All collections in Delhi NCR <KeyboardArrowRightIcon style={{ fontSize: '1.2vw', marginLeft: 4 }} />
  </div>
</div>
        <div
          onClick={handleLeft}
          style={{
            position:'absolute',
            top: matches?'58%':'55%',
            left:matches?'2%':'12%',
            cursor: "pointer",
            background: "#fff",
            borderRadius:'50%',
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            width: 34,
            height: 34,
            zIndex: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <KeyboardArrowLeftIcon />
        </div>
    

      <Slider {...settings} ref={sliderRef}>
        {renderCards()}
      </Slider>

 
        <div
          onClick={handleRight}
          style={{
            position: "absolute",
            top: matches?'58%':"55%",
            right:matches?'6%':'13%',
            zIndex: 2,
            cursor: "pointer",
            background: "#fff",
            borderRadius: "50%",
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            width: 34,
            height: 34,
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <KeyboardArrowRightIcon />
        </div>
      
    </div>
  );
}
