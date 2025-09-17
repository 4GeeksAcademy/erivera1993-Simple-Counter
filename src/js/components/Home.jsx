import React from "react";
import SecondsCounter from "./SecondsCounter.jsx";

const Home = ({ seconds = 0 }) => {
  return (
    <div className="app">
      <SecondsCounter seconds={seconds} />
    </div>
  );
};

export default Home;
