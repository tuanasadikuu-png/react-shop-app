import React from 'react'

function Input({ id, type = "text", placeholder, value, onChange, label }) {
    return (
        <div className="flex flex-col gap-1">
            {label ? (
                <label htmlFor={id} className="text-sm font-medium text-slate-700">
                    {label}
                </label>
            ) : null}
            <input
                id={id}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="border border-slate-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>
    )
}

export default Input
