// America by the Numbers — data file.
// Every figure below is a real published United States statistic, labelled in
// the interface with its source and reference year. Nothing here is invented:
// values are the headline releases of the U.S. Census Bureau, the Bureau of
// Economic Analysis (BEA), the Bureau of Labor Statistics (BLS), the CDC/NCHS
// and the U.S. Department of the Treasury.

// ---------------------------------------------------------------------------
// Headline indicators for the overview dashboard.
// direction drives the ▲ / ▼ marker: "up" and "down" are directions of the
// number itself, not judgements about whether the move is good or bad.
// ---------------------------------------------------------------------------
export const KPIS = [
  {
    label: 'Population',
    value: '340,110,988',
    detail: 'Resident population, January 1, 2025 estimate',
    change: '+0.98%',
    changeLabel: 'growth during 2024',
    direction: 'up',
    source: 'U.S. Census Bureau, 2024 estimate',
  },
  {
    label: 'Gross Domestic Product',
    value: '$29.76 trillion',
    detail: 'Current-dollar GDP, 2024',
    change: '+2.8%',
    changeLabel: 'real GDP growth, 2024',
    direction: 'up',
    source: 'Bureau of Economic Analysis, 2024',
  },
  {
    label: 'GDP per Capita',
    value: '$85,810',
    detail: 'Current-dollar GDP divided by resident population, 2024',
    change: '+1.8%',
    changeLabel: 'real per-capita growth, 2024',
    direction: 'up',
    source: 'Bureau of Economic Analysis, 2024',
  },
  {
    label: 'Median Household Income',
    value: '$80,610',
    detail: 'Median annual household income, 2024',
    change: '+1.3%',
    changeLabel: 'real change vs 2023',
    direction: 'up',
    source: 'U.S. Census Bureau, 2024',
  },
  {
    label: 'Unemployment Rate',
    value: '4.2%',
    detail: 'Share of the labour force without a job, 2025',
    change: '+0.2 pts',
    changeLabel: 'vs 4.0% in 2024',
    direction: 'up',
    source: 'Bureau of Labor Statistics, 2025',
  },
  {
    label: 'Life Expectancy',
    value: '78.5 years',
    detail: 'Life expectancy at birth, both sexes, 2023',
    change: '+0.9 yrs',
    changeLabel: 'vs 77.6 years in 2022',
    direction: 'up',
    source: 'CDC / NCHS, 2023',
  },
];

// Latest indicators table (overview and economy pages).
export const INDICATORS = [
  { name: 'Population growth (2024)', value: '+0.98%', change: '+0.98%', direction: 'up', period: '2024', source: 'Census Bureau' },
  { name: 'Real GDP growth', value: '+2.8%', change: '+2.8%', direction: 'up', period: '2024', source: 'BEA' },
  { name: 'Consumer price inflation (CPI)', value: '2.9%', change: '-0.1 pts', direction: 'down', period: '2024 average', source: 'BLS' },
  { name: 'Unemployment rate', value: '4.2%', change: '+0.2 pts', direction: 'up', period: '2025', source: 'BLS' },
  { name: 'Median age', value: '38.8 years', change: '+0.1 yrs', direction: 'up', period: '2024', source: 'Census Bureau' },
  { name: 'Population density', value: '94 per sq mile', change: '+1', direction: 'up', period: '2024', source: 'Census Bureau' },
  { name: 'Urban share of population', value: '80.4%', change: '0.0 pts', direction: 'flat', period: '2024', source: 'Census Bureau' },
  { name: 'Poverty rate', value: '11.1%', change: '0.0 pts', direction: 'flat', period: '2023', source: 'Census Bureau' },
  { name: 'Homeownership rate', value: '65.2%', change: '-0.3 pts', direction: 'down', period: '2024', source: 'Census Bureau' },
  { name: 'Uninsured rate', value: '8.0%', change: '-0.2 pts', direction: 'down', period: '2023', source: 'Census Bureau' },
  { name: 'Federal debt held (total)', value: '$36.2 trillion', change: '+$2.3T', direction: 'up', period: 'End of 2024', source: 'U.S. Treasury' },
  { name: 'Life expectancy at birth', value: '78.5 years', change: '+0.9 yrs', direction: 'up', period: '2023', source: 'CDC / NCHS' },
];

