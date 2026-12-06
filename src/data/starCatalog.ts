export interface CatalogStar {
  id: string;
  name: string;
  bayer?: string;
  constellationId: string;
  raHours: number; // J2000 Right Ascension in decimal hours (0–24)
  decDeg: number; // J2000 Declination in decimal degrees (-90 to +90)
  mag: number; // Apparent visual magnitude
  spectral: string;
  color: string; // Realistic B-V stellar color hex
  distanceLy: number;
}

export interface ConstellationDef {
  id: string;
  name: string;
  latinSubtitle: string;
  hemisphere: 'Northern' | 'Equatorial' | 'Southern';
  season: string;
  accentColor: string;
  labelRa: number;
  labelDec: number;
  lines: [string, string][]; // Pairs of CatalogStar IDs
}

export interface BackgroundStar {
  raHours: number;
  decDeg: number;
  mag: number;
  color: string;
  twinklePhase: number;
  isMilkyWay?: boolean;
}

export type DeepSkyKind = 'galaxy' | 'nebula' | 'cluster' | 'globular' | 'remnant';

export interface DeepSkyObject {
  id: string;
  catalogId: string;
  name: string;
  kind: DeepSkyKind;
  kindLabel: string;
  constellation: string;
  raHours: number;
  decDeg: number;
  mag: number;
  distanceLabel: string;
  angularSizeArcmin: number;
  tiltDeg?: number;
  color: string;
  summary: string;
}

export interface MilkyWayNode {
  raHours: number;
  decDeg: number;
  radiusScale: number;
  alpha: number;
  warmth: number; // 0 = cool blue-indigo, 1 = warm golden galactic core
  isDustRift?: boolean;
}

export interface LiveSkyPlanet {
  id: 'sun' | 'moon' | 'mercury' | 'venus' | 'mars' | 'jupiter' | 'saturn';
  name: string;
  symbol: string;
  raHours: number;
  decDeg: number;
  mag: number;
  color: string;
  distanceLabel: string;
  summary: string;
  ringed?: boolean;
  lunarPhase?: number; // 0 = New, 0.5 = Full
}

export interface ObserverLocation {
  id: string;
  name: string;
  region: string;
  lat: number;
  lon: number;
}

export const OBSERVER_LOCATIONS: ObserverLocation[] = [
  { id: 'mauna-kea', name: 'Mauna Kea', region: 'Hawaii, USA', lat: 19.8207, lon: -155.4681 },
  { id: 'greenwich', name: 'Greenwich', region: 'London, UK', lat: 51.4769, lon: -0.0005 },
  { id: 'atacama', name: 'Atacama (ALMA)', region: 'Chile', lat: -23.0234, lon: -67.7538 },
  { id: 'bengaluru', name: 'Bengaluru (IIA)', region: 'India', lat: 12.9716, lon: 77.5946 },
  { id: 'new-york', name: 'New York', region: 'USA', lat: 40.7128, lon: -74.006 },
];

