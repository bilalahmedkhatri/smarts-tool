export default function InvestingLoading() {
  return (
    <div className="max-w-4xl mx-auto animate-pulse">
      <div className="h-10 bg-slate-200 rounded-lg w-2/3 mb-4" />
      <div className="h-4 bg-slate-100 rounded-lg w-1/2 mb-12" />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 space-y-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="space-y-2">
              <div className="h-3 bg-slate-100 rounded w-24" />
              <div className="h-12 bg-slate-50 rounded-xl" />
            </div>
          ))}
        </div>
        <div className="bg-slate-900 rounded-3xl p-8 h-[400px]" />
      </div>
    </div>
  );
}
