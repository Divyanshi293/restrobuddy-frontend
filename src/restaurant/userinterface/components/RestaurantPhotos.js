import { useState, useEffect } from "react";
import { Button } from "@mui/material";
import Stack from "@mui/material/Stack";
import { serverURL } from "../../../services/FetchNodeServices";

export default function RestaurantPhotos({ data }) {
  const [selectedType, setSelectedType] = useState("All")
  const [filteredImages, setFilteredImages] = useState([])

  useEffect(() => {
    handleFilter(selectedType)
  }, [data])

  const handleFilter = (type) => {
    setSelectedType(type);
    if (type === "All") {
      const allImages = data.filter(item =>
        item.picturetype === "Food" || 
        item.picturetype === "Ambience" ||
       item.picturetype === "Menu")
      setFilteredImages(allImages)
    } else {
      const filtered = data.filter(item => item.picturetype === type)
      setFilteredImages(filtered)
    }
  };

  const showButtons = () => {
  const countPhotos = (type) => {
    let count = 0;
    data.forEach(item => {
      const photos = item.pictures ? item.pictures.split(",") : [];
      if (type === "All") {
        if (["Food", "Ambience", "Menu"].includes(item.picturetype)) {
          count += photos.length;
        }
      } else {
        if (item.picturetype === type) {
          count += photos.length;
        }
      }
    });
    return count;
  };

  const buttons = [
    { name: "All", count: countPhotos("All") },
    { name: "Food", count: countPhotos("Food") },
    { name: "Ambience", count: countPhotos("Ambience") },
  ];

  return buttons.map((item, index) => (
    <Button
      key={index}
      variant="contained"
      onClick={() => handleFilter(item.name)}
      style={{
        color: selectedType === item.name ? '#fff' : 'rgb(28, 28, 28)',
        background: selectedType === item.name ? 'rgb(239, 79, 95)' : '#fff',
        border: '1px solid rgb(156, 156, 156)',
        borderRadius: 10,
        fontSize: 14,
        textTransform: 'capitalize',
        padding: '4px 12px',
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        boxShadow: 'none',
        fontWeight: 100,
      }}
    >
      {item.name} ({item.count})
    </Button>
  ));
};


  const showImages = () => {
    return (
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gap: '15px',
        padding: '20px 0'
      }}>
        {filteredImages.map((item, index) => {
          const urls = item.pictures.split(",");
          return urls.map((pic, i) => (
            <img
              key={`${index}-${i}`}
              src={`${serverURL}/images/${pic}`}
              alt={item.picturetype}
              style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '8px' }}
            />
          ));
        })}
      </div>
    );
  };

  return (
    <div style={{ marginLeft: '15%', marginRight: '15%',marginBottom:'1%' }}>
      <h2 style={{ marginBottom: '10px', fontSize: '23px', fontWeight: 550 }}>Photos</h2>
      <Stack direction="row" spacing={1.5} style={{ flexWrap: 'wrap' }}>
        {showButtons()}
      </Stack>
      {showImages()}
    </div>
  );
}
