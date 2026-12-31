"use client";

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const Navbar = () => {
    const pathname = usePathname()

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Store', href: '/store' },
        { name: 'Contact Us', href: '/contact' },
    ];

    if (pathname === '/store' || pathname.startsWith('/store/')) {
        return null;
    }

    return (
      <header className="sticky top-0 z-50 py-3 px-3 bg-orange-950 text-white">
        <div className="mx-auto max-w-7xl flex  items-center justify-between  gap-48">
          <h4 className='text-3xl font-bold'>
            <Link href="/">AllMart</Link>
          </h4>

      
            <nav className="flex justify-between items-center gap-20 text-lg">
              {navLinks.map((nav) => (
                <Link className="hover:text-orange-300" key={nav.name} href={nav.href}>
                  {nav.name}
                </Link>

                
              ))}
            </nav>

        </div>
      </header>
    );
}


export default Navbar