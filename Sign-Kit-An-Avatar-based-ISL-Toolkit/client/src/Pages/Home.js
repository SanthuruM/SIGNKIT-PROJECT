import React from "react";
import "../App.css";
import "font-awesome/css/font-awesome.min.css";
import Services from "../Components/Home/Services";
import Intro from "../Components/Home/Intro";
import Masthead from "../Components/Home/Masthead";
import How2Sign from "../Components/Home/How2Sign";
import WLASL from "../Components/Home/WLASL";

function Home() {
  return (
    <div>

      <Masthead />

      <How2Sign />

      <WLASL />

      <Intro />

      <Services />

    </div>
  );
}

export default Home;
