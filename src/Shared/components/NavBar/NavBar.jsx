import { useContext, useState } from "react";
import avatar from "../../../assets/images/avatar.png";
import { AuthContext } from "../../../Context/ContextAuth";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  let { LoginData } = useContext(AuthContext);
  if (!LoginData) {
    return null; // أو Loader
  }

  return (
    <div className="top-navbar">
      <div className="user-box" onClick={() => setOpen(!open)}>
        <img src={avatar} alt="avatar" className="avatar" />

        <span className="username">{`${LoginData?.userName}`}</span>

        <i className="fa-solid fa-chevron-down"></i>
      </div>

      <div className="icons">
        <div className="bell">
          <i className="fa-regular fa-bell"></i>
          <span className="dot"></span>
        </div>
      </div>

      {open && (
        <div className="dropdown">
          <p>Profile</p>
          <p>Settings</p>
          <p className="logout">Logout</p>
        </div>
      )}
    </div>
  );
}
