import { useState } from 'react';
import { ClipboardList, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import users from "../data/users"

const Login = ({ onLogin }) => {

    const [showPassword, setShowPassword] = useState(false);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        const user = users.find((user) => user.email === email);
        if (!user || user.password !== password) {
            setError("Invalid email or password");
            return;
        }
        setError("");
        onLogin(user);

    }

    return (
        <div className="min-h-screen bg-[#05070a] flex items-center justify-center ">

            <div className="w-full max-w-lg rounded-3xl border border-green-400 bg-[#05070a] flex flex-col items-center ">

                <ClipboardList size={70} strokeWidth={1.8} className='text-green-400 mt-8' />
                <h1 className='mt-6 text-4xl font-bold text-white'>Task<span className='text-green-400'>Flow</span></h1>
                <p className='text-gray-300 text-center mt-3 text-base'>Welcome back! Please login to continue.</p>

                <form onSubmit={handleLogin} className="mt-8 flex w-full flex-col items-center">
                    <div className='mt-8 flex items-center gap-3 border border-green-400 w-[90%] px-5 py-3 rounded-full'>
                        <Mail size={24} className='text-gray-300 shrink-0' />
                        <input type="email" value={email} onChange={(e) => {
                            setEmail(e.target.value)
                        }} placeholder='Enter your email' className='text-white bg-transparent outline-none w-full placeholder:text-gray-400' />
                    </div>

                    <div className='mt-5 flex items-center w-[90%] gap-3 rounded-full border border-green-400 px-5 py-3'>
                        <Lock size={24} className='shrink-0 text-gray-300' />
                        <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => {
                            setPassword(e.target.value)
                        }} placeholder='Enter your password' className='text-white bg-transparent outline-none w-full placeholder:text-gray-400' />
                        <button type="button" onClick={() =>
                            setShowPassword(!showPassword)
                        }
                            className='shrink-0 text-gray-300'>
                            {showPassword ? <EyeOff size={24} /> : <Eye size={24} />}
                        </button>
                    </div>

                    {error && (
                        <p className='mt-4 text-sm text-red-400'>
                            {error}
                        </p>
                    )}

                    <button type="submit" className='mt-8 mb-10  w-[30%] rounded-full bg-green-400 py-3 text-lg font-bold text-white transition duration-300 hover:bg-green-500 active:scale-90'>Log in</button>
                </form>

            </div>

        </div>
    )
}

export default Login

