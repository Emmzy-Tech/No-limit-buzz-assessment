import { User } from "lucide-react";

export default function ChallengesSection() {
    return (
        <div className="space-y-6">
            {/* Key Challenges */}
            <div className="bg-[#B2DFDB]/30 rounded-xl border border-[#B2DFDB] overflow-hidden">
                <div className="bg-[#B2DFDB] px-6 py-3 border-b border-[#80CBC4]">
                    <h3 className="font-bold text-[#004D40] text-sm">Key challenges</h3>
                </div>
                <div className="p-6 flex items-start justify-between bg-white">
                    <div>
                        <h4 className="font-bold text-gray-900 text-sm mb-1">Unresponsiveness of Client</h4>
                        <p className="text-sm text-gray-600">Client is in the process of raising equity, hence has been unresponsive</p>
                    </div>
                    <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-full border border-teal-100">
                        <div className="w-5 h-5 rounded-full bg-[#B2DFDB] text-[#00695C] flex items-center justify-center">
                            <User className="w-3 h-3" />
                        </div>
                        <span className="text-xs font-bold text-gray-700">Precious Akinrin</span>
                    </div>
                </div>
            </div>

            {/* Area of management support */}
            <div className="bg-[#B2DFDB]/30 rounded-xl border border-[#B2DFDB] overflow-hidden">
                <div className="bg-[#B2DFDB] px-6 py-3 border-b border-[#80CBC4]">
                    <h3 className="font-bold text-[#004D40] text-sm">Area of management support</h3>
                </div>
                <div className="p-6 flex items-start justify-between bg-white">
                    <div>
                        <h4 className="font-bold text-gray-900 text-sm mb-1">Client Unresponsiveness</h4>
                        <p className="text-sm text-gray-600">Transaction Team needs management team to assist in following up with client.</p>
                    </div>
                    <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-full border border-teal-100">
                        <div className="w-5 h-5 rounded-full bg-[#B2DFDB] text-[#00695C] flex items-center justify-center">
                            <User className="w-3 h-3" />
                        </div>
                        <span className="text-xs font-bold text-gray-700">Precious Akinrin</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
