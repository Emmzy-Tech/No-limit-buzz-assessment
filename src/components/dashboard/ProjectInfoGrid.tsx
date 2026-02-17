import { DollarSign, Calendar, CheckCircle2, Briefcase, ScrollText } from "lucide-react";

export default function ProjectInfoGrid() {
    const items = [
        { label: "Transaction Stage", value: "Credit Approval", icon: CheckCircle2, bg: "bg-[#E3F2FD]", iconColor: "text-[#1976D2]", iconBg: "bg-[#BBDEFB]" },
        { label: "Initial deal size", value: "3.4", icon: DollarSign, bg: "bg-[#F3E5F5]", iconColor: "text-[#7B1FA2]", iconBg: "bg-[#E1BEE7]" },
        { label: "Due diligence Status", value: "Completed", icon: ScrollText, bg: "bg-[#E0F2F1]", iconColor: "text-[#00796B]", iconBg: "bg-[#B2DFDB]" },
        { label: "Business Model", value: "Commercial & Industrial", icon: Briefcase, bg: "bg-[#E8EAF6]", iconColor: "text-[#303F9F]", iconBg: "bg-[#C5CAE9]" },
        { label: "Closing Date", value: "Jun 2025", icon: Calendar, bg: "bg-[#E8F5E9]", iconColor: "text-[#388E3C]", iconBg: "bg-[#C8E6C9]" },
        { label: "Credit Approval", value: "Completed", icon: CheckCircle2, bg: "bg-[#E3F2FD]", iconColor: "text-[#1976D2]", iconBg: "bg-[#BBDEFB]" },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item, i) => (
                <div key={i} className={`rounded-lg p-4 flex items-center gap-4 ${item.bg} border-0`}>
                    <div className={`w-10 h-10 flex items-center justify-center rounded-lg ${item.iconBg} ${item.iconColor}`}>
                        <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-xs text-gray-600 font-medium mb-0.5">{item.label}</p>
                        <p className="text-sm font-bold text-gray-900">{item.value}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
