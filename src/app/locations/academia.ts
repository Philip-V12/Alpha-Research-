// Real, location-specific facts for the city pages: the universities near each
// city, the main universities of each state or region (used when a city has
// none of its own listed), and how research and publishing work in each
// country. These are what make one city page genuinely different from the
// next, rather than the same text with a different city name in it.
//
// Keep entries factual and conservative. A university belongs here only if it
// is actually in (or immediately beside) that city.

import type { City, Country } from './cities';

/** Universities in or immediately beside a city, keyed by the city's name. */
const CITY_UNIVERSITIES: Record<string, string[]> = {
  // India
  Aligarh: ['Aligarh Muslim University'],
  Kharagpur: ['IIT Kharagpur'],
  Warangal: ['NIT Warangal', 'Kakatiya University'],
  Tirupati: ['Sri Venkateswara University', 'IIT Tirupati', 'IISER Tirupati'],
  Mohali: ['IISER Mohali', 'Indian School of Business (Mohali campus)'],
  Prayagraj: ['University of Allahabad', 'MNNIT Allahabad'],
  Kanpur: ['IIT Kanpur', 'CSJM University'],
  Jhansi: ['Bundelkhand University'],
  Gorakhpur: ['DDU Gorakhpur University', 'MMM University of Technology'],
  Meerut: ['Chaudhary Charan Singh University'],
  Agra: ['Dr. Bhimrao Ambedkar University'],
  Mathura: ['GLA University'],
  Bareilly: ['MJP Rohilkhand University'],
  Moradabad: ['Teerthanker Mahaveer University'],
  Noida: ['Amity University', 'Jaypee Institute of Information Technology'],
  'Greater Noida': ['Shiv Nadar University', 'Gautam Buddha University', 'Sharda University'],
  Patiala: ['Punjabi University', 'Thapar Institute of Engineering and Technology'],
  Amritsar: ['Guru Nanak Dev University'],
  Ludhiana: ['Punjab Agricultural University'],
  Jalandhar: ['NIT Jalandhar'],
  Phagwara: ['Lovely Professional University'],
  Chandigarh: ['Panjab University', 'PGIMER Chandigarh'],
  Bathinda: ['Central University of Punjab'],
  Rupnagar: ['IIT Ropar'],
  Jabalpur: ['Rani Durgavati Vishwavidyalaya'],
  Gwalior: ['Jiwaji University', 'ABV-IIITM Gwalior'],
  Ujjain: ['Vikram University'],
  Sagar: ['Dr. Harisingh Gour Vishwavidyalaya'],
  Rewa: ['Awadhesh Pratap Singh University'],
  Surat: ['Veer Narmad South Gujarat University', 'SVNIT Surat'],
  Vadodara: ['Maharaja Sayajirao University of Baroda'],
  Rajkot: ['Saurashtra University'],
  Anand: ['Anand Agricultural University', 'Sardar Patel University, Vallabh Vidyanagar'],
  Gandhinagar: ['IIT Gandhinagar'],
  Bhavnagar: ['Maharaja Krishnakumarsinhji Bhavnagar University'],
  Junagadh: ['Junagadh Agricultural University'],
  Navsari: ['Navsari Agricultural University'],
  Kolhapur: ['Shivaji University'],
  Aurangabad: ['Dr. Babasaheb Ambedkar Marathwada University'],
  Amravati: ['Sant Gadge Baba Amravati University'],
  Nanded: ['Swami Ramanand Teerth Marathwada University'],
  Jalgaon: ['Kavayitri Bahinabai Chaudhari North Maharashtra University'],
  Solapur: ['Punyashlok Ahilyadevi Holkar Solapur University'],
  Nashik: ['Maharashtra University of Health Sciences'],
  Mysuru: ['University of Mysore'],
  Mangaluru: ['Mangalore University', 'NITK Surathkal'],
  Udupi: ['Manipal Academy of Higher Education'],
  Dharwad: ['Karnatak University', 'IIT Dharwad'],
  Hubballi: ['KLE Technological University'],
  Belagavi: ['Visvesvaraya Technological University', 'Rani Channamma University'],
  Kalaburagi: ['Gulbarga University', 'Central University of Karnataka'],
  Tumakuru: ['Tumkur University'],
  Shivamogga: ['Kuvempu University'],
  Davangere: ['Davangere University'],
  Ballari: ['Vijayanagara Sri Krishnadevaraya University'],
  Kannur: ['Kannur University'],
  Malappuram: ['University of Calicut'],
  Palakkad: ['IIT Palakkad'],
  Kasargod: ['Central University of Kerala'],
  Karimnagar: ['Satavahana University'],
  Nizamabad: ['Telangana University'],
  Mahbubnagar: ['Palamuru University'],
  Nellore: ['Vikrama Simhapuri University'],
  Kadapa: ['Yogi Vemana University'],
  Anantapur: ['Sri Krishnadevaraya University', 'JNTU Anantapur'],
  Kakinada: ['JNTU Kakinada'],
  Rajahmundry: ['Adikavi Nannaya University'],
  Machilipatnam: ['Krishna University'],
  Srikakulam: ['Dr. B.R. Ambedkar University, Srikakulam'],
  Bardhaman: ['University of Burdwan'],
  Siliguri: ['University of North Bengal'],
  Asansol: ['Kazi Nazrul University'],
  Durgapur: ['NIT Durgapur'],
  Howrah: ['IIEST Shibpur'],
  Kanchipuram: ['Sri Chandrasekharendra Saraswathi Viswa Mahavidyalaya'],
  Dindigul: ['Gandhigram Rural Institute'],
  Cuddalore: ['Annamalai University (Chidambaram)'],
  // UAE
  'Al Ain': ['United Arab Emirates University'],
  Sharjah: ['University of Sharjah', 'American University of Sharjah'],
  Ajman: ['Ajman University', 'Gulf Medical University'],
  'Ras Al Khaimah': ['American University of Ras Al Khaimah', 'RAK Medical and Health Sciences University'],
  // Qatar
  'Al Rayyan': ['Hamad Bin Khalifa University', 'Education City branch campuses'],
  Lusail: ['Lusail University'],
  // Saudi Arabia
  Riyadh: ['King Saud University', 'Princess Nourah bint Abdulrahman University', 'Imam Mohammad Ibn Saud Islamic University', 'Alfaisal University'],
  Jeddah: ['King Abdulaziz University', 'Effat University'],
  Mecca: ['Umm Al-Qura University'],
  Medina: ['Islamic University of Madinah', 'Taibah University'],
  Dammam: ['Imam Abdulrahman Bin Faisal University'],
  Khobar: ['Prince Mohammad bin Fahd University'],
  Dhahran: ['King Fahd University of Petroleum and Minerals (KFUPM)'],
  Thuwal: ['King Abdullah University of Science and Technology (KAUST)'],
  Tabuk: ['University of Tabuk'],
  Abha: ['King Khalid University'],
  Buraidah: ['Qassim University'],
  Hail: ["University of Ha'il"],
  Taif: ['Taif University'],
  'Al Ahsa': ['King Faisal University'],
  // Australia
  Sydney: ['University of Sydney', 'UNSW Sydney', 'University of Technology Sydney', 'Macquarie University'],
  Melbourne: ['University of Melbourne', 'Monash University', 'RMIT University', 'La Trobe University'],
  Brisbane: ['University of Queensland', 'Queensland University of Technology', 'Griffith University'],
  Perth: ['University of Western Australia', 'Curtin University', 'Murdoch University', 'Edith Cowan University'],
  Adelaide: ['Adelaide University', 'Flinders University'],
  Canberra: ['Australian National University', 'University of Canberra'],
  'Gold Coast': ['Griffith University (Gold Coast campus)', 'Bond University'],
  Newcastle: ['University of Newcastle'],
  Wollongong: ['University of Wollongong'],
  Hobart: ['University of Tasmania'],
  Darwin: ['Charles Darwin University'],
  Geelong: ['Deakin University'],
  Cairns: ['James Cook University (Cairns campus)'],
  Townsville: ['James Cook University'],
  // Austria
  Vienna: ['University of Vienna', 'TU Wien', 'Medical University of Vienna', 'WU Vienna'],
  Graz: ['University of Graz', 'Graz University of Technology', 'Medical University of Graz'],
  Linz: ['Johannes Kepler University Linz'],
  Salzburg: ['University of Salzburg'],
  Innsbruck: ['University of Innsbruck', 'Medical University of Innsbruck'],
  Klagenfurt: ['University of Klagenfurt'],
  Villach: ['Carinthia University of Applied Sciences'],
  Wels: ['University of Applied Sciences Upper Austria (Wels campus)'],
  Leoben: ['Montanuniversität Leoben'],
  Krems: ['University for Continuing Education Krems', 'IMC Krems'],
  // Germany
  Berlin: ['Humboldt University of Berlin', 'Free University of Berlin', 'Technical University of Berlin', 'Charité'],
  Munich: ['LMU Munich', 'Technical University of Munich'],
  Hamburg: ['University of Hamburg', 'Hamburg University of Technology'],
  Frankfurt: ['Goethe University Frankfurt', 'Frankfurt School of Finance & Management'],
  Cologne: ['University of Cologne', 'German Sport University Cologne'],
  Stuttgart: ['University of Stuttgart', 'University of Hohenheim'],
  Düsseldorf: ['Heinrich Heine University Düsseldorf'],
  Heidelberg: ['Heidelberg University'],
  Aachen: ['RWTH Aachen University'],
  Dresden: ['TU Dresden'],
  Leipzig: ['Leipzig University'],
  Bonn: ['University of Bonn'],
  Freiburg: ['University of Freiburg'],
  Göttingen: ['University of Göttingen'],
  Karlsruhe: ['Karlsruhe Institute of Technology (KIT)'],
  Darmstadt: ['TU Darmstadt'],
  Tübingen: ['University of Tübingen'],
  Münster: ['University of Münster'],
  Nuremberg: ['FAU Erlangen-Nürnberg', 'Nuremberg Institute of Technology'],
  Bremen: ['University of Bremen', 'Constructor University'],
  // UK
  London: ['UCL', 'Imperial College London', "King's College London", 'LSE'],
  Manchester: ['University of Manchester', 'Manchester Metropolitan University'],
  Birmingham: ['University of Birmingham', 'Aston University'],
  Edinburgh: ['University of Edinburgh', 'Heriot-Watt University'],
  Glasgow: ['University of Glasgow', 'University of Strathclyde'],
  Oxford: ['University of Oxford', 'Oxford Brookes University'],
  Cambridge: ['University of Cambridge', 'Anglia Ruskin University'],
  Leeds: ['University of Leeds', 'Leeds Beckett University'],
  Bristol: ['University of Bristol', 'UWE Bristol'],
  Sheffield: ['University of Sheffield', 'Sheffield Hallam University'],
  Liverpool: ['University of Liverpool', 'Liverpool John Moores University'],
  Nottingham: ['University of Nottingham', 'Nottingham Trent University'],
  'Newcastle upon Tyne': ['Newcastle University', 'Northumbria University'],
  Cardiff: ['Cardiff University'],
  Coventry: ['University of Warwick', 'Coventry University'],
  Southampton: ['University of Southampton'],
  Leicester: ['University of Leicester', 'De Montfort University'],
  Aberdeen: ['University of Aberdeen', 'Robert Gordon University'],
  Durham: ['Durham University'],
  Belfast: ["Queen's University Belfast", 'Ulster University'],
  // USA
  'New York': ['Columbia University', 'New York University', 'City University of New York'],
  Boston: ['Boston University', 'Northeastern University', 'Harvard University', 'MIT'],
  'Los Angeles': ['UCLA', 'University of Southern California'],
  Chicago: ['University of Chicago', 'Northwestern University', 'University of Illinois Chicago'],
  'San Francisco': ['UC San Francisco', 'San Francisco State University'],
  Houston: ['Rice University', 'University of Houston'],
  Philadelphia: ['University of Pennsylvania', 'Temple University', 'Drexel University'],
  Washington: ['Georgetown University', 'George Washington University', 'Howard University'],
  Seattle: ['University of Washington'],
  Atlanta: ['Georgia Tech', 'Emory University', 'Georgia State University'],
  Austin: ['University of Texas at Austin'],
  'San Diego': ['UC San Diego', 'San Diego State University'],
  'Ann Arbor': ['University of Michigan'],
  Pittsburgh: ['Carnegie Mellon University', 'University of Pittsburgh'],
  Baltimore: ['Johns Hopkins University'],
  Berkeley: ['UC Berkeley'],
  Dallas: ['UT Dallas', 'Southern Methodist University'],
  Denver: ['University of Denver', 'University of Colorado Denver'],
  Minneapolis: ['University of Minnesota'],
  Phoenix: ['Arizona State University'],
};

