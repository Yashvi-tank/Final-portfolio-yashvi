import React from "react";
import "./footer.css";
import { BsLinkedin } from "react-icons/bs";
import { BsInstagram } from "react-icons/bs";
import { BsGithub } from "react-icons/bs";
import { BsReddit } from "react-icons/bs";
import { BsSpotify } from "react-icons/bs";

const Footer = () => {
  return (
    <footer>
      <h1>Let's Chat</h1>
      <div className="footer__socials">
        <a
          href="https://www.linkedin.com/in/yashvi-tank-247bb2230/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <BsLinkedin />
        </a>
        <a
          href="https://github.com/Yashvi-tank"
          target="_blank"
          rel="noopener noreferrer"
        >
          <BsGithub />
        </a>
      </div>
      <div className="footer_copyright">
        <small>&copy;Yashvi TANK All rights reserved</small>
      </div>
    </footer>
  );
};

export default Footer;
