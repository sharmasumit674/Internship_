import React from "react";
import { Link } from "react-router-dom";

const Welcome = () => {
  return (
    <div className="flex justify-center items-center bg-gray-200">
      <div className="border h-screen w-[25%] flex justify-center items-center flex-col">
        <div className="w-full mt-120">
          <h1 className="text-2xl font-bold w-full text-left ml-2">
            Welcome to PopX
          </h1>
          <p className="w-full text-left ml-2 italic opacity-50">
            Lorem ipsum dolor, sit amet cupiditate <br /> nulla dolorem. Maxime?
          </p>

          <div className="mt-5 w-full flex flex-col justify-center items-center">
            <Link to="/create" className="w-full flex flex-col justify-center items-center">
            <button className="cursor-pointer w-[95%] h-10 bg-purple-600 rounded text-white font-medium">
              Create Account
            </button>
            </Link>

             <Link to="/login" className="mt-5 w-full flex flex-col justify-center items-center">
            <button className="cursor-pointer w-[95%] h-10 bg-purple-600 rounded text-white font-medium">
             Already Registered? <span>Login</span>
            </button>
            </Link>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
