// UK page views across the exact pages in each offer, Vercel Web Analytics,
// 15 to 17 December 2026 inclusive. Keep the page sets in Placement in sync.
const ukViews: Record<string, number> = {
  "aberdeen-city": 15,
  "aberdeenshire": 2,
  "angus": 2,
  "argyll-and-bute": 7,
  "city-of-edinburgh": 11,
  "clackmannanshire": 1,
  "dumfries-and-galloway": 2,
  "dundee-city": 2,
  "east-ayrshire": 1,
  "east-dunbartonshire": 1,
  "east-lothian": 1,
  "east-renfrewshire": 0,
  "falkirk": 14,
  "fife": 7,
  "glasgow-city": 9,
  "highland": 7,
  "inverclyde": 1,
  "midlothian": 1,
  "moray": 4,
  "na-h-eileanan-siar": 1,
  "north-ayrshire": 3,
  "north-lanarkshire": 2,
  "orkney-islands": 0,
  "perth-and-kinross": 2,
  "renfrewshire": 1,
  "scottish-borders": 0,
  "shetland-islands": 0,
  "south-ayrshire": 2,
  "south-lanarkshire": 2,
  "stirling": 0,
  "west-dunbartonshire": 0,
  "west-lothian": 3,
  "homepage": 101,
  "energy": 608 + 163 + 54,
  "solar": 908 + 10 + 2,
  "property": 220
};

export function monthlyViews(placement: string) {
  return placement.split(",").reduce((sum, page) => sum + (ukViews[page] ?? 0), 0) * 10;
}

export function leadEstimate(
  monthly: number,
  clickRate: number,
  enquiryRate: number,
  saleRate: number,
  profit: number,
  price: number,
  months: 6 | 12,
) {
  const views = monthly * months;
  const spend = price * months;
  const clicks = views * (clickRate / 100);
  const refund = clicks === 0 ? spend : 0;
  const leads = clicks * (enquiryRate / 100);
  const sales = leads * (saleRate / 100);
  const value = profit * (saleRate / 100);
  return {
    views, spend, refund, clicks, leads, sales, value,
    cost: leads > 0 ? spend / leads : null,
    balance: sales * profit - (spend - refund),
    breakEven: profit > 0 ? Math.ceil((spend - refund) / profit) : null,
  };
}
