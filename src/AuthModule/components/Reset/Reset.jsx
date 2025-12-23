import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "react-toastify";
export default function Reset() {
  let {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm();
  let navigate = useNavigate();
  const onSubmit = async (data) => {
    console.log(data);
    try {
      let response = await axios.post(
        "https://upskilling-egypt.com:3006/api/v1/Users/Reset",
        data
      );
      navigate("/login");

      toast.success(response.data.message, {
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
        <h2> Reset Password</h2>
        <p className="text-muted">Please Enter Your Otp or Check Your Inbox</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="input-group my-3">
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
              <i class="fa-solid fa-paper-plane p-1"></i>
            </span>
          </div>
          <input
            type="text"
            {...register("seed", {
              required: "OTP invaild",
            })}
            className="form-control"
            placeholder="OTP"
            aria-label="Username"
            aria-describedby="basic-addon1"
          />
        </div>
        {errors.seed && (
          <div className=" text-danger py-2">{errors.seed.message}</div>
        )}
        <div className="input-group mb-3">
          <div className="input-group-prepend">
            <span className="input-group-text" id="basic-addon1">
              <i className="fa-solid fa-key p-1"></i>
            </span>
          </div>
          <input
            type="password"
            {...register("password", {
              required: " password is required ",
              minLength: {
                value: 8,
                message: "Password must be at least 8 characters",
              },
            })}
            className="form-control"
            placeholder=" New Password"
            aria-label="Username"
            aria-describedby="basic-addon1"
          />
        </div>
        {errors.password && (
          <div className=" text-danger py-2">{errors.password.message}</div>
        )}
        <div className="input-group mb-3">
          <div className="input-group-prepend">
            <span className="input-group-text" id="basic-addon1">
              <i className="fa-solid fa-key p-1"></i>
            </span>
          </div>
          <input
            type="password"
            {...register("confirmPassword", {
              required: " password is required ",
              minLength: {
                value: 8,
                message: "Password must be at least 8 characters",
              },
            })}
            className="form-control"
            placeholder="Confirm New Password"
            aria-label="Username"
            aria-describedby="basic-addon1"
          />
        </div>
        {errors.password && (
          <div className=" text-danger py-2">{errors.password.message}</div>
        )}

        <button type="submit" className=" btn btn-success w-100 my-4">
          Reset Password
        </button>
      </form>
    </>
  );
}
