import { motion } from "framer-motion";

const CurvedText = ({ children }) => {
    return (
        <div className="flex justify-center items-center">
            <motion.svg
                animate={{
                    filter: [
                        `
                        drop-shadow(0 0 5px #ffff00)
                        `,
                        `
                        drop-shadow(0 0 10px #ffff66)
                        `,
                        `
                        drop-shadow(0 0 5px #ffff00)
                        drop-shadow(0 0 15px #ffcc00)
                        `,
                    ],
                    x: [0, -2, 2, -1, 1, 0],
                    y: [0, -1, 0],
                }}
                transition={{
                    duration: 0.3,
                    repeat: Infinity,
                    repeatDelay: 3,
                    ease: "easeInOut",
                }}
            >
                <defs>
                    <path
                        id="curve"
                        d="M -40 25 A 600 600 0 0 0 350 25"
                        fill="transparent"
                    />
                </defs>

                <text
                    fill="gray"
                    fontSize="18"
                    letterSpacing="3"
                    fontWeight="600"
                >
                    <textPath
                        href="#curve"
                        startOffset="50%"
                        textAnchor="middle"
                    >
                        {children}
                    </textPath>
                </text>
            </motion.svg>
        </div>
    )
}

export default CurvedText
