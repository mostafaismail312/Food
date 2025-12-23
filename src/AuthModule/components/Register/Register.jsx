import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "react-toastify";
export default function Register() {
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
        "https://upskilling-egypt.com:3006/api/v1/Users/Register",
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
        <h2>Register</h2>
        <p className="text-muted">Welcome Back! Please enter your details</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="row">
          <div className="col-md-12">
            <div className="row">
              <div className="col-md-6">
                <div className="input-group mb-3">
                  <span className="input-group-text" id="basic-addon1">
                    <i className="fa-solid fa-envelope p-1"></i>
                  </span>

                  <input
                    type="text"
                    {...register("UserName", {
                      required: "UserName is required",
                      pattern: {
                        value: 8,
                        message: "UserName must be 8 char",
                      },
                    })}
                    className="form-control"
                    placeholder="UserName"
                    aria-label="UserName"
                    aria-describedby="basic-addon1"
                  />
                </div>
                {errors.UserName && (
                  <div className=" text-danger py-2">
                    {errors.UserName.message}
                  </div>
                )}
              </div>
              <div className="col-md-6">
                <div className="input-group mb-3">
                  <span className="input-group-text" id="basic-addon1">
                    <i className="fa-solid fa-envelope p-1"></i>
                  </span>

                  <input
                    type="text"
                    {...register("email", {
                      required: "Email is required",
                    })}
                    className="form-control"
                    placeholder="Enter your E-mail"
                    aria-label="Enter your E-mail"
                    aria-describedby="basic-addon1"
                  />
                </div>
                {errors.email && (
                  <div className=" text-danger py-2">
                    {errors.email.message}
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="col-md-12">
            <div className="row">
              <div className="col-md-6">
                <div className="input-group mb-3">
                  <span className="input-group-text" id="basic-addon1">
                    <i class="fa-solid fa-earth-africa"></i>
                  </span>

                  <input
                    type="text"
                    {...register("country", {
                      required: "country is required",
                    })}
                    className="form-control"
                    placeholder="country"
                    aria-label="country"
                    aria-describedby="basic-addon1"
                  />
                </div>
                {errors.country && (
                  <div className=" text-danger py-2">
                    {errors.country.message}
                  </div>
                )}
              </div>
              <div className="col-md-6">
                <div className="input-group mb-3">
                  <span className="input-group-text" id="basic-addon1">
                    <i class="fa-solid fa-mobile"></i>
                  </span>

                  <input
                    type="text"
                    {...register("PhoneNumber", {
                      required: "PhoneNumber is required",
                    })}
                    className="form-control"
                    placeholder="PhoneNumber"
                    aria-label="PhoneNumber"
                    aria-describedby="basic-addon1"
                  />
                </div>
                {errors.PhoneNumber && (
                  <div className=" text-danger py-2">
                    {errors.PhoneNumber.message}
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="col-md-12">
            <div className="row">
              <div className="col-md-6">
                <div className="input-group mb-3">
                  <div className="input-group-prepend">
                    <span className="input-group-text" id="basic-addon1">
                      <i class="fa-solid fa-lock py-1"></i>
                    </span>
                  </div>
                  <input
                    type="text"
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
                </div>
                {errors.password && (
                  <div className=" text-danger py-2">
                    {errors.password.message}
                  </div>
                )}
              </div>
              <div className="col-md-6">
                <div className="input-group mb-3">
                  <div className="input-group-prepend">
                    <span className="input-group-text" id="basic-addon1">
                      <i class="fa-solid fa-lock py-1"></i>
                    </span>
                  </div>
                  <input
                    type="text"
                    {...register("confirmPassword", {
                      required: " confirmPassword  is required ",
                      minLength: {
                        value: 8,
                        message: "Password must be at least 8 characters",
                      },
                    })}
                    className="form-control"
                    placeholder="confirm-password"
                    aria-label="confirm-password"
                    aria-describedby="basic-addon1"
                  />
                </div>
                {errors.confirmPassword && (
                  <div className=" text-danger py-2">
                    {errors.confirmPassword.message}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        <button type="submit" className=" btn btn-success w-50  my-4  w-75 ">
          Register
        </button>
      </form>
    </>
  );
}
