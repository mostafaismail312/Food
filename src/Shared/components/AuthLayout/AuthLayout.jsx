import React from "react";
import { Outlet } from "react-router-dom";
import style from "../AuthLayout/AuthLayout.module.css";
import logo from "../../../assets/images/4 3.png";

export default function AuthLayout() {
  return (
    <>
      <div className={`${style.authContainer} bg-black vh-100`}>
        <div className={`container-fluid ${style.overlay}`}>
          <div className="row justify-content-center align-items-center vh-100 ">
            <div className="col-md-5 col-sm-10">
              <div className="form-container bg-white rounded-3 p-5 ">
                <div className="logo text-center">
                  <img src={logo} alt="logo-img" className="w-50" />
                </div>
                <Outlet />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
