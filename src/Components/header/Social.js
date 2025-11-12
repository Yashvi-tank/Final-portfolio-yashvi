import React from "react";
import { BsLinkedin } from "react-icons/bs";
import { BsGithub } from "react-icons/bs";

const Social = () => {
  return (
    <div className="header__socials">
      <a href="https://www.linkedin.com/in/yashvi-tank-247bb2230/">
        <BsLinkedin />
      </a>
      <a href="https://github.com/Yashvi-tank">
        <BsGithub />
      </a>
    </div>
  );
};

export default Social;
