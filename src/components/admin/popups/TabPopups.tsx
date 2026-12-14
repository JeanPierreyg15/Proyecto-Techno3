import { InicioMobileImageSelector } from "./components/InicioMobileImageSelector";
import PopupColorPicker from "./PopupColorPicker";

const desktopImages = [
    { number: 1, title: "Primera Imagen", description: "Sube una imagen promocional para tu popup." },
    { number: 2, title: "Segunda Imagen", description: "Segunda imagen para el popup (mitad derecha)." },
];

export default function TabPopups() {
    return (
        <div id="contentPopups" className="flex flex-col gap-4">
            {desktopImages.map(({ number, title, description }) => {
                const inputId = `popupImage${number}`;

                return (
                    <div key={number} className="bg-gray-50 dark:bg-gray-800/40 p-6 rounded-2xl border border-gray-100 dark:border-gray-700/50 shadow-sm">
                        <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-2">{title}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                            {description} Resolución recomendada: 448x550px. La imagen debe pesar 2MB
                            como máximo, recomendación formato webp.
                        </p>
                        <div className="flex items-center gap-3">
                            <input type="hidden" name={`delete_${inputId}`} id={`delete_${inputId}`} defaultValue="0" />
                            <input type="file" id={inputId} accept=".webp" className="hidden" />
                            <button
                                type="button"
                                onClick={() => document.getElementById(inputId)?.click()}
                                className="inline-flex items-center gap-2 px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-lg transition-all shadow-md active:scale-95"
                            >
                                Subir Imagen {number}
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                                </svg>
                            </button>
                            <button type="button" id={`clearImage${number}`} className="hidden text-red-500 hover:text-red-600 transition-colors p-2" title={`Borrar Imagen ${number}`}>
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                    </div>
                );
            })}

            <InicioMobileImageSelector />

            <div className="bg-gray-50 dark:bg-gray-800/40 p-6 rounded-2xl border border-gray-100 dark:border-gray-700/50 shadow-sm mt-4">
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-2">Mensaje del Botón</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                    Escribe el texto que aparecerá en el botón del popup. <strong>Máximo 33 caracteres.</strong>
                </p>
                <input type="text" id="btnText" placeholder="CONOCER MAS" maxLength={33} className="w-full bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-2.5 text-sm font-medium focus:ring-2 focus:ring-teal-500 dark:text-white transition-all shadow-inner" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <PopupColorPicker id="btnBgColor" label="Color del Botón" defaultValue="#14b8a6" description="fondo" />
                <PopupColorPicker id="btnTextColor" label="Color del Texto" defaultValue="#ffffff" description="texto" />
            </div>

            <h2 className="text-xl font-extrabold text-gray-800 dark:text-gray-100 mt-8 mb-4">Tiempo de Aparición</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-700/50 shadow-sm flex flex-col items-center sm:items-start">
                    <label htmlFor="popupInicioDelay" className="block text-sm font-bold text-gray-600 dark:text-gray-400 mb-2 w-full text-center sm:text-left">Pop-up de Inicio</label>
                    <div className="relative w-full max-w-[200px]">
                        <select id="popupInicioDelay" defaultValue="60" className="w-full bg-white dark:bg-gray-700 border-none rounded-lg p-2.5 pr-10 text-sm font-medium focus:ring-2 focus:ring-teal-500 transition-all cursor-pointer shadow-inner appearance-none">
                            {[30, 35, 40, 45, 50, 55].map((seconds) => (
                                <option key={seconds} value={seconds}>{seconds} segundos</option>
                            ))}
                            <option value="60">1 minuto</option>
                            {[2, 3, 4, 5].map((minutes) => (
                                <option key={minutes} value={minutes * 60}>{minutes} minutos</option>
                            ))}
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500 dark:text-gray-400">
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
