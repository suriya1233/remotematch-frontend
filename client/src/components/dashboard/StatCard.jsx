import { ArrowUp, ArrowDown } from 'lucide-react';

export default function StatCard({
    title,
    value,
    suffix = '',
    change,
    changeText,
    isPositive = true,
    icon,
    bgColor = 'bg-blue-100',
    showProgressBar = false
}) {
    return (
        <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-neutral text-sm font-medium">{title}</p>
                    <p className="text-dark text-2xl font-bold mt-1">
                        {value}{suffix}
                    </p>
                </div>
                {icon && (
                    <div className={`${bgColor} p-3 rounded-lg`}>
                        {icon}
                    </div>
                )}
            </div>
            <div className="mt-4">
                {showProgressBar ? (
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                            className="bg-warning h-2.5 rounded-full transition-all duration-300"
                            style={{ width: `${Math.min(value, 100)}%` }}
                            role="progressbar"
                            aria-valuenow={value}
                            aria-valuemin="0"
                            aria-valuemax="100"
                        />
                    </div>
                ) : change ? (
                    <div className="flex items-center">
                        {isPositive ? (
                            <ArrowUp className="h-3 w-3 text-success mr-1" />
                        ) : (
                            <ArrowDown className="h-3 w-3 text-error mr-1" />
                        )}
                        <span className={`text-xs font-medium ${isPositive ? 'text-success' : 'text-error'}`}>
                            {change}
                        </span>
                        <span className="text-xs text-neutral ml-1">{changeText}</span>
                    </div>
                ) : null}
            </div>
        </div>
    );
}
