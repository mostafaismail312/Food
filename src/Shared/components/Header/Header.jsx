import React from "react";
// import Group from "../../../assets/images/eating vegan food-rafiki.png";
import style from "./Header.module.css";

export default function Header({ title, des, imgUrl }) {
  return (
    <>
      <header className={style.header}>
        <div className="d-flex justify-content-around align-items-center text-white ">
          <div className="text ">
            <h2 className="fw-bold">{title}</h2>
            <p>{des}</p>
          </div>
          <div className="imge">
            <img src={imgUrl} alt="" className="w-75" />
          </div>
        </div>
      </header>
    </>
  );
}
