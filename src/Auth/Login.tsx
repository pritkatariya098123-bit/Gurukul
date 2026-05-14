import { motion } from "motion/react";
import { FaUserAlt, FaLock, FaArrowRight } from "react-icons/fa";
import Logo from '../assets/gurukul logo.png'
import '../App.css'
import Input from "../Components/commen/Input";

export default function Login() {
    return (
        <div className="w-screen min-h-screen gap-90 flex items-center justify-center bg-[#FDFBF7] overflow-hidden relative selection:bg-red-200">

            <div
                className="fixed inset-0 -z-20 opacity-[0.15] pointer-events-none"
                style={{
                    backgroundImage: `
                        linear-gradient(to right, #991b1b 1.5px, transparent 1.5px),
                        linear-gradient(to bottom, #991b1b 1.5px, transparent 1.5px)
                    `,
                    backgroundSize: '45px 45px',
                    animation: 'grid-move 15s linear infinite'
                }}
            >
                <style>{`
                    @keyframes grid-move {
                        0% { 
                            background-position: 0 0; 
                        }
                        100% { 
                            /* 45px size che, etle exactly 45px move karva thi seamless loop thase */
                            background-position: 45px 45px; 
                        }
                    }
                `}</style>
            </div>

            <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-100 rounded-full blur-[120px] opacity-40" />
                <div className="absolute bottom-1/4 right-1/4 w-125 h-125 bg-orange-50 rounded-full blur-[140px] opacity-40" />
            </div>

            <motion.div className={`w-200 h-200  p-8 md:p-10 rounded-[2.5rem] flex-col gap-10 bg-white/80 backdrop-blur-xl shadow-[0_30px_60px_rgba(153,27,27,0.1)] border border-white z-10 flex justify-center items-center`}>
                    <div className={`w-120 h-120 flex justify-center p-3.5 items-center`}>
                        <img src={Logo} className="w-full h-full" alt="" />
                    </div>
                    <div className={`w-full h-40 flex justify-center items-center border-t-4 border-red-700`}>
                        <h1 className={`text-3xl text-red-800 font-bold`}>Please add your <b> I AM GURUKUL SEVAK</b> Identity</h1>
                    </div>
            </motion.div>
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="w-140 border h-160 p-8 md:p-10 ring-4 ishadowmd ring-red-700 rounded-[2.5rem] bg-white/80 backdrop-blur-xl shadow-[0_30px_60px_rgba(153,27,27,0.1)] border-red-300 z-10"
            >
                <div className="text-center mb-8">
                    <h2 className="text-5xl font-black text-red-800 tracking-tighter">LOGIN</h2>
                    <p className="text-gray-400 font-bold text-sm mt-2 uppercase tracking-widest">Gurukul Portal</p>
                </div>

                <form className="flex flex-col gap-4">
                    <div className="group relative">
                        <FaUserAlt className="absolute left-7 top-1/2 -translate-y-1/2 text-red-800/40 group-focus-within:text-red-800 transition-colors" />
                        <input
                            type="text"
                            placeholder="Username"
                            className="w-full h-20 pl-16 pr-4 text-2xl rounded-2xl font-bold text-gray-700  shadow-sm"
                        />
                    </div>
                    <Input icon={<FaUserAlt/>}/>
                    <div className="group relative">
                        <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-red-800/40 group-focus-within:text-red-800 transition-colors" />
                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full h-14 pl-12 pr-4 rounded-2xl bg-[#FDFBF7] border border-gray-100 focus:border-red-300 focus:outline-none transition-all font-bold text-gray-700 placeholder:text-gray-300 shadow-sm"
                        />
                    </div>

                    <button className="w-full h-14 mt-4 rounded-2xl bg-red-800 text-white font-black text-lg flex items-center justify-center gap-3 shadow-xl hover:shadow-red-800/40 hover:-translate-y-1 active:translate-y-0.5 transition-all duration-300">
                        ENTER
                        <FaArrowRight className="text-sm" />
                    </button>
                </form>

                <div className="mt-8 flex flex-col gap-2 items-center">
                    <a href="#" className="text-xs font-black text-red-800/40 hover:text-red-800 uppercase tracking-tighter">Forgot Secret Key?</a>
                    <p className="text-sm text-gray-400 font-bold">New here? <span className="text-red-800 cursor-pointer">Register</span></p>
                </div>
            </motion.div>

        </div>
    );
}