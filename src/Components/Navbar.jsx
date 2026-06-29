import sdLogo from '../assets/Images/SD.png'

const Navbar = () => {
  return (
    <>
      {/* =================🌟 Header ================= */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
          {/* System name */}
          <div className="flex flex-col items-center">
            {/* <h1 className="text-xl font-bold text-blue-600">SD System</h1> */}
            <img src={sdLogo} className="w-15 rounded-xl"alt="" />
            <p className="text-sm text-slate-500">System Development</p>
          </div>

          {/* User profile icon */}
          {/* <button className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-blue-50 transition">
            <span className="material-symbols-outlined text-slate-700">
              account_circle
            </span>
          </button> */}
        </div>
      </header>
    </>
  );
}

export default Navbar;
