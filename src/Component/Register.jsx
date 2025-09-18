import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { createAccount } from "../redux/authSlice";

const Register = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    phoneNumber: "",
    email: "",
    password: "",
    company: "",
    isAgency: "Yes", 
  });
  const navigate = useNavigate()

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const dispatch = useDispatch()

  const submitHandler = (e) => {
    e.preventDefault(); 
    dispatch(createAccount(formData))
    navigate("/profile")
  };

  return (
    <div className="flex justify-center items-center w-full">
      <div className="h-screen w-[25%] flex flex-col border p-4">
        <h1 className="font-bold text-2xl mt-5">
          Create your <br /> PopX Account
        </h1>
        <form  className="mt-5 flex flex-col">
          <label className="mt-5 text-purple-600">
            Full name <sup>*</sup>
          </label>
          <input
            type="text"
            placeholder="Enter your full name"
            className="w-[90%] rounded border p-2"
            value={formData.fullname}
            name="fullname"
            onChange={changeHandler}
          />

          <label className="mt-5 text-purple-600">
            Phone Number <sup>*</sup>
          </label>
          <input
            type="text"
            placeholder="Enter your number"
            name="phoneNumber"
            className="w-[90%] rounded border p-2"
            value={formData.phoneNumber}
            onChange={changeHandler}
          />

          <label className="mt-5 text-purple-600">
            Email Address <sup>*</sup>
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter your Email"
            className="w-[90%] rounded border p-2"
            value={formData.email}
            onChange={changeHandler}
          />

          <label className="mt-5 text-purple-600">
            Password <sup>*</sup>
          </label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            className="w-[90%] rounded border p-2"
            value={formData.password}
            onChange={changeHandler}
          />

          <label className="mt-5 text-purple-600">
            Company name
          </label>
          <input
            type="text"
            name="company"
            placeholder="Enter your company name"
            className="w-[90%] rounded border p-2"
            value={formData.company}
            onChange={changeHandler}
          />

          
          <label className="mt-5 text-purple-600">
            Are you an Agency? <sup>*</sup>
          </label>
          <div className="flex items-center space-x-4 mt-2">
            <label className="flex items-center space-x-1">
              <input
                type="radio"
                name="isAgency"
                value="Yes"
                checked={formData.isAgency === "Yes"}
                onChange={changeHandler}
              />
              <span>Yes</span>
            </label>
            <label className="flex items-center space-x-1">
              <input
                type="radio"
                name="isAgency"
                value="No"
                checked={formData.isAgency === "No"}
                onChange={changeHandler}
              />
              <span>No</span>
            </label>
          </div>

          <button
            type="submit"
            className="mt-6 cursor-pointer bg-purple-600 text-white py-2 rounded w-[90%] disabled:opacity-50"
            onClick={submitHandler}
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