export const NAMED_STARS: CatalogStar[] = [
  // Orion
  { id: 'betelgeuse', name: 'Betelgeuse', bayer: 'α Ori', constellationId: 'orion', raHours: 5.9195, decDeg: 7.4071, mag: 0.45, spectral: 'M1-2 Ia', color: '#FFB074', distanceLy: 548 },
  { id: 'rigel', name: 'Rigel', bayer: 'β Ori', constellationId: 'orion', raHours: 5.2423, decDeg: -8.2016, mag: 0.13, spectral: 'B8 Ia', color: '#B7D5FF', distanceLy: 863 },
  { id: 'bellatrix', name: 'Bellatrix', bayer: 'γ Ori', constellationId: 'orion', raHours: 5.4189, decDeg: 6.3497, mag: 1.64, spectral: 'B2 III', color: '#BDD8FF', distanceLy: 250 },
  { id: 'mintaka', name: 'Mintaka', bayer: 'δ Ori', constellationId: 'orion', raHours: 5.5334, decDeg: -0.2991, mag: 2.23, spectral: 'O9.5 II', color: '#A9CBFF', distanceLy: 1200 },
  { id: 'alnilam', name: 'Alnilam', bayer: 'ε Ori', constellationId: 'orion', raHours: 5.6036, decDeg: -1.2019, mag: 1.69, spectral: 'B0 Ia', color: '#B2D1FF', distanceLy: 2000 },
  { id: 'alnitak', name: 'Alnitak', bayer: 'ζ Ori', constellationId: 'orion', raHours: 5.6793, decDeg: -1.9426, mag: 1.77, spectral: 'O9.7 Ib', color: '#ACCFFF', distanceLy: 1260 },
  { id: 'saiph', name: 'Saiph', bayer: 'κ Ori', constellationId: 'orion', raHours: 5.7959, decDeg: -9.6696, mag: 2.09, spectral: 'B0.5 Ia', color: '#B8D6FF', distanceLy: 650 },
  { id: 'meissa', name: 'Meissa', bayer: 'λ Ori', constellationId: 'orion', raHours: 5.5856, decDeg: 9.9342, mag: 3.33, spectral: 'O8 III', color: '#A6C8FF', distanceLy: 1100 },

  // Ursa Major (Big Dipper)
  { id: 'dubhe', name: 'Dubhe', bayer: 'α UMa', constellationId: 'ursa-major', raHours: 11.0621, decDeg: 61.751, mag: 1.79, spectral: 'K0 III', color: '#FFD8A6', distanceLy: 123 },
  { id: 'merak', name: 'Merak', bayer: 'β UMa', constellationId: 'ursa-major', raHours: 11.0307, decDeg: 56.3824, mag: 2.37, spectral: 'A1 V', color: '#E2ECFF', distanceLy: 79 },
  { id: 'phecda', name: 'Phecda', bayer: 'γ UMa', constellationId: 'ursa-major', raHours: 11.8972, decDeg: 53.6948, mag: 2.44, spectral: 'A0 Ve', color: '#DCE8FF', distanceLy: 83 },
  { id: 'megrez', name: 'Megrez', bayer: 'δ UMa', constellationId: 'ursa-major', raHours: 12.257, decDeg: 57.0326, mag: 3.31, spectral: 'A3 V', color: '#E8F0FF', distanceLy: 81 },
  { id: 'alioth', name: 'Alioth', bayer: 'ε UMa', constellationId: 'ursa-major', raHours: 12.9005, decDeg: 55.9598, mag: 1.77, spectral: 'A1 III', color: '#E0EBFF', distanceLy: 83 },
  { id: 'mizar', name: 'Mizar', bayer: 'ζ UMa', constellationId: 'ursa-major', raHours: 13.3988, decDeg: 54.9254, mag: 2.04, spectral: 'A2 V', color: '#E4EEFF', distanceLy: 83 },
  { id: 'alkaid', name: 'Alkaid', bayer: 'η UMa', constellationId: 'ursa-major', raHours: 13.7923, decDeg: 49.3133, mag: 1.86, spectral: 'B3 V', color: '#BED9FF', distanceLy: 104 },

  // Cassiopeia
  { id: 'caph', name: 'Caph', bayer: 'β Cas', constellationId: 'cassiopeia', raHours: 0.1529, decDeg: 59.1498, mag: 2.27, spectral: 'F2 III', color: '#FFF4DC', distanceLy: 55 },
  { id: 'schedar', name: 'Schedar', bayer: 'α Cas', constellationId: 'cassiopeia', raHours: 0.6751, decDeg: 56.5373, mag: 2.24, spectral: 'K0 IIIa', color: '#FFD49E', distanceLy: 228 },
  { id: 'gamma-cas', name: 'Navi', bayer: 'γ Cas', constellationId: 'cassiopeia', raHours: 0.9451, decDeg: 60.7167, mag: 2.47, spectral: 'B0.5 IVe', color: '#B4D2FF', distanceLy: 550 },
  { id: 'ruchbah', name: 'Ruchbah', bayer: 'δ Cas', constellationId: 'cassiopeia', raHours: 1.4303, decDeg: 60.2353, mag: 2.68, spectral: 'A5 IV', color: '#ECF2FF', distanceLy: 99 },
  { id: 'segin', name: 'Segin', bayer: 'ε Cas', constellationId: 'cassiopeia', raHours: 1.9066, decDeg: 63.6701, mag: 3.38, spectral: 'B3 III', color: '#BFD9FF', distanceLy: 440 },

  // Cygnus (Northern Cross)
  { id: 'deneb', name: 'Deneb', bayer: 'α Cyg', constellationId: 'cygnus', raHours: 20.6905, decDeg: 45.2803, mag: 1.25, spectral: 'A2 Ia', color: '#E2ECFF', distanceLy: 2615 },
  { id: 'sadr', name: 'Sadr', bayer: 'γ Cyg', constellationId: 'cygnus', raHours: 20.3705, decDeg: 40.2567, mag: 2.23, spectral: 'F8 Ib', color: '#FFF1D0', distanceLy: 1800 },
  { id: 'gienah-cyg', name: 'Gienah', bayer: 'ε Cyg', constellationId: 'cygnus', raHours: 20.7702, decDeg: 33.9703, mag: 2.48, spectral: 'K0 III', color: '#FFD8A8', distanceLy: 73 },
  { id: 'delta-cyg', name: 'Fawaris', bayer: 'δ Cyg', constellationId: 'cygnus', raHours: 19.7496, decDeg: 45.1308, mag: 2.87, spectral: 'B9.5 III', color: '#D7E6FF', distanceLy: 165 },
  { id: 'albireo', name: 'Albireo', bayer: 'β Cyg', constellationId: 'cygnus', raHours: 19.512, decDeg: 27.9597, mag: 3.05, spectral: 'K3 II', color: '#FFC98B', distanceLy: 430 },

  // Scorpius
  { id: 'antares', name: 'Antares', bayer: 'α Sco', constellationId: 'scorpius', raHours: 16.4901, decDeg: -26.432, mag: 0.96, spectral: 'M1.5 Iab', color: '#FFA068', distanceLy: 550 },
  { id: 'graffias', name: 'Acrab', bayer: 'β Sco', constellationId: 'scorpius', raHours: 16.0906, decDeg: -19.8055, mag: 2.62, spectral: 'B1 V', color: '#B8D6FF', distanceLy: 404 },
  { id: 'dschubba', name: 'Dschubba', bayer: 'δ Sco', constellationId: 'scorpius', raHours: 16.0056, decDeg: -22.6217, mag: 2.29, spectral: 'B0.3 IV', color: '#B0D0FF', distanceLy: 490 },
  { id: 'pi-sco', name: 'Fang', bayer: 'π Sco', constellationId: 'scorpius', raHours: 15.9809, decDeg: -26.1141, mag: 2.89, spectral: 'B1 V', color: '#B7D6FF', distanceLy: 590 },
  { id: 'larawag', name: 'Larawag', bayer: 'ε Sco', constellationId: 'scorpius', raHours: 16.8361, decDeg: -34.2932, mag: 2.29, spectral: 'K2.5 III', color: '#FFCB90', distanceLy: 64 },
  { id: 'sargas', name: 'Sargas', bayer: 'θ Sco', constellationId: 'scorpius', raHours: 17.6219, decDeg: -42.9978, mag: 1.87, spectral: 'F1 II', color: '#FFF3D9', distanceLy: 300 },
  { id: 'shaula', name: 'Shaula', bayer: 'λ Sco', constellationId: 'scorpius', raHours: 17.5601, decDeg: -37.1038, mag: 1.62, spectral: 'B2 IV', color: '#BAD7FF', distanceLy: 570 },

  // Leo
  { id: 'regulus', name: 'Regulus', bayer: 'α Leo', constellationId: 'leo', raHours: 10.1395, decDeg: 11.9672, mag: 1.36, spectral: 'B8 IVn', color: '#C8E0FF', distanceLy: 79 },
  { id: 'algieba', name: 'Algieba', bayer: 'γ Leo', constellationId: 'leo', raHours: 10.3329, decDeg: 19.8415, mag: 2.01, spectral: 'K1 III', color: '#FFD49B', distanceLy: 130 },
  { id: 'adhafera', name: 'Adhafera', bayer: 'ζ Leo', constellationId: 'leo', raHours: 10.2782, decDeg: 23.4173, mag: 3.44, spectral: 'F0 III', color: '#FFF4E0', distanceLy: 274 },
  { id: 'rasalas', name: 'Rasalas', bayer: 'μ Leo', constellationId: 'leo', raHours: 9.8794, decDeg: 26.007, mag: 3.88, spectral: 'K2 III', color: '#FFCC94', distanceLy: 124 },
  { id: 'zosma', name: 'Zosma', bayer: 'δ Leo', constellationId: 'leo', raHours: 11.2351, decDeg: 20.5237, mag: 2.56, spectral: 'A4 V', color: '#E9F1FF', distanceLy: 58 },
  { id: 'chertan', name: 'Chertan', bayer: 'θ Leo', constellationId: 'leo', raHours: 11.2373, decDeg: 15.4296, mag: 3.33, spectral: 'A2 V', color: '#E4EEFF', distanceLy: 165 },
  { id: 'denebola', name: 'Denebola', bayer: 'β Leo', constellationId: 'leo', raHours: 11.8177, decDeg: 14.5721, mag: 2.14, spectral: 'A3 Va', color: '#E7F0FF', distanceLy: 36 },

  // Taurus
  { id: 'aldebaran', name: 'Aldebaran', bayer: 'α Tau', constellationId: 'taurus', raHours: 4.5987, decDeg: 16.5093, mag: 0.87, spectral: 'K5 III', color: '#FFBD7D', distanceLy: 65 },
  { id: 'elnath', name: 'Elnath', bayer: 'β Tau', constellationId: 'taurus', raHours: 5.4382, decDeg: 28.6074, mag: 1.65, spectral: 'B7 III', color: '#C6DEFF', distanceLy: 134 },
  { id: 'tianguan', name: 'Tianguan', bayer: 'ζ Tau', constellationId: 'taurus', raHours: 5.6274, decDeg: 21.1425, mag: 2.97, spectral: 'B2 IV', color: '#BBD8FF', distanceLy: 440 },
  { id: 'ain', name: 'Ain', bayer: 'ε Tau', constellationId: 'taurus', raHours: 4.4769, decDeg: 19.1804, mag: 3.53, spectral: 'K0 III', color: '#FFD9A8', distanceLy: 146 },
  { id: 'hyadum', name: 'Prima Hyadum', bayer: 'γ Tau', constellationId: 'taurus', raHours: 4.3299, decDeg: 15.6276, mag: 3.65, spectral: 'G9.5 III', color: '#FFE0B5', distanceLy: 154 },
  { id: 'alcyone', name: 'Alcyone (M45)', bayer: 'η Tau', constellationId: 'taurus', raHours: 3.7914, decDeg: 24.1051, mag: 2.87, spectral: 'B7 IIIe', color: '#C4DDFF', distanceLy: 444 },

  // Gemini
  { id: 'pollux', name: 'Pollux', bayer: 'β Gem', constellationId: 'gemini', raHours: 7.7553, decDeg: 28.0262, mag: 1.14, spectral: 'K0 III', color: '#FFD9A6', distanceLy: 34 },
  { id: 'castor', name: 'Castor', bayer: 'α Gem', constellationId: 'gemini', raHours: 7.5767, decDeg: 31.8883, mag: 1.58, spectral: 'A1 V', color: '#E2ECFF', distanceLy: 51 },
  { id: 'alhena', name: 'Alhena', bayer: 'γ Gem', constellationId: 'gemini', raHours: 6.6285, decDeg: 16.3993, mag: 1.93, spectral: 'A0 IV', color: '#DFE9FF', distanceLy: 109 },
  { id: 'wasat', name: 'Wasat', bayer: 'δ Gem', constellationId: 'gemini', raHours: 7.3355, decDeg: 21.9823, mag: 3.53, spectral: 'F0 IV', color: '#FFF5E0', distanceLy: 60 },
  { id: 'mebsuta', name: 'Mebsuta', bayer: 'ε Gem', constellationId: 'gemini', raHours: 6.7322, decDeg: 25.1311, mag: 3.06, spectral: 'G8 Ib', color: '#FFE2B8', distanceLy: 840 },
  { id: 'tejat', name: 'Tejat', bayer: 'μ Gem', constellationId: 'gemini', raHours: 6.3827, decDeg: 22.5136, mag: 2.87, spectral: 'M3 III', color: '#FFAB72', distanceLy: 230 },

  // Lyra
  { id: 'vega', name: 'Vega', bayer: 'α Lyr', constellationId: 'lyra', raHours: 18.6156, decDeg: 38.7837, mag: 0.03, spectral: 'A0 Va', color: '#D8E7FF', distanceLy: 25 },
  { id: 'sheliak', name: 'Sheliak', bayer: 'β Lyr', constellationId: 'lyra', raHours: 18.8347, decDeg: 33.3627, mag: 3.52, spectral: 'B7 Ve', color: '#C4DDFF', distanceLy: 960 },
  { id: 'sulafat', name: 'Sulafat', bayer: 'γ Lyr', constellationId: 'lyra', raHours: 18.9824, decDeg: 32.6896, mag: 3.25, spectral: 'B9 III', color: '#D5E6FF', distanceLy: 620 },
  { id: 'delta-lyr', name: 'Delta Lyrae', bayer: 'δ² Lyr', constellationId: 'lyra', raHours: 18.9084, decDeg: 36.8986, mag: 4.22, spectral: 'M4 II', color: '#FFA46C', distanceLy: 740 },
  { id: 'zeta-lyr', name: 'Zeta Lyrae', bayer: 'ζ¹ Lyr', constellationId: 'lyra', raHours: 18.7462, decDeg: 37.6051, mag: 4.34, spectral: 'A4 m', color: '#E8F0FF', distanceLy: 156 },

  // Aquila
  { id: 'altair', name: 'Altair', bayer: 'α Aql', constellationId: 'aquila', raHours: 19.8464, decDeg: 8.8683, mag: 0.76, spectral: 'A7 V', color: '#F2F6FF', distanceLy: 16.7 },
  { id: 'tarazed', name: 'Tarazed', bayer: 'γ Aql', constellationId: 'aquila', raHours: 19.771, decDeg: 10.6133, mag: 2.72, spectral: 'K3 II', color: '#FFC88A', distanceLy: 395 },
  { id: 'alshain', name: 'Alshain', bayer: 'β Aql', constellationId: 'aquila', raHours: 19.9219, decDeg: 6.4068, mag: 3.71, spectral: 'G8 IV', color: '#FFE6C0', distanceLy: 45 },
  { id: 'okab', name: 'Okab', bayer: 'ζ Aql', constellationId: 'aquila', raHours: 19.0902, decDeg: 13.8635, mag: 2.99, spectral: 'A0 Vn', color: '#DDE9FF', distanceLy: 83 },
  { id: 'delta-aql', name: 'Delta Aquilae', bayer: 'δ Aql', constellationId: 'aquila', raHours: 19.4249, decDeg: 3.1148, mag: 3.36, spectral: 'F0 IV', color: '#FFF4E0', distanceLy: 51 },

  // Canis Major
  { id: 'sirius', name: 'Sirius', bayer: 'α CMa', constellationId: 'canis-major', raHours: 6.7525, decDeg: -16.7161, mag: -1.46, spectral: 'A1 V', color: '#D6E8FF', distanceLy: 8.6 },
  { id: 'adhara', name: 'Adhara', bayer: 'ε CMa', constellationId: 'canis-major', raHours: 6.9771, decDeg: -28.9721, mag: 1.5, spectral: 'B2 II', color: '#B7D6FF', distanceLy: 430 },
  { id: 'wezen', name: 'Wezen', bayer: 'δ CMa', constellationId: 'canis-major', raHours: 7.1399, decDeg: -26.3932, mag: 1.83, spectral: 'F8 Ia', color: '#FFF0CD', distanceLy: 1600 },
  { id: 'mirzam', name: 'Mirzam', bayer: 'β CMa', constellationId: 'canis-major', raHours: 6.3783, decDeg: -17.9559, mag: 1.98, spectral: 'B1 II', color: '#B5D4FF', distanceLy: 490 },
  { id: 'aludra', name: 'Aludra', bayer: 'η CMa', constellationId: 'canis-major', raHours: 7.4016, decDeg: -29.3031, mag: 2.45, spectral: 'B5 Ia', color: '#C2DCFF', distanceLy: 2000 },

  // Crux (Southern Cross)
  { id: 'acrux', name: 'Acrux', bayer: 'α Cru', constellationId: 'crux', raHours: 12.4433, decDeg: -63.0991, mag: 0.77, spectral: 'B0.5 IV', color: '#B0D0FF', distanceLy: 321 },
  { id: 'mimosa', name: 'Mimosa', bayer: 'β Cru', constellationId: 'crux', raHours: 12.7953, decDeg: -59.6888, mag: 1.25, spectral: 'B0.5 III', color: '#B2D1FF', distanceLy: 280 },
  { id: 'gacrux', name: 'Gacrux', bayer: 'γ Cru', constellationId: 'crux', raHours: 12.5194, decDeg: -57.1132, mag: 1.63, spectral: 'M3.5 III', color: '#FFA46E', distanceLy: 89 },
  { id: 'imai', name: 'Imai', bayer: 'δ Cru', constellationId: 'crux', raHours: 12.2524, decDeg: -58.7489, mag: 2.79, spectral: 'B2 IV', color: '#BAD7FF', distanceLy: 345 },

  // Centaurus
  { id: 'alpha-cen', name: 'Rigil Kentaurus', bayer: 'α Cen', constellationId: 'centaurus', raHours: 14.6601, decDeg: -60.834, mag: -0.27, spectral: 'G2 V', color: '#FFF2CC', distanceLy: 4.37 },
  { id: 'hadar', name: 'Hadar', bayer: 'β Cen', constellationId: 'centaurus', raHours: 14.0637, decDeg: -60.373, mag: 0.61, spectral: 'B1 III', color: '#B4D3FF', distanceLy: 390 },
  { id: 'menkent', name: 'Menkent', bayer: 'θ Cen', constellationId: 'centaurus', raHours: 14.1114, decDeg: -36.37, mag: 2.06, spectral: 'K0 III', color: '#FFD9A8', distanceLy: 59 },
  { id: 'muhlifain', name: 'Muhlifain', bayer: 'γ Cen', constellationId: 'centaurus', raHours: 12.6919, decDeg: -48.9599, mag: 2.17, spectral: 'A1 IV', color: '#E2ECFF', distanceLy: 130 },
  { id: 'eps-cen', name: 'Epsilon Centauri', bayer: 'ε Cen', constellationId: 'centaurus', raHours: 13.6648, decDeg: -53.4664, mag: 2.3, spectral: 'B1 III', color: '#B5D4FF', distanceLy: 430 },

  // Pegasus (Great Square)
  { id: 'markab', name: 'Markab', bayer: 'α Peg', constellationId: 'pegasus', raHours: 23.0793, decDeg: 15.2053, mag: 2.49, spectral: 'B9 III', color: '#D6E6FF', distanceLy: 133 },
  { id: 'scheat', name: 'Scheat', bayer: 'β Peg', constellationId: 'pegasus', raHours: 23.0629, decDeg: 28.0828, mag: 2.42, spectral: 'M2.5 II', color: '#FFAD76', distanceLy: 196 },
  { id: 'algenib', name: 'Algenib', bayer: 'γ Peg', constellationId: 'pegasus', raHours: 0.2206, decDeg: 15.1836, mag: 2.83, spectral: 'B2 IV', color: '#BBD8FF', distanceLy: 390 },
  { id: 'alpheratz', name: 'Alpheratz', bayer: 'α And', constellationId: 'pegasus', raHours: 0.1398, decDeg: 29.0904, mag: 2.06, spectral: 'B8 IV', color: '#C9E1FF', distanceLy: 97 },
  { id: 'enif', name: 'Enif', bayer: 'ε Peg', constellationId: 'pegasus', raHours: 21.7364, decDeg: 9.875, mag: 2.38, spectral: 'K2 Ib', color: '#FFC98C', distanceLy: 690 },

  // Standalone Navigation Beacons (always shown as reference stars)
  { id: 'polaris', name: 'Polaris', bayer: 'α UMi', constellationId: 'beacon', raHours: 2.5303, decDeg: 89.2641, mag: 1.98, spectral: 'F7 Ib', color: '#FFF3D4', distanceLy: 433 },
  { id: 'arcturus', name: 'Arcturus', bayer: 'α Boo', constellationId: 'beacon', raHours: 14.261, decDeg: 19.1824, mag: -0.05, spectral: 'K1.5 III', color: '#FFC78A', distanceLy: 36.7 },
  { id: 'capella', name: 'Capella', bayer: 'α Aur', constellationId: 'beacon', raHours: 5.2782, decDeg: 45.998, mag: 0.08, spectral: 'G8 III', color: '#FFE8B8', distanceLy: 42.9 },
  { id: 'procyon', name: 'Procyon', bayer: 'α CMi', constellationId: 'beacon', raHours: 7.655, decDeg: 5.225, mag: 0.34, spectral: 'F5 IV', color: '#FFF7E6', distanceLy: 11.46 },
  { id: 'spica', name: 'Spica', bayer: 'α Vir', constellationId: 'beacon', raHours: 13.4199, decDeg: -11.1613, mag: 0.97, spectral: 'B1 III', color: '#B4D3FF', distanceLy: 250 },
  { id: 'fomalhaut', name: 'Fomalhaut', bayer: 'α PsA', constellationId: 'beacon', raHours: 22.9608, decDeg: -29.6222, mag: 1.16, spectral: 'A3 V', color: '#E6EFFF', distanceLy: 25.1 },
  { id: 'canopus', name: 'Canopus', bayer: 'α Car', constellationId: 'beacon', raHours: 6.3992, decDeg: -52.6957, mag: -0.74, spectral: 'A9 II', color: '#F5F7FF', distanceLy: 310 },
];

