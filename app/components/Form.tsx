"use client";

import React, { useState } from "react";

type FormDataType = {
  airlineName: string;
  serialId: string;
  overallRating: string;
  reviewTitle: string;
  reviewDate: string;
  review: string;
  aircraft: string;
  travellerType: string;
  seatType: string;
  year: string;
  seatComfort: string;
  cabinStaffService: string;
  foodBeverage: string;
  valueForMoney: string;
  recommendation: string;
  verified: string;
};

export const Form: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const [formData, setFormData] = useState<FormDataType>({
    airlineName: "",
    serialId: "",
    overallRating: "",
    reviewTitle: "",
    reviewDate: "",
    review: "",
    aircraft: "",
    travellerType: "Solo",
    seatType: "",
    year: "",
    seatComfort: "",
    cabinStaffService: "",
    foodBeverage: "",
    valueForMoney: "",
    recommendation: "Yes",
    verified: "true", // changed to string for input compatibility
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Submitted data:", formData);
    
  };

  return (
    <div className="mb-8 border rounded-2xl shadow-sm overflow-hidden">
     
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="cursor-pointer bg-white px-6 py-4 flex justify-between items-center"
      >
        <h2 className="text-lg font-semibold text-gray-800">
          Help Improve the Model
        </h2>
        <span className="text-gray-500">{isOpen ? "▲" : "▼"}</span>
      </div>

      {/* Dropdown Form */}
      {isOpen && (
        <div className="p-6 bg-white">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-900/50"
          >
            <input
              type="text"
              name="airlineName"
              placeholder="Airline Name"
              value={formData.airlineName}
              onChange={handleChange}
              className="border p-2 rounded-lg"
              required
            />
            <input
              type="text"
              name="serialId"
              placeholder="Serial ID (Booking Proof)"
              value={formData.serialId}
              onChange={handleChange}
              className="border p-2 rounded-lg"
              required
            />
            <input
              type="number"
              name="overallRating"
              placeholder="Overall Rating"
              value={formData.overallRating}
              onChange={handleChange}
              className="border p-2 rounded-lg"
              min={1}
              max={5}
              required
            />
            <input
              type="text"
              name="reviewTitle"
              placeholder="Review Title"
              value={formData.reviewTitle}
              onChange={handleChange}
              className="border p-2 rounded-lg"
            />
            <input
              type="date"
              name="reviewDate"
              value={formData.reviewDate}
              onChange={handleChange}
              className="border p-2 rounded-lg"
            />
            <textarea
              name="review"
              placeholder="Your Review"
              value={formData.review}
              onChange={handleChange}
              className="border p-2 rounded-lg col-span-1 md:col-span-2"
              rows={3}
            />
            <input
              type="text"
              name="aircraft"
              placeholder="Aircraft"
              value={formData.aircraft}
              onChange={handleChange}
              className="border p-2 rounded-lg"
            />
            <select
              name="travellerType"
              value={formData.travellerType}
              onChange={handleChange}
              className="border p-2 rounded-lg"
            >
              <option value="Solo">Solo</option>
              <option value="Couple">Couple</option>
            </select>
            <input
              type="text"
              name="seatType"
              placeholder="Seat Type"
              value={formData.seatType}
              onChange={handleChange}
              className="border p-2 rounded-lg"
            />
            <input
              type="number"
              name="year"
              placeholder="Year"
              value={formData.year}
              onChange={handleChange}
              className="border p-2 rounded-lg"
            />
            <input
              type="number"
              name="seatComfort"
              placeholder="Seat Comfort (1-5)"
              value={formData.seatComfort}
              onChange={handleChange}
              className="border p-2 rounded-lg"
            />
            <input
              type="number"
              name="cabinStaffService"
              placeholder="Cabin Staff Service (1-5)"
              value={formData.cabinStaffService}
              onChange={handleChange}
              className="border p-2 rounded-lg"
            />
            <input
              type="number"
              name="foodBeverage"
              placeholder="Food & Beverage (1-5)"
              value={formData.foodBeverage}
              onChange={handleChange}
              className="border p-2 rounded-lg"
            />
            <input
              type="number"
              name="valueForMoney"
              placeholder="Value for Money (1-5)"
              value={formData.valueForMoney}
              onChange={handleChange}
              className="border p-2 rounded-lg"
            />
            <select
              name="recommendation"
              value={formData.recommendation}
              onChange={handleChange}
              className="border p-2 rounded-lg"
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
            <input
              type="text"
              name="verified"
              value={formData.verified}
              disabled
              className="border p-2 rounded-lg bg-gray-100 text-gray-600"
            />

            {/* Submit Button */}
            <div className="col-span-1 md:col-span-2 flex justify-end">
              <button
                type="submit"
                className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600"
              >
                Submit Review
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
