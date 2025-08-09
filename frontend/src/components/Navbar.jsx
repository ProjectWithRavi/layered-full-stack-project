import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-blue-600 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-white text-2xl font-bold">CRUD App</h1>
        <div className="space-x-4">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? 'text-white font-bold' : 'text-white hover:text-gray-200'
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/users"
            className={({ isActive }) =>
              isActive ? 'text-white font-bold' : 'text-white hover:text-gray-200'
            }
          >
            Users
          </NavLink>
          <NavLink
            to="/create"
            className={({ isActive }) =>
              isActive ? 'text-white font-bold' : 'text-white hover:text-gray-200'
            }
          >
            Create User
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;