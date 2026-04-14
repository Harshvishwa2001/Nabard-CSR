'use client'
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const router = useRouter();
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState('');

  // State for credentials
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleChange = (e) => {
    const { type, value } = e.target;
    setError(''); // Clear error on type
    setCredentials(prev => ({
      ...prev,
      [type]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Hardcoded Validation
    if (credentials.email === 'company@gmail.com' && credentials.password === 'Company@123') {
      router.push('/dashboard');
    } else {
      setError('Invalid credentials. Please try again.');
    }
  }

  return (
    <>
      <div className='flex flex-col lg:flex-row items-center justify-between min-h-screen py-6 overflow-hidden'>
        {/* Part 1 */}
        <div className="relative left-16">
          <Image src={'/image/logo-nabard.png'} alt="logo" width={100} height={100} className="w-16 md:w-18" />
          <div className="space-y-6 md:w-xl tracking-wide">
            <h1 className="relative top-4 font-semibold text-2xl md:text-[30px] leading-tight md:leading-10">Welcome to <br />Nabard - CSR Portal</h1>
            <p className="mt-4 text-base md:text-[16px] text-[#313957]">Manage CSR Projects with Transparency & Efficiency. <br />An end-to-end platform for CSR project lifecycle</p>
            <div className="space-x-2">
              <button onClick={() => router.push('/login-admin')} className="py-1 px-6 bg-[#EDEDED] rounded-[58px] text-[#8897AD]">Admin</button>
              <button onClick={() => router.push('/')} className="py-1 px-6 bg-[#0066FF] rounded-[58px] text-white">Company</button>
            </div>
            {/* form login */}
            <div className="w-full">
              <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
                {/* Email Field */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-700">Email</label>
                  <input
                    type="email"
                    value={credentials.email}
                    onChange={handleChange}
                    className="w-full h-10 text-sm px-4 py-2 bg-[#F7FBFF] border border-slate-200 text-slate-600 rounded-md outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-[#8897AD]"
                    placeholder="your@company.com" required
                  />
                </div>

                {/* Password Field */}
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-slate-700">Password</label>
                  <input
                    type="password"
                    value={credentials.password}
                    onChange={handleChange}
                    className="w-full h-10 text-sm px-4 py-2 bg-[#F7FBFF] border border-slate-200 text-slate-600 rounded-md outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-[#8897AD]"
                    placeholder="Enter your password" required
                  />
                  <div className="flex justify-between items-center py-2">
                    {error && <p className="text-red-500 text-xs">{error}</p>}
                    <p className="ml-auto text-sm text-[#8897AD] cursor-pointer">Forgot Password?</p>
                  </div>
                </div>

                <button type="submit" className="flex items-center justify-center gap-2 w-full bg-[#F7FBFF] border border-blue-400 text-[#0066FF] hover:bg-blue-700 hover:text-white py-1.5 rounded-md transition-colors">
                  Sign In <ArrowRight size={16} className="font-bold" />
                </button>
              </form>
              <p onClick={() => router.push('/register')} className="text-[#0066FF] text-sm mt-6 text-center cursor-pointer">New here? Register your company</p>
              <p className="text-[#8897AD] text-[12px] mt-2 text-center uppercase">Secure login Powered by Nabard</p>
            </div>
          </div>
        </div>
        {/* Part 2 */}
        <div className="">
          <Image
            src={'/image/A2.png'}
            alt="banner"
            width={600}
            height={600}
            priority
            className={`
                md:w-140 lg:min-w-full h-auto object-contain transition-all duration-1000 ease-out drop-shadow-2xl
                ${isLoaded ? 'translate-x-0 opacity-100 scale-100' : 'translate-x-12 opacity-0 scale-95'}
            `}
        />
        </div>
      </div>
    </>
  );
}