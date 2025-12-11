import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar({ getCourses }) {
  const [courses, setCourses] = useState([]);
  const [isLogin, setisLogin] = useState(false);

  useEffect(() => {
    console.log(courses);
    getCourses(courses);
  }, [isLogin]);

  async function fetchCourses() {
    if (!isLogin) {
      try {
        const res = await fetch("http://localhost:8080/courses");
        const data = await res.json();
        setCourses(data.courses);
        setisLogin(!isLogin);
      } catch (error) {
        console.log(error.message);
      }
    } else {
      setCourses([]);
      setisLogin(!isLogin);
    }
  }

  return (
    <header className="fixed bg-gray-100 top-0 right-0 left-0 z-50 px-10">
      <nav className="min-h-[12vh] items-center flex justify-between">
        <NavLink className="text-5xl m-auto text-orange-500 font-bold" href="/">Course List</NavLink>
        <button className="px-5 py-2 bg-orange-500 rounded-xl text-white font-semibold text-xl" onClick={fetchCourses}>{isLogin ? "Logout" : "Login"}</button>
      </nav>
    </header>
  );
}

export default Navbar;