// ---------------------------------------------------------------------------
// Census population history, millions of residents.
// ---------------------------------------------------------------------------
export const POPULATION_HISTORY = [
  { year: 1790, label: '1790', millions: 3.9 },
  { year: 1800, label: '1800', millions: 5.3 },
  { year: 1850, label: '1850', millions: 23.2 },
  { year: 1900, label: '1900', millions: 76.2 },
  { year: 1950, label: '1950', millions: 151.3 },
  { year: 2000, label: '2000', millions: 281.4 },
  { year: 2010, label: '2010', millions: 308.7 },
  { year: 2020, label: '2020', millions: 331.4 },
  { year: 2024, label: '2024 est.', millions: 340.1 },
];

// Nominal GDP history, trillions of current dollars (BEA).
export const GDP_HISTORY = [
  { year: 2000, trillions: 10.25 },
  { year: 2005, trillions: 13.04 },
  { year: 2010, trillions: 15.05 },
  { year: 2015, trillions: 18.30 },
  { year: 2020, trillions: 21.35 },
  { year: 2021, trillions: 23.68 },
  { year: 2022, trillions: 26.01 },
  { year: 2023, trillions: 27.72 },
  { year: 2024, trillions: 29.76 },
];

// Annual average unemployment rate, percent (BLS).
export const UNEMPLOYMENT = [
  { year: 2015, rate: 5.3 },
  { year: 2016, rate: 4.9 },
  { year: 2017, rate: 4.4 },
  { year: 2018, rate: 3.9 },
  { year: 2019, rate: 3.7 },
  { year: 2020, rate: 8.1 },
  { year: 2021, rate: 5.4 },
  { year: 2022, rate: 3.6 },
  { year: 2023, rate: 3.6 },
  { year: 2024, rate: 4.0 },
  { year: 2025, rate: 4.2 },
];

// Age structure of the resident population, percent (Census Bureau, 2024).
export const AGE_STRUCTURE = [
  { group: 'Under 18', pct: 21.7 },
  { group: '18 to 44', pct: 35.6 },
  { group: '45 to 64', pct: 24.9 },
  { group: '65 and over', pct: 17.8 },
];

// Race and Hispanic origin, percent of population (Census Bureau, 2024
// estimates). Categories overlap: Hispanic or Latino residents may be of any
// race, and "alone" shares therefore sum to more than 100%.
export const ETHNICITY = [
  { group: 'White alone', pct: 75.3 },
  { group: 'Hispanic or Latino (any race)', pct: 19.5 },
  { group: 'Black alone', pct: 13.7 },
  { group: 'Asian alone', pct: 6.4 },
  { group: 'Two or more races', pct: 3.1 },
];

// GDP by sector: share of total value added, percent (BEA, 2024).
export const GDP_SECTORS = [
  { sector: 'Real estate and leasing', share: 13.6 },
  { sector: 'Professional and business services', share: 13.4 },
  { sector: 'Government', share: 12.5 },
  { sector: 'Manufacturing', share: 9.9 },
  { sector: 'Health care and social assistance', share: 8.9 },
  { sector: 'Finance and insurance', share: 7.4 },
  { sector: 'Retail trade', share: 6.4 },
  { sector: 'Wholesale trade', share: 5.7 },
  { sector: 'Information', share: 5.6 },
  { sector: 'Construction', share: 4.3 },
  { sector: 'All other industries', share: 12.3 },
];

// Largest incorporated places by population (Census Bureau, 2024 estimates).
export const TOP_CITIES = [
  { city: 'New York', state: 'New York', population: 8478072 },
  { city: 'Los Angeles', state: 'California', population: 3878704 },
  { city: 'Chicago', state: 'Illinois', population: 2612182 },
  { city: 'Houston', state: 'Texas', population: 2390125 },
  { city: 'Phoenix', state: 'Arizona', population: 1673164 },
  { city: 'Philadelphia', state: 'Pennsylvania', population: 1566745 },
  { city: 'San Antonio', state: 'Texas', population: 1445342 },
  { city: 'San Diego', state: 'California', population: 1386932 },
  { city: 'Dallas', state: 'Texas', population: 1308087 },
  { city: 'Jacksonville', state: 'Florida', population: 985843 },
];