export const CONSTELLATIONS: ConstellationDef[] = [
  {
    id: 'orion',
    name: 'Orion',
    latinSubtitle: 'The Hunter',
    hemisphere: 'Equatorial',
    season: 'Winter / Dec–Mar',
    accentColor: '#34D399',
    labelRa: 5.58,
    labelDec: 1.5,
    lines: [
      ['meissa', 'betelgeuse'],
      ['meissa', 'bellatrix'],
      ['betelgeuse', 'bellatrix'],
      ['betelgeuse', 'alnitak'],
      ['bellatrix', 'mintaka'],
      ['mintaka', 'alnilam'],
      ['alnilam', 'alnitak'],
      ['mintaka', 'rigel'],
      ['alnitak', 'saiph'],
      ['rigel', 'saiph'],
    ],
  },
  {
    id: 'ursa-major',
    name: 'Ursa Major',
    latinSubtitle: 'The Big Dipper',
    hemisphere: 'Northern',
    season: 'Circumpolar / Spring',
    accentColor: '#60A5FA',
    labelRa: 12.15,
    labelDec: 56.8,
    lines: [
      ['dubhe', 'merak'],
      ['merak', 'phecda'],
      ['phecda', 'megrez'],
      ['megrez', 'dubhe'],
      ['megrez', 'alioth'],
      ['alioth', 'mizar'],
      ['mizar', 'alkaid'],
    ],
  },
  {
    id: 'cassiopeia',
    name: 'Cassiopeia',
    latinSubtitle: 'The Queen',
    hemisphere: 'Northern',
    season: 'Circumpolar / Autumn',
    accentColor: '#38BDF8',
    labelRa: 0.98,
    labelDec: 60.2,
    lines: [
      ['caph', 'schedar'],
      ['schedar', 'gamma-cas'],
      ['gamma-cas', 'ruchbah'],
      ['ruchbah', 'segin'],
    ],
  },
  {
    id: 'cygnus',
    name: 'Cygnus',
    latinSubtitle: 'Northern Cross',
    hemisphere: 'Northern',
    season: 'Summer / Jul–Oct',
    accentColor: '#67E8F9',
    labelRa: 20.25,
    labelDec: 39.2,
    lines: [
      ['deneb', 'sadr'],
      ['sadr', 'albireo'],
      ['delta-cyg', 'sadr'],
      ['sadr', 'gienah-cyg'],
    ],
  },
  {
    id: 'scorpius',
    name: 'Scorpius',
    latinSubtitle: 'The Scorpion',
    hemisphere: 'Southern',
    season: 'Summer / Jun–Aug',
    accentColor: '#FB923C',
    labelRa: 16.65,
    labelDec: -29.5,
    lines: [
      ['graffias', 'dschubba'],
      ['dschubba', 'pi-sco'],
      ['dschubba', 'antares'],
      ['antares', 'larawag'],
      ['larawag', 'sargas'],
      ['sargas', 'shaula'],
    ],
  },
  {
    id: 'leo',
    name: 'Leo',
    latinSubtitle: 'The Lion',
    hemisphere: 'Northern',
    season: 'Spring / Mar–Jun',
    accentColor: '#FBBF24',
    labelRa: 10.75,
    labelDec: 18.0,
    lines: [
      ['regulus', 'algieba'],
      ['algieba', 'adhafera'],
      ['adhafera', 'rasalas'],
      ['algieba', 'zosma'],
      ['regulus', 'chertan'],
      ['chertan', 'zosma'],
      ['zosma', 'denebola'],
      ['chertan', 'denebola'],
    ],
  },
  {
    id: 'taurus',
    name: 'Taurus',
    latinSubtitle: 'The Bull',
    hemisphere: 'Northern',
    season: 'Winter / Nov–Feb',
    accentColor: '#F59E0B',
    labelRa: 4.7,
    labelDec: 20.4,
    lines: [
      ['elnath', 'ain'],
      ['ain', 'hyadum'],
      ['hyadum', 'aldebaran'],
      ['aldebaran', 'tianguan'],
      ['ain', 'alcyone'],
    ],
  },
  {
    id: 'gemini',
    name: 'Gemini',
    latinSubtitle: 'The Twins',
    hemisphere: 'Northern',
    season: 'Winter / Jan–Apr',
    accentColor: '#818CF8',
    labelRa: 7.1,
    labelDec: 24.5,
    lines: [
      ['castor', 'pollux'],
      ['castor', 'mebsuta'],
      ['mebsuta', 'tejat'],
      ['pollux', 'wasat'],
      ['wasat', 'alhena'],
    ],
  },
  {
    id: 'lyra',
    name: 'Lyra',
    latinSubtitle: 'The Harp',
    hemisphere: 'Northern',
    season: 'Summer / Jun–Oct',
    accentColor: '#5EEAD4',
    labelRa: 18.82,
    labelDec: 35.8,
    lines: [
      ['vega', 'zeta-lyr'],
      ['zeta-lyr', 'delta-lyr'],
      ['delta-lyr', 'sulafat'],
      ['sulafat', 'sheliak'],
      ['sheliak', 'zeta-lyr'],
    ],
  },
  {
    id: 'aquila',
    name: 'Aquila',
    latinSubtitle: 'The Eagle',
    hemisphere: 'Equatorial',
    season: 'Summer / Jul–Oct',
    accentColor: '#93C5FD',
    labelRa: 19.65,
    labelDec: 8.8,
    lines: [
      ['tarazed', 'altair'],
      ['altair', 'alshain'],
      ['altair', 'delta-aql'],
      ['delta-aql', 'okab'],
    ],
  },
  {
    id: 'canis-major',
    name: 'Canis Major',
    latinSubtitle: 'The Great Dog',
    hemisphere: 'Southern',
    season: 'Winter / Jan–Mar',
    accentColor: '#7DD3FC',
    labelRa: 6.85,
    labelDec: -23.0,
    lines: [
      ['mirzam', 'sirius'],
      ['sirius', 'wezen'],
      ['wezen', 'adhara'],
      ['wezen', 'aludra'],
    ],
  },
  {
    id: 'crux',
    name: 'Crux',
    latinSubtitle: 'Southern Cross',
    hemisphere: 'Southern',
    season: 'Southern Circumpolar',
    accentColor: '#2DD4BF',
    labelRa: 12.5,
    labelDec: -60.0,
    lines: [
      ['acrux', 'gacrux'],
      ['mimosa', 'imai'],
    ],
  },
  {
    id: 'centaurus',
    name: 'Centaurus',
    latinSubtitle: 'The Centaur',
    hemisphere: 'Southern',
    season: 'Spring / Apr–Jul',
    accentColor: '#FDE047',
    labelRa: 13.9,
    labelDec: -52.0,
    lines: [
      ['alpha-cen', 'hadar'],
      ['hadar', 'eps-cen'],
      ['eps-cen', 'muhlifain'],
      ['eps-cen', 'menkent'],
    ],
  },
  {
    id: 'pegasus',
    name: 'Pegasus',
    latinSubtitle: 'Great Square',
    hemisphere: 'Northern',
    season: 'Autumn / Sep–Nov',
    accentColor: '#A5B4FC',
    labelRa: 23.5,
    labelDec: 21.5,
    lines: [
      ['markab', 'scheat'],
      ['scheat', 'alpheratz'],
      ['alpheratz', 'algenib'],
      ['algenib', 'markab'],
      ['markab', 'enif'],
    ],
  },
];

