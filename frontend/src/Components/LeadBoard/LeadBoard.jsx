import React, { useContext, useState } from "react";
import UserContext from "../Context";
import "./LeadBoard.css";

function Leaderboard() {

  const { users , loading} = useContext(UserContext);
  // const [users,setUsers]=useState([])

  return (
   <>
    {
    loading ? (
        <h1>Loading</h1>
    ):(
    <div className="leaderboardContainer">

      <h1>🏆 Global Rankings</h1>

      <table className="leaderboardTable">

        <thead>
          <tr>
            <th>Rank</th>
            <th>User</th>
            <th>Problems Solved</th>
            <th>Strike Rate</th>
          </tr>
        </thead>

        <tbody>

          {
          users.map((user, index) => {
           const Strike_Rate = (user.totalSolved / user.problemsAttemptedToday) * 100
            return (
            <tr key={user._id}>
              <td>#{index + 1}</td>
              <td className="userCell">
                <img src={user.userPhoto} alt="" />
                {user.username}
              </td>
              <td>{user.totalSolved}</td>
              <td>{user.strikeRate}%</td>
            </tr>
            )
          })}

        </tbody>

      </table>

    </div>
    )
    }
    </>

  )

}

export default Leaderboard