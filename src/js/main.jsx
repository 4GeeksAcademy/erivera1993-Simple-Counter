import React from "react";
import ReactDOM from "react-dom/client";

// Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap";

// Styles
import "../styles/index.css";

// Components
import Home from "./components/Home.jsx";

const root = ReactDOM.createRoot(document.getElementById("root"));

let counter = 0;
const render = () => {
  root.render(
    <React.StrictMode>
      <Home seconds={counter} />
    </React.StrictMode>
  );
};

render();
setInterval(() => {
  counter += 1;
  render();
}, 1000);
