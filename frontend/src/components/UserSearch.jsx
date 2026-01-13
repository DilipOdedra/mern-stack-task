import { useEffect, useState } from "react";

const UserSearch = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data.slice(0, 10)));
  }, []);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mt-10 bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-semibold text-slate-800 mb-4">
        User Search
      </h3>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-5 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      {/* User List */}
      <ul className="space-y-3">
        {filteredUsers.map((user) => (
          <li
            key={user.id}
            className="border rounded-lg p-4 hover:bg-slate-50 transition"
          >
            <p className="font-medium text-slate-800">{user.name}</p>
            <p className="text-sm text-slate-500">{user.email}</p>
          </li>
        ))}

        {filteredUsers.length === 0 && (
          <p className="text-slate-500 text-sm">No users found</p>
        )}
      </ul>
    </div>
  );
};

export default UserSearch;
