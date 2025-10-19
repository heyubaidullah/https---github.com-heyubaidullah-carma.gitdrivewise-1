/**
 * Toyota Models Data
 * Static dataset of Toyota vehicles with pricing, features, and targeting
 */

export interface ToyotaModel {
  id: number;
  modelName: string;
  year: number;
  msrp: number; // Starting price
  monthlyPayment: number; // Estimated at 5% for 60 months with 10% down
  priceRange: string;
  lifestyleTag: string;
  mpg: string;
  features: string[];
  description: string;
  valueRating: number; // 1-10 scale
}

export const TOYOTA_MODELS: ToyotaModel[] = [
  {
    id: 1,
    modelName: 'Toyota Corolla',
    year: 2024,
    msrp: 22000,
    monthlyPayment: 360,
    priceRange: '$22,000 - $28,000',
    lifestyleTag: 'commuter',
    mpg: '31 city / 40 highway',
    features: [
      'Toyota Safety Sense 3.0',
      'Apple CarPlay & Android Auto',
      'LED headlights',
      'Adaptive Cruise Control',
      'Lane Departure Alert',
      '8-inch touchscreen',
    ],
    description: 'Perfect daily driver with legendary reliability and excellent fuel economy. Ideal for commuters and budget-conscious buyers.',
    valueRating: 9,
  },
  {
    id: 2,
    modelName: 'Toyota Camry',
    year: 2024,
    msrp: 28000,
    monthlyPayment: 450,
    priceRange: '$28,000 - $36,000',
    lifestyleTag: 'family',
    mpg: '28 city / 39 highway',
    features: [
      'Spacious interior',
      'Toyota Safety Sense 3.0',
      'Blind Spot Monitoring',
      'Wireless charging',
      'Dual-zone climate control',
      '9-inch touchscreen',
      'Available hybrid option',
    ],
    description: 'Americas best-selling sedan. Comfortable, reliable, and perfect for families. Available in sporty and hybrid variants.',
    valueRating: 9,
  },
  {
    id: 3,
    modelName: 'Toyota RAV4',
    year: 2024,
    msrp: 30000,
    monthlyPayment: 485,
    priceRange: '$30,000 - $42,000',
    lifestyleTag: 'adventure',
    mpg: '27 city / 35 highway',
    features: [
      'All-Wheel Drive',
      'Adventure-ready design',
      'Large cargo space',
      'Available hybrid/plug-in hybrid',
      'Off-road capability',
      'Power liftgate',
      'Roof rails included',
    ],
    description: 'Best-selling SUV in America. Versatile, capable, and perfect for adventures. Available with hybrid technology for better fuel economy.',
    valueRating: 10,
  },
  {
    id: 4,
    modelName: 'Toyota Prius',
    year: 2024,
    msrp: 28000,
    monthlyPayment: 450,
    priceRange: '$28,000 - $35,000',
    lifestyleTag: 'eco',
    mpg: '57 city / 56 highway',
    features: [
      'Industry-leading fuel economy',
      'Hybrid powertrain',
      'Modern aerodynamic design',
      '12.3-inch touchscreen',
      'Solar roof option',
      'Low emissions',
    ],
    description: 'The hybrid pioneer. Unbeatable fuel economy and eco-friendly design. Perfect for environmentally conscious drivers.',
    valueRating: 8,
  },
  {
    id: 5,
    modelName: 'Toyota Highlander',
    year: 2024,
    msrp: 38000,
    monthlyPayment: 610,
    priceRange: '$38,000 - $52,000',
    lifestyleTag: 'family',
    mpg: '21 city / 29 highway',
    features: [
      '3-row seating (up to 8 passengers)',
      'V6 engine power',
      'Available hybrid option',
      'Premium interior materials',
      'Advanced safety features',
      'Towing capacity up to 5,000 lbs',
      'Panoramic moonroof',
    ],
    description: 'Premium family SUV with three rows. Combines luxury, space, and capability. Perfect for growing families and road trips.',
    valueRating: 8,
  },
  {
    id: 6,
    modelName: 'Toyota Tacoma',
    year: 2024,
    msrp: 32000,
    monthlyPayment: 515,
    priceRange: '$32,000 - $48,000',
    lifestyleTag: 'work',
    mpg: '20 city / 23 highway',
    features: [
      'Legendary off-road capability',
      'Available TRD Off-Road package',
      'Towing up to 6,800 lbs',
      'Durable truck bed',
      '4WD available',
      'Multi-Terrain Select',
    ],
    description: 'Legendary midsize truck. Built for work and play. Unmatched reliability and resale value in its class.',
    valueRating: 9,
  },
  {
    id: 7,
    modelName: 'Toyota Corolla Cross',
    year: 2024,
    msrp: 25000,
    monthlyPayment: 405,
    priceRange: '$25,000 - $32,000',
    lifestyleTag: 'commuter',
    mpg: '32 city / 37 highway',
    features: [
      'Compact SUV versatility',
      'Excellent fuel economy',
      'Available AWD',
      'Modern tech features',
      'Easy to park',
      'Practical cargo space',
    ],
    description: 'Perfect blend of SUV capability and Corolla efficiency. Ideal for city dwellers who need extra space.',
    valueRating: 8,
  },
  {
    id: 8,
    modelName: 'Toyota 4Runner',
    year: 2024,
    msrp: 42000,
    monthlyPayment: 675,
    priceRange: '$42,000 - $55,000',
    lifestyleTag: 'adventure',
    mpg: '16 city / 19 highway',
    features: [
      'Body-on-frame construction',
      'Serious off-road capability',
      'Available TRD Pro package',
      '7-passenger seating',
      'V6 power',
      'Low range 4WD',
      'Towing up to 5,000 lbs',
    ],
    description: 'Go-anywhere SUV built for serious adventures. Retains truck-like durability with SUV comfort.',
    valueRating: 7,
  },
  {
    id: 9,
    modelName: 'Toyota Camry Hybrid',
    year: 2024,
    msrp: 30000,
    monthlyPayment: 485,
    priceRange: '$30,000 - $38,000',
    lifestyleTag: 'eco',
    mpg: '51 city / 53 highway',
    features: [
      'Impressive hybrid fuel economy',
      'Same space as regular Camry',
      'Smooth and quiet ride',
      'No charging required',
      'All-wheel drive available',
      'Premium features standard',
    ],
    description: 'Get Camry comfort with Prius-like fuel economy. No compromises, just savings at the pump.',
    valueRating: 9,
  },
  {
    id: 10,
    modelName: 'Toyota Sienna',
    year: 2024,
    msrp: 38000,
    monthlyPayment: 610,
    priceRange: '$38,000 - $52,000',
    lifestyleTag: 'family',
    mpg: '36 combined',
    features: [
      'Hybrid-only minivan',
      '8-passenger seating',
      'Sliding doors for easy access',
      'Available AWD',
      'Entertainment system',
      'Incredible cargo flexibility',
      'Best-in-class fuel economy',
    ],
    description: 'The only hybrid minivan in America. Maximum versatility for families with exceptional fuel economy.',
    valueRating: 8,
  },
  {
    id: 11,
    modelName: 'Toyota Crown',
    year: 2024,
    msrp: 42000,
    monthlyPayment: 675,
    priceRange: '$42,000 - $55,000',
    lifestyleTag: 'luxury',
    mpg: '29 combined',
    features: [
      'Premium sedan/crossover hybrid',
      'Turbocharged hybrid powertrain',
      'Luxurious interior',
      'Advanced technology',
      'Standard AWD',
      'Unique elevated design',
    ],
    description: 'Luxury meets efficiency in Toyotas premium hybrid sedan. Sophisticated style for discerning buyers.',
    valueRating: 7,
  },
  {
    id: 12,
    modelName: 'Toyota Tundra',
    year: 2024,
    msrp: 40000,
    monthlyPayment: 645,
    priceRange: '$40,000 - $75,000',
    lifestyleTag: 'work',
    mpg: '18 city / 24 highway',
    features: [
      'Full-size truck capability',
      'Twin-turbo V6 hybrid',
      'Towing up to 12,000 lbs',
      'Available TRD Pro',
      'Spacious crew cab',
      'Advanced towing tech',
      'Hybrid efficiency for a full-size truck',
    ],
    description: 'Full-size capability with modern hybrid efficiency. Built to handle the toughest jobs.',
    valueRating: 8,
  },
];

/**
 * Get models by lifestyle category
 */
export function getModelsByLifestyle(lifestyle: string): ToyotaModel[] {
  return TOYOTA_MODELS.filter((model) =>
    model.lifestyleTag.toLowerCase().includes(lifestyle.toLowerCase())
  );
}

/**
 * Get models within budget
 */
export function getModelsByBudget(monthlyBudget: number, tolerance = 1.1): ToyotaModel[] {
  return TOYOTA_MODELS.filter((model) => model.monthlyPayment <= monthlyBudget * tolerance);
}

/**
 * Get model by name
 */
export function getModelByName(name: string): ToyotaModel | undefined {
  return TOYOTA_MODELS.find((model) =>
    model.modelName.toLowerCase().includes(name.toLowerCase())
  );
}
