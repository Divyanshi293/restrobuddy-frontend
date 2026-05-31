import { serverURL } from "../../../services/FetchNodeServices"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import { useRef } from "react";
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
export default function FoodCircleSecond({ data }) {
  var theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.down("md"));

  const sliderRef = useRef();
  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    arrows: false,
  };

  const showFoodList = () => {
    return data.map((item) => {
      return (<div>
        <div style={{display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column'}}
           >
             <div
            style={{
              width: "80%",
              height: "80%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              alignItems: "center",
              border: "0.5px solid rgb(232, 232, 232)",
              boxShadow: "rgba(0, 0, 0, 0.08) 0px 3px 12px",
              borderRadius: "50%",
             
            }}
          >
            <img
              loading="lazy"
              src={`${serverURL}/images/${item.filelogo}`}
              style={{
                width: "98%",
                height: "98%",

                objectFit: "cover",
                transform: "none",
                opacity: 1,
                willChange: "transform, opacity",
                borderRadius: "69%",
                filter: "unset",
                transition: "opacity 0.25s, transform 0.25s",
              }}
            />
          </div>
          <div style={{display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column'}}>
          <div
            style={{
              color: "rgb(54, 54, 54)",
              fontSize: "1.3vw",
              lineHeight: "2.6rem",
              fontWeight: 550,
              textAlign:'center',
              width: "100%",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
         
            }}
          >
            {item.restaurantname}
          </div>

          <div
            style={{
             
              color: "rgb(28, 28, 28)",
              textAlign:'center',
              fontSize: "1.1vw",
              width: "100%",
              fontWeight: 350,
              margin: matches ? "0px" : "1rem 0px 0px",
              wordBreak: "break-word",
            }}
          >
            {}
          </div>
          </div>
        </div>
        </div>
      );
    });
  };
  const handleRight = () => {
    sliderRef.current.slickNext();
  };

  const handleLeft = () => {
    sliderRef.current.slickPrev();
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        height: "25%",
        paddingTop: "3%",
        paddingBottom: "3%",
      }}
    >
      <div
        style={{
          color: "rgb(28, 28, 28)",
          fontSize: "2.2vw",
          lineHeight: 1.2,
          fontWeight: matches ? "bold" : 450,
          margin: "0px 0px 1.8rem",
          width: "77%",
        }}
      >
        Top brands for you
      </div>

      {matches ? (
        <></>
      ) : (
        <div
          onClick={handleLeft}
          style={{
            cursor: "pointer",
            left: "10.6%",
            top: "45%",
            zIndex: 2,
            position: "absolute",
            boxShadow: "1.5px 1.5px 1.5px grey",
            width: 34,
            height: 34,
            borderRadius: 17,
            background: "#ffffff",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <KeyboardArrowLeftIcon />
        </div>
      )}

      <div style={{ width: "80%" }}>
        <Slider {...settings} ref={sliderRef}>
          
            {showFoodList()}
          
        </Slider>
      </div>

      {matches ? (
        <></>
      ) : (
        <div
          onClick={handleRight}
          style={{
            cursor: "pointer",
            right: "10.6%",
            top: "45%",
            zIndex: 2,
            position: "absolute",
            boxShadow: "1.5px 1.5px 1.5px grey",
            width: 34,
            height: 34,
            borderRadius: 17,
            background: "#ffffff",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <KeyboardArrowRightIcon />
        </div>
      )}
    </div>
  );
}
