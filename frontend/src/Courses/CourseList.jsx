import React from "react";
import Navbar from "../Navbar/Navbar";
import { useState } from "react";
import CourceCard from "./CourceCard";

function CourseList() {
  const [cList, setCList] = useState([]);

  function getCourses(data) {
    setCList(data);
  }
  return (
    <>
      <Navbar getCourses={getCourses} />

      {/* course list section */}
      <section className="mt-30 ">
        <div className="max-w-1400 m-auto px-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {cList.map((c) => (
            <CourceCard key={c.id} cList={c} getCourses={getCourses} />
          ))}
        </div>
      </section>
    </>
  );
}

export default CourseList;
