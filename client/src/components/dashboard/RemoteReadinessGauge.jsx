import { Link } from 'wouter';
import { useMemo } from 'react';

export default function RemoteReadinessGauge({ readiness = 0 }) {
    // Calculate angle for the gauge (0-100% maps to 0-180 degrees)
    const rotationDegree = useMemo(() => (readiness / 100) * 180, [readiness]);

    const readinessLevel = useMemo(() => {
        if (readiness >= 80) return 'Excellent';
        if (readiness >= 60) return 'Good';
        if (readiness >= 40) return 'Fair';
        return 'Needs Improvement';
    }, [readiness]);

    return (
        <div className="bg-blue-50 rounded-lg p-4 h-64 flex flex-col justify-center">
            <div className="relative w-48 h-48 mx-auto">
                {/* Gauge Background */}
                <div className="absolute inset-0 rounded-full border-8 border-gray-200" />

                {/* Gauge level (filled semicircle) */}
                <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0, 0 0)" }}
                >
                    <div
                        className="absolute inset-0 rounded-full border-8 border-primary transform origin-bottom transition-transform duration-500"
                        style={{ transform: `rotate(${rotationDegree}deg)` }}
                    />
                </div>

                {/* Gauge Center */}
                <div className="absolute inset-8 rounded-full bg-white flex items-center justify-center">
                    <div className="text-center">
                        <span className="text-3xl font-bold text-primary">{readiness}%</span>
                        <p className="text-xs text-neutral mt-1">{readinessLevel}</p>
                    </div>
                </div>
            </div>

            <div className="mt-4 text-center">
                <p className="text-sm text-dark-medium">Complete your assessment to improve score</p>
                <Link href="/assessment">
                    <button className="mt-2 text-sm font-medium text-primary hover:text-primary-dark transition-colors">
                        Take Assessment →
                    </button>
                </Link>
            </div>
        </div>
    );
}