// Deterministic Hipparcos/Tycho-inspired high-density starfield + Milky Way concentration
function createSeededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

/**
 * Converts Galactic coordinates (lDeg, bDeg) to J2000 Equatorial (raHours, decDeg).
 */
function galacticToEquatorial(lDeg: number, bDeg: number): { raHours: number; decDeg: number } {
  const l = lDeg * DEG2RAD;
  const b = bDeg * DEG2RAD;
  const decNGP = 27.128 * DEG2RAD;
  const raNGP = 192.859 * DEG2RAD;
  const lNCP = 122.932 * DEG2RAD;

  const sinDec =
    Math.sin(b) * Math.sin(decNGP) + Math.cos(b) * Math.cos(decNGP) * Math.cos(lNCP - l);
  const decRad = Math.asin(Math.max(-1, Math.min(1, sinDec)));
  const y = Math.cos(b) * Math.sin(lNCP - l);
  const x =
    Math.sin(b) * Math.cos(decNGP) - Math.cos(b) * Math.sin(decNGP) * Math.cos(lNCP - l);
  const raDeg = (((Math.atan2(y, x) + raNGP) * RAD2DEG) % 360 + 360) % 360;
  return {
    raHours: raDeg / 15,
    decDeg: decRad * RAD2DEG,
  };
}

