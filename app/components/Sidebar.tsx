import { NavLink } from 'react-router-dom';

const ReportIcon = () => (
    <svg aria-hidden="true" className="w-6 h-6 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z"></path><path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z"></path></svg>
);

const CardIcon = () => (
    <svg aria-hidden="true" className="flex-shrink-0 w-6 h-6 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M4 4a2 2 0 00-2 2v4h16V6a2 2 0 00-2-2H4z"></path><path fillRule="evenodd" d="M18 12H2v2a2 2 0 002 2h12a2 2 0 002-2v-2z" clipRule="evenodd"></path></svg>
);

const Sidebar = () => {
    const baseLinkClasses = "flex items-center p-2 text-base font-normal text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group";
    const activeLinkClasses = "bg-gray-200 dark:bg-gray-700";

    return (
        <aside className="w-64" aria-label="Sidebar">
            <div className="overflow-y-auto h-full py-4 px-3 bg-gray-50 dark:bg-gray-800 border-r dark:border-gray-700">
                <a href="/" className="flex items-center pl-2.5 mb-5">
                    <span className="self-center text-xl font-semibold whitespace-nowrap dark:text-white">Mi Proyecto</span>
                </a>
                <ul className="space-y-2">
                    <li>
                        <NavLink
                            to="/reports"
                            className={({ isActive }) =>
                                `${baseLinkClasses} ${isActive ? activeLinkClasses : ''}`
                            }
                        >
                            <ReportIcon />
                            <span className="ml-3">Reportes</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/cards"
                            className={({ isActive }) =>
                                `${baseLinkClasses} ${isActive ? activeLinkClasses : ''}`
                            }
                        >
                            <CardIcon />
                            <span className="ml-3">Tarjetas</span>
                        </NavLink>
                    </li>
                </ul>
            </div>
        </aside>
    );
}

export default Sidebar