import { useEffect, useState } from "react";
import axios from "axios";
import BASE_URL from "../api";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;

    const fetchData = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/dashboard`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setData(res.data.student);
      } catch (err) {
        console.error(err);
        alert(err.response?.data?.message || "Error loading dashboard");
      }
    };

    fetchData();
  }, [token]); // ✅ FIX

  return (
    <div className="container">
      <h2>Dashboard</h2>

      {data ? (
        <>
          <p>Name: {data.name}</p>
          <p>Email: {data.email}</p>
          <p>Course: {data.course}</p>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default Dashboard;