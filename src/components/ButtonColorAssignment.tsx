import { useState } from "react";

const ButtonColorAssignment = () => {
  const colors = [
    "red",
    "green",
    "blue",
    "orange",
    "purple",
    "pink",
    "yellow",
    "teal",
    "brown",
  ];

  const [buttonColors, setButtonColors] = useState(Array(9).fill(""));

  const [colorIndex, setColorIndex] = useState(0);

  const [disabledButtons, setDisabledButtons] = useState(Array(9).fill(false));

  const handleButtonClick = (index: number) => {
    console.log(colorIndex);
    console.log(`Button ${index} clicked`);
    if (colorIndex >= colors.length) return;

    const newButtonColors = [...buttonColors];
    console.log(newButtonColors);
    const newDisabled = [...disabledButtons];
    console.log(newDisabled);
    console.log(colors[colorIndex]);

    newButtonColors[index] = colors[colorIndex];
    console.log(newButtonColors);
    newDisabled[index] = true;
    console.log(newDisabled);

    setButtonColors(newButtonColors);
    setDisabledButtons(newDisabled);
    setColorIndex(colorIndex + 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2> Button Color Assignment</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 100px)",
          gap: "10px",
          justifyContent: "center",
        }}
      >
        {buttonColors.map((color, index) => (
          <button
            key={index}
            onClick={() => handleButtonClick(index)}
            disabled={disabledButtons[index]}
            style={{
              height: "80px",
              width: "100px",
              backgroundColor: color || "#ddd",
              borderRadius: "8px",

              border: "2px solid #333",
              cursor: disabledButtons[index] ? "not-allowed" : "pointer",
              fontWeight: "bold",
            }}
          >
            {color ? color : "Click"}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ButtonColorAssignment;