export const DEEP_SKY_OBJECTS: DeepSkyObject[] = [
  {
    id: 'm31',
    catalogId: 'M31',
    name: 'Andromeda Galaxy',
    kind: 'galaxy',
    kindLabel: 'Spiral Galaxy',
    constellation: 'Andromeda',
    raHours: 0.7122,
    decDeg: 41.2689,
    mag: 3.44,
    distanceLabel: '2.54 Mly',
    angularSizeArcmin: 178,
    tiltDeg: 35,
    color: '#FDE6B8',
    summary: 'Nearest major spiral galaxy to the Milky Way, containing roughly one trillion stars.',
  },
  {
    id: 'm42',
    catalogId: 'M42',
    name: 'Orion Nebula',
    kind: 'nebula',
    kindLabel: 'Emission Nebula',
    constellation: 'Orion',
    raHours: 5.5881,
    decDeg: -5.3911,
    mag: 4.0,
    distanceLabel: '1,344 ly',
    angularSizeArcmin: 65,
    color: '#F472B6',
    summary: 'Closest massive star-forming nursery to Earth, glowing in ionized hydrogen and oxygen.',
  },
  {
    id: 'm45',
    catalogId: 'M45',
    name: 'Pleiades (Seven Sisters)',
    kind: 'cluster',
    kindLabel: 'Open Star Cluster',
    constellation: 'Taurus',
    raHours: 3.79,
    decDeg: 24.1167,
    mag: 1.6,
    distanceLabel: '444 ly',
    angularSizeArcmin: 110,
    color: '#93C5FD',
    summary: 'Luminous young blue-white B-type stars drifting through dusty interstellar reflection clouds.',
  },
  {
    id: 'm13',
    catalogId: 'M13',
    name: 'Great Hercules Cluster',
    kind: 'globular',
    kindLabel: 'Globular Cluster',
    constellation: 'Hercules',
    raHours: 16.695,
    decDeg: 36.4614,
    mag: 5.8,
    distanceLabel: '22,200 ly',
    angularSizeArcmin: 20,
    color: '#FDE68A',
    summary: 'Ancient spherical swarm of over 300,000 stars orbiting high in the Milky Way halo.',
  },
  {
    id: 'm1',
    catalogId: 'M1',
    name: 'Crab Nebula',
    kind: 'remnant',
    kindLabel: 'Supernova Remnant',
    constellation: 'Taurus',
    raHours: 5.5756,
    decDeg: 22.0144,
    mag: 8.4,
    distanceLabel: '6,500 ly',
    angularSizeArcmin: 7,
    color: '#38BDF8',
    summary: 'Expanding pulsar wind nebula forged by the bright supernova recorded by astronomers in 1054 AD.',
  },
  {
    id: 'm57',
    catalogId: 'M57',
    name: 'Ring Nebula',
    kind: 'nebula',
    kindLabel: 'Planetary Nebula',
    constellation: 'Lyra',
    raHours: 18.8931,
    decDeg: 33.0292,
    mag: 8.8,
    distanceLabel: '2,570 ly',
    angularSizeArcmin: 3.8,
    color: '#34D399',
    summary: 'Glowing ionized gas shell shed by a dying Sun-like star surrounding a hot central white dwarf.',
  },
  {
    id: 'm8',
    catalogId: 'M8',
    name: 'Lagoon Nebula',
    kind: 'nebula',
    kindLabel: 'Emission Nebula',
    constellation: 'Sagittarius',
    raHours: 18.0631,
    decDeg: -24.3867,
    mag: 6.0,
    distanceLabel: '4,100 ly',
    angularSizeArcmin: 90,
    color: '#FB7185',
    summary: 'Giant interstellar star-forming cloud silhouetted by dark Bok globules near the galactic center.',
  },
  {
    id: 'm44',
    catalogId: 'M44',
    name: 'Beehive Cluster',
    kind: 'cluster',
    kindLabel: 'Open Star Cluster',
    constellation: 'Cancer',
    raHours: 8.6733,
    decDeg: 19.6667,
    mag: 3.7,
    distanceLabel: '577 ly',
    angularSizeArcmin: 95,
    color: '#BAE6FD',
    summary: 'One of the nearest open star clusters to Earth, visible to the naked eye under dark skies.',
  },
  {
    id: 'm51',
    catalogId: 'M51',
    name: 'Whirlpool Galaxy',
    kind: 'galaxy',
    kindLabel: 'Grand-Design Spiral',
    constellation: 'Canes Venatici',
    raHours: 13.4978,
    decDeg: 47.1953,
    mag: 8.4,
    distanceLabel: '31 Mly',
    angularSizeArcmin: 11,
    tiltDeg: 15,
    color: '#DDD6FE',
    summary: 'Classic face-on spiral galaxy interacting gravitationally with its companion dwarf galaxy NGC 5195.',
  },
  {
    id: 'm104',
    catalogId: 'M104',
    name: 'Sombrero Galaxy',
    kind: 'galaxy',
    kindLabel: 'Edge-On Spiral',
    constellation: 'Virgo',
    raHours: 12.6664,
    decDeg: -11.6231,
    mag: 8.0,
    distanceLabel: '29.3 Mly',
    angularSizeArcmin: 9,
    tiltDeg: 84,
    color: '#FEF3C7',
    summary: 'Luminous galactic bulge bisected by an extraordinarily symmetric ring of dark interstellar dust.',
  },
  {
    id: 'm27',
    catalogId: 'M27',
    name: 'Dumbbell Nebula',
    kind: 'nebula',
    kindLabel: 'Planetary Nebula',
    constellation: 'Vulpecula',
    raHours: 19.9933,
    decDeg: 22.7211,
    mag: 7.5,
    distanceLabel: '1,360 ly',
    angularSizeArcmin: 8,
    color: '#2DD4BF',
    summary: 'First planetary nebula ever discovered, expanding at over 30 km/s through the Summer Triangle.',
  },
  {
    id: 'ngc869',
    catalogId: 'NGC 869',
    name: 'Perseus Double Cluster',
    kind: 'cluster',
    kindLabel: 'Twin Open Clusters',
    constellation: 'Perseus',
    raHours: 2.3333,
    decDeg: 57.1333,
    mag: 3.7,
    distanceLabel: '7,500 ly',
    angularSizeArcmin: 60,
    color: '#C7D2FE',
    summary: 'Pair of sparkling young supergiant star clusters nestled directly inside the Perseus Milky Way arm.',
  },
  {
    id: 'omega-cen',
    catalogId: 'NGC 5139',
    name: 'Omega Centauri',
    kind: 'globular',
    kindLabel: 'Globular Cluster',
    constellation: 'Centaurus',
    raHours: 13.4464,
    decDeg: -47.4794,
    mag: 3.7,
    distanceLabel: '15,800 ly',
    angularSizeArcmin: 36,
    color: '#FDE68A',
    summary: 'Largest globular cluster in our galaxy, packing roughly 10 million ancient stars—likely a stripped dwarf core.',
  },
  {
    id: 'lmc',
    catalogId: 'LMC',
    name: 'Large Magellanic Cloud',
    kind: 'galaxy',
    kindLabel: 'Satellite Dwarf Galaxy',
    constellation: 'Dorado / Mensa',
    raHours: 5.3928,
    decDeg: -69.7561,
    mag: 0.9,
    distanceLabel: '163,000 ly',
    angularSizeArcmin: 645,
    tiltDeg: 30,
    color: '#BFDBFE',
    summary: 'Milky Way’s brightest southern satellite galaxy, hosting the gigantic Tarantula Nebula starburst region.',
  },
];

