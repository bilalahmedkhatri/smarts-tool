export default function LoansLoading() {
  return (
    <div className="max-w-4xl mx-auto animate-pulse">
      <div className="h-10 bg-slate-200 rounded-lg w-2/3 mb-4" />
      <div className="h-4 bg-slate-100 rounded-lg w-1/2 mb-12" />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 space-y-6">
            <div className="space-y-2">
              <div className="h-3 bg-slate-100 rounded w-24" />
              <div className="h-12 bg-slate-50 rounded-xl" />
            </div>
            <div className="space-y-2">
              <div className="h-3 bg-slate-100 rounded w-24" />
              <div className="h-12 bg-slate-50 rounded-xl" />
            </div>
            <div className="space-y-2">
              <div className="h-3 bg-slate-100 rounded w-24" />
              <div className="h-12 bg-slate-50 rounded-xl" />
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 h-48" />
          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 h-48" />
        </div>
      </div>
    </div>
  );
}
