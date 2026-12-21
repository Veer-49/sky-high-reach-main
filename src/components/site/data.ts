export type Airport = {
  code: string;
  name: string;
  city: string;
  category: "International" | "Domestic" | "Customs" | "Greenfield";
  footfall: string;
};

export const airports: Airport[] = [
  { code: "DEL", name: "Indira Gandhi Intl", city: "New Delhi", category: "International", footfall: "73.6M / yr" },
  { code: "BOM", name: "Chhatrapati Shivaji Maharaj Intl", city: "Mumbai", category: "International", footfall: "52.8M / yr" },
  { code: "BLR", name: "Kempegowda Intl", city: "Bengaluru", category: "International", footfall: "37.5M / yr" },
  { code: "HYD", name: "Rajiv Gandhi Intl", city: "Hyderabad", category: "International", footfall: "25.4M / yr" },
  { code: "MAA", name: "Chennai Intl", city: "Chennai", category: "International", footfall: "22.1M / yr" },
  { code: "CCU", name: "Netaji Subhas Chandra Bose Intl", city: "Kolkata", category: "International", footfall: "19.6M / yr" },
  { code: "COK", name: "Cochin Intl", city: "Kochi", category: "International", footfall: "10.2M / yr" },
  { code: "AMD", name: "Sardar Vallabhbhai Patel Intl", city: "Ahmedabad", category: "International", footfall: "11.4M / yr" },
  { code: "PNQ", name: "Pune Airport", city: "Pune", category: "Domestic", footfall: "9.1M / yr" },
  { code: "GOX", name: "Manohar Intl (Mopa)", city: "Goa", category: "Greenfield", footfall: "4.4M / yr" },
  { code: "GOI", name: "Dabolim Airport", city: "Goa", category: "International", footfall: "8.3M / yr" },
  { code: "JAI", name: "Jaipur Intl", city: "Jaipur", category: "International", footfall: "5.6M / yr" },
  { code: "LKO", name: "Chaudhary Charan Singh Intl", city: "Lucknow", category: "International", footfall: "5.9M / yr" },
  { code: "IXC", name: "Shaheed Bhagat Singh Intl", city: "Chandigarh", category: "Customs", footfall: "3.4M / yr" },
  { code: "TRV", name: "Trivandrum Intl", city: "Thiruvananthapuram", category: "International", footfall: "4.6M / yr" },
  { code: "BBI", name: "Biju Patnaik Intl", city: "Bhubaneswar", category: "International", footfall: "3.8M / yr" },
  { code: "IDR", name: "Devi Ahilya Bai Holkar", city: "Indore", category: "Customs", footfall: "3.5M / yr" },
  { code: "NAG", name: "Dr. Babasaheb Ambedkar Intl", city: "Nagpur", category: "International", footfall: "2.9M / yr" },
  { code: "GAU", name: "Lokpriya Gopinath Bordoloi Intl", city: "Guwahati", category: "International", footfall: "5.2M / yr" },
  { code: "VNS", name: "Lal Bahadur Shastri Intl", city: "Varanasi", category: "International", footfall: "3.1M / yr" },
  { code: "SXR", name: "Sheikh ul-Alam Intl", city: "Srinagar", category: "Customs", footfall: "2.8M / yr" },
  { code: "PAT", name: "Jay Prakash Narayan", city: "Patna", category: "Domestic", footfall: "4.1M / yr" },
  { code: "RPR", name: "Swami Vivekananda", city: "Raipur", category: "Domestic", footfall: "2.4M / yr" },
  { code: "ATQ", name: "Sri Guru Ram Dass Jee Intl", city: "Amritsar", category: "International", footfall: "3.0M / yr" },
];

export const airportTypes = [
  {
    title: "International Airports",
    detail:
      "34 airports cleared for scheduled international traffic. Longest dwell times, premium NRI and business audiences, duty-free adjacency.",
    stat: "34",
    statLabel: "airports",
  },
  {
    title: "Domestic Airports",
    detail:
      "The volume engine of Indian aviation — tier-2 and tier-3 cities where a single dominant brand can own the entire terminal.",
    stat: "100+",
    statLabel: "operational",
  },
  {
    title: "Customs Airports",
    detail:
      "Limited international clearance with charter and seasonal traffic. Excellent low-clutter inventory at efficient CPMs.",
    stat: "26",
    statLabel: "airports",
  },
  {
    title: "Greenfield & Private",
    detail:
      "Mopa, Navi Mumbai, Jewar and beyond. Brand-new architecture, digital-first media assets, launch-partner pricing.",
    stat: "21",
    statLabel: "in pipeline",
  },
  {
    title: "Civil Enclaves",
    detail:
      "Defence airbases with civil terminals across Pune, Chandigarh, Leh and Bagdogra. Captive, high-affluence, low-competition.",
    stat: "28",
    statLabel: "enclaves",
  },
  {
    title: "Regional / UDAN",
    detail:
      "Government-subsidised regional connectivity routes opening tomorrow's consumer markets to first-mover brands today.",
    stat: "84",
    statLabel: "UDAN airports",
  },
];