// Precomputed multi-layered Milky Way galactic clouds + dark dust rift nodes (zero per-frame galactic trig!)
export const MILKY_WAY_NODES: MilkyWayNode[] = (() => {
  const rand = createSeededRandom(88421);
  const nodes: MilkyWayNode[] = [];

  // Broad luminous outer galactic haze (96 smooth overlapping clouds)
  for (let i = 0; i < 96; i++) {
    const lDeg = (i / 96) * 360;
    // Distance from Galactic Center (l = 0° / 360°) controls bulge thickness & golden warmth
    const distFromCenter = Math.min(lDeg, 360 - lDeg);
    const bulgeFactor = Math.exp(-Math.pow(distFromCenter / 48, 2));
    // Secondary brightness peaks in Cygnus (l ~ 75°) and Carina (l ~ 288°)
    const cygnusBoost = Math.exp(-Math.pow((lDeg - 75) / 28, 2)) * 0.55;
    const carinaBoost = Math.exp(-Math.pow((lDeg - 288) / 26, 2)) * 0.55;
    const density = 0.38 + bulgeFactor * 0.62 + cygnusBoost + carinaBoost;

    const bOffset = (rand() - 0.5) * (4.5 + bulgeFactor * 5.5);
    const eq = galacticToEquatorial(lDeg, bOffset);
    nodes.push({
      raHours: eq.raHours,
      decDeg: eq.decDeg,
      radiusScale: 0.13 + bulgeFactor * 0.08 + rand() * 0.03,
      alpha: Math.min(0.085, 0.024 * density),
      warmth: bulgeFactor * 0.85,
    });
  }

  // Tight luminous inner spine clouds (72 nodes)
  for (let i = 0; i < 72; i++) {
    const lDeg = (i / 72) * 360 + rand() * 2;
    const distFromCenter = Math.min(lDeg, 360 - lDeg);
    const bulgeFactor = Math.exp(-Math.pow(distFromCenter / 38, 2));
    const eq = galacticToEquatorial(lDeg, (rand() - 0.5) * 3.5);
    nodes.push({
      raHours: eq.raHours,
      decDeg: eq.decDeg,
      radiusScale: 0.068 + bulgeFactor * 0.045,
      alpha: 0.02 + bulgeFactor * 0.042,
      warmth: bulgeFactor,
    });
  }

  // Subtle dark interstellar dust lane ("Great Rift") cutting from Cygnus through Aquila to Sagittarius (l = 350°..95°)
  for (let i = 0; i < 36; i++) {
    const lDeg = ((345 + (i / 36) * 110) % 360 + 360) % 360;
    const bDeg = Math.sin((i / 36) * Math.PI * 2) * 1.8;
    const eq = galacticToEquatorial(lDeg, bDeg);
    nodes.push({
      raHours: eq.raHours,
      decDeg: eq.decDeg,
      radiusScale: 0.042 + rand() * 0.018,
      alpha: 0.17,
      warmth: 0,
      isDustRift: true,
    });
  }

  return nodes;
})();

