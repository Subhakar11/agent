import React, { useState } from "react";

function UploadCSV() {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a CSV file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://localhost:5000/api/upload/leads", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Upload failed");
      }

      console.log("✅ Upload success:", data);
      alert(`CSV uploaded successfully! ${data.count} leads saved.`);
    } catch (err) {
      console.error("❌ Upload error:", err);
      alert("Upload failed, check console.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="file" accept=".csv" onChange={handleFileChange} />
      <button type="submit">Upload</button>
    </form>
  );
}

export default UploadCSV;
