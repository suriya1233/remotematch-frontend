import { useState, useEffect, useCallback } from 'react';
import {
    MapPin,
    DollarSign,
    Briefcase,
    ExternalLink
} from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import { queryClient, apiRequest } from '@/lib/queryClient';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { Link } from 'wouter';

const MATCH_COLORS = {
    excellent: 'bg-green-500',
    good: 'bg-blue-500',
    fair: 'bg-yellow-500',
    default: 'bg-gray-500'
};

const LOGO_COLORS = [
    'bg-blue-100 text-primary',
    'bg-purple-100 text-accent',
    'bg-green-100 text-secondary'
];

const MAX_VISIBLE_SKILLS = 3;

export default function JobCard({ job, company, matchPercentage }) {
    const [applied, setApplied] = useState(false);
    const { user } = useAuth();
    const { toast } = useToast();

    const getLogoColorClass = useCallback(() => {
        return LOGO_COLORS[company.id % LOGO_COLORS.length];
    }, [company.id]);

    const getMatchColorClass = useCallback(() => {
        if (matchPercentage >= 90) return MATCH_COLORS.excellent;
        if (matchPercentage >= 80) return MATCH_COLORS.good;
        if (matchPercentage >= 70) return MATCH_COLORS.fair;
        return MATCH_COLORS.default;
    }, [matchPercentage]);

    useEffect(() => {
        if (!user) return;

        const fetchApplications = async () => {
            try {
                const apps = await apiRequest('GET', `/api/users/${user.id}/applications`);
                if (Array.isArray(apps)) {
                    const hasApplied = apps.some(app => app.jobId === job.id);
                    setApplied(hasApplied);
                }
            } catch (error) {
                console.error('Error checking applications:', error);
            }
        };

        fetchApplications();
    }, [user, job.id]);

    const applyMutation = useMutation({
        mutationFn: async () => {
            if (!user) {
                throw new Error("You must be logged in to apply");
            }

            return apiRequest('POST', '/api/applications', {
                userId: user.id,
                jobId: job.id,
                resumeUrl: "",
                coverLetter: "",
                matchPercentage
            });
        },
        onSuccess: () => {
            setApplied(true);
            toast({
                title: "Application Submitted",
                description: `You have successfully applied to ${job.title} at ${company.name}`,
                variant: "default"
            });
            queryClient.invalidateQueries({
                queryKey: [`/api/users/${user?.id}/applications`]
            });
        },
        onError: (error) => {
            toast({
                title: "Application Failed",
                description: error instanceof Error ? error.message : "Could not submit application",
                variant: "destructive"
            });
        }
    });

    const handleApply = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        applyMutation.mutate();
    }, [applyMutation]);

    const visibleSkills = job.skills.slice(0, MAX_VISIBLE_SKILLS);
    const remainingSkillsCount = job.skills.length - MAX_VISIBLE_SKILLS;
    const isApplying = applyMutation.isPending;
    const isButtonDisabled = applied || isApplying;

    return (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300 group">
            <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                    <Link href={`/job/${job.id}`}>
                        <div className="flex items-center cursor-pointer">
                            <div className={`w-12 h-12 ${getLogoColorClass()} rounded-lg flex items-center justify-center mr-3 flex-shrink-0`}>
                                {company.logoUrl ? (
                                    <img
                                        src={company.logoUrl}
                                        alt={`${company.name} logo`}
                                        className="h-6 w-6"
                                    />
                                ) : (
                                    <Briefcase className="h-6 w-6" />
                                )}
                            </div>
                            <div>
                                <h3 className="text-dark font-medium group-hover:text-primary transition-colors">
                                    {job.title}
                                </h3>
                                <p className="text-neutral text-sm">{company.name}</p>
                            </div>
                        </div>
                    </Link>
                    <div className={`text-white text-xs font-medium px-3 py-1.5 rounded-full ${getMatchColorClass()}`}>
                        {matchPercentage}% Match
                    </div>
                </div>

                <div className="mb-4">
                    <div className="flex items-center space-x-2 text-sm text-neutral mb-1">
                        <MapPin className="h-4 w-4" />
                        <span>{job.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-neutral">
                        <DollarSign className="h-4 w-4" />
                        <span>{job.salary}</span>
                    </div>
                </div>

                <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                        {visibleSkills.map((skill) => (
                            <span
                                key={skill}
                                className="bg-blue-50 text-primary px-2 py-1 rounded text-xs"
                            >
                                {skill}
                            </span>
                        ))}
                        {remainingSkillsCount > 0 && (
                            <span className="bg-gray-50 text-neutral px-2 py-1 rounded text-xs">
                                +{remainingSkillsCount} more
                            </span>
                        )}
                    </div>
                </div>

                <div className="flex gap-2">
                    <button
                        className={`flex-1 py-2 rounded-lg font-medium transition-colors duration-300 ${isButtonDisabled
                                ? 'bg-gray-400 text-white cursor-not-allowed'
                                : 'bg-primary hover:bg-blue-700 text-white'
                            }`}
                        onClick={handleApply}
                        disabled={isButtonDisabled}
                        aria-label={applied ? 'Already applied' : 'Apply to this job'}
                    >
                        {isApplying ? 'Applying...' : applied ? 'Applied' : 'Apply Now'}
                    </button>

                    <Link href={`/job/${job.id}`}>
                        <button
                            className="p-2 bg-gray-100 hover:bg-gray-200 text-primary rounded-lg transition-colors duration-300"
                            aria-label="View job details"
                        >
                            <ExternalLink className="h-5 w-5" />
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
