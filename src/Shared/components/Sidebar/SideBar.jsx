import React, { useContext, useState } from "react";
import { Sidebar, Menu, MenuItem, SubMenu } from "react-pro-sidebar";
import { Link } from "react-router-dom";
import logo from "../../../assets/images/logo.png";
import { AuthContext } from "../../../Context/ContextAuth";

export default function SideBar({ toggleSidebar }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const toggleCollapsed = () => {
    setIsCollapsed(!isCollapsed);
    toggleSidebar();
  };
  let { logOut } = useContext(AuthContext);
  return (
    <>
      <div
        className="container-sideBar  "
        style={{ height: "100vh", left: "0", top: "0", zIndex: "2" }}
      >
        <Sidebar collapsed={isCollapsed} style={{ height: "100vh" }}>
          <Menu>
            <div className="logo-img py-5  text-center ">
              <img
                onClick={toggleCollapsed}
                src={logo}
                alt=""
                className="w-100"
              />
            </div>
            <MenuItem
              component={<Link to="/Dashbord" />}
              icon={<i className="fa-solid fa-house"></i>}
            >
              {" "}
              Home{" "}
            </MenuItem>
            <MenuItem
              component={<Link to="/Dashbord/Users" />}
              icon={<i className="fa-solid fa-users"></i>}
            >
              {" "}
              Users{" "}
            </MenuItem>
            <MenuItem
              component={<Link to="/Dashbord/recipes" />}
              icon={<i className="fa-solid fa-table-cells"></i>}
            >
              {" "}
              Recipes{" "}
            </MenuItem>
            <MenuItem
              component={<Link to="/Dashbord/categories" />}
              icon={<i className="fa-solid fa-calendar-days"></i>}
            >
              {" "}
              Categories{" "}
            </MenuItem>
            <MenuItem
              onClick={logOut}
              className="py-5"
              component={<Link to="/login" />}
              icon={<i className="fa-solid fa-right-from-bracket"></i>}
            >
              {" "}
              Logout{" "}
            </MenuItem>
          </Menu>
        </Sidebar>
      </div>
    </>
  );
}
