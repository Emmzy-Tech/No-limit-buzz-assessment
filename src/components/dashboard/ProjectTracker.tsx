import {
    ChevronRight,
    ChevronUp,
    Clock,
    CheckCircle2,
    Circle,
    Video,
    FileBox,
    Check,
    LogOut,
    FileText,
    User
} from "lucide-react";
import { useState } from "react";

export default function ProjectTracker() {
    const [expandedSection, setExpandedSection] = useState<string | null>("P2");
    const [expandedSubSection, setExpandedSubSection] = useState<string | null>("Preliminary Assessment");

    const toggleSection = (label: string) => {
        if (expandedSection === label) {
            setExpandedSection(null);
        } else {
            setExpandedSection(label);
        }
    };

    const toggleSubSection = (label: string) => {
        if (expandedSubSection === label) {
            setExpandedSubSection(null);
        } else {
            setExpandedSubSection(label);
        }
    };

    return (
        <div className="space-y-4 py-6">
            {/* P1 */}
            <div className="bg-white rounded-lg p-4 border border-gray-100 shadow-sm flex items-center justify-between cursor-pointer hover:border-teal-100 transition-colors">
                <div className="flex items-center gap-3">
                    <ChevronRight className="w-5 h-5 text-teal-600" />
                    <span className="text-sm font-bold text-[#00695C]">P1: Engagement & Documentation</span>
                </div>
                <div className="bg-[#B2DFDB] text-[#00695C] text-xs font-bold px-2.5 py-1 rounded-md">2</div>
            </div>

            {/* P2 - Expanded */}
            <div className={`bg-white rounded-lg border ${expandedSection === "P2" ? "border-teal-100 bg-teal-50/10" : "border-gray-100"} shadow-sm transition-all overflow-hidden`}>
                <div
                    className="p-4 flex items-center justify-between cursor-pointer bg-[#B2DFDB] hover:bg-[#B2DFDB]/80 transition-colors"
                    onClick={() => toggleSection("P2")}
                >
                    <div className="flex items-center gap-3">
                        {expandedSection === "P2" ? (
                            <ChevronUp className="w-5 h-5 text-[#004D40]" />
                        ) : (
                            <ChevronRight className="w-5 h-5 text-[#004D40]" />
                        )}
                        <span className="text-sm font-bold text-[#004D40]">P2: Site Identification & Screening</span>
                    </div>
                    <div className="bg-[#004D40] text-white text-xs font-bold px-2.5 py-1 rounded-md">3</div>
                </div>

                {expandedSection === "P2" && (
                    <div className="p-4 space-y-4 bg-white">

                        {/* Sub-item 1: Site Identification and Selection */}
                        <div className={`border rounded-lg overflow-hidden transition-all ${expandedSubSection === "Site Identification and Selection" ? "border-teal-100 bg-[#F0FDFC]/30" : "border-gray-100 bg-white"}`}>
                            <div
                                className={`flex items-center justify-between p-3 cursor-pointer hover:bg-gray-50 transition-colors ${expandedSubSection === "Site Identification and Selection" ? "bg-[#F5FBFB]" : ""}`}
                                onClick={() => toggleSubSection("Site Identification and Selection")}
                            >
                                <div className="flex items-center gap-3 text-gray-700">
                                    {expandedSubSection === "Site Identification and Selection" ? <ChevronUp className="w-4 h-4 text-[#00695C]" /> : <ChevronRight className="w-4 h-4 text-gray-500" />}
                                    <span className={`text-xs font-bold ${expandedSubSection === "Site Identification and Selection" ? "text-gray-800" : "text-gray-600"}`}>Site Identification and Selection</span>
                                </div>
                                <span className="text-xs font-medium text-gray-400 border border-gray-200 px-2 py-0.5 rounded">2</span>
                            </div>

                            {/* Content for Site Identification */}
                            {expandedSubSection === "Site Identification and Selection" && (
                                <div className="p-4 space-y-3 bg-white border-t border-gray-100">
                                    {/* Dummy Tasks */}
                                    <div className="bg-[#F0FDF4] p-3 rounded-lg flex items-start justify-between border border-[#DCFCE7] cursor-pointer hover:border-teal-200 transition-colors">
                                        <div className="flex items-start gap-3">
                                            <div className="mt-0.5 text-[#4CAF50]">
                                                <CheckCircle2 className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-[#4CAF50] mb-1 line-through decoration-[#4CAF50]">Verify land ownership documents</p>
                                                <div className="flex items-center gap-2 mb-2">
                                                    <LogOut className="w-3 h-3 text-[#86EFAC]" />
                                                    <span className="text-[10px] text-[#86EFAC]">Output: Legal Due Diligence Report</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <FileText className="w-5 h-5 text-[#4CAF50] fill-[#C8E6C9]" />
                                                    <div className="bg-[#4CAF50] text-white text-xs font-medium px-3 py-1.5 rounded shadow-sm inline-block">
                                                        Focus on verifying original titles.
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="text-[10px] font-bold text-[#4CAF50] uppercase bg-[#DCFCE7] px-2 py-0.5 rounded-md">COMPLETED</span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Sub-item 2: Preliminary Assessment - CURRENT FOCUS */}
                        <div className={`border rounded-lg overflow-hidden transition-all ${expandedSubSection === "Preliminary Assessment" ? "border-teal-100 bg-[#F0FDFC]/30" : "border-gray-100 bg-white"}`}>
                            <div
                                className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${expandedSubSection === "Preliminary Assessment" ? "bg-[#E0F2F1]/30 border-b border-teal-50" : ""}`}
                                onClick={() => toggleSubSection("Preliminary Assessment")}
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex items-start gap-3">
                                        {expandedSubSection === "Preliminary Assessment" ? <ChevronUp className="w-4 h-4 text-[#00695C] mt-1" /> : <ChevronRight className="w-4 h-4 text-gray-500 mt-1" />}
                                        <div>
                                            {expandedSubSection === "Preliminary Assessment" && <p className="text-[10px] uppercase font-bold text-[#00695C] mb-1">CURRENT FOCUS</p>}
                                            <h4 className={`text-sm font-bold ${expandedSubSection === "Preliminary Assessment" ? "text-gray-800" : "text-gray-600"}`}>Preliminary Assessment</h4>
                                            {expandedSubSection === "Preliminary Assessment" && (
                                                <div className="flex items-center gap-2 mt-2">
                                                    <span className="text-[10px] font-bold text-[#00695C] bg-white border border-[#00695C] px-2 py-0.5 rounded uppercase">SOP STEP 3</span>
                                                    <Video className="w-3 h-3 text-[#00695C]" />
                                                    <FileBox className="w-3 h-3 text-[#00695C]" />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="bg-white border border-gray-200 text-gray-500 text-[10px] font-bold px-2 py-1 rounded shadow-sm">
                                        4 Outputs
                                    </div>
                                </div>
                            </div>

                            {expandedSubSection === "Preliminary Assessment" && (
                                <>
                                    <div className="flex items-center gap-6 px-4 py-3 border-b border-gray-100 bg-white">
                                        <div className="flex items-center gap-2">
                                            <div className="w-5 h-5 relative flex items-center justify-center">
                                                <div className="absolute inset-0 border-2 border-gray-200 rounded-full"></div>
                                                <div className="absolute inset-0 border-2 border-teal-500 rounded-full border-t-transparent border-r-transparent -rotate-45"></div>
                                                <div className="w-1 h-1 bg-teal-500 rounded-full"></div>
                                            </div>
                                            <span className="text-xs font-bold text-gray-600">Status <span className="bg-[#B2DFDB] text-[#00695C] px-2 py-0.5 rounded-full text-[10px] font-bold ml-1">In Progress</span></span>
                                        </div>
                                        <div className="h-4 w-px bg-gray-200"></div>
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4 text-gray-400" />
                                            <span className="text-xs font-bold text-gray-600">Due Date <span className="bg-[#EEEEEE] text-gray-700 px-2 py-0.5 rounded text-[10px] font-bold ml-1">01/11/2025</span></span>
                                        </div>
                                    </div>

                                    {/* Objectives List */}
                                    <div className="p-4 bg-white space-y-6">
                                        <div className="mb-2">
                                            <h5 className="text-sm font-bold text-gray-800 mb-1">Objectives & Output</h5>
                                            <p className="text-xs text-[#00695C] font-medium">Responsible: DREEF Technical team</p>
                                        </div>

                                        <div className="space-y-4">
                                            {/* Task 1 - Completed (Green) */}
                                            <div className="bg-[#F0FDF4] p-4 rounded-lg flex items-start justify-between border border-transparent hover:border-teal-200 cursor-pointer transition-colors">
                                                <div className="flex items-start gap-3">
                                                    <div className="mt-0.5 text-[#4CAF50]">
                                                        <CheckCircle2 className="w-5 h-5" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-[#4CAF50] mb-1 line-through decoration-[#4CAF50]">Obtain initial load estimates</p>
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <LogOut className="w-3 h-3 text-[#A7F3D0]" />
                                                            <span className="text-xs text-[#A7F3D0]">Output: Commercial & Feasibility Report</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <FileText className="w-5 h-5 text-[#4CAF50] fill-[#C8E6C9]" />
                                                            <div className="bg-[#4CAF50] text-white text-xs font-medium px-3 py-1.5 rounded shadow-sm inline-block">
                                                                Focus on key load drivers for quick forecasting.
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <span className="bg-[#4CAF50] text-white text-[10px] font-bold px-3 py-1 rounded-full">01/11/2025</span>
                                                    <span className="text-[10px] font-bold text-[#4CAF50] uppercase">SENT</span>
                                                    <div className="w-5 h-5 border border-[#4CAF50] rounded-[4px] flex items-center justify-center bg-white">
                                                        <Check className="w-3 h-3 text-[#4CAF50]" />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Task 2 */}
                                            <div className="bg-white border border-gray-100 p-4 rounded-lg flex items-start justify-between cursor-pointer hover:border-teal-200 transition-colors">
                                                <div className="flex items-start gap-3">
                                                    <div className="mt-0.5 text-gray-300">
                                                        <Circle className="w-5 h-5 stroke-[1.5]" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-gray-800 mb-1">Obtain community energy needs</p>
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <LogOut className="w-3 h-3 text-gray-400" />
                                                            <span className="text-xs text-gray-500">Output: Commercial & Feasibility Report</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <FileText className="w-5 h-5 text-gray-400 fill-gray-100" />
                                                            <div className="bg-[#F3F4F6] text-[#4B5563] text-xs font-medium px-3 py-1.5 rounded inline-block">
                                                                Capture productive-use data for more accurate sizing.
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="text-right flex flex-col items-end gap-1">
                                                    <span className="bg-[#E5E7EB] text-[#4B5563] text-[10px] font-bold px-2 py-0.5 rounded-sm block w-max mb-1">10 DAYS</span>
                                                    <div className="flex items-center gap-3">
                                                        <span className="text-[10px] font-bold text-gray-500 uppercase">PENDING</span>
                                                        <div className="w-5 h-5 border border-gray-300 rounded-[4px]"></div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Task 3 */}
                                            <div className="bg-white border border-gray-100 p-4 rounded-lg flex items-start justify-between cursor-pointer hover:border-teal-200 transition-colors">
                                                <div className="flex items-start gap-3">
                                                    <div className="mt-0.5 text-gray-300">
                                                        <Circle className="w-5 h-5 stroke-[1.5]" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-gray-800 mb-1">Get information on number of connections and power house size</p>
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <LogOut className="w-3 h-3 text-gray-400" />
                                                            <span className="text-xs text-gray-500">Output: Commercial & Feasibility Report</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <FileText className="w-5 h-5 text-gray-400 fill-gray-100" />
                                                            <div className="bg-[#F3F4F6] text-[#4B5563] text-xs font-medium px-3 py-1.5 rounded inline-block">
                                                                Validate with community reps to avoid over-/under-design.
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="text-right flex flex-col items-end gap-1">
                                                    <span className="bg-[#E5E7EB] text-[#4B5563] text-[10px] font-bold px-2 py-0.5 rounded-sm block w-max mb-1">10 DAYS</span>
                                                    <div className="flex items-center gap-3">
                                                        <span className="text-[10px] font-bold text-gray-500 uppercase">PENDING</span>
                                                        <div className="w-5 h-5 border border-gray-300 rounded-[4px]"></div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Task 4 */}
                                            <div className="bg-white border border-gray-100 p-4 rounded-lg flex items-start justify-between cursor-pointer hover:border-teal-200 transition-colors">
                                                <div className="flex items-start gap-3">
                                                    <div className="mt-0.5 text-gray-300">
                                                        <Circle className="w-5 h-5 stroke-[1.5]" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-gray-800 mb-1">Conducts a high-level feasibility assessment</p>
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <LogOut className="w-3 h-3 text-gray-400" />
                                                            <span className="text-xs text-gray-500">Output: Productive Use Demand Survey Report</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <FileText className="w-5 h-5 text-gray-400 fill-gray-100" />
                                                            <div className="bg-[#F3F4F6] text-[#4B5563] text-xs font-medium px-3 py-1.5 rounded inline-block">
                                                                Use quick benchmarks before deep analysis.
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="text-right flex flex-col items-end gap-1">
                                                    <span className="bg-[#E5E7EB] text-[#4B5563] text-[10px] font-bold px-2 py-0.5 rounded-sm block w-max mb-1">10 DAYS</span>
                                                    <div className="flex items-center gap-3">
                                                        <span className="text-[10px] font-bold text-gray-500 uppercase">PENDING</span>
                                                        <div className="w-5 h-5 border border-gray-300 rounded-[4px]"></div>
                                                    </div>
                                                </div>
                                            </div>

                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Sub-item 3: Execution of Exclusivity Agreement */}
                        <div className={`border rounded-lg overflow-hidden transition-all ${expandedSubSection === "Execution of Exclusivity Agreement" ? "border-teal-100 bg-[#F0FDFC]/30" : "border-gray-100 bg-white"}`}>
                            <div
                                className={`flex items-center justify-between p-3 cursor-pointer hover:bg-gray-50 transition-colors ${expandedSubSection === "Execution of Exclusivity Agreement" ? "bg-[#F5FBFB]" : ""}`}
                                onClick={() => toggleSubSection("Execution of Exclusivity Agreement")}
                            >
                                <div className="flex items-center gap-3 text-gray-700">
                                    {expandedSubSection === "Execution of Exclusivity Agreement" ? <ChevronUp className="w-4 h-4 text-[#00695C]" /> : <ChevronRight className="w-4 h-4 text-gray-500" />}
                                    <span className={`text-xs font-bold ${expandedSubSection === "Execution of Exclusivity Agreement" ? "text-gray-800" : "text-gray-600"}`}>Execution of Exclusivity Agreement</span>
                                </div>
                                <span className="text-xs font-medium text-gray-400 border border-gray-200 px-2 py-0.5 rounded">1</span>
                            </div>

                            {/* Content for Exclusivity Agreement */}
                            {expandedSubSection === "Execution of Exclusivity Agreement" && (
                                <div className="p-4 bg-white border-t border-gray-100">
                                    <div className="bg-white border border-gray-100 p-3 rounded-lg flex items-start justify-between cursor-pointer hover:border-teal-200 transition-colors">
                                        <div className="flex items-start gap-3">
                                            <div className="mt-0.5 text-gray-300">
                                                <Circle className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-gray-700 mb-1">Sign Exclusivity Agreement</p>
                                                <div className="flex items-center gap-2 mb-2">
                                                    <LogOut className="w-3 h-3 text-gray-400" />
                                                    <span className="text-[10px] text-gray-400">Output: Signed Agreement</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right flex flex-col items-end gap-1">
                                            <span className="bg-[#EEEEEE] text-gray-500 text-[10px] font-bold px-2 py-0.5 rounded-full block w-max">5 DAYS</span>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-[10px] font-bold text-gray-400 uppercase">PENDING</span>
                                                <div className="w-3 h-3 border border-gray-300 rounded-[2px] bg-white"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Comments Section */}
                        <div className="mt-8 px-2">
                            <h3 className="text-sm font-bold text-gray-800 mb-6">Comments</h3>

                            <div className="space-y-6 mb-8">
                                {/* Comment 1 */}
                                <div className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full overflow-hidden shrink-0">
                                        <img
                                            src="/monsurat-profile.jpg"
                                            alt="Monsurat Adeniyi"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <div className="flex items-baseline gap-2 mb-1">
                                            <span className="text-sm font-bold text-gray-800">Monsurat Adeniyi</span>
                                            <span className="text-xs text-gray-400 font-medium">1m</span>
                                        </div>
                                        <p className="text-xs text-gray-600 leading-relaxed font-medium">
                                            A strong start with legal recognition and operational setup. Wishing continued success.
                                        </p>
                                    </div>
                                </div>

                                {/* Comment 2 */}
                                <div className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full overflow-hidden shrink-0">
                                        <img
                                            src="/precious-profile.jpg"
                                            alt="Precious Akinrin"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <div className="flex items-baseline gap-2 mb-1">
                                            <span className="text-sm font-bold text-gray-800">Precious Akinrin</span>
                                            <span className="text-xs text-gray-400 font-medium">Just now</span>
                                        </div>
                                        <p className="text-xs text-gray-600 leading-relaxed font-medium">
                                            Big step forward. Excited to see this new facility officially established and ready to operate.
                                            The new facility is officially ready to make an impact.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Input Area */}
                            <div className="flex gap-4 items-start">
                                <div className="w-8 h-8 rounded-full overflow-hidden shrink-0">
                                    <img
                                        src="/monsurat-profile.jpg"
                                        alt="Current User"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-4">
                                        <input
                                            type="text"
                                            placeholder="Add a comment..."
                                            className="w-full text-xs text-gray-600 border-b border-gray-200 focus:border-0 focus:outline-none focus:border-b-teal-500 py-2 bg-transparent placeholder:text-gray-400"
                                        />
                                        <button className="bg-[#00695C] text-white text-xs font-bold px-5 py-2 rounded-md hover:bg-[#004D40] transition-colors shadow-sm">
                                            Send
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* P3 */}
            <div className="bg-white rounded-lg p-4 border border-gray-100 shadow-sm flex items-center justify-between cursor-pointer hover:border-teal-100 transition-colors">
                <div className="flex items-center gap-3">
                    <ChevronRight className="w-5 h-5 text-teal-600" />
                    <span className="text-sm font-bold text-[#00695C]">P3: Technical Site Assessment</span>
                </div>
                <div className="bg-[#B2DFDB] text-[#00695C] text-xs font-bold px-2.5 py-1 rounded-md">3</div>
            </div>

            {/* P4 */}
            <div className="bg-white rounded-lg p-4 border border-gray-100 shadow-sm flex items-center justify-between cursor-pointer hover:border-teal-100 transition-colors">
                <div className="flex items-center gap-3">
                    <ChevronRight className="w-5 h-5 text-teal-600" />
                    <span className="text-sm font-bold text-[#00695C]">P4: Load & Supply Studies</span>
                </div>
                <div className="bg-[#B2DFDB] text-[#00695C] text-xs font-bold px-2.5 py-1 rounded-md">1</div>
            </div>

            <div className="flex justify-center mt-4">
                <button className="bg-[#00695C] text-white text-sm font-bold px-6 py-2.5 rounded-full hover:bg-[#004D40] transition-colors shadow-sm cursor-pointer">
                    Show More
                </button>
            </div>
        </div>
    );
}
