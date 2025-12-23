import React from "react";
import noData from "../../../assets/images/no-data.png";

export default function NoData() {
  return (
    <>
      <div className="container-data text-center">
        <div className="d-flex justify-content-center align-content-center py-3">
          <img src={noData} alt="" />
        </div>
        <h2>No Data !</h2>
        <p className=" text-muted ">
          are you sure you want to delete this item ? if you are sure just{" "}
          <br></br> click on delete it
        </p>
      </div>
    </>
  );
}
