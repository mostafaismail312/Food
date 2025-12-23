import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "react-toastify";

export default function ForgetPass() {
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
        "https://upskilling-egypt.com:3006/api/v1/Users/Reset/Request",
        data
      );
      navigate("/reset-pass");
      console.log(response);
      toast.success(response.data.message, {
        position: "top-right",
        autoClose: 4000,
        theme: "light",
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <>
      <div className="title">
        <h2>Forgot Your Password?</h2>
        <p className="text-muted">
          No worries! Please enter your email and we will send a password reset
          link{" "}
        </p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="input-group mt-4">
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

        <button type="submit" className=" btn btn-success w-100 my-5">
          Submit
        </button>
      </form>
    </>
  );
}
