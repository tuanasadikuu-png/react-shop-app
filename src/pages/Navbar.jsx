import { Link, NavLink } from 'react-router-dom'
import React from 'react'
function Navbar() {
    const links = [
        { label: 'Home', to: '/' },
        { label: 'Login', to: '/login' },
        { label: 'Register', to: '/register' },
        { label: 'Products', to: '/products' },
        { label: 'Card', to: '/card' }
    ];
    return (
        <header className="border-b border-gray-300 py-4 px-6 bg-white shadow-md">
            <nav className="mx-auto max-w-4xl flex items-center justify-between gap-4 py-4 px-6 flex-col sm:flex-row
            smitems-center sm:justify-between">
                <Link to="/" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">My shop</Link>
                <ul className="flex gap-4 gap-x-6 gap-y-2 flex-col sm:flex-row sm:items-center font-medium">

                    {links.map((link) => (
                        <li key={link.to}>
                            <NavLink to={link.to} end>
                                {link.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    )
}

export default Navbar;