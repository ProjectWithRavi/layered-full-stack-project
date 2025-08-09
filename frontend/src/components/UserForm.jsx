import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function UserForm({ user = null, isUpdate = false }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: user ? user.name : '',
    email: user ? user.email : '',
  });
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isUpdate) {
        await axios.put(`${import.meta.env.VITE_API_URL}/users/${user.id}`, formData);
      } else {
        await axios.post(`${import.meta.env.VITE_API_URL}/users`, formData);
      }
      navigate('/users');
    } catch (err) {
      setError('Failed to save user',err);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">{isUpdate ? 'Update User' : 'Create User'}</h2>
      {error && <p className="text-red-500">{error}</p>}
      <div className="border p-4 rounded-lg">
        <div className="mb-4">
          <label className="block text-gray-700">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="border rounded-lg p-2 w-full"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="border rounded-lg p-2 w-full"
            required
          />
        </div>
        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          {isUpdate ? 'Update' : 'Create'}
        </button>
      </div>
    </div>
  );
}

export default UserForm;