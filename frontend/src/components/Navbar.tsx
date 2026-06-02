import { useNavigate } from "react-router-dom";
import { getRole, logout } from "../store/auth";

function Navbar() {
  const navigate = useNavigate();
  const role = getRole();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex items-center justify-between bg-gray-900 px-6 py-4 text-white">
      <h1 className="text-xl font-bold">RBAC App</h1>

      <div className="flex items-center gap-4">
        <span className="text-sm">Role: {role}</span>

        <button
          onClick={handleLogout}
          className="rounded bg-red-500 px-4 py-2 text-sm hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;