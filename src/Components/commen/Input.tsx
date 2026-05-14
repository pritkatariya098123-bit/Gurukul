
interface InputProps {
    icon?: React.ReactNode
}

export default function Input({icon}: InputProps) {
    return (
        <div className="group relative">
            {icon && (
                <p className="absolute left-7 top-1/2 -translate-y-1/2 text-red-800/40 group-focus-within:text-red-800 transition-colors">{icon}</p>
            )}
            <input
                type="text"
                placeholder="Username"
                className="w-full h-20 pl-16 pr-4 text-2xl rounded-2xl font-bold text-gray-700  shadow-sm"
            />
        </div>
    )
}
