import React, { useRef, useState } from "react";
import Draggable from "react-draggable";

const Text = () => {
  const nodeRef = useRef(null);
  const [editMode, setEditMode] = useState(false);
  const [val, setVal] = useState("Double click to Edit");

  return (
    <Draggable nodeRef={nodeRef}>
      <div
        ref={nodeRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          cursor: "move",
          userSelect: "none",
        }}
      >
        {editMode ? (
          <input
            autoFocus
            onBlur={() => setEditMode(false)}
            onKeyDown={(e) => {
              if (e.key === "Enter") setEditMode(false);
            }}
            value={val}
            onChange={(e) => setVal(e.target.value)}
            style={{ fontSize: "2rem", fontWeight: "bold" }}
          />
        ) : (
          <h1 onDoubleClick={() => setEditMode(true)} style={{ margin: 0 }}>
            {val}
          </h1>
        )}
      </div>
    </Draggable>
  );
};

export default Text;
