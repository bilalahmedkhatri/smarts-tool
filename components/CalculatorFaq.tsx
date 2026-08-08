import Link from 'next/link';

export default function CalculatorFaq({ faqs }: { faqs: { question: string; answer: string }[] }) {
  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="mt-12 border-t border-slate-200 pt-8">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h2>
      <dl className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="border border-slate-200 rounded-xl p-5 bg-white shadow-sm">
            <dt className="font-semibold text-slate-900 text-lg mb-2">{faq.question}</dt>
            <dd className="text-slate-600 leading-relaxed">{faq.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}