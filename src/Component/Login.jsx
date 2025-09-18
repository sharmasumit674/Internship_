import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    
  });

  const dispatch = useDispatch();

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const navigate = useNavigate()
  const submitHandler = (e) => {
    e.preventDefault(); 
    dispatch(login(formData))
    navigate("/profile")
  };

  return (
    <div className="flex justify-center items-center w-full">
      <div className="h-screen w-[25%] flex flex-col border p-4">
        <h1 className="font-bold text-2xl mt-5">
          Sign in to your PopX account
        </h1>
        <p className="opacity-25">Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>
        <form onSubmit={submitHandler} className="mt-5 flex flex-col">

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

          
         

          <button
            type="submit"
            className="mt-6 bg-purple-600 text-white py-2 rounded w-[90%] disabled:opacity-50"
          >Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
