const Topbar = () => {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4 flex justify-end">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center">
          <svg className="w-6 h-6 text-blue-900" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <div>
          <div className="font-semibold text-gray-800">Kur Jogja</div>
          <div className="text-xs text-gray-500">Admin</div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
