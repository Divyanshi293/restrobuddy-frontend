import { serverURL } from "../../../services/FetchNodeServices";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import PlusMinusComponent from "./PlusMinusComponent";
import ImageAddCart from "./ImageAddCart";
import { useState } from "react";
import FloatingCart from "./FloatingCart";
import { useDispatch, useSelector } from "react-redux";
export default function FoodComponent({
  item,
  setCartOpen,
  cartOpen,
  setRefresh,
  refresh,
}) {
  var theme = useTheme();
  var dispatch = useDispatch();
  var product = useSelector((state) => state.cart)[item.fooditemid];
  const [open, setOpen] = useState(false);

  const [food, setFood] = useState("");

  const matches = useMediaQuery(theme.breakpoints.down("md"));
  const handleOpenImageDialog = (item) => {
    setFood(item);
    setOpen(true);
  };
  const handleQtyChange = (value, item) => {
    if (value >= 1) {
      item["qty"] = value;

      dispatch({ type: "ADD_CART", payload: [item.fooditemid, item] });
      setCartOpen(true);
    } else if (value == 0) {
      dispatch({ type: "DELETE_CART", payload: [item.fooditemid] });
    }
    setRefresh(!refresh);
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          paddingLeft: "10px",
          paddingRight: "10px",
          width: "100%",
          marginLeft: matches ? "15%" : "5%",
          marginTop: 10,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <img
              src={`${serverURL}/images/${item?.icon}`}
              style={{
                width: matches ? "90px" : "110px",
                height: "110px",
                marginRight: "16px",
                objectFit: "cover",
                borderRadius: 10,
                cursor: "pointer",
              }}
              onClick={() => handleOpenImageDialog(item)}
            />
            {/* <div style={{left:'2.7%',top:'80%',background:'#6ab04c',borderRadius:5,display:'flex',justifyContent:'center',width:'6%',height:20,padding:3,position:'absolute'}}>
                 <span style={{color:'#fff',fontWeight:'bold'}}>ADD</span>
                </div>  */}
          </div>

          <div style={{ width: "30%" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                fontWeight: "bold",
              }}
            >
              {item?.foodtype == "Non-Vegitarian" ? (
                <img src="/nonveg.png" style={{ width: 20, marginRight: 5 }} />
              ) : (
                <img src="/veg.png" style={{ width: 20, marginRight: 5 }} />
              )}
              {item?.fooditemname}
            </div>
            <div
              style={{
                color: "rgb(79, 79, 79)",
                fontSize: "15px",
                width: matches ? "50%" : "100%",
                marginTop: 3,
              }}
            >
              {item.offerprice > 0 ? (
                <div style={{ display: "flex" }}>
                  <div>
                    <s>&#8377;{item?.price}</s>
                  </div>{" "}
                  <div style={{ fontWeight: 700, marginLeft: "5%" }}>
                    &#8377;{item?.price - item?.offerprice}
                  </div>
                  <div
                    style={{
                      marginLeft: "5%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "#6ab04c",
                      paddingLeft: 2,
                      paddingRight: 2,
                      borderRadius: 5,
                      color: "#fff",
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    Save &#8377;{item.offerprice}
                  </div>
                </div>
              ) : (
                <div style={{ fontWeight: 700 }}>&#8377;{item?.price}</div>
              )}
              <div style={{ marginTop: 3,color:'grey' }}>{item?.quantitytype}</div>
              <div style={{ marginTop: 3 }}>{item?.ingredients}</div>
            </div>
          </div>
          <PlusMinusComponent
            qty={product?.qty == undefined ? 0 : product?.qty}
            onChange={(value) => handleQtyChange(value, item)}
            width={"10%"}
            pmwidth={"18%"}
            qtytype={item.quantitytype}
          />
        </div>
      </div>

      <ImageAddCart
        qty={product?.qty == undefined ? 0 : product?.qty}
        open={open}
        setOpen={setOpen}
        item={food}
        cartOpen={cartOpen}
        setCartOpen={setCartOpen}
        refresh={refresh}
        setRefresh={setRefresh}
      />

      <FloatingCart cartOpen={cartOpen} setCartOpen={setCartOpen} />
    </div>
  );
}
