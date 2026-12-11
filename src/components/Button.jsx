import React from 'react'

function Button({ children, type = "button", onClick }) {
    return (
        <button type={type} onClick={onClick}
            className="w-full rounded-lg bg-slate-900 text-white px-4 py-2 text-sm font-semibold hover:bg-slate-800 ">
            {children}
        </button>
    );
}

export default Button;
