import React from "react";
import { useState } from "react";

function CourceCard({ cList, getCourses }) {
  const { id, image, title, description, price, ratings, isEnrolled } = cList;

  async function enrolling(id) {
    try {
      const res = await fetch(`http://localhost:8080/courses/${id}/enroll`, {
        method: "post",
      });
      const data = await res.json();
      console.log(data);
      getCourses(data.updatedCourse);
    } catch (error) {
      console.log(error);
      console.log(error.message);
    }
  }
  return (
    <div className="border-3 border-zinc-300 rounded-lg">
      <div>
        <img src={image} className="w-full h-48 object-cover" alt="" />
      </div>
      <div className="p-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">{title}</h2>
        <h3>💲{price}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-3">{description}</p>
        <h3>Rating: {ratings}</h3>
      </div>
      <div className="flex justify-center mb-5">
        <button
          className={`px-4 py-2 ${
            isEnrolled ? "bg-green-700" : "bg-orange-500"
          } rounded-xl text-white font-semibold text-xl hover:cursor-pointer`}
          onClick={() => enrolling(id)}
        >
          {isEnrolled ? "Enrolled" : "Enroll"}
        </button>
      </div>
    </div>
  );
}

export default CourceCard;