export const BACKGROUND_STARS: BackgroundStar[] = (() => {
  const rand = createSeededRandom(42071);
  // Weighted B-V spectral palette (white/blue-white/cream/gold/warm orange)
  const colors = [
    '#CFE2FF',
    '#DCEBFF',
    '#EBF3FF',
    '#FFFFFF',
    '#FFFFFF',
    '#FFF6E3',
    '#FFE6BE',
    '#FFD1A3',
    '#B8D4FF',
  ];
  const stars: BackgroundStar[] = [];

  // 1,100 uniform all-sky catalog stars down to mag 6.6 (power-law luminosity distribution)
  for (let i = 0; i < 1100; i++) {
    const raHours = rand() * 24;
    const decDeg = (Math.asin(2 * rand() - 1) * 180) / Math.PI;
    // More faint stars than bright ones, matching real sky magnitude statistics
    const mag = 3.2 + Math.pow(rand(), 0.58) * 3.5;
    const color = colors[Math.floor(rand() * colors.length)];
    stars.push({
      raHours,
      decDeg,
      mag,
      color,
      twinklePhase: rand() * Math.PI * 2,
    });
  }

  // 650 dense Milky Way galactic-band stars (clustered along galactic equator & core)
  for (let i = 0; i < 650; i++) {
    const biasCore = rand() < 0.34;
    const lDeg = biasCore
      ? (((rand() + rand() - 1) * 55) % 360 + 360) % 360
      : rand() * 360;
    const bDeg = (rand() + rand() + rand() - 1.5) * 9.5;
    const eq = galacticToEquatorial(lDeg, bDeg);
    const distFromCenter = Math.min(lDeg, 360 - lDeg);
    const isWarmCore = distFromCenter < 35 && rand() < 0.45;
    stars.push({
      raHours: eq.raHours,
      decDeg: eq.decDeg,
      mag: 3.9 + Math.pow(rand(), 0.65) * 2.8,
      color: isWarmCore ? '#FFE9C7' : i % 3 === 0 ? '#C7DEFF' : '#E8F1FF',
      twinklePhase: rand() * Math.PI * 2,
      isMilkyWay: true,
    });
  }

  return stars;
})();

// Precomputed 72 equatorial points tracing Earth's 23.439° Ecliptic Circle
export const ECLIPTIC_POINTS: { raHours: number; decDeg: number }[] = (() => {
  const eps = 23.4393 * DEG2RAD;
  const pts: { raHours: number; decDeg: number }[] = [];
  for (let i = 0; i <= 72; i++) {
    const lon = (i / 72) * Math.PI * 2;
    const sinDec = Math.sin(eps) * Math.sin(lon);
    const decDeg = Math.asin(sinDec) * RAD2DEG;
    const raRad = Math.atan2(Math.cos(eps) * Math.sin(lon), Math.cos(lon));
    const raHours = (((raRad * RAD2DEG) % 360 + 360) % 360) / 15;
    pts.push({ raHours, decDeg });
  }
  return pts;
})();

function eclipticToEquatorial(lonDeg: number, latDeg = 0): { raHours: number; decDeg: number } {
  const eps = 23.4393 * DEG2RAD;
  const lon = lonDeg * DEG2RAD;
  const lat = latDeg * DEG2RAD;
  const sinDec = Math.sin(lat) * Math.cos(eps) + Math.cos(lat) * Math.sin(eps) * Math.sin(lon);
  const decDeg = Math.asin(Math.max(-1, Math.min(1, sinDec))) * RAD2DEG;
  const y = Math.sin(lon) * Math.cos(eps) - Math.tan(lat) * Math.sin(eps);
  const x = Math.cos(lon);
  const raDeg = (((Math.atan2(y, x) * RAD2DEG) % 360) + 360) % 360;
  return { raHours: raDeg / 15, decDeg };
}

/**
 * Computes real-time low-precision J2000 equatorial positions for Sun, Moon, and naked-eye planets
 * using standard Meeus / JPL mean orbital elements relative to J2000.0.
 */
export function computeSolarSystemSkyPositions(date: Date): LiveSkyPlanet[] {
  const jd = date.getTime() / 86400000 + 2440587.5;
  const d = jd - 2451545.0; // Days since J2000.0

  // 1. Sun geocentric ecliptic longitude
  const gSun = ((357.529 + 0.98560028 * d) % 360 + 360) % 360;
  const qSun = ((280.459 + 0.98564736 * d) % 360 + 360) % 360;
  const sunLon =
    (qSun + 1.915 * Math.sin(gSun * DEG2RAD) + 0.02 * Math.sin(2 * gSun * DEG2RAD) + 360) % 360;
  const sunEq = eclipticToEquatorial(sunLon, 0);

  // Earth heliocentric coordinates (AU)
  const earthR = 1.00014 - 0.01671 * Math.cos(gSun * DEG2RAD);
  const earthLonRad = ((sunLon + 180) % 360) * DEG2RAD;
  const ex = earthR * Math.cos(earthLonRad);
  const ey = earthR * Math.sin(earthLonRad);

  // 2. Moon geocentric ecliptic position + phase
  const Lmoon = ((218.316 + 13.176396 * d) % 360 + 360) % 360;
  const Mmoon = ((134.963 + 13.064993 * d) % 360 + 360) % 360;
  const Fmoon = ((93.272 + 13.22935 * d) % 360 + 360) % 360;
  const moonLon = (Lmoon + 6.289 * Math.sin(Mmoon * DEG2RAD) + 360) % 360;
  const moonLat = 5.128 * Math.sin(Fmoon * DEG2RAD);
  const moonEq = eclipticToEquatorial(moonLon, moonLat);
  const lunarPhase = (((moonLon - sunLon) % 360 + 360) % 360) / 360;

  // Helper for circular-to-elliptic heliocentric planets -> geocentric RA/Dec
  const computePlanet = (
    a: number,
    e: number,
    incDeg: number,
    nodeDeg: number,
    periDeg: number,
    L0: number,
    nDegPerDay: number
  ) => {
    const L = ((L0 + nDegPerDay * d) % 360 + 360) % 360;
    const M = ((L - periDeg) % 360 + 360) % 360;
    const mRad = M * DEG2RAD;
    // First-order Kepler equation
    const nu = M + (2 * e * Math.sin(mRad) + 1.25 * e * e * Math.sin(2 * mRad)) * RAD2DEG;
    const r = (a * (1 - e * e)) / (1 + e * Math.cos(nu * DEG2RAD));
    const u = (nu + periDeg - nodeDeg) * DEG2RAD;
    const om = nodeDeg * DEG2RAD;
    const inc = incDeg * DEG2RAD;
    const px = r * (Math.cos(om) * Math.cos(u) - Math.sin(om) * Math.sin(u) * Math.cos(inc));
    const py = r * (Math.sin(om) * Math.cos(u) + Math.cos(om) * Math.sin(u) * Math.cos(inc));
    const pz = r * (Math.sin(u) * Math.sin(inc));
    const dx = px - ex;
    const dy = py - ey;
    const dz = pz;
    const dist = Math.hypot(dx, dy, dz);
    const geoLon = (((Math.atan2(dy, dx) * RAD2DEG) % 360) + 360) % 360;
    const geoLat = Math.asin(Math.max(-1, Math.min(1, dz / Math.max(1e-6, dist)))) * RAD2DEG;
    const eq = eclipticToEquatorial(geoLon, geoLat);
    return { ...eq, distAu: dist };
  };

  const venus = computePlanet(0.72333, 0.00677, 3.395, 76.68, 131.53, 181.98, 1.60213034);
  const mars = computePlanet(1.52368, 0.0934, 1.85, 49.56, 336.04, 355.45, 0.52403295);
  const jupiter = computePlanet(5.20336, 0.04839, 1.305, 100.56, 14.75, 34.4, 0.08309121);
  const saturn = computePlanet(9.53707, 0.05415, 2.484, 113.72, 92.43, 49.94, 0.03345965);

  return [
    {
      id: 'sun',
      name: 'Sun',
      symbol: '☉',
      raHours: sunEq.raHours,
      decDeg: sunEq.decDeg,
      mag: -26.74,
      color: '#FDE047',
      distanceLabel: `${earthR.toFixed(3)} AU`,
      summary: 'Our G2V host star moving eastward ~1° per day along the ecliptic plane.',
    },
    {
      id: 'moon',
      name: 'Moon',
      symbol: '☾',
      raHours: moonEq.raHours,
      decDeg: moonEq.decDeg,
      mag: -12.6 + Math.abs(lunarPhase - 0.5) * 8,
      color: '#E2E8F0',
      distanceLabel: '384,400 km',
      summary: `Earth’s natural satellite (${Math.round(((1 - Math.cos(lunarPhase * Math.PI * 2)) / 2) * 100)}% illuminated).`,
      lunarPhase,
    },
    {
      id: 'venus',
      name: 'Venus',
      symbol: '♀',
      raHours: venus.raHours,
      decDeg: venus.decDeg,
      mag: -4.1,
      color: '#FEF3C7',
      distanceLabel: `${venus.distAu.toFixed(2)} AU`,
      summary: 'Brightest planet in Earth’s sky, reflecting sunlight off dense sulfuric cloud decks.',
    },
    {
      id: 'mars',
      name: 'Mars',
      symbol: '♂',
      raHours: mars.raHours,
      decDeg: mars.decDeg,
      mag: 0.4,
      color: '#FB923C',
      distanceLabel: `${mars.distAu.toFixed(2)} AU`,
      summary: 'Iron-oxide-dusted terrestrial world tracing its prograde and retrograde arcs along the ecliptic.',
    },
    {
      id: 'jupiter',
      name: 'Jupiter',
      symbol: '♃',
      raHours: jupiter.raHours,
      decDeg: jupiter.decDeg,
      mag: -2.4,
      color: '#FCD34D',
      distanceLabel: `${jupiter.distAu.toFixed(2)} AU`,
      summary: 'Solar System’s largest gas giant, shining steadily with its four Galilean moons.',
    },
    {
      id: 'saturn',
      name: 'Saturn',
      symbol: '♄',
      raHours: saturn.raHours,
      decDeg: saturn.decDeg,
      mag: 0.5,
      color: '#FDE68A',
      distanceLabel: `${saturn.distAu.toFixed(2)} AU`,
      summary: 'Ringed gas giant glowing pale gold along the ecliptic plane nearly 10 AU away.',
      ringed: true,
    },
  ];
}

