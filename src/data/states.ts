/**
 * Centralized US States SEO & Tax Status Database for LocalPaycheck.com
 * Contains all 50 United States with custom slugs, codes, tax classification, cities,
 * and pre-packaged dynamic metadata for high-performance programmatic SEO.
 */

export interface StateSEOConfig {
  slug: string;
  code: string;
  name: string;
  taxType: 'progressive' | 'flat' | 'none';
  hasStateIncomeTax: boolean;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  popularCities: string[];
  relatedTools: string[];
  stateTaxNote: string;
}

// 50 US States definition list
const rawStatesData: Array<{
  slug: string;
  code: string;
  name: string;
  taxType: 'progressive' | 'flat' | 'none';
  hasStateIncomeTax: boolean;
  cities: string[];
  customNote?: string;
}> = [
  { slug: 'alabama', code: 'AL', name: 'Alabama', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Birmingham', 'Montgomery', 'Mobile', 'Huntsville', 'Tuscaloosa'] },
  { slug: 'alaska', code: 'AK', name: 'Alaska', taxType: 'none', hasStateIncomeTax: false, cities: ['Anchorage', 'Fairbanks', 'Juneau', 'Badger', 'Knik-Fairview'] },
  { slug: 'arizona', code: 'AZ', name: 'Arizona', taxType: 'flat', hasStateIncomeTax: true, cities: ['Phoenix', 'Tucson', 'Mesa', 'Chandler', 'Scottsdale'] },
  { slug: 'arkansas', code: 'AR', name: 'Arkansas', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Little Rock', 'Fort Smith', 'Fayetteville', 'Springdale', 'Jonesboro'] },
  { slug: 'california', code: 'CA', name: 'California', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Los Angeles', 'San Diego', 'San Jose', 'San Francisco', 'Sacramento'] },
  { slug: 'colorado', code: 'CO', name: 'Colorado', taxType: 'flat', hasStateIncomeTax: true, cities: ['Denver', 'Colorado Springs', 'Aurora', 'Fort Collins', 'Lakewood'] },
  { slug: 'connecticut', code: 'CT', name: 'Connecticut', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Bridgeport', 'New Haven', 'Stamford', 'Hartford', 'Waterbury'] },
  { slug: 'delaware', code: 'DE', name: 'Delaware', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Wilmington', 'Dover', 'Newark', 'Middletown', 'Smyrna'] },
  { slug: 'florida', code: 'FL', name: 'Florida', taxType: 'none', hasStateIncomeTax: false, cities: ['Miami', 'Tampa', 'Orlando', 'Jacksonville', 'Tallahassee'] },
  { slug: 'georgia', code: 'GA', name: 'Georgia', taxType: 'flat', hasStateIncomeTax: true, cities: ['Atlanta', 'Augusta', 'Columbus', 'Macon', 'Savannah'] },
  { slug: 'hawaii', code: 'HI', name: 'Hawaii', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Honolulu', 'East Honolulu', 'Pearl City', 'Hilo', 'Kailua'] },
  { slug: 'idaho', code: 'ID', name: 'Idaho', taxType: 'flat', hasStateIncomeTax: true, cities: ['Boise', 'Meridian', 'Nampa', 'Idaho Falls', 'Caldwell'] },
  { slug: 'illinois', code: 'IL', name: 'Illinois', taxType: 'flat', hasStateIncomeTax: true, cities: ['Chicago', 'Aurora', 'Naperville', 'Joliet', 'Rockford'] },
  { slug: 'indiana', code: 'IN', name: 'Indiana', taxType: 'flat', hasStateIncomeTax: true, cities: ['Indianapolis', 'Fort Wayne', 'Evansville', 'South Bend', 'Carmel'] },
  { slug: 'iowa', code: 'IA', name: 'Iowa', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Des Moines', 'Cedar Rapids', 'Davenport', 'Sioux City', 'Iowa City'] },
  { slug: 'kansas', code: 'KS', name: 'Kansas', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Wichita', 'Overland Park', 'Kansas City', 'Olathe', 'Topeka'] },
  { slug: 'kentucky', code: 'KY', name: 'Kentucky', taxType: 'flat', hasStateIncomeTax: true, cities: ['Louisville', 'Lexington', 'Bowling Green', 'Owensboro', 'Covington'] },
  { slug: 'louisiana', code: 'LA', name: 'Louisiana', taxType: 'progressive', hasStateIncomeTax: true, cities: ['New Orleans', 'Baton Rouge', 'Shreveport', 'Metairie', 'Lafayette'] },
  { slug: 'maine', code: 'ME', name: 'Maine', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Portland', 'Lewiston', 'Bangor', 'South Portland', 'Auburn'] },
  { slug: 'maryland', code: 'MD', name: 'Maryland', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Baltimore', 'Columbia', 'Germantown', 'Silver Spring', 'Waldorf'] },
  { slug: 'massachusetts', code: 'MA', name: 'Massachusetts', taxType: 'flat', hasStateIncomeTax: true, cities: ['Boston', 'Worcester', 'Springfield', 'Cambridge', 'Lowell'] },
  { slug: 'michigan', code: 'MI', name: 'Michigan', taxType: 'flat', hasStateIncomeTax: true, cities: ['Detroit', 'Grand Rapids', 'Warren', 'Sterling Heights', 'Ann Arbor'] },
  { slug: 'minnesota', code: 'MN', name: 'Minnesota', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Minneapolis', 'St. Paul', 'Rochester', 'Duluth', 'Bloomington'] },
  { slug: 'mississippi', code: 'MS', name: 'Mississippi', taxType: 'flat', hasStateIncomeTax: true, cities: ['Jackson', 'Gulfport', 'Southaven', 'Biloxi', 'Hattiesburg'] },
  { slug: 'missouri', code: 'MO', name: 'Missouri', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Kansas City', 'St. Louis', 'Springfield', 'Columbia', 'Independence'] },
  { slug: 'montana', code: 'MT', name: 'Montana', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Billings', 'Missoula', 'Great Falls', 'Bozeman', 'Helena'] },
  { slug: 'nebraska', code: 'NE', name: 'Nebraska', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Omaha', 'Lincoln', 'Bellevue', 'Grand Island', 'Kearney'] },
  { slug: 'nevada', code: 'NV', name: 'Nevada', taxType: 'none', hasStateIncomeTax: false, cities: ['Las Vegas', 'Henderson', 'Reno', 'North Las Vegas', 'Sparks'] },
  { slug: 'new-hampshire', code: 'NH', name: 'New Hampshire', taxType: 'none', hasStateIncomeTax: false, customNote: 'New Hampshire has no state individual wage income tax. Capital gains and interest have special transition rules but salary withholding is $0.' , cities: ['Manchester', 'Nashua', 'Concord', 'Derry', 'Dover'] },
  { slug: 'new-jersey', code: 'NJ', name: 'New Jersey', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Newark', 'Jersey City', 'Paterson', 'Elizabeth', 'Trenton'] },
  { slug: 'new-mexico', code: 'NM', name: 'New Mexico', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Albuquerque', 'Las Cruces', 'Rio Rancho', 'Santa Fe', 'Roswell'] },
  { slug: 'new-york', code: 'NY', name: 'New York', taxType: 'progressive', hasStateIncomeTax: true, cities: ['New York City', 'Buffalo', 'Rochester', 'Yonkers', 'Syracuse'] },
  { slug: 'north-carolina', code: 'NC', name: 'North Carolina', taxType: 'flat', hasStateIncomeTax: true, cities: ['Charlotte', 'Raleigh', 'Greensboro', 'Durham', 'Winston-Salem'] },
  { slug: 'north-dakota', code: 'ND', name: 'North Dakota', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Fargo', 'Bismarck', 'Grand Forks', 'Minot', 'West Fargo'] },
  { slug: 'ohio', code: 'OH', name: 'Ohio', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Columbus', 'Cleveland', 'Cincinnati', 'Toledo', 'Akron'] },
  { slug: 'oklahoma', code: 'OK', name: 'Oklahoma', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Oklahoma City', 'Tulsa', 'Norman', 'Broken Arrow', 'Edmond'] },
  { slug: 'oregon', code: 'OR', name: 'Oregon', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Portland', 'Eugene', 'Salem', 'Gresham', 'Hillsboro'] },
  { slug: 'pennsylvania', code: 'PA', name: 'Pennsylvania', taxType: 'flat', hasStateIncomeTax: true, cities: ['Philadelphia', 'Pittsburgh', 'Allentown', 'Erie', 'Reading'] },
  { slug: 'rhode-island', code: 'RI', name: 'Rhode Island', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Providence', 'Warwick', 'Cranston', 'Pawtucket', 'East Providence'] },
  { slug: 'south-carolina', code: 'SC', name: 'South Carolina', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Charleston', 'Columbia', 'North Charleston', 'Mount Pleasant', 'Rock Hill'] },
  { slug: 'south-dakota', code: 'SD', name: 'South Dakota', taxType: 'none', hasStateIncomeTax: false, cities: ['Sioux Falls', 'Rapid City', 'Aberdeen', 'Brookings', 'Watertown'] },
  { slug: 'tennessee', code: 'TN', name: 'Tennessee', taxType: 'none', hasStateIncomeTax: false, cities: ['Nashville', 'Memphis', 'Knoxville', 'Chattanooga', 'Clarksville'] },
  { slug: 'texas', code: 'TX', name: 'Texas', taxType: 'none', hasStateIncomeTax: false, cities: ['Houston', 'San Antonio', 'Dallas', 'Austin', 'Fort Worth'] },
  { slug: 'utah', code: 'UT', name: 'Utah', taxType: 'flat', hasStateIncomeTax: true, cities: ['Salt Lake City', 'West Valley City', 'Provo', 'West Jordan', 'Orem'] },
  { slug: 'vermont', code: 'VT', name: 'Vermont', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Burlington', 'South Burlington', 'Rutland', 'Barre', 'Montpelier'] },
  { slug: 'virginia', code: 'VA', name: 'Virginia', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Virginia Beach', 'Norfolk', 'Chesapeake', 'Richmond', 'Newport News'] },
  { slug: 'washington', code: 'WA', name: 'Washington', taxType: 'none', hasStateIncomeTax: false, cities: ['Seattle', 'Spokane', 'Tacoma', 'Vancouver', 'Bellevue'] },
  { slug: 'west-virginia', code: 'WV', name: 'West Virginia', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Charleston', 'Huntington', 'Morgantown', 'Parkersburg', 'Wheeling'] },
  { slug: 'wisconsin', code: 'WI', name: 'Wisconsin', taxType: 'progressive', hasStateIncomeTax: true, cities: ['Milwaukee', 'Madison', 'Green Bay', 'Kenosha', 'Racine'] },
  { slug: 'wyoming', code: 'WY', name: 'Wyoming', taxType: 'none', hasStateIncomeTax: false, cities: ['Cheyenne', 'Casper', 'Laramie', 'Gillette', 'Rock Springs'] }
];

export const statesSEOList: StateSEOConfig[] = rawStatesData.map(item => {
  const shortDescription = `Estimate your take-home pay in ${item.name} after federal, state, and payroll taxes.`;
  const seoTitle = `${item.name} Paycheck Calculator 2026 – Estimate Your Take-Home Pay`;
  const seoDescription = `Estimate your ${item.name} take-home pay after federal taxes, state tax assumptions, Social Security, Medicare, and deductions. Free 2026 paycheck calculator.`;
  
  const relatedTools = [
    `${item.name} Salary Calculator`,
    `${item.name} Hourly Paycheck Calculator`,
    `${item.name} Overtime Calculator`,
    `${item.name} Sales Tax Calculator`
  ];

  let stateTaxNote = `${item.name} has state income tax. This calculator provides an estimate and actual paycheck amounts may vary.`;
  if (item.taxType === 'none') {
    stateTaxNote = item.customNote || `${item.name} has no state individual income tax on wage earnings. This calculator provides an estimate.`;
  } else if (item.taxType === 'flat') {
    stateTaxNote = `${item.name} uses a progressive/flat estimated tax structure. This calculator provides an estimate and actual paycheck amounts may vary.`;
  }

  return {
    slug: item.slug,
    code: item.code,
    name: item.name,
    taxType: item.taxType,
    hasStateIncomeTax: item.hasStateIncomeTax,
    shortDescription,
    seoTitle,
    seoDescription,
    popularCities: item.cities,
    relatedTools,
    stateTaxNote
  };
});

/**
 * Retrieves the state SEO data by its slug.
 */
export function getStateSEOConfig(slug: string): StateSEOConfig | undefined {
  return statesSEOList.find(s => s.slug === slug);
}
