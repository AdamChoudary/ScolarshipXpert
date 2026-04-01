// components/NavLink.tsx

import React from 'react';
import Link from 'next/link';

interface NavLinkProps {
  children?: any,
  href?: string;
  onClick?: () => void;
}

const NavLink: React.FC<NavLinkProps> = ({ children, href, onClick }) => {
  return (
    <Link href={href || '#'}>
      <a className="text-yellow-500 hover:text-black hover:bg-white px-4 py-2 rounded-md block" onClick={onClick}>
        {children}
      </a>
    </Link>
  );
};

export default NavLink;
