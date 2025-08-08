import React from "react";

const Extras = () => {
  return (
    <div>
      <div>
        <label htmlFor="firstName" className="text-xl font-bold text-amber-200">
          First Name
        </label>

        <input
          type="text"
          id="firstName"
          {...register("personalDetails.firstName")}
          placeholder="First Name"
          className="w-full bg-amber-50 py-3 px-5 pr-12 rounded-lg text-black mt-2"
        />
        {errors.personalDetails?.firstName && (
          <p className="text-red-500 text-sm mt-1">
            {errors.personalDetails?.firstName.message}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="lastName" className="text-xl font-bold text-amber-200">
          Last Name
        </label>

        <input
          type="text"
          id="lastName"
          {...register("personalDetails.lastName")}
          placeholder="Last Name"
          className="w-full bg-amber-50 py-3 px-5 pr-12 rounded-lg text-black mt-2"
        />
        {errors.personalDetails?.lastName && (
          <p className="text-red-500 text-sm mt-1">
            {errors.personalDetails?.lastName.message}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="bio" className="text-xl font-bold text-amber-200">
          Describe yourself
        </label>

        <textarea
          rows={5}
          id="bio"
          {...register("personalDetails.bio")}
          placeholder="Tell people about yourself"
          className="w-full bg-amber-50 py-3 px-5 pr-12 rounded-lg text-black mt-2"
        />
        {errors.personalDetails?.bio && (
          <p className="text-red-500 text-sm mt-1">
            {errors.personalDetails?.bio.message}
          </p>
        )}
      </div>
    </div>
  );
};

export default Extras;
