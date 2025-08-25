import React from 'react';

interface SelectOption {
    value: string | number;
    label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    options: SelectOption[];
    loading?: boolean;
}

const SpinnerIcon = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-900 dark:text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
    ({ label, name, id, options, loading = false, ...props }, ref) => {
        const selectId = id || name;
        return (
            <div>
                <label htmlFor={selectId} className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    {label}
                </label>
                {loading ? (
                    <div className="flex items-center p-2.5 text-gray-500 dark:text-gray-400">
                        <SpinnerIcon />
                        <span>Cargando...</span>
                    </div>
                ) : (
                    <select
                        id={selectId}
                        name={name}
                        ref={ref}
                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        {...props}
                    >
                        {options.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                )}
            </div>
        );
    }
);

Select.displayName = "Select";

export default Select;