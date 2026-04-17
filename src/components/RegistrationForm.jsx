import React, { useState } from "react";
import Preview from "./Preview";

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    gender: "",
    terms: false,
  });

  const [errors, setErrors] = useState({});

  // 🔍 Validation Function
  const validate = (name, value) => {
    let error = "";

    if (name === "fullName") {
      if (!value) error = "Full name is required";
      else if (value.length < 3) error = "Minimum 3 characters required";
    }

    if (name === "email") {
      if (!value) error = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(value))
        error = "Enter a valid email";
    }

    if (name === "password") {
      if (!value) error = "Password is required";
      else if (value.length < 6)
        error = "Password must be at least 6 characters";
    }

    if (name === "confirmPassword") {
      if (!value) error = "Confirm your password";
      else if (value !== formData.password)
        error = "Passwords do not match";
    }

    if (name === "terms") {
      if (!value) error = "You must accept terms";
    }

    return error;
  };

  // 🔄 Handle Change + Real-time Validation
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    const newValue = type === "checkbox" ? checked : value;

    setFormData({
      ...formData,
      [name]: newValue,
    });

    // Validate field instantly
    const errorMsg = validate(name, newValue);

    setErrors({
      ...errors,
      [name]: errorMsg,
    });
  };

  // 🚀 Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    Object.keys(formData).forEach((key) => {
      newErrors[key] = validate(key, formData[key]);
    });

    setErrors(newErrors);

    // Check if any error exists
    const hasError = Object.values(newErrors).some(
      (err) => err !== ""
    );

    if (hasError) return;

    alert("Registration Successful");
    console.log(formData);
  };

  // ❌ Disable Button
  const isDisabled =
    Object.values(errors).some((err) => err) ||
    !formData.fullName ||
    !formData.email ||
    !formData.password ||
    !formData.confirmPassword ||
    !formData.gender ||
    !formData.terms;

  return (
    <div className="flex flex-col md:flex-row gap-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow w-full max-w-md space-y-3"
      >
        <h2 className="text-xl font-bold text-center">Register</h2>

        {/* Full Name */}
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          className={`w-full border p-2 rounded ${
            errors.fullName ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.fullName && (
          <p className="text-red-500 text-sm">{errors.fullName}</p>
        )}

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full border p-2 rounded ${
            errors.email ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email}</p>
        )}

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className={`w-full border p-2 rounded ${
            errors.password ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password}</p>
        )}

        {/* Confirm Password */}
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          className={`w-full border p-2 rounded ${
            errors.confirmPassword
              ? "border-red-500"
              : "border-gray-300"
          }`}
        />
        {errors.confirmPassword && (
          <p className="text-red-500 text-sm">
            {errors.confirmPassword}
          </p>
        )}

        {/* Gender */}
        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        {/* Checkbox */}
        <label className="flex gap-2 items-center">
          <input
            type="checkbox"
            name="terms"
            checked={formData.terms}
            onChange={handleChange}
          />
          Accept Terms
        </label>
        {errors.terms && (
          <p className="text-red-500 text-sm">{errors.terms}</p>
        )}

        {/* Button */}
        <button
          disabled={isDisabled}
          className={`w-full py-2 rounded text-white ${
            isDisabled
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600"
          }`}
        >
          Register
        </button>
      </form>

      <Preview data={formData} />
    </div>
  );
};

export default RegistrationForm;