import { Briefcase } from "lucide-react";

export default function ProjectTitleCard() {
    return (
        <div className="bg-white rounded-xl p-6 border border-gray-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Anergy Solar Ltd</h1>
            </div>

            <div className="flex items-center gap-4">
                <div className="bg-[#4CAF50] rounded-full w-12 h-12 flex items-center justify-center text-white">
                    <Briefcase className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-sm text-[#0C3559] font-medium mb-0">Deal Pipeline</p>
                    <p className="text-3xl font-bold text-[#0C3559] leading-tight">84.2Bn</p>
                </div>
            </div>
        </div>
    );
}
