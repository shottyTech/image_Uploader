import { Routes,Route } from "react-router-dom";
import FileUpload from "./component/FileUpload"
import { Gallery } from "./component/Gallery"
import React, { useState, useEffect } from 'react';

function App() {
  const [imageUploaded, setImageUploaded] = useState([]);

  const handleImageUploaded = (images) => {
    setImageUploaded(images);
  }

  useEffect(() => {
    // This effect could be used to fetch existing images from a server or local storage
    // For now, we will just log the uploaded images
    console.log("Uploaded Images:", imageUploaded);
  }, [imageUploaded]);

  // Render the main application
  // It includes the FileUpload component and the Gallery component
  // The FileUpload component handles image uploads and passes the uploaded images to the Gallery component
  
  return (
    <div>
      <Routes>
        <Route path="/" element={<FileUpload onImageUploaded={handleImageUploaded} />} />
        <Route path="/gallery" element={<Gallery imageUploaded={imageUploaded} />} />
      </Routes> 
    </div>
  )
}

export default App
