// layout.js — what the site shows, and where. Series ids come from catalogue/*.toml.
//
// Chart types
//   lines   : time series. Either `concept` (all countries of one concept, Austria first)
//             or `series` (explicit list of {id, label}). `view` = default view.
//             `headline` marks a series drawn in the text color (e.g. all-items HICP).
//   contrib : stacked bars of contributions + a total
//   scatter : connected scatter of two series over time (Beveridge curve)
//   seasons : one line per year, January to December (overnight stays)
//
// `home: true`: also shown on the Overview (home page); the section's own page shows all its charts.
// Sections: `slug` is the folder of the section's own page (catalogue/site/pages/pages.toml),
// `title` is the short label in the navigation, `heading` the section's H2 on the page.

export const TILES = [
  { id: "gdp_real.AT",   view: "yoy",    label: "Real GDP growth" },
  { id: "hicp.AT",       view: "yoy",    label: "HICP inflation" },
  { id: "hicp_core.AT",  view: "yoy",    label: "Core inflation" },
  { id: "unemp_rate.AT", view: "level",  label: "Unemployment rate" },
  { id: "wages.AT",      view: "yoy",    label: "Agreed wages" },
  { id: "nights.AT",     view: "yoy", label: "Overnight stays" },
];

const contribSpec = (g) => ({
  bars: [
    { id: `hicp_contrib_services.${g}`, label: "Services", slot: 1 },
    { id: `hicp_contrib_goods.${g}`,    label: "Goods",    slot: 2 },
    { id: `hicp_contrib_food.${g}`,     label: "Food",     slot: 3 },
    { id: `hicp_contrib_energy.${g}`,   label: "Energy",   slot: 4 },
  ],
  total: { id: `hicp.${g}`, label: "HICP inflation", view: "yoy" },
  subtitle: "Contributions to HICP inflation, y/y, percentage points",
  maxYears: 10,
});

