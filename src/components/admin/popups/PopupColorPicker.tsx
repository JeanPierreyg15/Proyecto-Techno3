interface Props {
    id: string;
    label: string;
    defaultValue: string;
    description: string;
}

export default function PopupColorPicker({ id, label, defaultValue, description }: Props) {
    return (
        <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-700/50 shadow-sm flex flex-col items-center sm:items-start">
            <label htmlFor={id} className="block text-sm font-bold text-gray-600 dark:text-gray-400 mb-3 w-full text-center sm:text-left">
                {label}
            </label>
            <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white dark:border-gray-600 shadow-md cursor-pointer hover:scale-105 transition-transform">
                    <input type="color" id={id} defaultValue={defaultValue} className="absolute -top-2 -left-2 w-16 h-16 cursor-pointer" />
                </div>
                <div className="flex flex-col">
                    <span className="text-xs font-bold text-gray-500 dark:text-gray-400">Seleccionar</span>
                    <span className="text-xs text-gray-400">{description}</span>
                </div>
            </div>
        </div>
    );
}
