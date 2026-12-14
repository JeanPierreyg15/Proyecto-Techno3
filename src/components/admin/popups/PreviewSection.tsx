import ScrollModal from "../../ui/ScrollModal";
import "./PreviewSection.css";

export default function PreviewSection() {
    return (
        <div>
            <div className="sticky top-8">
                <div className="flex items-center justify-between mb-6 border-b pb-2">
                    <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">Vista Previa</h2>
                    <div id="previewModesToggle" className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
                        <button type="button" id="btnDesktop" className="px-3 py-1.5 text-sm font-medium rounded-md bg-white dark:bg-gray-700 text-teal-600 dark:text-teal-400 shadow-sm transition-all hidden lg:flex items-center gap-2">
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            Escritorio
                        </button>
                        <button type="button" id="btnMobile" className="px-3 py-1.5 text-sm font-medium rounded-md text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-all flex items-center gap-2">
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                            </svg>
                            Móvil
                        </button>
                    </div>
                </div>

                <div id="previewStage" className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 flex justify-center items-center relative min-h-[550px] transition-all duration-300 overflow-hidden">
                    <div id="previewOverlay" className="hidden absolute inset-0 bg-black/40 dark:bg-black/60 z-0" />
                    <div id="previewScrollModalContainer" className="relative z-10 w-full min-h-[550px] flex justify-center items-center transition-all duration-300">
                        <ScrollModal isPreview />
                    </div>

                    <div id="previewWhatsapp" className="hidden absolute inset-0 flex justify-center items-center z-20 overflow-hidden">
                        <div className="bg-[#e5ddd5] dark:bg-[#0b141a] rounded-xl shadow-2xl w-[320px] h-[500px] flex flex-col overflow-hidden border border-gray-300 dark:border-gray-700 relative scale-90 sm:scale-100 transition-colors duration-300">
                            <div className="bg-[#075e54] dark:bg-[#202c33] p-3 flex items-center gap-3 text-white dark:text-[#e9edef] shadow-md shrink-0 relative z-10 transition-colors duration-300">
                                <svg className="h-5 w-5 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                                <div id="previewWhatsappProfileImg" className="w-10 h-10 bg-gray-200 dark:bg-[#6b7780] rounded-full flex items-center justify-center shrink-0 overflow-hidden border border-white/20 transition-colors duration-300">
                                    <svg className="h-6 w-6 text-gray-400 dark:text-[#cfd9df]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                                    </svg>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="font-bold text-sm leading-tight truncate">Jhon Doe</div>
                                    <div className="text-[10px] opacity-70 dark:opacity-100 dark:text-[#8696a0]">En línea</div>
                                </div>
                            </div>

                            <div className="flex-1 p-4 overflow-y-auto space-y-4 relative">
                                <div className="bg-white dark:bg-[#202c33] p-3 rounded-lg rounded-tl-none shadow-sm max-w-[85%] text-[13px] relative z-10 text-gray-800 dark:text-[#e9edef] transition-colors duration-300">
                                    Hola!, me gustaria saber mas informacion de....
                                    <div className="text-[10px] text-gray-400 dark:text-[#8696a0] mt-1 text-right transition-colors duration-300">10:45 AM</div>
                                </div>
                                <div className="self-end bg-[#dcf8c6] dark:bg-[#005c4b] p-2 pb-1 rounded-lg rounded-tr-none shadow-sm max-w-[85%] text-[13px] relative z-10 ml-auto mr-0 text-gray-800 dark:text-[#e9edef] transition-colors duration-300">
                                    <div id="previewWhatsappImageContainer" className="hidden mb-2 -mx-1 -mt-1 rounded-md overflow-hidden bg-white/20" />
                                    <div id="previewWhatsappText" className="w-full break-words text-[14.2px] leading-[1.45]">
                                        ¡Hola! Me gustaría obtener más información sobre la promoción.
                                    </div>
                                    <div className="flex items-center justify-end gap-1 mt-1 shrink-0">
                                        <div className="text-[10px] text-gray-500 dark:text-[#8696a0] transition-colors duration-300">10:46 AM</div>
                                        <svg className="h-3 w-3 text-blue-500 dark:text-[#53bdeb] transition-colors duration-300" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                                            <path d="M12.354 4.354a.5.5 0 0 0-.708-.708L5 10.293 1.854 7.146a.5.5 0 1 0-.708.708l3.5 3.5a.5.5 0 0 0 .708 0l7-7zm-4.208 7-.896-.897.707-.707.543.543 6.646-6.647a.5.5 0 0 1 .708.708l-7 7a.5.5 0 0 1-.708 0z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div id="previewCorreo" className="hidden absolute inset-0 bg-white dark:bg-gray-900 z-20 flex flex-col overflow-hidden">
                        <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100 dark:border-gray-800">
                            <div className="flex items-center gap-4">
                                <svg className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                                <h2 id="previewCorreoTitle" className="text-lg font-semibold text-gray-800 dark:text-gray-100 truncate max-w-md">Solicitud de información - Popup Web</h2>
                            </div>
                            <span className="text-[10px] sm:text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded border border-blue-100 dark:border-blue-800 font-medium">Recibidos</span>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg" />
                                    <div className="flex flex-col">
                                        <div className="flex items-center gap-1">
                                            <span className="font-bold text-sm text-gray-900 dark:text-gray-100">Cliente Interesado</span>
                                            <span className="text-xs text-gray-500">&lt;cliente@example.com&gt;</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-xs text-gray-400">
                                            para equipo@example.com
                                            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 text-gray-400">
                                    <span className="text-xs">hace 1 min</span>
                                    <div className="flex items-center gap-2">
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                            <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.175 0l-3.976 2.888c-.783.57-1.838-.197-1.539-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.382-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                        </svg>
                                        <svg className="h-4 w-4 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                                        </svg>
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div id="previewEmailAttachementContainer" className="hidden pb-4 text-center">
                                <div id="previewEmailImageThumb" className="w-full flex justify-center" />
                            </div>
                            <div id="previewCorreoWrapper" className="w-full flex justify-center">
                                <div id="previewCorreoBody" className="w-[600px] bg-white text-gray-800 dark:text-gray-200 text-sm leading-relaxed font-sans break-words" />
                            </div>
                            <div id="previewEmailBtnWrapper" className="pt-8 flex justify-center">
                                <a
                                    href="#"
                                    id="previewEmailBtn"
                                    style={{ backgroundColor: "#0b1c3c", color: "#ffffff" }}
                                    className="px-8 py-3 rounded-md font-medium text-[15px] hover:opacity-90 transition-opacity inline-block no-underline"
                                    onClick={(event) => event.preventDefault()}
                                >
                                    Ver Productos
                                </a>
                            </div>

                            <div className="flex items-center gap-3 pt-4">
                                <button type="button" disabled className="flex items-center gap-2 px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-full text-sm font-medium text-gray-600 dark:text-gray-400">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                                    </svg>
                                    Responder
                                </button>
                                <button type="button" disabled className="flex items-center gap-2 px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-full text-sm font-medium text-gray-600 dark:text-gray-400">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                    Reenviar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
