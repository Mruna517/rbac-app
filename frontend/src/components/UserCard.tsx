interface UserCardProps {
  message: string;
}

function UserCard({ message }: UserCardProps) {
  return (
    <div className="rounded-lg border bg-white p-5 shadow">
      <h2 className="mb-2 text-xl font-semibold text-blue-600">
        User Content Card
      </h2>
      <p className="text-gray-700">{message}</p>
    </div>
  );
}

export default UserCard;