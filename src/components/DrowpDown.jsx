const DrowpDown = ({ title, countries, country, setCountry}) => {
  return (
    <div className="flex-1">
      <label className="text-sm">{title}</label>

      <select
        value={country}
        onChange={(e)=>setCountry(e.target.value)}
        id="from-currency"
        className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700"
      >
        {countries &&
          Object.entries(countries).map(([code, name]) => (
            <option key={code} value={code}>
              {code}
            </option>
          ))}
      </select>
    </div>
  );
};

export default DrowpDown;
