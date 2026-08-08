export interface RetirementOpportunityCostInputs {
  currentAge: number;
  earlyClaimAge: number;
  lateClaimAge: number;
  earlyBenefit: number;
  lateBenefit: number;
  marketReturnRate: number;
  lifeExpectancy: number;
}

export interface YearlyData {
  age: number;
  earlyValue: number;
  lateValue: number;
  difference: number;
}

export interface RetirementOpportunityCostResults {
  yearlyData: YearlyData[];
  crossoverAge: number | null;
  totalEarlyValue: number;
  totalLateValue: number;
  lateWins: boolean;
}

export function calculateRetirementOpportunityCost(
  inputs: RetirementOpportunityCostInputs
): RetirementOpportunityCostResults {
  const {
    currentAge,
    earlyClaimAge,
    lateClaimAge,
    earlyBenefit,
    lateBenefit,
    marketReturnRate,
    lifeExpectancy,
  } = inputs;

  const yearlyData: YearlyData[] = [];
  let earlyValue = 0;
  let lateValue = 0;
  let crossoverAge: number | null = null;
  const annualReturnRate = marketReturnRate / 100;

  for (let age = currentAge; age <= lifeExpectancy; age++) {
    // Grow existing investments before adding new contributions
    earlyValue *= (1 + annualReturnRate);
    lateValue *= (1 + annualReturnRate);

    // Add this year's benefits
    if (age >= earlyClaimAge) {
      // Simplification: assuming benefit is added at the end of the year
      earlyValue += earlyBenefit * 12;
    }

    if (age >= lateClaimAge) {
      lateValue += lateBenefit * 12;
    }

    yearlyData.push({
      age,
      earlyValue,
      lateValue,
      difference: lateValue - earlyValue,
    });

    // Check for crossover (when late strategy overtakes early strategy)
    if (crossoverAge === null && lateValue > earlyValue && age > lateClaimAge) {
      crossoverAge = age;
    }
  }

  const finalEarly = yearlyData.length > 0 ? yearlyData[yearlyData.length - 1].earlyValue : 0;
  const finalLate = yearlyData.length > 0 ? yearlyData[yearlyData.length - 1].lateValue : 0;

  return {
    yearlyData,
    crossoverAge,
    totalEarlyValue: finalEarly,
    totalLateValue: finalLate,
    lateWins: finalLate > finalEarly,
  };
}
