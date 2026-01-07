const COMPATIBILITY_DATA = [
    { role: "Frontend Developer", percentage: 92 },
    { role: "Full Stack Developer", percentage: 78 },
    { role: "UI/UX Designer", percentage: 65 },
    { role: "DevOps Engineer", percentage: 41 },
    { role: "Product Manager", percentage: 38 }
];

export default function JobCompatibilityChart() {
    return (
        <div className="bg-blue-50 rounded-lg p-4 h-64">
            <div className="space-y-4">
                {COMPATIBILITY_DATA.map((item) => (
                    <div key={item.role}>
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium">{item.role}</span>
                            <span className="text-sm font-medium text-primary">{item.percentage}%</span>
                        </div>
                        <div className="w-full bg-blue-200 rounded-full h-2">
                            <div
                                className="bg-primary h-2 rounded-full transition-all duration-300"
                                style={{ width: `${item.percentage}%` }}
                                role="progressbar"
                                aria-label={`${item.role} compatibility`}
                                aria-valuenow={item.percentage}
                                aria-valuemin="0"
                                aria-valuemax="100"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
