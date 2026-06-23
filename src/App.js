import './App.css';
import { useState, useEffect } from 'react';


function SearchFilter() {
  const [search, setSearch] = useState("");


  const users = [
    "Rishabh",
    "Aman",
    "Rahul",
    "Priya",
    "Ankit",
    "Neha"
  ];

  const filteredUsers = users.filter((user) =>
    user.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Search Users</h2>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredUsers.map((user, index) => (
          <li key={index}>{user}</li>
        ))}
      </ul>
    </div>
  );
}

export default SearchFilter;