import RelatedCalculators from './RelatedCalculators';

interface TaxRelatedCalculatorsProps {
  currentPath: string;
}

export default function TaxRelatedCalculators({ currentPath }: TaxRelatedCalculatorsProps) {
  return (
    <RelatedCalculators
      currentPath={currentPath}
      title="Related Tax & Income Calculators"
      subtitle="Connect your tax strategy. Compare income brackets, calculate capital gains exposure, and forecast your take-home paycheck."
    />
  );
}
