import { useQuery } from "@tanstack/react-query";
import Navbar from "../components/Navbar";
import UserCard from "../components/UserCard";
import AdminCard from "../components/AdminCard";
import {
  getAdminContent,
  getPublicContent,
  getUserContent,
} from "../api/contentApi";
import { getRole } from "../store/auth";

function DashboardPage() {
  const role = getRole();

  const publicQuery = useQuery({
    queryKey: ["public-content"],
    queryFn: getPublicContent,
  });

  const userQuery = useQuery({
    queryKey: ["user-content"],
    queryFn: getUserContent,
    enabled: role === "USER" || role === "ADMIN",
  });

  const adminQuery = useQuery({
    queryKey: ["admin-content"],
    queryFn: getAdminContent,
    enabled: role === "ADMIN",
  });

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <main className="mx-auto max-w-4xl space-y-6 p-6">
        <div className="rounded-lg border bg-white p-5 shadow">
          <h2 className="mb-2 text-xl font-semibold text-gray-800">
            Public Content
          </h2>

          <p className="text-gray-700">
            {publicQuery.isLoading
              ? "Loading..."
              : publicQuery.data?.message}
          </p>
        </div>

        {(role === "USER" || role === "ADMIN") && (
          <>
            {userQuery.isLoading ? (
              <p>Loading user content...</p>
            ) : (
              <UserCard
                message={
                  userQuery.data?.message || "No user content found"
                }
              />
            )}
          </>
        )}

        {role === "ADMIN" && (
          <>
            {adminQuery.isLoading ? (
              <p>Loading admin content...</p>
            ) : (
              <AdminCard
                message={
                  adminQuery.data?.message || "No admin content found"
                }
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default DashboardPage;