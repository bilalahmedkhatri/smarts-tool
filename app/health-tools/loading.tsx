export default function HealthLoading() {
  return (
    <div className="max-w-4xl mx-auto animate-pulse py-12">
      <div className="h-10 bg-slate-200 rounded-lg w-1/2 mb-4" />
      <div className="h-4 bg-slate-100 rounded-lg w-1/3 mb-12" />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6 bg-white p-8 rounded-3xl border border-slate-100">
           <div className="h-4 bg-slate-100 rounded w-24" />
           <div className="h-12 bg-slate-50 rounded-xl" />
           <div className="h-4 bg-slate-100 rounded w-24" />
           <div className="h-12 bg-slate-50 rounded-xl" />
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 h-64" />
      </div>
    </div>
  );
}
