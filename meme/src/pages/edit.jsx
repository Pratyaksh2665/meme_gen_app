import React, { useState, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Text from "../components/Text";
import { toJpeg } from "html-to-image";

function EditPage() {
  const [params] = useSearchParams();
  const [count, setCount] = useState(0);

  const memeRef = useRef(null);

  const addText = () => {
    setCount(count + 1);
  };

  const handleSave = () => {
    toJpeg(memeRef.current, { quality: 0.95 })
      .then((dataUrl) => {
        const link = document.createElement("a");
        link.download = "meme.jpeg";
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error("Export failed:", err);
      });
  };

  return (
    <div>
      <div
        ref={memeRef}
        className="meme mt-5 mb-5"
        style={{ position: "relative", width: "300px" }}
      >
        <img
          src={params.get("url")}
          width="300px"
          alt="meme"
          crossOrigin="anonymous"
        />
        {Array(count)
          .fill(0)
          .map((e, index) => (
            <Text key={index} />
          ))}
      </div>
      <Button onClick={addText} variant="primary">
        Add text
      </Button>{" "}
      <Button variant="success" onClick={handleSave}>
        Save
      </Button>
    </div>
  );
}

export default EditPage;
