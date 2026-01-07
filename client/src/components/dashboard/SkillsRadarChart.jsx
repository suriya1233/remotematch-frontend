const DEFAULT_SKILLS = ["React", "JavaScript", "Node.js", "UI/UX", "API"];

const SKILL_POSITIONS = [
    { top: '-20px', left: '50%', transform: 'translateX(-50%)' }, // Top
    { top: '4px', right: '0', transform: 'translateY(-50%) translateX(4px)' }, // Top right
    { bottom: '0', right: '0', transform: 'translateY(2px) translateX(4px)' }, // Bottom right
    { bottom: '0', left: '0', transform: 'translateY(2px) translateX(-10px)' }, // Bottom left
    { top: '4px', left: '0', transform: 'translateY(-50%) translateX(-8px)' } // Top left
];

export default function SkillsRadarChart({ skills = [] }) {
    const displaySkills = skills.length > 0
        ? skills.slice(0, 5)
        : DEFAULT_SKILLS;

    return (
        <div className="skills-chart bg-blue-50 rounded-lg p-4 h-64 flex items-center justify-center">
            <div className="text-center">
                <div className="relative w-48 h-48 mx-auto">
                    <div className="absolute inset-0 border-2 border-blue-200 rounded-full" />
                    <div className="absolute inset-2 border-2 border-blue-200 rounded-full" />
                    <div className="absolute inset-4 border-2 border-blue-200 rounded-full" />

                    {/* Skills representation */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <div className="relative h-full w-full">
                            {displaySkills.map((skill, index) => (
                                <div
                                    key={skill}
                                    className="absolute"
                                    style={{
                                        top: SKILL_POSITIONS[index].top || 'auto',
                                        right: SKILL_POSITIONS[index].right || 'auto',
                                        bottom: SKILL_POSITIONS[index].bottom || 'auto',
                                        left: SKILL_POSITIONS[index].left || 'auto',
                                        transform: SKILL_POSITIONS[index].transform || 'none'
                                    }}
                                >
                                    <div className="w-3 h-3 bg-primary rounded-full" />
                                    <span className="text-xs font-medium whitespace-nowrap">{skill}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <p className="text-xs text-neutral mt-2">Skills extracted from your resume</p>
            </div>
        </div>
    );
}
