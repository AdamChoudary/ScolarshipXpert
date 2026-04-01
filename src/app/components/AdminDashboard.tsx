import { useState, useEffect } from "react";
import { useClerk } from "@clerk/clerk-react";

type User = {
  id: number;
  name: string;
  email: string;
};

type Referral = {
  id: number;
  referred_name: string;
  referred_email: string;
  user: User;
};

const AdminDashboard: React.FC = () => {
  const { session } = useClerk();
  const [data, setData] = useState<{ users: User[]; referrals: Referral[] }>({
    users: [],
    referrals: [],
  });

  useEffect(() => {
    const fetchData = async () => {
      const token = await session?.getToken();
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/dashboards/admin/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const result = await response.json();
      setData(result);
    };
    fetchData();
  }, [session]);

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <h2>Users</h2>
      <ul>
        {data.users.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
      <h2>Referrals</h2>
      <ul>
        {data.referrals.map((referral) => (
          <li key={referral.id}>
            {referral.referred_name} - {referral.referred_email} (Referred by:{" "}
            {referral.user.name})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminDashboard;
