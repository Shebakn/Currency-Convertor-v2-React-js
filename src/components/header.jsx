
const Header = ({ dark, setDark })=>{
    return(
        <header className="mb-6">
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-semibold">محول العملات</h1>
                <button
                onClick={() => setDark(!dark)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700"
                >
                    <svg viewBox="0 0 24 24" className="w-5 h-5">
                        <path
                        fill="currentColor"
                        d="M12 4a1 1 0 0 1 1 1V7a1 1 0 0 1-2 0V5a1 1 0 0 1 1-1Zm0 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8-5a1 1 0 0 1 1 1h2a1 1 0 0 1 0 2h-2a1 1 0 0 1-1-1 1 1 0 0 1 1-1ZM3 12a1 1 0 0 1-1 1H0a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1Zm15.66 6.66a1 1 0 0 1 1.41 0l1.42 1.42a1 1 0 0 1-1.42 1.41l-1.41-1.41a1 1 0 0 1 0-1.42ZM4.93 4.93a1 1 0 0 1 1.41 0L7.76 6.34A1 1 0 0 1 6.34 7.76L4.93 6.34a1 1 0 0 1 0-1.41Zm0 14.14a1 1 0 0 1 1.41 0l1.41 1.41A1 1 0 0 1 6.34 22.9l-1.41-1.41a1 1 0 0 1 0-1.41ZM19.07 4.93a1 1 0 0 1 1.41 0 1 1 0 0 1 0 1.41l-1.41 1.41A1 1 0 0 1 17.66 6.34l1.41-1.41Z"
                        />
                    </svg>
                </button>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                قالب تحويل العملات باستخدام tailwin css
            </p>
        </header>
    );
}

export default Header;