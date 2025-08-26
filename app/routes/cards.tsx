import { useState, useEffect } from "react";
import Button from "../components/forms/Button";
import Input from "../components/forms/Input";
import Select from "../components/forms/Select";
import {
    BuildingIcon,
    CreditCardIcon,
    ExclamationIcon,
    IdBadgeIcon,
    SearchIcon
} from "../components/icons";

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
                            renderAllAgreements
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