interface AdminCardProps {
  message: string;
}

function AdminCard({ message }: AdminCardProps) {
  return (
    <div className="rounded-lg border bg-white p-5 shadow">
      <h2 className="mb-2 text-xl font-semibold text-purple-600">
        Admin Content Card
      </h2>
      <p className="text-gray-700">{message}</p>
    </div>
  );
}

export default AdminCard;