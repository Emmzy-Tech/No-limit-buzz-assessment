import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ProjectHeader() {
    return (
        <div className="bg-white rounded-xl p-4 mb-6 border border-gray-100 flex items-center justify-between">
            <button className="flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous Project
            </button>

            <div className="flex items-center gap-2">
                <div className="relative h-8 w-24 md:h-20 md:w-64">
                    <Image
                        src="/arnergy-logo.png"
                        alt="arnergy"
                        fill
                        className="object-contain"
                        priority
                    />
                </div>
            </div>

            <button className="flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Next Project
                <ChevronRight className="w-4 h-4 ml-1" />
            </button>
        </div>
    );
}
