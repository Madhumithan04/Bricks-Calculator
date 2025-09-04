import React, { useState } from "react";
import "./project.css";

function BrickBox({ title, blockSize, unit }) {
  const [lengthFeet, setLengthFeet] = useState("");
  const [heightFeet, setHeightFeet] = useState("");
  const [thicknessInch, setThicknessInch] = useState("");
  const [result, setResult] = useState(null);

  const calculateBlocks = () => {
    if (!lengthFeet || !heightFeet || !thicknessInch) {
      alert("Please fill all inputs!");           
      return;
    }

    // Convert to meters
    const length = lengthFeet * 0.3048;
    const height = heightFeet * 0.3048;
    const thickness = thicknessInch * 0.0254;

    const wallVolume = length * height * thickness;
    const blockVolume = blockSize.l * blockSize.w * blockSize.h;

    const total = Math.ceil((wallVolume / blockVolume) * 1.1); // +10% wastage
    setResult(total);
  };

  return (
    <div className="calc-box">
      <h2>{title}</h2>
      <p className="unit">{unit}</p>

      <div className="input">
        <label>Wall Length (feet)</label>
        <input
          type="number"
          value={lengthFeet}
          onChange={(e) => setLengthFeet(e.target.value)}
          placeholder="Enter wall length in feet"
        />
      </div>

      <div className="input">
        <label>Wall Height (feet)</label>
        <input
          type="number"
          value={heightFeet}
          onChange={(e) => setHeightFeet(e.target.value)}
          placeholder="Enter wall height in feet"
        />
      </div>

      <div className="input">
        <label>Wall Thickness (inches)</label>
        <input
          type="number"
          value={thicknessInch}
          onChange={(e) => setThicknessInch(e.target.value)}
          placeholder="Enter wall thickness in inches"
        />
      </div>

      <button onClick={calculateBlocks} className="btn">
        Calculate
      </button>

      {result !== null && (
        <div className="result">
          <h3>Required: <span>{result}</span></h3>
        </div>
      )}
    </div>
  );
}

export default function BrickCalculator() {
  return (
    <div className="background">
      <div className="calculator">
        <BrickBox
          title="Clay Bricks "
          blockSize={{ l: 0.19, w: 0.09, h: 0.09 }}
          unit="190 × 90 × 90 mm"
        />
        <BrickBox
          title="AAC Blocks "
          blockSize={{ l: 0.60, w: 0.20, h: 0.20 }}
          unit="600 × 200 × 200 mm"
        />
        <BrickBox
          title="Hollow Blocks "
          blockSize={{ l: 0.40, w: 0.20, h: 0.20 }}
          unit="400 × 200 × 200 mm"
        />
      </div>
    </div>
  );
}