export const SECTIONS = [
  {
    id: "growth", slug: "growth", more: "growth", title: "Growth",
    heading: "Economic growth in Austria",
    intro: "Output, what drives it, monthly activity, sentiment and competitiveness.",
    charts: [
      { type: "lines", home: true, title: "Real GDP", concept: "gdp_real", view: "yoy" },
      { type: "lines", home: true, title: "Real GDP per person", concept: "gdp_pp", view: "index:2019" },
      {
        type: "contrib", title: "What drove GDP growth",
        bars: [
          { id: "gdp_contrib_hh.AT",     label: "Households",  slot: 1 },
          { id: "gdp_contrib_gov.AT",    label: "Government",  slot: 2 },
          { id: "gdp_contrib_inv.AT",    label: "Investment",  slot: 3 },
          { id: "gdp_contrib_nx.AT",     label: "Net exports", slot: 4 },
          { id: "gdp_contrib_stocks.AT", label: "Inventories", slot: "other" },
        ],
        total: { id: "gdp_contrib_total.AT", label: "GDP growth" },
        subtitle: "Contributions to real GDP growth, q/q, percentage points",
        maxYears: 6,
      },
      {
        type: "lines", title: "GDP components, real", view: "yoy",
        series: [
          { id: "consumption_real.AT", label: "Consumption" },
          { id: "investment_real.AT",  label: "Investment" },
          { id: "exports_real.AT",     label: "Exports" },
          { id: "imports_real.AT",     label: "Imports" },
        ],
      },
      { type: "lines", title: "Industrial production", concept: "industrial_production" },
      { type: "lines", title: "Construction output", concept: "construction" },
      { type: "lines", title: "Retail trade volume", concept: "retail_trade" },
      { type: "lines", title: "Goods exports", series: [{ id: "goods_exports.AT", label: "Austria" }] },
      { type: "lines", title: "Economic sentiment", concept: "esi" },
      { type: "lines", title: "Consumer confidence", concept: "consumer_confidence" },
      { type: "lines", title: "Unit labor costs", concept: "ulc", view: "index:2019" },
      { type: "lines", title: "Business bankruptcies", concept: "insolvencies" },
      { type: "lines", title: "Current account balance", concept: "current_account", view: "ma:4" },
      { type: "lines", title: "GDP per person relative to the EU", concept: "gdp_pc_pps" },
    ],
  },
  {
    id: "labour", slug: "labor-market", more: "the labor market", title: "Labor market",
    heading: "Austria's labor market",
    intro: "Unemployment, employment, vacancies and wages.",
    charts: [
      { type: "lines", home: true, title: "Unemployment rate", concept: "unemp_rate" },
      {
        type: "lines", title: "National and international unemployment rate", subtitle: "Austria, %",
        series: [
          { id: "unemp_rate_ams.AT", label: "National (AMS)" },
          { id: "unemp_rate.AT",     label: "International (ILO)" },
        ],
      },
      {
        type: "lines", home: true, title: "Collectively agreed wages", view: "yoy",
        series: [
          { id: "wages.AT",      label: "Nominal" },
          { id: "real_wages.AT", label: "Real (HICP-deflated)" },
        ],
      },
      { type: "lines", title: "Employment (national accounts)", concept: "employment" },
      { type: "lines", title: "Employment rate (20-64)", concept: "emp_rate" },
      { type: "lines", title: "Job vacancy rate", concept: "jvr" },
      {
        type: "scatter", title: "Beveridge curve",
        x: { id: "unemp_rate_q.AT", label: "Unemployment rate, %" },
        y: { id: "jvr.AT", label: "Job vacancy rate, %" },
        subtitle: "Austria, quarterly; the recent quarters are highlighted",
      },
      { type: "lines", title: "Vacancies per unemployed person", series: [{ id: "vu_ratio.AT", label: "Austria" }] },
      { type: "lines", title: "Labor cost index", concept: "lci" },
      { type: "lines", title: "Youth unemployment rate", concept: "youth_unemp_rate" },
    ],
  },
  {
    id: "inflation", slug: "inflation", more: "inflation", title: "Inflation",
    heading: "Inflation in Austria",
    intro: "Consumer prices (HICP), what drives them, and how Austria compares.",
    charts: [
      { type: "lines", home: true, title: "HICP inflation", concept: "hicp", view: "yoy" },
      {
        type: "contrib", home: true, title: "What drives inflation", variantLabel: "Country",
        ...contribSpec("AT"),
        variants: [{ label: "Austria", ...contribSpec("AT") }, { label: "Euro area", ...contribSpec("EA21") }],
      },
      { type: "lines", title: "Core inflation", concept: "hicp_core", view: "yoy" },
      {
        type: "lines", title: "Inflation gap", subtitle: "Austria's HICP inflation minus that of …, percentage points",
        series: [
          { id: "inflation_gap_ea.AT", label: "Euro area" },
          { id: "inflation_gap_de.AT", label: "Germany" },
        ],
      },
      {
        type: "lines", title: "Inflation by component, Austria", view: "yoy",
        series: [
          { id: "hicp.AT",          label: "All items", headline: true },
          { id: "hicp_services.AT", label: "Services" },
          { id: "hicp_goods.AT",    label: "Goods" },
          { id: "hicp_food.AT",     label: "Food" },
          { id: "hicp_energy.AT",   label: "Energy" },
        ],
      },
      { type: "lines", title: "Price level relative to the EU", concept: "price_level" },
      { type: "lines", title: "GDP deflator", concept: "gdp_deflator", view: "yoy" },
      { type: "calculator", title: "What is your money worth?" },
    ],
  },
  {
    id: "tourism", slug: "tourism", more: "tourism", title: "Tourism",
    heading: "Tourism in Austria",
    intro: "Overnight stays by season, by origin of the guests and by province, occupancy and prices.",
    charts: [
      {
        type: "seasons", home: true, title: "Overnight stays through the year", series: [{ id: "nights.AT", label: "Austria" }],
        subtitle: "Million nights per month, all guests", reference: 2019,
      },
      {
        type: "lines", home: true, title: "Where the guests come from", view: "sum:12",
        series: [
          { id: "nights_at.AT",    label: "Austria" },
          { id: "nights_de.AT",    label: "Germany" },
          { id: "nights_other.AT", label: "Other" },
        ],
      },
      {
        type: "lines", title: "Other main markets", view: "sum:12",
        series: [
          { id: "nights_nl.AT", label: "Netherlands" },
          { id: "nights_ch.AT", label: "Switzerland" },
          { id: "nights_cz.AT", label: "Czechia" },
          { id: "nights_uk.AT", label: "UK" },
          { id: "nights_it.AT", label: "Italy" },
        ],
      },
      {
        type: "lines", title: "Overnight stays by province", view: "sum:12",
        series: [
          { id: "nights_tyrol.AT",     label: "Tyrol" },
          { id: "nights_salzburg.AT",  label: "Salzburg" },
          { id: "nights_vienna.AT",    label: "Vienna" },
          { id: "nights_styria.AT",    label: "Styria" },
          { id: "nights_carinthia.AT", label: "Carinthia" },
        ],
      },
      { type: "lines", title: "Overnight stays, comparison", concept: "nights_eu", view: "sumidx:2019" },
      { type: "lines", title: "Hotel room occupancy", concept: "occupancy" },
      { type: "lines", title: "Prices in restaurants and hotels", concept: "hospitality_prices" },
    ],
  },
  {
    id: "housing", slug: "housing", more: "housing", title: "Housing",
    heading: "Housing and mortgage rates",
    intro: "House prices, rents, mortgage rates and housing loans.",
    charts: [
      { type: "lines", home: true, title: "House prices", concept: "house_prices", view: "yoy" },
      { type: "lines", home: true, title: "Rents", concept: "rents", view: "yoy" },
      { type: "lines", title: "Real house prices", concept: "house_prices_real", view: "index:2019" },
      { type: "lines", title: "House prices relative to wages", view: "index:2019", series: [{ id: "house_prices_wages.AT", label: "Austria" }] },
      { type: "lines", title: "Interest rates on new housing loans", concept: "mortgage_rate" },
      {
        type: "lines", title: "Mortgage rate and Euribor", subtitle: "% per year",
        series: [
          { id: "mortgage_rate.AT", label: "New loans, AT" },
          { id: "euribor_3m.EA",    label: "Euribor 3m" },
          { id: "euribor_12m.EA",   label: "Euribor 12m" },
        ],
      },
      { type: "lines", title: "Growth of housing loans", concept: "housing_loans" },
    ],
  },
  {
    id: "public", slug: "public-finances", more: "public finances", title: "Public finances",
    heading: "Public finances",
    intro: "Government debt, the budget balance and borrowing costs.",
    charts: [
      { type: "lines", home: true, title: "Government debt", concept: "gov_debt" },
      { type: "lines", home: true, title: "Government balance", concept: "gov_balance", view: "ma:4" },
      { type: "lines", title: "10-year government bond yields", concept: "gov_yield" },
      { type: "lines", title: "Yield spread over Germany", concept: "yield_spread" },
    ],
  },
];

