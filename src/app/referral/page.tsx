import Link from "next/link";

const ReferralIndex: React.FC = () => {
  return (
    <div>
      <h1>Referral Program</h1>
      <nav>
        <ul>
          <li>
            <Link href="/referral/user">User Dashboard</Link>
          </li>
          <li>
            <Link href="/referral/admin">Admin Dashboard</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default ReferralIndex;