/** The main universities of a state or region, keyed "Country|Region". */
const REGION_UNIVERSITIES: Record<string, string[]> = {
  'India|Tamil Nadu': ['Anna University', 'University of Madras', 'Bharathiar University', 'Madurai Kamaraj University', 'Bharathidasan University', 'Alagappa University'],
  'India|Kerala': ['University of Kerala', 'Mahatma Gandhi University', 'University of Calicut', 'Kannur University', 'CUSAT', 'APJ Abdul Kalam Technological University'],
  'India|Karnataka': ['Bangalore University', 'University of Mysore', 'Visvesvaraya Technological University', 'Karnatak University', 'Mangalore University', 'Kuvempu University'],
  'India|Telangana': ['Osmania University', 'JNTU Hyderabad', 'Kakatiya University', 'Telangana University', 'Satavahana University', 'Palamuru University'],
  'India|Andhra Pradesh': ['Andhra University', 'Sri Venkateswara University', 'Acharya Nagarjuna University', 'JNTU Kakinada', 'JNTU Anantapur', 'Sri Krishnadevaraya University'],
  'India|Maharashtra': ['University of Mumbai', 'Savitribai Phule Pune University', 'RTM Nagpur University', 'Shivaji University', 'Dr. Babasaheb Ambedkar Marathwada University'],
  'India|Gujarat': ['Gujarat University', 'Maharaja Sayajirao University of Baroda', 'Sardar Patel University', 'Saurashtra University', 'Gujarat Technological University'],
  'India|Punjab': ['Panjab University', 'Punjabi University, Patiala', 'Guru Nanak Dev University', 'IK Gujral Punjab Technical University', 'Punjab Agricultural University'],
  'India|Uttar Pradesh': ['University of Lucknow', 'Banaras Hindu University', 'Aligarh Muslim University', 'University of Allahabad', 'Chaudhary Charan Singh University', 'AKTU'],
  'India|Madhya Pradesh': ['Barkatullah University', 'Devi Ahilya Vishwavidyalaya', 'Rani Durgavati Vishwavidyalaya', 'Jiwaji University', 'Vikram University', 'RGPV'],
  'India|West Bengal': ['University of Calcutta', 'Jadavpur University', 'IIT Kharagpur', 'University of Burdwan', 'University of North Bengal'],
  'India|Delhi': ['University of Delhi', 'JNU', 'Jamia Millia Islamia', 'IIT Delhi', 'GGSIPU', 'AIIMS New Delhi'],
  'India|Rajasthan': ['University of Rajasthan', 'MNIT Jaipur'],
  'India|Chandigarh': ['Panjab University', 'PGIMER Chandigarh'],
  'UAE|Dubai': ['University of Dubai', 'Mohammed Bin Rashid University of Medicine and Health Sciences', 'branch campuses in Dubai International Academic City'],
  'UAE|Abu Dhabi': ['Khalifa University', 'NYU Abu Dhabi', 'Zayed University', 'Abu Dhabi University', 'MBZUAI'],
};

