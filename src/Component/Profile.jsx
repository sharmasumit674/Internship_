import React from "react";
import { useSelector } from "react-redux";

const Profile = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="flex justify-center w-full">
      <div className="h-screen w-[30%] flex flex-col border p-4">
        <h1 className="font-bold text-xl mb-4 border-b pb-2">Account Settings</h1>

        {user ? (
          <div className="flex space-x-4 items-start">
            
            <img
              src="https://github.com/shadcn.png" 
              alt="profile"
              className="w-16 h-16 rounded-full"
            />

          
            <div>
              <h2 className="font-semibold text-lg">{user.fullname}</h2>
              <p className="text-gray-600">{user.email}</p>
              <p className="mt-2 text-sm text-gray-500">
                Lorem ipsum dolor sit amet consectetur <br /> adipisicing elit. Ut modi aut tempore cupiditate consequuntur <br />laudantium doloremque nesciunt veniam laboriosam similique.
              </p>
            </div>
          </div>
        ) : (
          <p className="text-red-500">No user data found. Please register first.</p>
        )}
      </div>
    </div>
  );
};

export default Profile;
