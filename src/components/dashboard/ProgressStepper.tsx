export default function ProgressStepper() {
    const steps = [
        { label: "Preliminary Assessment", status: "completed" },
        { label: "Mandate & Due diligence", status: "completed" },
        { label: "Credit Approval", status: "current" },
        { label: "Financial Close", status: "upcoming" },
    ];

    return (
        <div className="relative">
            <div className="flex items-center w-full gap-[2px]">
                {steps.map((step, index) => {
                    let clipPath = '';
                    let paddingLeft = '0.5rem';

                    if (index === 0) {
                        // First item: Flat left, arrow right
                        clipPath = 'polygon(0% 0%, 95% 0%, 100% 50%, 95% 100%, 0% 100%)';
                        paddingLeft = '0.5rem';
                    } else if (index === steps.length - 1) {
                        // Last item: Arrow notch left, flat right
                        clipPath = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 5% 50%)';
                        paddingLeft = '1.25rem';
                    } else {
                        // Middle items: Arrow notch left, arrow right
                        clipPath = 'polygon(0% 0%, 95% 0%, 100% 50%, 95% 100%, 0% 100%, 5% 50%)';
                        paddingLeft = '1.25rem';
                    }

                    return (
                        <div key={index} className="flex-1 relative group h-12 overflow-visible">
                            <div
                                className={`
                  h-full flex items-center justify-center text-xs font-bold px-2 text-center select-none relative z-10 cursor-pointer
                  ${index === 0 ? 'rounded-l-md' : ''} 
                  ${index === steps.length - 1 ? 'rounded-r-md' : ''}
                  ${step.status === 'completed' ? 'bg-[#B2DFDB] text-[#004D40]' : ''}
                  ${step.status === 'current' ? 'bg-[#00695C] text-white' : ''}
                  ${step.status === 'upcoming' ? 'bg-[#F5F5F5] text-gray-400' : ''}
                `}
                                style={{
                                    clipPath: clipPath,
                                    paddingLeft: paddingLeft
                                }}
                            >
                                {step.label}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
