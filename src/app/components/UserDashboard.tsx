import { useState, useEffect } from "react";
import { useClerk } from "@clerk/clerk-react";

type Referral = {
  id: number;
  referred_name: string;
  referred_email: string;
};

const UserDashboard: React.FC = () => {
  const { session } = useClerk();
  const [referrals, setReferrals] = useState<Referral[]>([]);

  useEffect(() => {
    const fetchReferrals = async () => {
      const token = await session?.getToken();
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/dashboards/user/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const result = await response.json();
      setReferrals(result.referrals);
    };
    fetchReferrals();
  }, [session]);

  return (
    <div>
      <h1>Your Referrals</h1>
      <ul>
        {referrals.map((referral) => (
          <li key={referral.id}>
            {referral.referred_name} - {referral.referred_email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserDashboard;