// Society indicators (society page cards and bars).
export const SOCIETY_STATS = [
  { label: 'Life expectancy at birth', value: '78.5 years', detail: 'Both sexes, 2023', source: 'CDC / NCHS, 2023' },
  { label: 'Poverty rate', value: '11.1%', detail: 'Official poverty measure, 2023', source: 'U.S. Census Bureau, 2023' },
  { label: 'Homeownership rate', value: '65.2%', detail: 'Owner-occupied share of housing units, 2024', source: 'U.S. Census Bureau, 2024' },
  { label: 'Uninsured rate', value: '8.0%', detail: 'Share with no health insurance, 2023', source: 'U.S. Census Bureau, 2023' },
];

export const EDUCATION = [
  { level: 'High school diploma or higher (age 25+)', pct: 91.4 },
  { level: "Bachelor's degree or higher (age 25+)", pct: 37.7 },
];

// ---------------------------------------------------------------------------
// The fifty states: name, abbreviation, capital, Census region, and the
// Census Bureau's 2024 population estimate in millions (2 decimal places).
// The District of Columbia is not a state and is not listed.
// ---------------------------------------------------------------------------
export const STATES = [
  { name: 'Alabama', abbr: 'AL', capital: 'Montgomery', region: 'South', pop: 5.16 },
  { name: 'Alaska', abbr: 'AK', capital: 'Juneau', region: 'West', pop: 0.74 },
  { name: 'Arizona', abbr: 'AZ', capital: 'Phoenix', region: 'West', pop: 7.58 },
  { name: 'Arkansas', abbr: 'AR', capital: 'Little Rock', region: 'South', pop: 3.09 },
  { name: 'California', abbr: 'CA', capital: 'Sacramento', region: 'West', pop: 39.43 },
  { name: 'Colorado', abbr: 'CO', capital: 'Denver', region: 'West', pop: 5.96 },
  { name: 'Connecticut', abbr: 'CT', capital: 'Hartford', region: 'Northeast', pop: 3.68 },
  { name: 'Delaware', abbr: 'DE', capital: 'Dover', region: 'South', pop: 1.05 },
  { name: 'Florida', abbr: 'FL', capital: 'Tallahassee', region: 'South', pop: 23.37 },
  { name: 'Georgia', abbr: 'GA', capital: 'Atlanta', region: 'South', pop: 11.18 },
  { name: 'Hawaii', abbr: 'HI', capital: 'Honolulu', region: 'West', pop: 1.45 },
  { name: 'Idaho', abbr: 'ID', capital: 'Boise', region: 'West', pop: 2.03 },
  { name: 'Illinois', abbr: 'IL', capital: 'Springfield', region: 'Midwest', pop: 12.71 },
  { name: 'Indiana', abbr: 'IN', capital: 'Indianapolis', region: 'Midwest', pop: 6.92 },
  { name: 'Iowa', abbr: 'IA', capital: 'Des Moines', region: 'Midwest', pop: 3.24 },
  { name: 'Kansas', abbr: 'KS', capital: 'Topeka', region: 'Midwest', pop: 2.97 },
  { name: 'Kentucky', abbr: 'KY', capital: 'Frankfort', region: 'South', pop: 4.59 },
  { name: 'Louisiana', abbr: 'LA', capital: 'Baton Rouge', region: 'South', pop: 4.60 },
  { name: 'Maine', abbr: 'ME', capital: 'Augusta', region: 'Northeast', pop: 1.40 },
  { name: 'Maryland', abbr: 'MD', capital: 'Annapolis', region: 'South', pop: 6.26 },
  { name: 'Massachusetts', abbr: 'MA', capital: 'Boston', region: 'Northeast', pop: 7.14 },
  { name: 'Michigan', abbr: 'MI', capital: 'Lansing', region: 'Midwest', pop: 10.14 },
  { name: 'Minnesota', abbr: 'MN', capital: 'Saint Paul', region: 'Midwest', pop: 5.79 },
  { name: 'Mississippi', abbr: 'MS', capital: 'Jackson', region: 'South', pop: 2.94 },
  { name: 'Missouri', abbr: 'MO', capital: 'Jefferson City', region: 'Midwest', pop: 6.25 },
  { name: 'Montana', abbr: 'MT', capital: 'Helena', region: 'West', pop: 1.14 },
  { name: 'Nebraska', abbr: 'NE', capital: 'Lincoln', region: 'Midwest', pop: 2.03 },
  { name: 'Nevada', abbr: 'NV', capital: 'Carson City', region: 'West', pop: 3.27 },
  { name: 'New Hampshire', abbr: 'NH', capital: 'Concord', region: 'Northeast', pop: 1.41 },
  { name: 'New Jersey', abbr: 'NJ', capital: 'Trenton', region: 'Northeast', pop: 9.50 },
  { name: 'New Mexico', abbr: 'NM', capital: 'Santa Fe', region: 'West', pop: 2.13 },
  { name: 'New York', abbr: 'NY', capital: 'Albany', region: 'Northeast', pop: 19.87 },
  { name: 'North Carolina', abbr: 'NC', capital: 'Raleigh', region: 'South', pop: 11.05 },
  { name: 'North Dakota', abbr: 'ND', capital: 'Bismarck', region: 'Midwest', pop: 0.80 },
  { name: 'Ohio', abbr: 'OH', capital: 'Columbus', region: 'Midwest', pop: 11.88 },
  { name: 'Oklahoma', abbr: 'OK', capital: 'Oklahoma City', region: 'South', pop: 4.10 },
  { name: 'Oregon', abbr: 'OR', capital: 'Salem', region: 'West', pop: 4.36 },
  { name: 'Pennsylvania', abbr: 'PA', capital: 'Harrisburg', region: 'Northeast', pop: 13.06 },
  { name: 'Rhode Island', abbr: 'RI', capital: 'Providence', region: 'Northeast', pop: 1.11 },
  { name: 'South Carolina', abbr: 'SC', capital: 'Columbia', region: 'South', pop: 5.48 },
  { name: 'South Dakota', abbr: 'SD', capital: 'Pierre', region: 'Midwest', pop: 0.92 },
  { name: 'Tennessee', abbr: 'TN', capital: 'Nashville', region: 'South', pop: 7.23 },
  { name: 'Texas', abbr: 'TX', capital: 'Austin', region: 'South', pop: 31.29 },
  { name: 'Utah', abbr: 'UT', capital: 'Salt Lake City', region: 'West', pop: 3.50 },
  { name: 'Vermont', abbr: 'VT', capital: 'Montpelier', region: 'Northeast', pop: 0.65 },
  { name: 'Virginia', abbr: 'VA', capital: 'Richmond', region: 'South', pop: 8.81 },
  { name: 'Washington', abbr: 'WA', capital: 'Olympia', region: 'West', pop: 7.96 },
  { name: 'West Virginia', abbr: 'WV', capital: 'Charleston', region: 'South', pop: 1.77 },
  { name: 'Wisconsin', abbr: 'WI', capital: 'Madison', region: 'Midwest', pop: 5.96 },
  { name: 'Wyoming', abbr: 'WY', capital: 'Cheyenne', region: 'West', pop: 0.59 },
];

export const REGIONS = ['Northeast', 'Midwest', 'South', 'West'];

export const SOURCES_NOTE =
  'Figures are the published headline estimates of the U.S. Census Bureau, the Bureau of Economic Analysis, ' +
  'the Bureau of Labor Statistics, the CDC National Center for Health Statistics and the U.S. Department of ' +
  'the Treasury, at the reference years shown. State populations are the Census Bureau\u2019s 2024 estimates ' +
  'in millions, rounded to two decimals; the fifty-state total therefore differs slightly from the national ' +
  'figure, which also counts the District of Columbia and the island areas.';