// "At a glance" table on the Overview: where each quarter stands in the indicator's own history since 2005.
// `reversed`: a low value means a strong economy (unemployment).
export const HEATMAP = [
  { group: "Activity" },
  { id: "gdp_real.AT", view: "yoy", label: "Real GDP, y/y" },
  { id: "industrial_production.AT", view: "yoy", label: "Industrial production, y/y" },
  { id: "construction.AT", view: "yoy", label: "Construction, y/y" },
  { id: "retail_trade.AT", view: "yoy", label: "Retail trade, y/y" },
  { id: "nights.AT", view: "yoy", label: "Overnight stays, y/y" },
  { id: "esi.AT", view: "level", label: "Economic sentiment" },
  { group: "Labor market" },
  { id: "unemp_rate.AT", view: "level", label: "Unemployment rate", reversed: true },
  { id: "employment.AT", view: "yoy", label: "Employment, y/y" },
  { id: "wages.AT", view: "yoy", label: "Agreed wages, y/y" },
  { group: "Prices and credit" },
  { id: "hicp.AT", view: "yoy", label: "HICP inflation" },
  { id: "hicp_core.AT", view: "yoy", label: "Core inflation" },
  { id: "house_prices.AT", view: "yoy", label: "House prices, y/y" },
  { id: "housing_loans.AT", view: "level", label: "Housing loans, y/y" },
];

// Fixed color order: color follows the country, whatever else is on the chart.
export const GEO_SLOT = { AT: 1, EA21: 2, DE: 3, IT: 4 };

export const VIEW_SHORT = {
  level: "Level", diff: "Change", pop: "q/q", pop_ann: "q/q ann.", yoy: "y/y",
  yoy_diff: "Change y/y", "index:2019": "Index 2019=100", "ma:3": "3-{p} avg", "ma:4": "4-{p} avg", "ma:12": "12-{p} avg",
  "sum:12": "12-{p} total", "sumidx:2019": "2019=100", "yoy_ma:3": "y/y, 3-{p} avg",
};

export const RANGES = [
  { id: "3y", label: "3Y", years: 3 },
  { id: "5y", label: "5Y", years: 5 },
  { id: "10y", label: "10Y", years: 10 },
  { id: "20y", label: "20Y", years: 20 },
  { id: "all", label: "All", years: null },
];
