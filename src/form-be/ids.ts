export const PERSONAL_IDS = {
  SECTION: "personal",
  CURRENT_STATUS: "current-status",
  ASSESSMENT_TYPE: "assessment-type",
  TAX_BORNE_EMPLOYER: "tax-borne-employer",
  ACCOUNT_OUTSIDE_MALAYSIA: "account-outside-malaysia",
  DISPOSAL_PROPERTY: "disposal-property",
} as const;

export const CURRENT_STATUS_OPTIONS = {
  SINGLE: "single",
  MARRIED: "married",
  DIVORCED_WIDOWED: "divorced-widowed",
} as const;

export const ASSESSMENT_TYPE_OPTIONS = {
  JOINT: "joint",
  SEPARATE: "separate",
  SELF_SPOUSE_NO_INCOME: "self-spouse-no-income",
} as const;

export const INCOME_IDS = {
  SECTION: "income",
  EMPLOYMENT_COUNT: "employment-count",
  EMPLOYMENT_INCOME: "employment-income",
  DIVIDENDS_INCOME: "dividends-income",
  RENTAL_INCOME: "rental-income",
  OTHER_INCOME: "other-income",
  NON_MALAYSIA_INCOME: "non-malaysia-income",
  SPOUSE_INCOME: "spouse-income",
} as const;

export const DONATIONS_IDS = {
  SECTION: "donations",
  SECTION_DETAILS: "donations-details",
  HAS_DONATIONS: "has-donations",
  GOVERNMENT_GIFTS: "government-gifts",
  NATIONAL_STATE_ART_GALLERY: "national-state-art-gallery",
  ARTEFACTS_AND_PAINTINGS: "artefacts-and-paintings",
  DISABILITY_FACILITIES: "disability-facilities",
  LIBRARY_FACILITIES: "library-facilities",
  MEDICAL_EQUIPMENT: "medical-equipment",
  // F2 Section
  F2_SECTION: "donations-f2",
  F2_APPROVED_INSTITUTIONS: "approved-institutions",
  F2_SPORTS_ACTIVITIES: "sports-activities",
  F2_NATIONAL_INTEREST_PROJECTS: "national-interest-projects",
  F2_WAKAF_OR_ENDOWMENT: "wakaf-or-endowment",
} as const;

export const RELIEF_IDS = {
  SECTION: "relief",
  ANGEL_INVESTOR: "angel-investor",
  INDIVIDUAL: "individual",
  SUPPORTING_EQUIPMENT: "supporting-equipment",
  DISABLED_INDIVIDUAL: "disabled-individual",

  // Parents
  PARENT_SECTION: "parent",
  PARENT_MEDICAL: "parent-medical",
  PARENT_MEDICAL_EXAM: "parent-medical-exam",

  // Education
  EDUCATION_SECTION: "education",
  EDUCATION_FEES_SKILLS: "education-fees-skills",
  EDUCATION_FEES_DEGREE: "education-fees-degree",
  UPSKILLING_FEES: "upskilling-fees",

  // Medical
  MEDICAL_SECTION: "medical",
  // Medical - Expense
  MEDICAL_EXPENSE_SECTION: "medical-expense",
  SERIOUS_DISEASES: "serious-diseases",
  FERTILITY_TREATMENT: "fertility-treatment",
  VACCINATIONS: "vaccinations",
  DENTAL_TREATMENT: "dental-treatment",
  // Medical - Exams
  MEDICAL_EXAM_SECTION: "medical-exam",
  MEDICAL_EXAMINATION: "medical-examination",
  COVID_TESTS: "covid-tests",
  MENTAL_HEALTH: "mental-health",
  // Medical - Child Disability
  CHILD_DISABILITY_SECTION: "child-disability",
  LEARNING_DISABILITY: "learning-disability",
  DISABILITY_INTERVENTION: "disability-intervention",

  // Lifestyle
  LIFESTYLE_SECTION: "lifestyle",
  BOOKS_PUBLICATIONS: "books-publications",
  TECH_DEVICES: "tech-devices",
  INTERNET_SUBSCRIPTION: "internet-subscription",
  HOBBY_COURSES: "hobby-courses",

  // Sports
  SPORTS_SECTION: "sports",
  SPORTS_EQUIPMENT: "sports-equipment",
  SPORTS_FACILITY_FEES: "sports-facility-fees",
  COMPETITION_FEES: "competition-fees",
  GYM_SPORTS_TRAINING: "gym-sports-training",

  // Family
  FAMILY_SECTION: "family",
  BREASTFEEDING_EQUIPMENT: "breastfeeding-equipment",
  CHILD_CARE_FEES: "child-care-fees",
  SSPN: "sspn",
  SPOUSE: "spouse",
  ALIMONY: "alimony",
  DISABLED_SPOUSE: "disabled-spouse",
  CHILD: "child",

  // Insurance
  INSURANCE_SECTION: "insurance",
  LIFE_INSURANCE_EPF: "life-insurance-epf",
  EPF_APPROVED_SCHEMES: "epf-approved-schemes",
  PRS_ANNUITY: "prs-annuity",
  EDUCATION_MEDICAL_INSURANCE: "education-medical-insurance",
  SOCSO_EIS: "socso-eis",

  // Other
  OTHER_SECTION: "other-reliefs",
  SUSTAINABILITY: "sustainability",
  EV_CHARGING_FACILITY: "ev-charging-facility",
  FOOD_WASTE: "food-waste",
  RESIDENTIAL_INTEREST: "residential-interest",
  RESIDENTIAL_INTEREST_500000: "residential-interest-500000",
  RESIDENTIAL_INTEREST_750000: "residential-interest-750000",
} as const;

export const REBATE_IDS = {
  SECTION: "rebate",

  // Low Income
  LOW_INCOME_SECTION: "low-income-rebate",
  SELF: "self-rebate",
  SPOUSE: "spouse-rebate",

  // Other
  ZAKAT_FITRAH: "zakat-fitrah",
  DEPARTURE_LEVY: "departure-levy",
} as const;

export const OTHER_IDS = {
  SECTION: "other-deductions-relief",
  SECTION_110: "section-110-tax-deduction",
  SECTION_132_133: "section-132-133-tax-relief",
} as const;

export const PAID_IDS = {
  SECTION: "tax-paid",
  MTD: "monthly-tax-deductions-mtd",
  SECTION_107D: "section-107d",
  SELF_INSTALMENTS: "self-instalments",
} as const;

export const GlobalCalculations = {
  AGGREGATE_INCOME: "aggregate-income",
  TOTAL_RELIEF: "total-relief",
  TOTAL_DEDUCTIBLE: "total-deductible",
  CHARGEABLE_INCOME: "chargeable-income",

  TAX_ON_FIRST: "tax-on-first",
  TAX_ON_RATE: "tax-on-rate",
  TAX_RATE: "tax-rate",
  TAX_RATE_BALANCE: "tax-rate-balance",
  TOTAL_TAX: "total-tax",

  TOTAL_REBATE: "total-rebate",
  TAX_CHARGED: "tax-charged",
  TOTAL_DEDUCTIONS: "total-deductions",
  TAX_PAYABLE: "tax-payable",
  BALANCE_TAX: "balance-tax",
  PAYMENT_MADE: "payment-made",
} as const;
