import React, { useState } from "react";

const styles = {
  container: {
    position: "relative",
  },
  input: {
    border: "none",
    outline: "none",
    // background: "rgb(49 50 55)",
    background: "transparent",
    border:"1px solid #3D3C41",
    borderRadius: "6px",
    padding: "7px 13px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    width: "100%",
    colorScheme: "light",
  },
  placeholder: {
    position: "absolute",
    left: "20px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#fff",
    pointerEvents: "none",
    fontSize: "16px",
  },
  hideNative: {
    color: "transparent",
  },
  showValue: {
    color: "#fff",
  },
};

const DatePicker = ({ onSearch, placeholder = "DD-MM-YYYY" }) => {
  const [fromDate, setFromDate] = useState("");

  const handleChange = (value) => {
    setFromDate(value);
    onSearch(value);
  };

  return (
    <div style={styles.container} className={`date_picker_main ${fromDate ? 'datPickr_clr_act' : 'datPickr_clr_deact'}`} >
      <input
        type="month"
        value={fromDate}
        onChange={(e) => handleChange(e.target.value.replace(/^\s+/, ""))}
        style={{
          ...styles.input,
          ...(fromDate ? styles.showValue : styles.hideNative),
        }}
      />
      {!fromDate && <span className="date_place_txt" style={styles.placeholder}>{"Date"}</span>}
    </div>
  );
};

export default DatePicker;
