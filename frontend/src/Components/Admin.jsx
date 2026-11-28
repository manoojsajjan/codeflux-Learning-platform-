import React, { useContext, useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
  Legend
} from "recharts";

import "./Admin.css";
import UserContext from "./Context";
import {useNavigate} from 'react-router-dom'

function Admin() {
  const { users,handleLogout } = useContext(UserContext)
  const navigate=useNavigate()
  console.log(users)

  const languageCount = {
    Python: 0,
    Java: 0,
    C: 0,
    JavaScript: 0,
    Dart: 0,
    R: 0,
    DSA: 0
  };

  users.forEach(user => {
    if (user.pythonLearning > 0) languageCount.Python++;
    if (user.javaLearning > 0) languageCount.Java++;
    if (user.cLearning > 0) languageCount.C++;
    if (user.javaScriptLearning > 0) languageCount.JavaScript++;
    if (user.dartLearning > 0) languageCount.Dart++;
    if (user.rLearning > 0) languageCount.R++;
    if (user.dsaLearning > 0) languageCount.DSA++;
  });

  const languageData = Object.keys(languageCount).map(key => ({
    name: key,
    users: languageCount[key]
  }));

  const completionData = [
    { name: "Completed", value: 40 },
    { name: "In Progress", value: 35 },
    { name: "Not Started", value: 25 },
  ];

  const growthData = [
    { month: "Jan", users: 1 },
    { month: "Feb", users: 2 },
    { month: "Mar", users: 0 }
  ];

  const COLORS = ["#6366F1", "#22C55E", "#F59E0B"];
  const totalSolved = users.reduce((sum, u) => sum + u.totalSolved, 0);
  const activeToday = users.filter(u => u.problemsAttemptedToday > 0).length;

  const logout=()=>{
    handleLogout(navigate)
  }

  return (
    <div className="adminContainer">
       <nav>
           <button className="btn" onClick={()=>logout()}>Logout</button>
        </nav>
      <h1 className="adminTitle">Admin Dashboard</h1>

      {/* ===== Stats Cards ===== */}

      <div className="statsGrid">

        <div className="card purple">
          Total Users
          <span>{users.length}</span>
        </div>

        <div className="card green">
          Active Learners
          <span>{activeToday+1}</span>
        </div>

        <div className="card orange">
          Languages
          <span>{languageData.length}</span>
        </div>

        {/* <div className="card cyan">
          This Month
          <span>18</span>
        </div> */}

      </div>

      {/* ===== Charts ===== */}

      <div className="chartsGrid">

        {/* Bar Chart */}
        <div className="chartCard">
          <h3>Language Popularity</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={languageData}>
              <XAxis dataKey="name" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Legend />
              <Bar dataKey="users" fill="#6366F1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="chartCard">
          <h3>Completion Status</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={completionData}
                dataKey="value"
                outerRadius={90}
                label
              >
                {completionData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div className="chartCard">
          <h3>User Growth</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={growthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="month" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="users"
                stroke="#22C55E"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* ===== User Table ===== */}

      <div className="tableSection">

        <h3>Users Learning Details</h3>

        <table className="userTable">

          <thead>
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Learning</th>
              <th>Progress</th>
            </tr>
          </thead>

          <tbody>

            {users.map((user, index) => {
              const progress = Math.min((user.totalSolved / 50) * 100, 100);
              return (
                <tr key={index}>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>
                    {user.totalSolved === 0
                      ? "Not Started"
                      : user.totalSolved < 10
                        ? "Beginner"
                        : user.totalSolved < 30
                          ? "Intermediate"
                          : "Advanced"
                      }
                  </td>
                  <td>
                    <div className="progressBars">
                      <div
                        className="progressFills"
                        style={{ width: `${progress}%` }}
                      >
                        {progress.toFixed(0)}%
                      </div>
                    </div>
                  </td>
                </tr>
              )
            })}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Admin;
