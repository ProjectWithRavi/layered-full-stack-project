import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function UserList() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/users`);
        setUsers(response.data);
      } catch (err) {
        setError('Failed to fetch users',err);
      }
    };
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await axios.delete(`${import.meta.env.VITE_API_URL}/users/${id}`);
        setUsers(users.filter((user) => user.id !== id));
      } catch (err) {
        setError('Failed to delete user',err);
      }
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Users List</h2>
      {error && <p className="text-red-500">{error}</p>}
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul className="space-y-4">
          {users.map((user) => (
            <li key={user.id} className="border p-4 rounded-lg flex justify-between items-center">
              <div>
                <p className="font-semibold">{user.name}</p>
                <p>{user.email}</p>
              </div>
              <div className="space-x-2">
                <Link
                  to={`/users/${user.id}`}
                  className="text-blue-600 hover:underline"
                >
                  View
                </Link>
                <Link
                  to={`/update/${user.id}`}
                  className="text-green-600 hover:underline"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(user.id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default UserList;