/** Universities to name for a country when neither the city nor its region has any. */
const COUNTRY_UNIVERSITIES: Partial<Record<Country, string[]>> = {
  UAE: ['United Arab Emirates University', 'Khalifa University', 'University of Sharjah'],
  Qatar: ['Qatar University', 'Hamad Bin Khalifa University'],
  'Saudi Arabia': ['King Saud University', 'King Abdulaziz University', 'KFUPM'],
};

export type UniversitySource = 'city' | 'region' | 'country';

/** The universities to name on a city's page, and how local they are. */
export function universitiesFor(city: City): { names: string[]; source: UniversitySource } | null {
  const own = [...(city.profile?.universities ?? []), ...(CITY_UNIVERSITIES[city.name] ?? [])];
  const unique = [...new Set(own)];
  if (unique.length) return { names: unique.slice(0, 5), source: 'city' };
  const region = REGION_UNIVERSITIES[`${city.country}|${city.region}`];
  if (region?.length) return { names: region, source: 'region' };
  const country = COUNTRY_UNIVERSITIES[city.country];
  if (country?.length) return { names: country, source: 'country' };
  return null;
}

/**
 * How we may describe our work in each country. In England and Australia it
 * is an offence to provide or advertise services that complete assessed work
 * for students (Skills and Post-16 Education Act 2022; TEQSA Act amendments
 * of 2020), and several US states prohibit selling academic papers. Pages for
 * those countries describe only support that leaves the research and writing
 * with the researcher: statistics, editing, methodology advice and
 * publication support.
 */
