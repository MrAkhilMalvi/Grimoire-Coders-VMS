import { motion } from "framer-motion";


export const StatCard = ({ icon: Icon, label, value, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex flex-col justify-between text-white shadow-lg"
  >
    <div className="bg-white/20 w-8 h-8 rounded-lg flex items-center justify-center mb-3">
      <Icon size={16} className="text-white" />
    </div>
    <div>
      <p className="text-xs text-blue-100 font-medium">{label}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  </motion.div>
);