import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    icon?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ label, name, id, icon, ...props }, ref) => {
        const inputId = id || name;
        return (
            <div className="w-full">
                {label && (
                    <label htmlFor={inputId} className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                        {label}
                    </label>
                )}
                <div className="relative">
                    <input
                        id={inputId}
                        name={name}
                        ref={ref}
                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg
                         focus:ring-blue-500 focus:border-2 focus:border-blue-500 focus:outline-none
                         block w-full p-2.5 dark:bg-gray-700 
                         dark:border-gray-600 dark:placeholder-gray-400 
                         dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        {...props}
                    />
                    {icon && (
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                            {icon}
                        </div>
                    )}
                </div>
            </div>
        );
    }
);

Input.displayName = "Input";

export default Input;