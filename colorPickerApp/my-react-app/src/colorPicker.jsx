import React, { useState } from "react";
function ColorPicker() {
  const [color, setColor] = useState();

  const handelColorChange = function (e) {
    setColor((c) => (c = e.target.value));
  };
  return (
    <div className="container">
      <h1>🎨 Color Picker</h1>
      <div className="color-box" style={{ backgroundColor: color }}>
        <p>Selected Color: {color}</p>
      </div>
      <label htmlFor="colorInput" className="color-label">
        Select Color:
      </label>
      <input
        type="color"
        id="colorInput"
        onChange={handelColorChange}
        className="color-input"
      />
    </div>
  );
}
export default ColorPicker;
