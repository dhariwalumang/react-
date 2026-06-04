import React from "react";

function App() {
  return (
    <div
      style={{
        textAlign: "center",
        fontFamily: "Arial",
        backgroundColor: "#f5f9ff",
        minHeight: "100vh",
        paddingTop: "30px",
      }}
    >
      <h1
        style={{
          color: "#6bb6ff",
          fontSize: "45px",
        }}
      >
        My Travel Website
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
          alt="Beach"
          style={{
            width: "250px",
            height: "180px",
            border: "3px solid #8fd0ff",
            borderRadius: "10px",
          }}
        />

        <img
          src="https://images.unsplash.com/photo-1493558103817-58b2924bce98"
          alt="Travel"
          style={{
            width: "250px",
            height: "180px",
            border: "3px solid #8fd0ff",
            borderRadius: "10px",
          }}
        />
      </div>

      <p
        style={{
          width: "70%",
          margin: "20px auto",
          color: "gray",
          fontSize: "18px",
        }}
      >
        Traveling helps us explore new places, experience different cultures,
        and create unforgettable memories with friends and family.
      </p>

      <button
        style={{
          backgroundColor: "#7cc7ff",
          color: "white",
          border: "none",
          padding: "12px 25px",
          borderRadius: "8px",
          fontSize: "18px",
          cursor: "pointer",
        }}
      >
        Explore
      </button>
    </div>
  );
}

export default App;