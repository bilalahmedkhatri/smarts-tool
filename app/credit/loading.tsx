export default function CreditLoading() {
  return (
    <div className="max-w-4xl mx-auto animate-pulse">
      <div className="h-10 bg-slate-200 rounded-lg w-1/2 mb-4" />
      <div className="h-4 bg-slate-100 rounded-lg w-1/3 mb-12" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 h-32" />
        ))}
      </div>
      
      <div className="mt-8 bg-white p-8 rounded-3xl border border-slate-100 h-64" />
    </div>
  );
}
