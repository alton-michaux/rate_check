export interface CardAPR {
  purchase: string;
  balanceTransfer: string;
  cashAdvance: string;
  penalty?: string;
}

export interface CardFees {
  annual: string;
  foreignTransaction: string;
  latePayment: string;
  balanceTransfer: string;
}

export interface CardRewards {
  baseEarnRate: string;
  bonusCategories: string[];
  welcomeOffer?: string;
  rewardsExpiry?: string;
}

export interface CardEligibility {
  minCreditScore?: string;
  incomeRequirement?: string;
  creditLimitRange?: string;
}

export interface CreditCard {
  id: string;
  name: string;
  issuer: string;
  network: string;
  apr: CardAPR;
  fees: CardFees;
  rewards: CardRewards;
  eligibility: CardEligibility;
  imageUrl?: string;
}