export const mediaComparison = [
  { medium: "Airport", audience: "Domestic and international travellers", attention: "Extended dwell time", skip: "Not digitally skippable", environment: "Premium, high-visibility" },
  { medium: "Digital", audience: "Online and mobile audiences", attention: "Short, fragmented exposure", skip: "Yes", environment: "Highly competitive" },
  { medium: "Television", audience: "Household viewers", attention: "Programme-based exposure", skip: "Sometimes", environment: "Shared viewing environment" },
  { medium: "Outdoor", audience: "Road and pedestrian audiences", attention: "Brief, repeated exposure", skip: "Not digitally skippable", environment: "Location-dependent" },
  { medium: "Radio", audience: "Commuters and listeners", attention: "Audio-based exposure", skip: "Can change stations", environment: "Often multitasking" },
  { medium: "Newspaper", audience: "Print readers", attention: "Reading-time dependent", skip: "Can turn the page", environment: "Page and placement dependent" },
];

export const whyAirport = [
  {
    title: "Extended Audience Exposure",
    body: "Reach passengers during waiting periods across check-in, security, boarding and lounge areas.",
  },
  {
    title: "Premium Audience Environment",
    body: "Connect with domestic and international travellers across business, leisure and premium travel segments.",
  },
  {
    title: "High-Visibility Placements",
    body: "Position your brand across terminals, baggage areas, lounges and other strategic airport locations.",
  },
  {
    title: "Multiple Engagement Opportunities",
    body: "Combine static displays, digital screens, experiential activations and sponsorships to create a stronger brand presence.",
  },
];

export const caseStudies = [
  {
    client: "Luxury Electric Vehicle Campaign",
    format: "T2 Arrivals Domination — BLR + DEL",
    story:
      "A full arrivals-corridor takeover combined with a charging-bay brand activation, creating an opportunity to engage passengers and encourage test-drive enquiries as they exited the terminal.",
    metrics: [
      { value: "3,400", label: "Test-drive bookings" },
      { value: "+61%", label: "Showroom walk-ins" },
    ],
  },
  {
    client: "Pan-India Film Promotion Campaign",
    format: "Cinematic Trailer Domination — 9 Airports",
    story:
      "A coordinated digital-screen takeover timed around the film's release, supported by baggage-belt branding that extended the campaign's visual presence into airport arrivals.",
    metrics: [
      { value: "42M", label: "Reported campaign impressions in 18 days" },
      { value: "₹128 Cr", label: "Opening-weekend box office collection" },
    ],
  },
  {
    client: "Global Fintech Brand Campaign",
    format: "Aerobridge + Security Tray Branding",
    story:
      "A combination of aerobridge and security-tray placements designed to bring the brand into passengers' airport journeys, creating repeated opportunities for visibility and engagement.",
    metrics: [
      { value: "1 in 4", label: "Flyers reportedly recalled the brand" },
    ],
  },
];

export const whySmarAds = [
  {
    title: "Strategic Media Access",
    tagline: "The right media opportunities. The right locations.",
    body: "We work with airport media concessionaires and advertising partners to identify suitable inventory, coordinate bookings and secure strategic placements across airport locations.",
  },
  {
    title: "Cinema-Inspired Campaign Planning",
    tagline: "Built around timing, storytelling and impact.",
    body: "Our experience in cinema advertising brings a creative approach to airport campaigns. From launch campaigns and promotional creatives to city-level media planning, we help brands make their message stand out.",
  },
  {
    title: "Creative Built for Terminals",
    tagline: "Designed for the environment. Created to capture attention.",
    body: "Our creative approach considers screen dimensions, viewing distance, passenger movement and placement visibility to ensure every advertisement works effectively within its airport environment.",
  },
  {
    title: "Campaign Monitoring & Reporting",
    tagline: "Know where your campaign appears and how it performs.",
    body: "Get campaign installation photographs, available digital display reports and execution updates, along with relevant performance insights wherever measurement is available.",
  },
  {
    title: "End-to-End Campaign Execution",
    tagline: "One point of coordination. From planning to completion.",
    body: "From media coordination and permissions to printing, installation, monitoring and campaign closure, we manage the execution process through our media and vendor network.",
  },
  {
    title: "Competitive Media Buying",
    tagline: "Better planning. Smarter media investments.",
    body: "Our media relationships and campaign coordination help us identify suitable advertising opportunities and negotiate competitive media rates based on location, format, availability and campaign volume.",
  },
];
