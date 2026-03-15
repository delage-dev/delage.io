import { Link } from "react-router";
import { motion } from "motion/react";

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center pt-20 px-6">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center"
            >
                <div
                    className="inline-block px-4 py-2 mb-6 border-2 border-[#d88c9a]"
                    style={{
                        background: "#d88c9a20",
                        fontFamily: "'Press Start 2P', cursive",
                        fontSize: "0.6rem",
                        color: "#d88c9a",
                    }}
                >
                    ERROR 404
                </div>
                <h1
                    className="text-[#2a2438] mb-6"
                    style={{
                        fontFamily: "'Press Start 2P', cursive",
                        fontSize: "clamp(1.2rem, 4vw, 2rem)",
                        lineHeight: 1.8,
                        textShadow: "2px 0px #d88c9a88, -2px 0px #99c1b988",
                    }}
                >
                    Page Not Found
                </h1>
                <p
                    className="text-[#2a2438]/60 mb-8 max-w-md mx-auto"
                    style={{ fontFamily: "'VT323', monospace", fontSize: "1.2rem", lineHeight: 1.6 }}
                >
                    Oops! The page you're looking for doesn't exist in this dimension.
                </p>
                <Link
                    to="/"
                    className="inline-block px-6 py-3 bg-[#8e7dbe] text-[#f1e3d3] border-2 border-[#8e7dbe] hover:bg-[#7a6aaa] transition-colors"
                    style={{
                        fontFamily: "'Press Start 2P', cursive",
                        fontSize: "0.55rem",
                        boxShadow: "4px 4px 0px #2a243840",
                    }}
                >
                    RETURN HOME
                </Link>
            </motion.div>
        </div>
    );
}
