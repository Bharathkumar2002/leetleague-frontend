"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [leetcode, setLeetcode] = useState("");

  const API_URL = "https://leetleague-backend.onrender.com";

  const fetchUsers = async () => {
    const res = await fetch(`${API_URL}/users`);
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
    const interval = setInterval(fetchUsers, 10000);
    return () => clearInterval(interval);
  }, []);

  const addUser = async () => {
    await fetch(`${API_URL}/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, leetcode_username: leetcode }),
    });
    setName("");
    setLeetcode("");
    fetchUsers();
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-6">🚀 LeetLeague Leaderboard</h1>

      <div className="mb-6">
        <input
          className="p-2 mr-2 text-black"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="p-2 mr-2 text-black"
          placeholder="LeetCode Username"
          value={leetcode}
          onChange={(e) => setLeetcode(e.target.value)}
        />
        <button
          className="bg-blue-500 px-4 py-2 rounded"
          onClick={addUser}
        >
          Add
        </button>
      </div>

      {users.map((u, index) => (
        <div key={u.id} className="bg-gray-800 p-3 mb-3 rounded">
          #{index + 1} {u.name} - {u.total_solved} solved
        </div>
      ))}
    </div>
  );
}