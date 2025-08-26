import { useState, useEffect } from "react";
import Button from "../components/forms/Button";
import Input from "../components/forms/Input";
import Select from "../components/forms/Select";

// --- Iconos (reemplazando Font Awesome) ---
const CreditCardIcon = () => <svg className="w-5 h-5 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 14"><path d="M18 0H2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2ZM2 12V4h16v8H2Z" /><path d="M4 8h2v2H4V8Z" /></svg>;
const IdBadgeIcon = () => <svg className="w-5 h-5 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20"><path d="M10 0a10 10 0 1 0 10 10A10.011 10.011 0 0 0 10 0Zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 13a8.949 8.949 0 0 1-4.951-1.488A3.5 3.5 0 0 1 9 12.5a3.5 3.5 0 0 1 5.951 2.012A8.949 8.949 0 0 1 10 18Z" /></svg>;
const BuildingIcon = () => <svg className="w-5 h-5 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20"><path d="M19.728 10.686c-2.38 2.256-6.153 3.381-9.727 3.381-3.575 0-7.347-1.125-9.728-3.381C.118 10.565 0 10.334 0 10.082V2h20v8.082c0 .252-.118.483-.272.604ZM2 4v5.333c2.035 1.898 5.383 2.917 7.727 2.917 2.345 0 5.693-1.019 7.728-2.917V4H2ZM18 16H2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1Z" /></svg>;
const SearchIcon = () => <svg className="w-4 h-4 mr-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" /></svg>;
const ExclamationIcon = () => <svg className="w-5 h-5 mr-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20"><path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" /></svg>;

interface Agreement {
    // Ajusta estas propiedades según la respuesta real de tu API.
    // Asumo que devuelve objetos con 'id' y 'name'.
    id: string;
    name: string;
}

export default function CardsPage() {
    const [formData, setFormData] = useState({
        convenio: '',
        nombre: '',
        apellidoPaterno: '',
        apellidoMaterno: '',
        tarjeta: '',
        numeroEmpleado: '',
        razonSocial: ''
    });
    const [error, setError] = useState('');
    const [convenios, setConvenios] = useState<{ value: string | number; label: string }[]>([]);
    const [loadingConvenios, setLoadingConvenios] = useState(true);

    useEffect(() => {
        const fetchAgreements = async () => {
            try {
                const response = await fetch('http://localhost:54888/Intranet/CardInfo/GetAgreements');
                console.log('Fetch response:', response);
                if (!response.ok) {
                    throw new Error(`Error en la red: ${response.statusText}`);
                }
                const data: Agreement[] = await response.json();
                console.log('Fetched agreements:', data);
                // Mapea los datos de la API al formato que espera el componente Select
                const formattedOptions = data.map(agreement => ({
                    value: agreement.id,
                    label: agreement.name
                }));

                setConvenios([
                    { value: '', label: 'Seleccione un convenio' },
                    ...formattedOptions
                ]);

            } catch (error) {
                console.error("No se pudieron obtener los convenios:", error);
                setConvenios([{ value: '', label: 'Error al cargar convenios' }]);
            } finally {
                setLoadingConvenios(false);
            }
        };
        fetchAgreements();
    }, []); // El array vacío asegura que esto se ejecute solo una vez al montar el componente

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Validación simple: comprueba si al menos un campo (además del convenio) está lleno.
        const { convenio, ...rest } = formData;
        const isFormEmpty = Object.values(rest).every(val => val === '');
        if (isFormEmpty) {
            setError('Es necesario mínimo un dato.');
        } else {
            setError('');
            // Aquí procesarías los datos del formulario (ej. enviarlos a una API)
            console.log('Buscando con datos:', formData);
            alert('Búsqueda iniciada. Revisa la consola para ver los datos.');
        }
    };

    return (
        <main className="p-6 bg-gray-50 dark:bg-gray-900 min-h-full">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
                <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Búsqueda de Tarjetas</h1>
                <form id="form_get_card_info" onSubmit={handleSubmit} noValidate>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                        <Select
                            label="Convenio:"
                            name="convenio"
                            value={formData.convenio}
                            onChange={handleChange}
                            options={convenios}
                            loading={loadingConvenios}
                        />
                        <div>
                            <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                Nombre del Empleado:
                            </label>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <Input label="" name="nombre" type="text" placeholder="Nombre" value={formData.nombre} onChange={handleChange} autoComplete="off" />
                                <Input label="" name="apellidoPaterno" type="text" placeholder="Apellido Paterno" value={formData.apellidoPaterno} onChange={handleChange} autoComplete="off" />
                                <Input label="" name="apellidoMaterno" type="text" placeholder="Apellido Materno" value={formData.apellidoMaterno} onChange={handleChange} autoComplete="off" />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                        <Input label="Tarjeta:" name="tarjeta" type="text" placeholder="Últimos 6 dígitos" maxLength={6} value={formData.tarjeta} onChange={handleChange} autoComplete="off" icon={<CreditCardIcon />} />
                        <Input label="Número de Empleado:" name="numeroEmpleado" type="text" value={formData.numeroEmpleado} onChange={handleChange} autoComplete="off" icon={<IdBadgeIcon />} />
                        <Input label="Razón Social:" name="razonSocial" type="text" maxLength={200} value={formData.razonSocial} onChange={handleChange} autoComplete="off" icon={<BuildingIcon />} />
                    </div>

                    <div className="mt-6">
                        <Button type="submit">
                            <SearchIcon />
                            Buscar
                        </Button>
                        {error && (
                            <div className="flex items-center p-4 mt-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">
                                <ExclamationIcon />
                                <span className="sr-only">Error</span>
                                <div>
                                    {error}
                                </div>
                            </div>
                        )}
                    </div>
                </form>
            </div>
        </main>
    );
}