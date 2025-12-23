import React, { useContext, useState } from "react";

import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "react-toastify";
import { AuthContext } from "../../../Context/ContextAuth";

export default function Login() {
  const [show, setShow] = useState(false);
  let { LoginData } = useContext(AuthContext);
  let {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm();
  let navigate = useNavigate();
  const onSubmit = async (data) => {
    try {
      let response = await axios.post(
        "https://upskilling-egypt.com:3006/api/v1/Users/Login",
        data
      );
      console.log(LoginData);
      localStorage.setItem("token", response.data.token);
      navigate("/Dashbord");
      toast.success("Login successful ", {
        position: "top-right",
        autoClose: 4000,
        theme: "light",
      });
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  return (
    <>
      <div className="title">
        <h2>Log In</h2>
        <p className="text-muted">Welcome Back! Please enter your details</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="input-group mb-3">
          <span className="input-group-text" id="basic-addon1">
            <i className="fa-solid fa-envelope p-1"></i>
          </span>

          <input
            type="text"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email format",
              },
            })}
            className="form-control"
            placeholder="Enter your E-mail"
            aria-label="Enter your E-mail"
            aria-describedby="basic-addon1"
          />
        </div>
        {errors.email && (
          <div className=" text-danger py-2">{errors.email.message}</div>
        )}
        <div className="input-group mb-3">
          <div className="input-group-prepend">
            <span className="input-group-text" id="basic-addon1">
              <i className="fa-solid fa-key p-1"></i>
            </span>
          </div>
          <input
            type={show ? "text" : "password"}
            {...register("password", {
              required: " password is required ",
              minLength: {
                value: 8,
                message: "Password must be at least 8 characters",
              },
            })}
            className="form-control"
            placeholder="password"
            aria-label="Username"
            aria-describedby="basic-addon1"
          />
          <button
            type="button"
            className=" border-0 p-1  "
            onClick={() => setShow(!show)}
          >
            {show ? "🙈" : "👁"}
          </button>
        </div>
        {errors.password && (
          <div className=" text-danger py-2">{errors.password.message}</div>
        )}
        <div className="links d-flex justify-content-between">
          <Link to="/register" className="text-dark text-decoration-none  ">
            Register Now?
          </Link>
          <Link
            to="/forget-pass"
            className=" text-success text-decoration-none "
          >
            Forgot Password?
          </Link>
        </div>
        <button type="submit" className=" btn btn-success w-100 my-4">
          Login
        </button>
      </form>
    </>
  );
}
