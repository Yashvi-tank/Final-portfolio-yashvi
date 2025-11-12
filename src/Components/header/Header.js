import React, { useEffect, useRef } from "react";
import "./header.css";
import png from "../../assets/me3.png";
import Cnt from "./Cnt";
import Social from "./Social";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const taps = useRef({ count: 0, last: 0 });

  useEffect(() => {
    document.title = "Yashvi TANK";
  }, []);

  function secretTap() {
    const now = Date.now();
    if (now - taps.current.last < 700) {
      taps.current.count += 1;
    } else {
      taps.current.count = 1;
    }
    taps.current.last = now;

    if (taps.current.count >= 3) {
      taps.current.count = 0;
      navigate("/admin-login");
    }
  }

  return (
    <header>
      <div className="container header__container">
        <h5>Hello I'm</h5>

        {/* Hidden triple-tap on name */}
        <h1 onClick={secretTap} title=" " style={{ cursor: "default" }}>
          Yashvi TANK
        </h1>

        <h5 className="text-light">Full Stack Developer</h5>
        <Cnt />
        <Social />

        {/* Hidden triple-tap on bitmoji as well */}
        <div className="me" onClick={secretTap} title=" ">
          <img src={png} alt="me" />
        </div>

        <a href="#contact" className="scroll__down">
          Scroll Down
        </a>
      </div>
    </header>
  );
};

export default Header;
