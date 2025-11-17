export const stocks = [
  {
    id: 1,
    symbol: "RELIANCE",
    name: "Reliance Industries",
    price: 2456.75,
    change: 2.34,
    changePercent: 0.95,
    history: [2400, 2420, 2380, 2410, 2435, 2440, 2456.75]
  },
  {
    id: 2,
    symbol: "TCS",
    name: "Tata Consultancy Services",
    price: 3542.30,
    change: -15.60,
    changePercent: -0.44,
    history: [3580, 3560, 3545, 3535, 3550, 3558, 3542.30]
  },
  {
    id: 3,
    symbol: "INFY",
    name: "Infosys Limited",
    price: 1678.90,
    change: 8.45,
    changePercent: 0.51,
    history: [1650, 1655, 1670, 1665, 1672, 1675, 1678.90]
  },
  {
    id: 4,
    symbol: "HDFC",
    name: "HDFC Bank",
    price: 1534.20,
    change: 12.75,
    changePercent: 0.84,
    history: [1510, 1520, 1515, 1525, 1530, 1532, 1534.20]
  },
  {
    id: 5,
    symbol: "ICICI",
    name: "ICICI Bank",
    price: 1089.65,
    change: -5.30,
    changePercent: -0.48,
    history: [1100, 1095, 1090, 1085, 1092, 1095, 1089.65]
  },
  {
    id: 6,
    symbol: "WIPRO",
    name: "Wipro Limited",
    price: 456.80,
    change: 3.20,
    changePercent: 0.71,
    history: [450, 452, 448, 453, 455, 454, 456.80]
  }
];

export const marketOverview = {
  risingStocks: 4,
  fallingStocks: 2,
  totalStocks: 6,
  marketTrend: "Bullish"
};
