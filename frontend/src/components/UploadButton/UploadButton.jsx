// import React from "react";
// import "./UploadButton.css";

// const UploadButton = ({ onClick }) => {
//   return (
//     <button className="upload-btn" onClick={onClick}>
//       Upload Resume
//     </button>
//   );
// };

// export default UploadButton;
import React, { useRef } from "react";
import "./UploadButton.css";

const UploadButton = ({ onFileSelect }) => {
  const fileInputRef = useRef(null);

  const handleButtonClick = () => fileInputRef.current.click();

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && onFileSelect) onFileSelect(file);
  };

  return (
    <>
      <button className="upload-btn" onClick={handleButtonClick}>
        Upload Resume
      </button>
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: "none" }}
        accept=".pdf,.doc,.docx"
        onChange={handleFileChange}
      />
    </>
  );
};

export default UploadButton;
