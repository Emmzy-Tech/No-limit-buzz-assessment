import { Zap, Users, Link2 } from "lucide-react";
import { motion, useSpring, useTransform, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

function Counter({ value, className }: { value: string, className?: string }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });

    // Parse the number and suffix
    const numericValue = parseInt(value.replace(/,/g, ""));
    const suffix = value.replace(/[\d,]/g, "");

    const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 });
    const display = useTransform(spring, (current) => {
        // Format the number with commas
        const formatted = Math.round(current).toLocaleString();
        return `${formatted}${suffix}`;
    });

    useEffect(() => {
        if (inView) {
            spring.set(numericValue);
        }
    }, [inView, numericValue, spring]);

    return <motion.span ref={ref} className={className}>{display}</motion.span>;
}

export default function StatsRow() {
    const stats = [
        { label: "Energy", value: "7,500Kwp", icon: Zap, bg: "bg-[#CBF6FF]", iconBg: "bg-white", iconColor: "text-[#006064]" },
        { label: "Connections", value: "59,115", icon: Link2, bg: "bg-[#CEDDFA]", iconBg: "bg-white", iconColor: "text-[#1A237E]" },
        { label: "Communities", value: "100", icon: Users, bg: "bg-[#CBEBF0]", iconBg: "bg-white", iconColor: "text-[#01579B]" },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
                <div key={i} className={`rounded-xl p-8 flex items-center gap-6 ${stat.bg} border border-transparent`}>
                    <div className={`w-14 h-14 flex items-center justify-center rounded-full ${stat.iconBg} ${stat.iconColor}`}>
                        <stat.icon className="w-6 h-6 fill-current" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-600 font-medium mb-1">{stat.label}</p>
                        <p className="text-3xl font-bold text-[#0C3559]">
                            <Counter value={stat.value} />
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
}
