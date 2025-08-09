import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import UserForm from '../components/UserForm';

function UpdateUser() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/users/${id}`);
        setUser(response.data);
      } catch (err) {
        setError('User not found',err);
      }
    };
    fetchUser();
  }, [id]);

  if (error) return <p className="text-red-500">{error}</p>;
  if (!user) return <p>Loading...</p>;

  return <UserForm user={user} isUpdate={true} />;
}

export default UpdateUser;