/**
 * Computes Greenwich Mean Sidereal Time (GMST) & Local Sidereal Time (LST) in decimal hours (0–24)
 */
export function computeLocalSiderealTimeHours(date: Date, longitudeDeg: number): number {
  const jd = date.getTime() / 86400000 + 2440587.5;
  const d = jd - 2451545.0; // Days since J2000.0
  const gmstDeg = (280.46061837 + 360.98564736629 * d) % 360;
  const lstDeg = ((gmstDeg + longitudeDeg) % 360 + 360) % 360;
  return lstDeg / 15;
}

export interface HorizontalCoords {
  altDeg: number; // -90 to +90 (horizon = 0, zenith = +90)
  azDeg: number; // 0 = N, 90 = E, 180 = S, 270 = W
}

/**
 * Converts J2000 Equatorial coordinates (RA hours, Dec degrees) to real-time Horizontal (Alt, Az)
 */
export function equatorialToHorizontal(
  raHours: number,
  decDeg: number,
  lstHours: number,
  latDeg: number
): HorizontalCoords {
  const haRad = (lstHours - raHours) * 15 * DEG2RAD;
  const decRad = decDeg * DEG2RAD;
  const latRad = latDeg * DEG2RAD;

  const sinAlt =
    Math.sin(decRad) * Math.sin(latRad) +
    Math.cos(decRad) * Math.cos(latRad) * Math.cos(haRad);
  const clampedSinAlt = Math.max(-1, Math.min(1, sinAlt));
  const altRad = Math.asin(clampedSinAlt);

  const cosAlt = Math.max(1e-6, Math.cos(altRad));
  const cosAz =
    (Math.sin(decRad) - Math.sin(altRad) * Math.sin(latRad)) / (cosAlt * Math.cos(latRad));
  let azDeg = Math.acos(Math.max(-1, Math.min(1, cosAz))) * RAD2DEG;
  if (Math.sin(haRad) > 0) {
    azDeg = 360 - azDeg;
  }

  return {
    altDeg: altRad * RAD2DEG,
    azDeg: ((azDeg % 360) + 360) % 360,
  };
}

/**
 * Inverse transform: Horizontal (Alt, Az) -> J2000 Equatorial (RA hours, Dec degrees)
 * Used for real-time cursor sky-coordinate readout.
 */
export function horizontalToEquatorial(
  altDeg: number,
  azDeg: number,
  lstHours: number,
  latDeg: number
): { raHours: number; decDeg: number } {
  const alt = altDeg * DEG2RAD;
  const az = azDeg * DEG2RAD;
  const lat = latDeg * DEG2RAD;

  const sinDec = Math.sin(alt) * Math.sin(lat) + Math.cos(alt) * Math.cos(lat) * Math.cos(az);
  const decRad = Math.asin(Math.max(-1, Math.min(1, sinDec)));
  const cosDec = Math.max(1e-6, Math.cos(decRad));
  const cosHA = (Math.sin(alt) - Math.sin(lat) * sinDec) / (Math.cos(lat) * cosDec);
  let haDeg = Math.acos(Math.max(-1, Math.min(1, cosHA))) * RAD2DEG;
  if (Math.sin(az) > 0) {
    haDeg = 360 - haDeg;
  }
  const raHours = (((lstHours - haDeg / 15) % 24) + 24) % 24;
  return { raHours, decDeg: decRad * RAD2DEG };
}

/**
 * Stereographic sky-dome projection looking upward:
 * Zenith (Alt = 90°) sits at center (0, 0), Horizon (Alt = 0°) sits at unit radius (r = 1).
 * East is on the LEFT when facing South at bottom (standard astronomical star chart orientation).
 */
export function projectHorizontalToDome(
  altDeg: number,
  azDeg: number
): { x: number; y: number; r: number } {
  const zenithDistRad = (90 - altDeg) * DEG2RAD;
  const r = Math.tan(zenithDistRad / 2);
  const azRad = azDeg * DEG2RAD;
  const x = -r * Math.sin(azRad);
  const y = -r * Math.cos(azRad);
  return { x, y, r };
}

/**
 * Inverse stereographic projection: Normalized dome (nx, ny) -> Horizontal (Alt, Az)
 */
export function domeToHorizontal(nx: number, ny: number): HorizontalCoords {
  const r = Math.hypot(nx, ny);
  const altDeg = 90 - 2 * Math.atan(r) * RAD2DEG;
  const azDeg = (((Math.atan2(-nx, -ny) * RAD2DEG) % 360) + 360) % 360;
  return { altDeg, azDeg };
}

export function formatRA(raHours: number): string {
  const normalized = ((raHours % 24) + 24) % 24;
  const h = Math.floor(normalized);
  const mFloat = (normalized - h) * 60;
  const m = Math.floor(mFloat);
  const s = Math.floor((mFloat - m) * 60);
  return `${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
}

export function formatDec(decDeg: number): string {
  const sign = decDeg >= 0 ? '+' : '−';
  const abs = Math.abs(decDeg);
  const d = Math.floor(abs);
  const mFloat = (abs - d) * 60;
  const m = Math.floor(mFloat);
  return `${sign}${String(d).padStart(2, '0')}° ${String(m).padStart(2, '0')}′`;
}

export function azimuthToCompass(azDeg: number): string {
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const idx = Math.round((((azDeg % 360) + 360) % 360) / 22.5) % 16;
  return dirs[idx];
}
