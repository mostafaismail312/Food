import React, { useContext } from "react";
import { AuthContext } from "../../../Context/ContextAuth";
import { Navigate } from "react-router-dom";

export default function ProtectRoute({ children }) {
  let { LoginData } = useContext(AuthContext);
  const token = localStorage.getItem("token");
  if (token || LoginData) {
    return children;
  } else return <Navigate to="/Login" replace />;
}
