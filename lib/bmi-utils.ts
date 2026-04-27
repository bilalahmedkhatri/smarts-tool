export type UnitSystem = 'imperial' | 'metric';

export interface BMIInputs {
  unitSystem: UnitSystem;
  weight: number; // lbs or kg
  heightFt: number; // imperial only
  heightIn: number; // imperial only
  heightCm: number; // metric only
  age: number;
  gender: 'male' | 'female';
}

export interface BMIResults {
  bmi: number;
  category: string;
  categoryColor: string;
  healthyWeightRange: {
    min: number;
    max: number;
  };
  ponderalIndex: number;
}

export const BMI_CATEGORIES = [
  { label: 'Underweight', min: 0, max: 18.5, color: '#3b82f6' }, // blue
  { label: 'Normal', min: 18.5, max: 25, color: '#10b981' },    // green
  { label: 'Overweight', min: 25, max: 30, color: '#f59e0b' },  // amber
  { label: 'Obese Class I', min: 30, max: 35, color: '#ef4444' }, // red
  { label: 'Obese Class II', min: 35, max: 40, color: '#b91c1c' }, // dark red
  { label: 'Obese Class III', min: 40, max: 100, color: '#7f1d1d' }, // maroon
];

export function calculateBMI(inputs: BMIInputs): BMIResults {
  let heightM: number;
  let weightKg: number;

  if (inputs.unitSystem === 'imperial') {
    const totalInches = inputs.heightFt * 12 + inputs.heightIn;
    heightM = totalInches * 0.0254;
    weightKg = inputs.weight * 0.453592;
  } else {
    heightM = inputs.heightCm / 100;
    weightKg = inputs.weight;
  }

  const bmi = heightM > 0 ? weightKg / (heightM * heightM) : 0;
  
  const category = BMI_CATEGORIES.find(c => bmi >= c.min && bmi < c.max) || BMI_CATEGORIES[0];

  // Healthy range is BMI 18.5 to 25
  const minHealthyKg = 18.5 * (heightM * heightM);
  const maxHealthyKg = 25 * (heightM * heightM);

  const healthyWeightRange = inputs.unitSystem === 'imperial' 
    ? { min: minHealthyKg / 0.453592, max: maxHealthyKg / 0.453592 }
    : { min: minHealthyKg, max: maxHealthyKg };

  // Ponderal Index = weight (kg) / height^3 (m)
  const ponderalIndex = heightM > 0 ? weightKg / Math.pow(heightM, 3) : 0;

  return {
    bmi: Math.round(bmi * 10) / 10,
    category: category.label,
    categoryColor: category.color,
    healthyWeightRange: {
      min: Math.round(healthyWeightRange.min * 10) / 10,
      max: Math.round(healthyWeightRange.max * 10) / 10,
    },
    ponderalIndex: Math.round(ponderalIndex * 10) / 10,
  };
}
