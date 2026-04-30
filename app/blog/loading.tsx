export default function BlogLoading() {
  return (
    <div className="max-w-3xl mx-auto py-12 px-4 animate-pulse">
      <div className="h-4 bg-slate-100 rounded w-24 mb-8" />
      <div className="space-y-4 mb-12">
        <div className="h-10 bg-slate-200 rounded-xl w-full" />
        <div className="h-10 bg-slate-200 rounded-xl w-3/4" />
      </div>
      
      <div className="space-y-6">
        <div className="h-4 bg-slate-100 rounded w-full" />
        <div className="h-4 bg-slate-100 rounded w-full" />
        <div className="h-4 bg-slate-100 rounded w-5/6" />
        <div className="h-4 bg-slate-100 rounded w-full" />
        <div className="h-6 bg-slate-200 rounded w-1/2 mt-12 mb-6" />
        <div className="h-4 bg-slate-100 rounded w-full" />
        <div className="h-4 bg-slate-100 rounded w-4/5" />
      </div>
    </div>
  );
}
