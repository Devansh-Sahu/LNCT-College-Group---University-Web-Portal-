"use client"

import { motion } from "framer-motion"

export default function OpeningAnimation() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700"
    >
      <div className="text-center relative">
        {/* Main Gear Animation - Faster and shorter */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ scale: 0, rotate: 0, opacity: 1 }}
          animate={{
            scale: [0, 1, 1, 1],
            rotate: [0, 180, 360, 540],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            scale: { duration: 1.2, ease: "easeOut", times: [0, 0.4, 0.7, 1] },
            rotate: { duration: 3, ease: "linear" },
            opacity: { duration: 2.5, times: [0, 0.3, 0.7, 1], ease: "easeInOut" },
          }}
        >
          {/* Large Outer Gear */}
          <motion.div
            className="absolute w-32 h-32 border-3 border-orange-400 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: 1, ease: "linear" }}
          >
            {/* Gear Teeth */}
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-3 h-6 bg-orange-400"
                style={{
                  top: "-12px",
                  left: "50%",
                  transformOrigin: "50% 76px",
                  transform: `translateX(-50%) rotate(${i * 45}deg)`,
                }}
              />
            ))}

            {/* Inner Gear Ring */}
            <div className="absolute inset-6 border-2 border-orange-300 rounded-full">
              <div className="absolute inset-3 border border-orange-200 rounded-full">
                {/* Center Hub */}
                <div className="absolute inset-4 bg-gradient-to-r from-orange-400 to-orange-500 rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Secondary Gears - Smaller and faster */}
          <motion.div
            className="absolute w-16 h-16 border-2 border-slate-400 rounded-full"
            style={{ top: "-40px", right: "-40px" }}
            animate={{ rotate: -360 }}
            transition={{ duration: 2, repeat: 1, ease: "linear" }}
          >
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1.5 h-3 bg-slate-400"
                style={{
                  top: "-6px",
                  left: "50%",
                  transformOrigin: "50% 38px",
                  transform: `translateX(-50%) rotate(${i * 60}deg)`,
                }}
              />
            ))}
          </motion.div>

          <motion.div
            className="absolute w-14 h-14 border-2 border-orange-300 rounded-full"
            style={{ bottom: "-28px", left: "-28px" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 2.5, repeat: 1, ease: "linear" }}
          >
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1.5 h-2.5 bg-orange-300"
                style={{
                  top: "-5px",
                  left: "50%",
                  transformOrigin: "50% 33px",
                  transform: `translateX(-50%) rotate(${i * 72}deg)`,
                }}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* College Name Animation - Faster appearance */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="relative z-20"
        >
          <motion.h1
            className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 bg-clip-text text-transparent mb-3 drop-shadow-2xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6, type: "spring" }}
          >
            LNCT GROUP
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="text-lg text-orange-300 mb-2 font-semibold drop-shadow-lg"
          >
            Engineering Excellence Since 1994
          </motion.p>

          <motion.p
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.7, duration: 0.6 }}
            className="text-base text-white/90 font-medium drop-shadow-lg"
          >
            Shaping Tomorrow's Engineers Today
          </motion.p>
        </motion.div>

        {/* Loading Animation - Appears faster */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 2, duration: 0.4 }}
          className="mt-6 relative z-20"
        >
          <div className="flex justify-center space-x-1.5">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2.5 h-2.5 bg-orange-400 rounded-full shadow-lg"
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 0.6,
                  repeat: 1,
                  delay: i * 0.15,
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
