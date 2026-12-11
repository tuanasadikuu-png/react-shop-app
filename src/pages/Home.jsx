import React from 'react'
import { Link } from 'react-router-dom'
function Home() {
    return (
        <main className="mx-auto max-w-4xl p-4 flex flex-col items-center justify-center h-screen">
            <h1 className="text-4xl font-bold text-center">Welcome to the Home Page</h1>
            <p className="mt-4 text-lg text-center">This is the main landing page of our application.</p>
            <Link to="/products" className="mt-6 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition text-white">Go to Products</Link>
        </main>
    );
}

export default Home;
