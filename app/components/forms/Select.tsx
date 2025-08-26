import { useState, useEffect } from "react";

// Interfaz para la respuesta de la API de convenios
interface Agreement {
    iAgreement: number;
    vcAgreement: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    name: string;
    options?: { value: string | number; label: string }[];
    loading?: boolean;
    renderAllAgreements?: boolean;
}

export default function Select({
    label,
    name,
    options: propOptions,
    loading: propLoading,
    renderAllAgreements,
    ...rest
}: SelectProps) {
    const [internalOptions, setInternalOptions] = useState<{ value: string | number; label: string }[]>([]);
    const [internalLoading, setInternalLoading] = useState(false);

    useEffect(() => {
        if (!renderAllAgreements) {
            return;
        }

        const fetchAgreements = async () => {
            setInternalLoading(true);
            try {
                const response = await fetch('http://localhost:54888/Intranet/CardInfo/GetAgreements');
                if (!response.ok) {
                    throw new Error(`Error en la red: ${response.statusText}`);
                }
                const data: Agreement[] = await response.json();
                const formattedOptions = data.map(agreement => ({
                    value: agreement.iAgreement,
                    label: agreement.vcAgreement
                }));

                setInternalOptions([
                    { value: '', label: 'Seleccione un convenio' },
                    ...formattedOptions
                ]);

            } catch (error) {
                console.error("No se pudieron obtener los convenios:", error);
                setInternalOptions([{ value: '', label: 'Error al cargar convenios' }]);
            } finally {
                setInternalLoading(false);
            }
        };

        fetchAgreements();
    }, [renderAllAgreements]);

    const isLoading = renderAllAgreements ? internalLoading : propLoading;
    const displayOptions = renderAllAgreements ? internalOptions : propOptions;

    return (
        <div>
            <label htmlFor={name} className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                {label}
            </label>
            <select
                id={name}
                name={name}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                disabled={isLoading}
                {...rest}
            >
                {isLoading ? (
                    <option>Cargando...</option>
                ) : (
                    displayOptions?.map(option => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))
                )}
            </select>
        </div>
    );
}