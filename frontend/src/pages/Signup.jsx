import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { API_URL } from "../config";

const SignupRenters = () => {
  const [userType, setUserType] = useState("renter");
  const [districtData, setDistrictData] = useState([]);
  const [availableDistricts, setAvailableDistricts] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetch("/utils/districtData.json")
      .then((res) => res.json())
      .then((data) => setDistrictData(data.states))
      .catch((err) => console.error(err));
  }, []);

  const [formData, setFormData] = useState({
    userType: "renter",
    name: "",
    email: "",
    phoneNumber: "",
    dateOfBirth: "",
    houseName: "",
    homeAddress: {
      street: "",
      state: "",
      city: "",
      zipCode: "",
    },
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "homeAddress.state") {
      const stateData = districtData.find(
        (state) => state.state === value
      );
      setAvailableDistricts(stateData ? stateData.districts : []);

      setFormData((prev) => ({
        ...prev,
        homeAddress: {
          ...prev.homeAddress,
          state: value,
          city: "",
        },
      }));
      return;
    }

    if (name.startsWith("homeAddress.")) {
      const field = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        homeAddress: {
          ...prev.homeAddress,
          [field]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await axios.post(
        `${API_URL}/users/register`,
        formData,
        { withCredentials: true }
      );

      if (response.data.success) {
        toast.success(response.data.message || "Registration successful");
        navigate("/login");
      } else {
        toast.error(response.data.message || "Registration failed");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "An error occurred while registering"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center py-8">
      <div className="w-full max-w-lg bg-white py-8 px-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-center mb-6">Sign Up</h1>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* USER TYPE */}
          <div className="flex gap-4">
            {["renter", "landowner"].map((type) => (
              <label key={type} className="flex items-center gap-2">
                <input
                  type="radio"
                  value={type}
                  checked={userType === type}
                  onChange={(e) => {
                    setUserType(type);
                    setFormData((p) => ({ ...p, userType: type }));
                  }}
                />
                {type}
              </label>
            ))}
          </div>

          {/* NAME */}
          <input
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 border rounded"
          />

          {/* HOUSE NAME */}
          {userType === "landowner" && (
            <input
              name="houseName"
              placeholder="House Name"
              value={formData.houseName}
              onChange={handleChange}
              className="w-full p-3 border rounded"
            />
          )}

          {/* EMAIL */}
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 border rounded"
          />

          {/* PHONE */}
          <input
            name="phoneNumber"
            placeholder="Phone Number"
            value={formData.phoneNumber}
            onChange={handleChange}
            className="w-full p-3 border rounded"
          />

          {/* DOB */}
          <input
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleChange}
            className="w-full p-3 border rounded"
          />

          {/* ADDRESS */}
          <input
            name="homeAddress.street"
            placeholder="Street"
            value={formData.homeAddress.street}
            onChange={handleChange}
            className="w-full p-3 border rounded"
          />

          <select
            name="homeAddress.state"
            value={formData.homeAddress.state}
            onChange={handleChange}
            className="w-full p-3 border rounded"
          >
            <option value="">Select State</option>
            {districtData.map((s) => (
              <option key={s.state} value={s.state}>
                {s.state}
              </option>
            ))}
          </select>

          <select
            name="homeAddress.city"
            value={formData.homeAddress.city}
            onChange={handleChange}
            className="w-full p-3 border rounded"
            disabled={!formData.homeAddress.state}
          >
            <option value="">Select District</option>
            {availableDistricts.map((d, i) => (
              <option key={i}>{d}</option>
            ))}
          </select>

          <input
            name="homeAddress.zipCode"
            placeholder="Zip Code"
            value={formData.homeAddress.zipCode}
            onChange={handleChange}
            className="w-full p-3 border rounded"
          />

          {/* PASSWORD */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-3 border rounded"
          />

          <button
            disabled={isSubmitting}
            className="w-full bg-gray-800 text-white py-3 rounded"
          >
            {isSubmitting ? "Submitting..." : "Sign Up"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignupRenters;
