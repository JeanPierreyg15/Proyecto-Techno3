import TimePicker from "./TimePicker";
import WhatsappEditor from "./WhatsappEditor";

const messages = [
    {
        sequence: 1,
        title: "Primer Mensaje",
        description: "Mensaje que se enviará al instante tras la suscripción.",
        label: "Tiempo de aparición",
        delay: 0,
    },
    {
        sequence: 2,
        title: "Segundo Mensaje",
        description: "Mensaje secuencial después del primero.",
        label: "Tiempo de espera adicional",
        delay: 15,
    },
    {
        sequence: 3,
        title: "Tercer Mensaje",
        description: "Último mensaje de la secuencia.",
        label: "Tiempo de espera",
        delay: 60,
    },
];

export default function TabWhatsapp() {
    return (
        <form onSubmit={(event) => event.preventDefault()}>
            <div id="contentWhatsapp" className="hidden space-y-8">
                <div className="flex flex-col gap-3 p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                            <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                                <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232" />
                            </svg>
                        </div>
                        <h3 className="font-bold text-gray-900 dark:text-gray-100">Configuración:</h3>
                    </div>

                    <select id="whatsappMessageSelector" className="w-full bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-200 shadow-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all cursor-pointer">
                        <option value="1">🟢 WhatsApp Mensaje 1</option>
                        <option value="2">🟡 WhatsApp Mensaje 2</option>
                        <option value="3">🟠 WhatsApp Mensaje 3</option>
                    </select>
                </div>

                {messages.map(({ sequence, title, description, label, delay }) => {
                    const suffix = sequence === 1 ? "" : sequence;
                    const imageId = `whatsappImage${suffix}`;
                    const timeId = `whatsappTime${sequence}`;
                    const timePicker = <TimePicker id={timeId} name={timeId} label={label} defaultValue={delay} />;

                    return (
                        <div key={sequence} id={`waBlock${sequence}`} className={`wa-message-block space-y-6${sequence === 1 ? "" : " hidden"}`}>
                            <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm space-y-6">
                                <div className="flex items-center gap-3 border-b border-gray-50 dark:border-gray-700/50 pb-4">
                                    <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                                        <span className="font-bold">{sequence}</span>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 dark:text-gray-100 text-lg">{title}</h3>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-6">
                                        <div className="space-y-3">
                                            <label htmlFor={imageId} className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Imagen del Mensaje {sequence}</label>
                                            <div className="bg-blue-50/50 dark:bg-blue-900/20 border border-blue-100/50 dark:border-blue-800/30 p-3 rounded-xl mb-2">
                                                <p className="text-[11px] text-blue-700 dark:text-blue-300 leading-relaxed">
                                                    <span className="font-bold">Recomendación para la imagen:</span> Usa formato{" "}
                                                    <span className="bg-blue-100 dark:bg-blue-800 px-1 rounded text-blue-800 dark:text-blue-200">webp, png o jpg</span>
                                                    {" "}y un tamaño sugerido de{" "}
                                                    <span className="bg-blue-100 dark:bg-blue-800 px-1 rounded text-blue-800 dark:text-blue-200">600x400px</span>
                                                    {" "}o similar para un mejor diseño.
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <input type="hidden" name={`delete_${imageId}`} id={`delete_${imageId}`} defaultValue="0" />
                                                <input type="file" id={imageId} accept="image/*" className="hidden" />
                                                <button
                                                    type="button"
                                                    onClick={() => document.getElementById(imageId)?.click()}
                                                    className="inline-flex items-center px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg transition-all shadow-md active:scale-95"
                                                >
                                                    Subir Imagen
                                                </button>
                                                <button type="button" id={`clearWhatsappImage${suffix}`} className="hidden p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" aria-label={`Borrar imagen ${sequence}`}>
                                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Mensaje de WhatsApp</label>
                                            <WhatsappEditor
                                                inputId={`whatsappMessage${suffix}`}
                                                updateEventName={`update-whatsapp-editor-${sequence}`}
                                                previewEventName={sequence === 1 ? "update-whatsapp-preview" : `update-whatsapp-preview-${sequence}`}
                                            />
                                        </div>

                                        {sequence === 3 ? (
                                            <div className="space-y-3 pt-4 border-t border-gray-100 dark:border-gray-700/50">
                                                {timePicker}
                                                <p className="text-[10px] text-gray-500 italic">Tiempo después de haber enviado el segundo mensaje.</p>
                                            </div>
                                        ) : timePicker}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </form>
    );
}
