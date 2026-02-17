import { FileText, Download, User } from "lucide-react";

export default function Sidebar() {
    const documents = [
        { name: "Letter Of Intent", type: "doc" },
        { name: "Joint Development Agreement", type: "doc" },
        { name: "Guarantee Request Letter", type: "doc" },
        { name: "Credit Approval Notice", type: "doc", disabled: true },
        { name: "NDA", type: "doc", disabled: true },
    ];

    const team = [
        { role: "Project Manager", name: "Monsurat Adeniyi", initials: "MA", color: "bg-teal-50 text-teal-700" },
        { role: "Project Analyst", name: "Precious Akinrin", initials: "PA", color: "bg-teal-50 text-teal-700" },
    ];

    return (
        <div className="space-y-6">
            {/* Deal Documents */}
            <div className="bg-white rounded-xl p-5 border border-gray-100">
                <h3 className="font-bold text-gray-800 mb-4">Deal documents</h3>
                <div className="space-y-3">
                    {documents.map((doc, i) => (
                        <div key={i} className={`flex items-center justify-between p-3 rounded-lg ${doc.disabled ? 'bg-[#F9FAFB]' : 'bg-[#E0F7FA]'}`}>
                            <div className="flex items-center gap-3">
                                <div className={`p-1.5 rounded-full ${doc.disabled ? 'bg-gray-200 text-gray-400' : 'bg-[#B2EBF2] text-[#00838F]'}`}>
                                    <FileText className="w-4 h-4" />
                                </div>
                                <span className={`text-sm font-medium ${doc.disabled ? 'text-gray-400' : 'text-gray-700'}`}>{doc.name}</span>
                            </div>
                            {!doc.disabled && (
                                <button className="text-gray-400 hover:text-[#00838F] transition-colors">
                                    <Download className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Team Members */}
            <div className="space-y-3">
                {team.map((member, i) => (
                    <div key={i} className="bg-white rounded-xl p-4 border border-gray-100 flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${member.color}`}>
                            <User className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 mb-0.5">{member.role}</p>
                            <p className="text-sm font-bold text-gray-800">{member.name}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