export type ServiceScope = 'full' | 'support';

export function serviceScope(country: Country): ServiceScope {
  return country === 'UK' || country === 'Australia' || country === 'USA' ? 'support' : 'full';
}

/** What research and publishing look like in each country: one short, factual paragraph. */
export const COUNTRY_CONTEXT: Record<Country, (city: string) => string> = {
  India: (c) =>
    `Universities that ${c} scholars enrol with follow the UGC's PhD regulations and its 2018 academic-integrity rules, which cap thesis similarity. So every deliverable comes with an iThenticate or Turnitin report and is formatted to your own university's thesis guidelines.`,
  UAE: (c) =>
    `Postgraduate research in ${c} is carried out mainly in English, and UAE programmes are accredited by the Commission for Academic Accreditation or, for many Dubai branch campuses, regulated through KHDA. Researchers here often juggle full-time work with study, so we plan deliverables around your schedule and format everything to your institution's own guidelines.`,
  Qatar: (c) =>
    `Research in and around ${c} is concentrated in Qatar University and the Education City campuses, much of it funded through national research programmes. We help researchers present their work to international standards and target Scopus and Web of Science journals in energy, health, engineering and policy.`,
  'Saudi Arabia': (c) =>
    `Saudi universities have expanded research output rapidly under Vision 2030, and researchers in ${c} are often expected to publish in Scopus- or Web of Science-indexed journals. We support work written in English, help shape it for international reviewers, and match it to journals that suit the field and the timeline.`,
  Germany: (c) =>
    `Many doctorates in ${c} can be completed either as a monograph or as a cumulative, publication-based dissertation, and most of that research is now written and published in English. We help doctoral researchers with statistics, English-language editing and the journal articles a cumulative dissertation is built on.`,
  Austria: (c) =>
    `Doctoral programmes in ${c} end with a dissertation and an oral defence, and a growing share of the work is published in English-language journals. We help researchers with data analysis, English editing and preparing papers for international journals.`,
  UK: (c) =>
    `UK doctorates end in a viva, and universities in ${c} have research-integrity and proofreading policies that limit what outside help may change. We work inside those limits: statistical analysis and the explanation you need to defend it, editing for language and consistency, methodology advice, and support with journal submission. The research and the writing stay yours.`,
  Australia: (c) =>
    `Higher-degree-by-research candidates in ${c} often submit a thesis by publication, so journal articles matter from the first year. We support researchers with statistics, editing within university guidelines, methodology advice and getting papers through peer review. The research and the writing stay yours.`,
  USA: (c) =>
    `Doctoral research in ${c} usually needs IRB approval for any study involving people, and the analysis has to stand up at the defence. We support researchers with statistical analysis and its interpretation, methodology advice, editing for language and style (APA, Chicago or your journal's own), and preparing manuscripts for submission. The research and the writing stay yours.`,
};
