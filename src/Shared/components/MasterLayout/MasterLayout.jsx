import { useState } from "react";
import NavBar from "../NavBar/NavBar";
import SideBar from "../Sidebar/Sidebar";
import { Outlet } from "react-router-dom";
import style from "./MasterLayout.module.css";

export default function MasterLayout() {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => {
    setIsOpen((prev) => !prev);
  };

  return (
   <div className={style.layout}>
  <SideBar isOpen={isOpen} toggleSidebar={toggleSidebar} />
  <div className={style.main}>
    <NavBar toggleSidebar={toggleSidebar} />
    <Outlet />
  </div>
</div>
  );
}
