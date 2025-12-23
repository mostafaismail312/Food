import React, { useContext } from "react";
import headimg from "../../../assets/images/eating vegan food-rafiki.png";
import Header from "../../../Shared/components/Header/Header";
import { AuthContext } from "../../../Context/ContextAuth";
import Login from "./../../../AuthModule/components/Login/Login";
export default function Dashbord() {
  let { LoginData } = useContext(AuthContext);
  

  return (
    <>
      <Header
        title={`Welcome ${LoginData?.userName}`}
        des={
          "You can now add your items that any user can order it from the Application and you can edit"
        }
        imgUrl={headimg}
      />
      <div
        className="container-recipe px-5 py-4 rounded-5 mx-3 d-flex  justify-content-between align-items-center "
        style={{ backgroundColor: "#f0ffef" }}
      >
        <div>
          <h2>
            Fill the <span className=" text-success">Recipes</span> !
          </h2>
          <p>
            you can now fill the meals easily using the table and form , click
            here and sill it with the table !
          </p>
        </div>
        <button className="btn btn-success text-white text-end px-4 ">
          {" "}
          Fill Recipes <i className="fa-solid fa-arrow-right"></i>{" "}
        </button>
      </div>
    </>
  );
}
