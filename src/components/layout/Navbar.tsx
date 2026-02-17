import Image from "next/image";
import { ChevronDown } from "lucide-react";

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 h-16 px-6">
            <div className="max-w-[1400px] mx-auto h-full flex items-center justify-between">
                {/* Logo Area */}
                <div className="flex items-center gap-2">
                    <Image src="/dreef-logo.svg" alt="DREEF" width={100} height={32} priority className="h-8 w-auto" />
                </div>

                {/* User Profile */}
                <div className="flex items-center gap-3 bg-blue-50/50 px-3 py-1.5 rounded-full border border-blue-100/50 cursor-pointer hover:bg-blue-50 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium text-sm">
                        J
                    </div>
                    <span className="text-sm font-medium text-gray-700">Johnson O.</span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                </div>
            </div>
        </nav>
    );
}
