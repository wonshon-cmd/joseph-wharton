// Lecture-note questions (generated from FNCE 6130 lecture notes; verified)
window.BANK_PART = (window.BANK_PART||[]).concat([
{
  "id": "L01-mc-01", "lec": 1, "type": "mc", "topic": "gdp-value-added",
  "q": "A bakery sells $80,000 of bread to households during the year. To make the bread it buys $30,000 of flour from a mill and pays its workers $35,000 in wages. What is the bakery's contribution to GDP (its value added)?",
  "options": ["$80,000", "$50,000", "$15,000", "$45,000"],
  "answer": [1],
  "explain": "Value added is revenue minus purchases of intermediate goods from other firms: $80,000 - $30,000 = $50,000. Wages are not an intermediate input; labor is a factor of production and its pay is part of the value the bakery adds, so subtracting wages too ($15,000) is the classic error. $80,000 double-counts the flour, whose value is already counted in the mill's value added. $45,000 subtracts wages but not the flour, which mixes up the two."
},
{
  "id": "L01-ma-01", "lec": 1, "type": "ma", "topic": "gdp-what-counts",
  "q": "Which of the following transactions add to this year's U.S. GDP? Select all that apply.",
  "options": ["Visitors from Switzerland spend $500 on a U.S. hotel room.", "Your grandparents receive a $3,000 Social Security check.", "Your U.S. firm buys a $1,000,000 business software license.", "You buy a used car, built three years ago, directly from a neighbor for $10,000."],
  "answer": [0, 2],
  "explain": "The hotel stay is a service produced in the U.S. and sold to nonresidents, so it counts, as an export (not consumption, which measures spending by residents). Business software counts as investment, but only because the BEA reclassified software from an intermediate input to investment in 1999. The Social Security check is a transfer: the government receives no goods or services in return, so it enters GDP only when spent, and then as C. The used car was produced in an earlier year and already counted then; a private resale creates no new output (a dealer's commission would count, but there is none here)."
},
{
  "id": "L01-mc-02", "lec": 1, "type": "mc", "topic": "real-gdp-chain-weighting",
  "q": "An economy produces phones and haircuts. In year 1 it produces 10 phones at $1,000 and 500 haircuts at $20. In year 2 it produces 20 phones at $500 and 500 haircuts at $24. Chain-weighted real GDP growth from year 1 to year 2 is closest to:",
  "options": ["10% (22,000/20,000 - 1)", "29% (valuing both years at year-2 prices)", "50% (valuing both years at year-1 prices)", "About 39-40% (the average of the year-1-price and year-2-price growth rates)"],
  "answer": [3],
  "explain": "Nominal GDP is $20,000 in year 1 and $22,000 in year 2, so 10% is nominal growth and mixes price changes with quantity changes. At year-1 prices (Laspeyres), year 2 is worth 20x$1,000 + 500x$20 = $30,000, i.e. +50%; at year-2 prices (Paasche), year 1 is worth 10x$500 + 500x$24 = $17,000, so growth is 22,000/17,000 - 1 = +29.4%. Chain weighting averages the two: (50% + 29.4%)/2 = 39.7% (the geometric version the BEA uses gives 39.3%). The two base-year answers bracket the truth because consumers shifted toward phones, the good that got cheaper."
},
{
  "id": "L01-ma-02", "lec": 1, "type": "ma", "topic": "cpi-vs-pce",
  "q": "Over the past twenty-five years CPI inflation has run about 0.3 percentage point per year above PCE inflation. Which of the following contribute to this gap? Select all that apply.",
  "options": ["Shelter carries roughly twice the weight in the CPI that it carries in the PCE index, and rents rose faster than average prices.", "The CPI weights prices by quantities from a previous year, so it suffers from substitution bias; the chain-weighted PCE does not.", "The CPI excludes food and energy prices, which have risen faster than other prices.", "The PCE index excludes health care paid for by employers, insurers, Medicare and Medicaid."],
  "answer": [0, 1],
  "explain": "Shelter is about a third of the CPI but only about 15-16% of the PCE index; with rents rising faster than average, this weighting difference explains much of the long-run gap. Substitution bias from the CPI's lagged fixed weights also contributes, but the BEA's reconciliation puts it at only about 0.1-0.2 percentage points a year. Headline CPI does not exclude food and energy (that is core CPI). The PCE has broader scope than the CPI: it includes health care paid on households' behalf by employers, insurers and government, so health care is about 17% of the PCE versus about 8% of the CPI."
},
{
  "id": "L01-mc-03", "lec": 1, "type": "mc", "topic": "inflation-measures-trimmed-mean",
  "q": "During the 2021 inflation surge, the Dallas Fed's trimmed-mean PCE inflation measure was cited as evidence that the surge was transitory. Why did it understate the rise in inflation?",
  "options": ["It discards a fixed set of categories (food and energy) every month, which happened to be the categories rising fastest.", "It trims asymmetrically, discarding the 31% largest price increases but only the 24% largest decreases, a design calibrated on 1977-2009 when declines were the steeper tail; in the pandemic increases became the steeper tail.", "It uses fixed lagged weights and therefore suffers from substitution bias, which pushes measured inflation down.", "It covers only out-of-pocket household spending and therefore missed the rise in prices paid by insurers."],
  "answer": [1],
  "explain": "The Dallas Fed trimmed mean discards whichever categories have the most extreme moves each month, but asymmetrically: 31% of the largest increases versus 24% of the largest decreases, because from 1977 to 2009 price declines were the steeper tail. When the pandemic flipped that pattern, the index threw out too many increases and understated inflation. Excluding food and energy every month describes core inflation, not the trimmed mean. Substitution bias makes a fixed-weight index overstate, not understate, inflation. Out-of-pocket scope describes the CPI, not a PCE-based measure."
},
{
  "id": "L01-es-01", "lec": 1, "type": "es", "topic": "gdp-three-approaches",
  "q": "A farm grows wheat and sells $30,000 of it: $10,000 to households and $20,000 to a bakery. The farm pays $12,000 in wages and $3,000 in taxes. The bakery sells $50,000 of bread to households, pays $18,000 in wages and $4,000 in taxes. Compute GDP using the expenditure, production (value added) and income approaches, and explain why the three must give the same answer.",
  "explain": "Expenditure counts only final sales: $10,000 + $50,000 = $60,000. Production sums value added: $30,000 + ($50,000 - $20,000) = $60,000. Income sums wages, taxes and profits: $30,000 + $7,000 + $15,000 + $8,000 = $60,000. They are equal by construction because every dollar spent on final output is paid out to someone.",
  "model": "Expenditure approach: only final goods count, so GDP = $10,000 of wheat bought by households + $50,000 of bread = $60,000. The $20,000 of wheat sold to the bakery is an intermediate good whose value is already inside the bread price. Production approach: value added is each firm's revenue minus purchases from other firms: farm $30,000 - $0 = $30,000; bakery $50,000 - $20,000 = $30,000; total $60,000. Income approach: wages $12,000 + $18,000 = $30,000; taxes $3,000 + $4,000 = $7,000; farm profit $30,000 - $12,000 - $3,000 = $15,000; bakery profit $50,000 - $20,000 - $18,000 - $4,000 = $8,000; total $60,000. The three agree because production = expenditure = income is an accounting identity: every dollar spent on final output is revenue that is paid out as wages, taxes, profits or to suppliers, whose revenue is paid out in turn. The expenditure approach leaves out the intermediate sale, the production approach subtracts it: same correction done two ways.",
  "points": ["Expenditure = final sales only = $60,000; intermediate wheat sale excluded", "Value added: farm $30,000 + bakery $30,000 = $60,000", "Income: wages $30,000 + taxes $7,000 + profits $15,000 + $8,000 = $60,000", "Equality is an identity (true by construction): every dollar of spending is someone's income", "Counting all sales ($80,000) would double-count the wheat"]
},
{
  "id": "L01-es-02", "lec": 1, "type": "es", "topic": "real-gdp-chain-weighting",
  "q": "Until 1996 the BEA computed real GDP using a fixed base year (1987). Explain why fixed base-year (Laspeyres or Paasche) measures of real GDP growth are biased when relative prices change, which direction each is biased, and how chain weighting fixes the problem. Why did this become urgent in the late 1980s and 1990s?",
  "explain": "Consumers substitute toward goods that become relatively cheaper. Early-period prices overweight the fastest-growing (cheapening) goods, so Laspeyres overstates growth; late-period prices understate it. Chain weighting averages the two and re-anchors every year. Rapidly falling computer/semiconductor prices made the 1987-price index increasingly wrong.",
  "model": "Real GDP values quantities at a fixed set of prices, but which prices matters when relative prices change. Consumers substitute toward goods that have become relatively cheaper, so those goods' quantities grow fastest. Using the initial year's prices (Laspeyres) attaches a high, pre-decline price to the good whose quantity grew most, overweighting it and overstating real growth. Using final-year prices (Paasche) values that good at its new low price and understates growth: Laspeyres > truth > Paasche. Chain weighting (the Fisher index) takes the (geometric) average of the two growth rates and re-anchors every year, linking the levels together, so the price weights are continuously updated and never drift far from current relative prices. The BEA adopted it in 1996 because electronics prices were falling very fast (computer prices fell more than 15% a year relative to other goods after quality adjustment, driven by Moore's law) while their share of output grew, so an index fixing 1987 relative prices increasingly overstated growth.",
  "points": ["Substitution toward goods that become relatively cheaper", "Laspeyres (base-year prices) overstates growth; Paasche (current-year prices) understates it", "Chain weighting averages the two growth rates and re-anchors each year (Fisher index)", "Adopted by BEA in 1996", "Urgent because computer/semiconductor prices fell rapidly while their output share rose"]
},
{
  "id": "L01-es-03", "lec": 1, "type": "es", "topic": "inflation-nominal-contracts",
  "q": "In 2023 Shohei Ohtani signed a $700 million, ten-year contract with the Dodgers: $2 million a year for 2024-2033, then $68 million a year for 2034-2043. Explain how inflation affects what this contract is worth, compute the value of the final $68 million payment (20 years out) in 2023 dollars at 2% inflation, and explain why the contract amounts to a bet on inflation.",
  "explain": "A payment n years out is worth payment/(1+π)^n in today's purchasing power: $68m/1.02^20 = $45.8m. Because the payments are fixed in nominal dollars, higher inflation shrinks their real value; the Dodgers (who owe nominal dollars and whose revenues rise with prices) gain from higher inflation and Ohtani loses.",
  "model": "The $700 million is a nominal total. Each future payment must be deflated by the compounded price level: a payment n years out is worth payment/(1+π)^n in 2023 purchasing power. The last $68 million payment, 20 years out, is worth $68m/(1.02)^20 = $45.8 million at 2% inflation (about $55.7m at 1%, only $25.6m at 5%). Summing all payments, the contract is worth about $519 million at 2% inflation and only about $338 million at 5%, so three extra points of sustained inflation cost about $180 million. Because the deferred paychecks are fixed in nominal dollars, the Dodgers gain from higher inflation: their revenues (tickets, sponsorships, broadcast rights) rise with prices while the payments do not. Ohtani loses purchasing power. In general any contract fixed in nominal terms is a bet on inflation: whoever owes fixed nominal dollars gains from unexpected inflation and whoever is owed them loses. Note this is inflation adjustment, not present value, which would discount by an interest rate and give an even lower number (WSJ: about $460m).",
  "points": ["Real value of future payment = payment/(1+π)^n", "$68m/(1.02)^20 = about $45.8m", "Higher inflation lowers the real value of the whole contract (about $519m at 2%, $338m at 5%)", "Payments fixed in nominal terms: debtor (Dodgers) gains from inflation, creditor (Ohtani) loses", "Inflation adjustment differs from present value (which discounts at an interest rate)"]
}
]);
window.BANK_PART = (window.BANK_PART||[]).concat([
{
  "id": "L02-mc-01", "lec": 2, "type": "mc", "topic": "ppp-gdp-per-capita",
  "q": "A country produces 60 trillion pesos of GDP. The market exchange rate is 15 pesos per US$, the country's price level is 0.4 times the U.S. price level, and its population is 200 million. What is its GDP per capita measured at U.S. prices?",
  "options": ["$20,000", "$50,000", "$8,000", "$125,000"],
  "answer": [1],
  "explain": "Work through the three steps in order. Common currency: 60 trillion pesos / 15 = $4 trillion. Common prices (PPP): divide by the relative price level, $4 trillion / 0.4 = $10 trillion. Per person: $10 trillion / 200 million = $50,000. $20,000 forgets the PPP step; $8,000 multiplies by the relative price level instead of dividing; $125,000 divides by the price level twice."
},
{
  "id": "L02-mc-02", "lec": 2, "type": "mc", "topic": "growth-rate-rule-of-70",
  "q": "A country's real GDP per capita rose from $2,000 to $16,000 over 42 years. Its average annual growth rate was approximately:",
  "options": ["16.7% per year (the 700% total increase divided by 42 years)", "8% per year", "5% per year", "2.4% per year"],
  "answer": [2],
  "explain": "Income rose by a factor of 8 = 2^3, i.e. three doublings in 42 years, so one doubling every 14 years; the Rule of 70 gives g = 70/14 = 5%. Exactly, (16,000/2,000)^(1/42) - 1 = 5.1%. Dividing the total change (700%) by the number of years ignores compounding and wildly overstates the rate; the right operation is the 42nd root. 8% confuses the factor of 8 with a rate, and 2.4% would take about 29 years per doubling."
},
{
  "id": "L02-ma-01", "lec": 2, "type": "ma", "topic": "ppp-gdp-per-capita",
  "q": "In 2023, China's GDP was about 65% of U.S. GDP at market exchange rates, about 124% at common (PPP) prices, and China's GDP per capita at common prices was about 30% of the U.S. level. Which of the following statements are correct? Select all that apply.",
  "options": ["The PPP adjustment raises China's measured size because non-tradable goods and services (haircuts, restaurant meals, rent) are cheaper where wages and productivity are low.", "The 124% figure is the best measure of the average Chinese resident's standard of living relative to the average American's.", "Comparisons at market exchange rates tend to exaggerate income gaps between rich and poor countries.", "The PPP correction is needed mainly because tradable goods such as steel and phones are much cheaper in China than in the U.S. after converting currencies."],
  "answer": [0, 2],
  "explain": "Poorer countries have systematically lower price levels because non-tradables cost what local wages cost, so converting at the exchange rate undervalues their output and exaggerates income gaps; PPP comparisons shrink them. The 124% figure measures total output at common prices, not living standards; the average resident's standard of living is GDP per capita at common prices, about 30% of the U.S. Tradable goods cost roughly the same everywhere once converted, so they are not the source of the price-level gap."
},
{
  "id": "L02-mc-03", "lec": 2, "type": "mc", "topic": "us-vs-europe-constant-current-ppp",
  "q": "The chart shows euro-area GDP per capita as a share of the U.S. level, computed two ways from World Bank data: at constant 2021 international prices, and at each year's current international (PPP) prices. Which explanation best accounts for why the two lines move in opposite directions?",
  "fig": {"kind": "line", "title": "Euro area GDP per capita, % of U.S.", "x": [2000, 2010, 2019, 2024], "xlabel": "Year", "series": [{"name": "Constant 2021 prices", "y": [81, 81, 78, 74]}, {"name": "Current prices (PPP each year)", "y": [68, 73, 78, 77]}]},
  "options": ["The volume of euro-area output grew faster than U.S. output.", "U.S. growth was concentrated in IT, whose relative prices fell; valuing today's large IT output at old (high) prices makes the U.S. pull away, while at current prices that extra output is worth less.", "The euro depreciated against the dollar, which lowers Europe's measured income only in the current-price series.", "U.S. population grew faster, which affects only the constant-price series."],
  "answer": [1],
  "explain": "This is the Lecture 1 base-year problem in international dress. At constant prices the U.S. is credited with the full volume growth of its IT sector at prices that have since fallen, so the gap widens; at each year's prices the extra IT output is worth less and the gap narrows (Krugman's argument). Critics add that strong U.S. growth raised U.S. wages and non-traded prices (Balassa-Samuelson), so current-price PPP partly registers higher U.S. prices, not European catch-up. If Europe's output volume had grown faster, the constant-price ratio would have risen. Market exchange rates do not enter a PPP comparison, and population is already divided out of per capita figures."
},
{
  "id": "L02-mc-04", "lec": 2, "type": "mc", "topic": "growth-rate-arithmetic",
  "q": "In a given year nominal GDP grows 6%, the GDP deflator rises 2.5%, and population grows 1%. Using the growth-rate rules for ratios and products, real GDP per capita grows by approximately:",
  "options": ["2.5%", "3.5%", "4.5%", "9.5%"],
  "answer": [0],
  "explain": "Nominal GDP = price level x real GDP, so real GDP growth is nominal growth minus inflation: 6% - 2.5% = 3.5%. GDP per capita = real GDP / population, so its growth is 3.5% - 1% = 2.5%. 3.5% forgets to subtract population growth; 4.5% subtracts population but not inflation; 9.5% adds instead of subtracts."
},
{
  "id": "L02-es-01", "lec": 2, "type": "es", "topic": "growth-rate-rule-of-70",
  "q": "In 1950, Argentina's GDP per capita was about $2,600, Japan's about $2,531 and South Korea's about $988. By 2017 they were about $16,467, $40,374 and $36,265 (Penn World Table). Compute South Korea's average annual growth rate, and explain using the Rule of 70 why the modest-looking differences in growth rates across the three countries produced such large differences in living standards.",
  "explain": "Korea: (36,265/988)^(1/67) - 1 = 5.5% per year (Argentina 2.8%, Japan 4.2%). At 5.5% income doubles every 70/5.5 = 13 years versus every 25 years at 2.8%; over 67 years that is more than five doublings versus fewer than three. Small growth differences compound into huge level differences.",
  "model": "Using the average growth formula g = (y_T/y_0)^(1/T) - 1 over T = 67 years, South Korea grew at (36,265/988)^(1/67) - 1 = 1.055 - 1 = 5.5% per year, compared with 4.2% for Japan and 2.8% for Argentina. The Rule of 70 says a variable growing at g% doubles roughly every 70/g years: Argentina every 25 years, South Korea every 13. Over 67 years Argentina doubled not quite three times while South Korea doubled more than five times. A gap of only 1.4 percentage points per year turned Argentina and Japan from near-equality in 1950 into a factor of 2.5 difference; a 2.7-point gap turned South Korea from a country with 38% of Argentina's income into one with 220% of it. You cannot divide total growth by the number of years, because growth compounds on an ever-larger base. The lesson: small, sustained differences in growth rates are the single most important driver of differences in living standards.",
  "points": ["Correct formula: g = (y_T/y_0)^(1/T) - 1 (not total change divided by years)", "South Korea about 5.5% per year (vs Japan 4.2%, Argentina 2.8%)", "Rule of 70: doubling time = 70/g; 13 years vs 25 years", "Compounding: more than five doublings vs fewer than three over 67 years", "Small growth differences sustained over decades produce large level differences (Korea from 38% to 220% of Argentina)"]
},
{
  "id": "L02-es-02", "lec": 2, "type": "es", "topic": "ratio-scale",
  "q": "U.S. GDP per capita rose from about $4,200 in 1870 to $76,000 in 2022. On a standard chart the line gets steeper and steeper; on a ratio (log) scale it is close to a straight line. Explain why, what the slope of the line on the ratio scale tells you, and why the ratio scale is the right tool for judging whether growth (of GDP, a virus, or a company's revenue) has sped up or slowed down.",
  "explain": "At a constant growth rate the absolute increments grow with the base, so a standard chart steepens even though the percentage rate is constant. On a ratio scale equal distances are equal ratios (doublings), and constant growth hits them at equal time intervals: a straight line whose slope is the growth rate. Changes in slope reveal changes in the growth rate.",
  "model": "Average growth from 1870 to 2022 was (76,000/4,200)^(1/152) - 1 = about 2% per year. A constant 2% applied to $4,200 adds $84, but applied to $76,000 adds $1,520, so on a standard scale the curve steepens even though the percentage growth rate barely changed; you cannot read the growth rate off such a chart. On a ratio scale, equal vertical distances represent equal ratios (1, 2, 4, 8). By the Rule of 70, a variable growing at a constant rate doubles every 70/g years regardless of its level, so it hits the evenly spaced doubling marks at evenly spaced dates: constant growth is a straight line, and the slope is the growth rate (U.S.: a doubling about every 35 years, 70/35 = 2%). Deviations from constant growth then become visible: the Depression and wartime boom, a slowdown since the mid-2000s, Italy's COVID case curve bending in March 2020 while the U.S. line stayed straight, or Amazon's revenue line flattening as its percentage growth slowed. A 'hockey stick' on a standard scale is consistent with slowing percentage growth.",
  "points": ["Constant percentage growth on a larger base gives larger absolute increments, so the standard-scale curve steepens", "Ratio scale: equal distances = equal ratios/doublings", "Constant growth plots as a straight line; slope = growth rate", "U.S. about 2% per year, doubling roughly every 35 years", "Changes in slope reveal acceleration or slowdown (e.g. COVID in Italy vs U.S., Amazon revenue)"]
},
{
  "id": "L02-es-03", "lec": 2, "type": "es", "topic": "us-vs-europe-constant-current-ppp",
  "q": "Are Americans richer than Europeans, and has the U.S. been growing faster than Europe in recent years? Summarize the evidence from the Krugman-Smith debate, being explicit about which measure answers which question.",
  "explain": "Levels: yes, the U.S. is richer on GDP per capita at PPP (euro area 77% of U.S. in 2024), median disposable income and actual individual consumption, partly offset by Europeans' fewer hours. Growth: at constant prices the gap widened (81% to 74%); at current-price PPP it narrowed (68% to 77%), reflecting IT's falling relative prices versus Balassa-Samuelson price effects.",
  "model": "Two separate questions. On levels, Americans are richer on every measure: euro-area GDP per capita at PPP is about 77% of the U.S. level (2024); median disposable income after taxes and transfers, adjusted for household size and prices, is about 30% higher than the median Dutch or German household and 52% higher than the French; actual individual consumption, which includes government services in kind, is also higher, concentrated in housing, food, cars and services. Europeans work fewer hours, so the gap is smaller per hour worked, though the hours gap has been closing. On growth, the answer depends on prices. At constant 2021 international prices the euro area fell from 81% to 74% of the U.S. level between 2000 and 2024; at current PPP prices it rose from 68% to 77%. Krugman: U.S. growth was concentrated in IT, whose relative prices fell, so the extra output is worth less at current prices. Critics/Smith: constant-price volumes are what real growth means, and strong U.S. growth raised U.S. wages and non-traded prices (Balassa-Samuelson), which flatters Europe in current-price comparisons; U.S. output per hour also rose much faster since 2000.",
  "points": ["Distinguish levels (richer?) from growth rates (pulling away?)", "Levels: U.S. higher on GDP per capita at PPP, median disposable income, and actual individual consumption", "Hours: Europeans work less, narrowing the gap per hour, but the hours gap has been shrinking", "Growth: constant prices show gap widening (81% to 74%); current-price PPP shows narrowing (68% to 77%)", "Explanation: IT concentration with falling relative prices (Krugman) vs. Balassa-Samuelson rising U.S. prices / volume view (critics)"]
}
]);
window.BANK_PART = (window.BANK_PART||[]).concat([
{
  "id": "L03-mc-01", "lec": 3, "type": "mc", "topic": "tfp-residual",
  "q": "In the production model y = A x k^(1/3) (with the labor-to-population ratio normalized to one), a country has GDP per person equal to 25% of the U.S. level and capital per person equal to 12.5% of the U.S. level. What is its implied TFP relative to the U.S.?",
  "options": ["0.25", "0.50", "2.00", "0.125"],
  "answer": [1],
  "explain": "TFP is the residual A = y / k^(1/3). The cube root of 0.125 is 0.5, so on capital alone the country is predicted to have 50% of U.S. income; it actually has 25%, so A = 0.25 / 0.5 = 0.50. 0.25 is the income ratio itself with no adjustment for capital. 2.00 inverts the ratio (k^(1/3)/y). 0.125 is the capital ratio, which ignores the cube root and diminishing returns."
},
{
  "id": "L03-mc-02", "lec": 3, "type": "mc", "topic": "cobb-douglas-factor-prices",
  "q": "In the model Y = A x K^(1/3) x L^(2/3) with competitive firms, a wave of immigration raises the labor force by 25% while the capital stock and TFP stay unchanged. What happens to the equilibrium wage?",
  "options": ["It is unchanged, because the labor share of output is always 2/3.", "It falls by about 25%, one-for-one with the rise in labor.", "It falls by about 7%, because each worker has less capital to work with.", "It rises, because total output rises."],
  "answer": [2],
  "explain": "The wage equals the marginal product of labor, w = 2/3 x Y/L = 2/3 x A x (K/L)^(1/3). With K fixed and L up 25%, K/L falls to 1/1.25 = 0.8 of its old level, so w changes by 0.8^(1/3) = 0.93, a fall of about 7%. The labor share wL/Y stays at 2/3, but because L rises more than Y the wage per worker falls. It does not fall 25% because output also rises (by 1.25^(2/3), about 16%). Rising total output does not mean rising output per worker. (The Black Death is the mirror image: fewer workers, higher wages.)"
},
{
  "id": "L03-ma-01", "lec": 3, "type": "ma", "topic": "cobb-douglas-properties",
  "q": "Consider the production function Y = A x K^(1/3) x L^(2/3) with perfectly competitive firms. Which of the following statements are correct? Select all that apply.",
  "options": ["Doubling both capital and labor doubles output (constant returns to scale).", "Doubling capital alone, holding labor fixed, doubles output.", "Labor receives two-thirds of output no matter how much capital the economy has or how high A is.", "Firms earn positive economic profits equal to the capital income rK."],
  "answer": [0, 2],
  "explain": "Exponents summing to one give constant returns to scale, justified by the replication argument. Doubling capital alone runs into diminishing marginal product: output rises by only 2^(1/3), about 26%. Profit maximization sets MPL = w and MPK = r, which implies wL = 2/3 Y and rK = 1/3 Y regardless of A, K or L. Factor payments exhaust output (wL + rK = Y), so economic profit is zero; capital owners do receive rK, but that is the return to their capital, not economic profit."
},
{
  "id": "L03-mc-03", "lec": 3, "type": "mc", "topic": "development-accounting",
  "q": "In 2019 the five richest countries had about 75 times the GDP per person of the five poorest. Suppose the rich countries have about 125 times as much capital per worker. Using y = A x k^(1/3), the ratio of TFP in rich versus poor countries is approximately:",
  "options": ["15", "0.6", "25", "5"],
  "answer": [0],
  "explain": "The income ratio splits into a TFP factor times a capital factor: y_rich/y_poor = (A_rich/A_poor) x (k_rich/k_poor)^(1/3). The cube root of 125 is 5, so capital explains a factor of 5 and TFP must explain 75/5 = 15. That is the course's headline: roughly two-thirds of the rich-poor gap is TFP and only about one-third is capital. 0.6 divides by the raw capital ratio, ignoring diminishing returns; 25 divides by 3 instead of taking a cube root; 5 is the capital contribution, not TFP."
},
{
  "id": "L03-mc-04", "lec": 3, "type": "mc", "topic": "tfp-residual",
  "q": "With diminishing returns, capital should earn a very high return where it is scarce, yet capital does not flow massively from rich to poor countries (the Lucas puzzle). Measured marginal products of capital are in fact roughly similar (about 8.4% in rich vs 6.9% in poor countries). Within the production model, the best explanation is:",
  "options": ["Poor countries actually have more capital per worker than rich countries.", "Low TFP in poor countries lowers the return on capital there, offsetting its scarcity.", "Rich countries have higher population growth, which raises their return on capital.", "The capital exponent in poor countries is close to one, so there are no diminishing returns."],
  "answer": [1],
  "explain": "In the model MPK = 1/3 x Y/K, which rises when capital is scarce but falls when A is low. Low TFP drags down the return on capital in poor countries just as it drags down output, so the two effects roughly offset and capital has no strong incentive to flow there. Poor countries clearly have far less capital per worker. Population growth is not the mechanism discussed. The capital exponent is pinned at about 1/3 by factor shares in country after country (Gollin), so it is not close to one."
},
{
  "id": "L03-es-01", "lec": 3, "type": "es", "topic": "development-accounting",
  "q": "In 2019 China's capital per person was about 27.5% of the U.S. level and its GDP per person about 22.6% of the U.S. level. Using the production model y = A x k^(1/3), explain what income the model predicts for China if TFP were the same as in the U.S., why the prediction is off, and what the implied TFP tells us. What general lesson does the model teach about why poor countries are poor?",
  "explain": "Capital-only prediction: 0.275^(1/3) = 0.65, i.e. 65% of U.S. income, versus 22.6% actual. Implied A = 0.226/0.65 = 0.35. Diminishing returns compress capital differences, so the capital-only model overpredicts poor countries' incomes; the gap is TFP, which explains about two-thirds of rich-poor differences (75 = 15 x 5).",
  "model": "If China had U.S. TFP (A = 1), it would have y = k^(1/3) = 0.275^(1/3) = 0.65, i.e. 65% of U.S. income per person. It actually has 22.6%. Because of the one-third exponent, diminishing returns compress even large capital differences into modest income differences: the first machines in a capital-poor economy are very productive. So the capital-only model systematically overpredicts poor countries' incomes (India predicted 43% vs 11% actual, Burundi 17% vs 1.3%). The missing piece is TFP, measured as the residual A = y/k^(1/3) = 0.226/0.65 = 0.35: with the same capital as an American worker, a Chinese worker produces only about a third as much. Across countries, the 75-fold gap between the richest and poorest five splits into a factor of 5 from capital and 15 from TFP, so about two-thirds of income differences are due to TFP. Poor countries are poor mainly not because they lack capital but because they get much less output from the capital and labor they have; policies that only add capital work on the factor of 5.",
  "points": ["Capital-only prediction 0.275^(1/3) = 0.65 vs actual 0.226", "Diminishing returns (1/3 exponent) compress capital differences, so model overpredicts poor countries' incomes", "Implied TFP A = y/k^(1/3) = 0.35, measured as a residual", "Rich-poor gap 75 = 15 (TFP) x 5 (capital): TFP about two-thirds", "Lesson: efficiency, not capital, is the main reason poor countries are poor"]
},
{
  "id": "L03-es-02", "lec": 3, "type": "es", "topic": "development-accounting",
  "q": "South Korea went from 7% of U.S. GDP per person in 1953 to 67% in 2019, while Venezuela stayed at about 35% of the U.S. level from 1950 to 2013 before collapsing. Using the development accounting of the production model, explain what role capital accumulation and TFP played in each case.",
  "explain": "Korea: relative income x10.3, of which capital (k from 14% to 99% of U.S.) contributes only x1.9 because of the cube root and TFP (0.13 to 0.68) x5.4; its remaining gap is all TFP. Venezuela 1950-2013: capital rose (+15% contribution) but TFP fell 16% (0.55 to 0.46), leaving relative income flat; after 2013 the collapse was mostly TFP.",
  "model": "Development accounting splits the change in relative income into y_end/y_start = (A_end/A_start) x (k_end/k_start)^(1/3). South Korea's relative income rose by a factor of about 10.3. Its capital per person went from 14% to 99% of the U.S. level, a sevenfold rise, but because of the one-third exponent that alone would have raised relative income only by a factor of about 1.9. Implied TFP rose from 0.13 to 0.68, a factor of 5.4, so TFP did most of the work; capital catch-up, financed by investment rates above 35% of GDP, helped but is complete, and Korea's remaining 33% gap is all efficiency. Venezuela's relative income did not move from 1950 to 2013 even though capital per person rose from 26% to 40% of the U.S. level (worth about +15%), because implied TFP fell from 0.55 to 0.46, cancelling the gain despite huge oil reserves. After 2013 the collapse was again mostly TFP (a factor of 37 vs 2.3 from capital), though the measured magnitude is overstated by broken price data. In both the miracle and the disaster, most of the action is in TFP.",
  "points": ["Decomposition: y ratio = A ratio x (k ratio)^(1/3)", "Korea: capital rose sevenfold but contributes only about x1.9 due to diminishing returns", "Korea: TFP rose from 0.13 to 0.68 (x5.4), doing most of the work; remaining gap is TFP", "Venezuela: capital rose but TFP fell (0.55 to 0.46), so relative income stayed flat; post-2013 collapse mostly TFP", "Conclusion: TFP dominates both miracle and disaster"]
},
{
  "id": "L03-es-03", "lec": 3, "type": "es", "topic": "institutions",
  "q": "Explain why the course concludes that institutions are the deep cause of differences in TFP and capital across countries. Use the evidence of natural experiments, the logic of incentives, and the role of natural resources in your answer.",
  "explain": "Human capital, management and misallocation describe low TFP but beg the question why profitable improvements are not made. Natural experiments (two Koreas, East/West Germany, China/Hong Kong, Xiaogang) hold people, culture and geography fixed and change only the rules. Good, inclusive institutions raise returns to work, investment and adoption and allow reallocation; resources are neither necessary nor sufficient.",
  "model": "Measured pieces of the TFP gap, such as education (shrinks the factor of 15 to about 8), management (the Indian textile experiment raised productivity 17%) and misallocation (30-50% TFP gains in China from reallocation), describe poverty rather than explain it: they raise the question why such profitable improvements are not made. Natural experiments answer it. North and South Korea, East and West Germany, and mainland China and Hong Kong held people, culture and geography fixed while the rules differed, and outcomes diverged massively. In Xiaogang in 1978, the same land, tools and people produced more food than the previous five years combined once families could keep what they grew. Good institutions (property rights, rule of law, contract enforcement, honest administration, open entry) raise the expected return to working, investing in human capital and adopting technology, and let competition move capital and labor to the most productive firms. Acemoglu, Johnson and Robinson (2024 Nobel) distinguish inclusive from extractive institutions, using settler mortality as evidence of causation. Kremer's O-ring logic explains why one weak link is so costly. Natural resources are neither necessary (South Korea, Singapore) nor sufficient (Venezuela); windfalls can fuel rent-seeking (resource curse).",
  "points": ["Proximate factors (human capital, management, misallocation) beg the question why improvements are not made", "Natural experiments (Koreas, Germanys, China/Hong Kong) isolate institutions", "Institutions shape incentives to work, invest and adopt technology, and enable reallocation to productive firms", "Inclusive vs extractive institutions (Acemoglu-Johnson-Robinson); complementarity/O-ring makes weak links costly", "Natural resources neither necessary nor sufficient; resource curse via rent-seeking"]
}
]);
window.BANK_PART = (window.BANK_PART||[]).concat([
{
  "id": "L04-mc-01", "lec": 4, "type": "mc", "topic": "solow-capital-accumulation",
  "q": "An economy has a capital stock of 2,000, invests a fixed 300 per year, and capital depreciates at 10% per year. What is next year's capital stock, and at what level would the capital stock stop growing if investment stayed at 300 forever?",
  "options": ["2,100; it stops growing at 3,000", "2,300; it never stops growing as long as investment is positive", "2,100; it stops growing at 30,000", "2,270; it stops growing at 2,700"],
  "answer": [0],
  "explain": "Capital accumulation: K(t+1) = (1 - d)K(t) + I(t) = 0.9 x 2,000 + 300 = 2,100 (net investment = 300 - 200 = 100). Capital stops growing when depreciation equals investment: 0.10 x K = 300, so K = 3,000. 2,300 forgets depreciation, and capital does stop growing because the depreciation 'drain' widens with the stock while the 'tap' stays the same. 30,000 divides by 0.01 instead of 0.10; 2,270/2,700 apply depreciation to investment rather than to the capital stock."
},
{
  "id": "L04-mc-02", "lec": 4, "type": "mc", "topic": "solow-balanced-growth",
  "q": "In the Solow model with Y = A x K^(1/3) x L^(2/3) and a constant labor-to-population ratio, productivity A grows at 1% per year. On the balanced growth path, output per person grows at:",
  "options": ["1.0% per year", "1.5% per year", "0.67% per year", "0% per year, because the economy reaches a steady state"],
  "answer": [1],
  "explain": "Growth-rate rules give g_y = g_A + (1/3) g_k, and on the balanced growth path capital per worker grows at the same rate as output per person (constant capital-output ratio), so g_y = g_A / (1 - 1/3) = 1.5 x g_A = 1.5%. The extra half point is induced capital deepening: higher productivity raises output, hence investment, hence capital. 1.0% ignores that capital follows productivity; 0.67% multiplies by 2/3 instead of dividing; zero growth only applies when A is constant."
},
{
  "id": "L04-ma-01", "lec": 4, "type": "ma", "topic": "solow-saving-rate",
  "q": "South Korea's investment rate rose from about 15% of GDP in the 1950s to more than 40% by the early 1990s. According to the Solow model (holding productivity constant), which of the following are effects of a permanent increase in the investment rate? Select all that apply.",
  "options": ["Steady-state income per person rises permanently.", "Growth of income per person rises temporarily while the economy moves to its new steady state, then fades.", "The long-run growth rate of income per person rises permanently.", "Steady-state income per person rises in proportion to the investment rate, so doubling s doubles y*."],
  "answer": [0, 1],
  "explain": "A higher s rotates the investment curve up; at the old capital stock investment exceeds depreciation, so capital and output rise toward a higher steady state: a permanent level effect and temporary growth. Once the new steady state is reached, growth returns to zero (or to the rate set by productivity growth), so long-run growth is unchanged; s cannot rise forever (it cannot exceed 100%). Because of diminishing returns, y* is proportional to the square root of s (y* = A^(3/2) (s/d)^(1/2) l), so doubling s raises y* by about 41%, not 100%."
},
{
  "id": "L04-mc-03", "lec": 4, "type": "mc", "topic": "solow-balanced-growth",
  "q": "The chart shows output per person in two Solow-model economies that start in the same steady state. Something changes at year 20. Which description matches the two paths?",
  "fig": {"kind": "line", "title": "Output per person (year 0 = 100)", "x": [0, 10, 20, 30, 40, 50, 60], "xlabel": "Year", "series": [{"name": "Economy 1", "y": [100, 100, 100, 128, 136, 139, 140]}, {"name": "Economy 2", "y": [100, 100, 100, 134, 181, 243, 326]}]},
  "options": ["Economy 1: a one-time increase in productivity A; Economy 2: productivity A growing at a constant rate every year from year 20.", "Economy 1: productivity growing at a constant rate every year; Economy 2: a one-time increase in the saving rate.", "Economy 1: a war destroying part of the capital stock; Economy 2: a one-time increase in productivity.", "Both economies experience one-time increases in the saving rate, Economy 2's being larger."],
  "answer": [0],
  "explain": "Economy 1's output rises to a higher level and growth then fades to zero: the signature of a one-time change, here a one-time rise in A (output jumps for the given capital stock, then extra investment moves the economy to a higher steady state). Economy 2 keeps growing at a constant rate (about 3% a year, i.e. 2% productivity growth times 1.5), which in the Solow model only continual productivity growth can produce. A one-time rise in the saving rate, however large, gives a level effect with fading growth, never permanent growth. A war would lower output first, not raise it."
},
{
  "id": "L04-mc-04", "lec": 4, "type": "mc", "topic": "france-case-growth-accounting",
  "q": "In the France case, the growth-accounting identity y_Fr/y_US = (A_Fr/A_US) x (k_Fr/k_US)^0.3 x (l_Fr/l_US) gives, for 2000: 0.75 = 1.02 x 1.01 x 0.72. Which conclusion follows?",
  "options": ["France's remaining 25% income gap reflects lower productivity than in the U.S.", "France's remaining gap reflects a lower capital stock per worker, because its capital never recovered from WWII.", "France's remaining gap reflects fewer hours worked per person (a lower labor-to-population ratio), since its productivity and capital per worker matched the U.S.", "France's remaining gap reflects lower investment rates than in the U.S."],
  "answer": [2],
  "explain": "With TFP (1.02) and the capital term (1.01) essentially equal to the U.S. level, the 25% gap in income per person comes from the labor-to-population ratio term (0.72): hours worked per person fell from about 950 to 620 a year in France while rising in the U.S., reflecting the 35-hour week, long vacations, high unemployment and generous benefits. Productivity was never the issue. The capital term rose from 0.44 in 1950 to 1.01, so the postwar capital gap had closed. The case gives France and the U.S. the same investment rate (30%)."
},
{
  "id": "L04-es-01", "lec": 4, "type": "es", "topic": "solow-steady-state",
  "q": "Explain, using the Solow model, why capital accumulation on its own cannot be a source of long-run growth in income per person, and what can be. Refer to the Solow diagram in your answer.",
  "explain": "Net investment = sY - dK. Because of diminishing marginal product of capital, investment rises at a decreasing rate in K while depreciation rises proportionally, so eventually they meet at the steady state K*, where growth stops. Saving, participation and human capital raise levels only. Only continual productivity growth shifts the curves up forever and sustains growth (cutting-edge growth).",
  "model": "Capital changes by net investment: dK = sY - dK, i.e. investment sAK^(1/3)L^(2/3) minus depreciation dK. In the Solow diagram, investment is a fixed share of output and bends because of the diminishing marginal product of capital, while depreciation is a straight line. Below the crossing point K*, investment exceeds depreciation and capital grows; above it, capital shrinks. Each extra machine adds less output, hence less investment, but the same amount of depreciation, so investment is eventually overtaken and the economy settles in a steady state with constant K, Y and zero growth of income per person. Growth is fastest far below the steady state (transition dynamics). Raising the saving rate, the labor-to-population ratio or human capital raises the steady-state level and gives a temporary burst of growth, but none can rise forever (s cannot exceed 100%, at most everyone can work) and all face diminishing returns. The only source of sustained growth is continual productivity growth: each rise in A shifts output and investment curves up, the steady state keeps moving right, and the economy grows on a balanced growth path at g_y = 1.5 g_A.",
  "points": ["Capital accumulation: change in K = sY - dK (investment minus depreciation)", "Diminishing marginal product makes investment flatten while depreciation is linear", "Steady state where sY = dK: capital, output per person stop growing", "Saving rate, labor participation, human capital give level effects and temporary growth only", "Only continual productivity growth sustains long-run growth (balanced growth at 1.5 x g_A)"]
},
{
  "id": "L04-es-02", "lec": 4, "type": "es", "topic": "france-case-growth-accounting",
  "q": "From 1950 to 1980 France's income per person grew 3.8% a year versus 2.2% in the U.S.; from 1980 to 2000 France grew only 1.6% versus 2.3%, settling about 25% below the U.S. level. Using the Solow model, explain why France caught up so fast after WWII and why it never caught up all the way. Was this predictable?",
  "explain": "After the war France had U.S.-level productivity but very little capital (under 10% of U.S. capital per worker), so the marginal product of capital was very high and investment far exceeded depreciation: fast catch-up growth that slowed as diminishing returns set in. Once capital per worker reached the U.S. level, growth fell to the productivity-driven rate. The remaining gap is a falling labor-to-population ratio.",
  "model": "In 1950 France had roughly the same productivity as the U.S. but capital per worker less than 10% of the U.S. level because of wartime destruction. With little capital, the marginal product of capital was very high, so investment far exceeded depreciation and capital grew rapidly: transition dynamics or catch-up growth. In the case model, growth of income per person was nearly 8% a year in the early 1950s and about 2% by the 1960s, as depreciation caught up with investment. By 2000 France's capital per worker equalled the U.S. level (capital term 0.44 to 1.01), so catch-up growth was exhausted and France could only grow at the rate set by productivity growth, like the U.S. The remaining 25% gap is not productivity (A ratio about 1.02) or capital but labor: France's labor-to-population ratio fell from 125% to 72% of the U.S. level as hours per person fell (35-hour week, long vacations, high unemployment, generous benefits, high taxes). The boom was largely predictable from conditional convergence; the slowdown once capital caught up was too; the decline in hours was less predictable. A firm like Durabuild should have expected its construction boom to end.",
  "points": ["1950: same productivity as U.S. but very low capital, so high MPK", "Investment far exceeds depreciation: fast catch-up growth that slows due to diminishing returns", "Once capital per worker reached U.S. level, growth limited to productivity growth", "Remaining gap from falling labor-to-population ratio (0.72 of U.S.), not TFP or capital", "Boom and slowdown predictable via conditional convergence; hours decline less predictable"]
},
{
  "id": "L04-es-03", "lec": 4, "type": "es", "topic": "krugman-asia-china",
  "q": "In 'The Myth of Asia's Miracle' (1994), Krugman argued that the rapid growth of the Asian tigers would slow down. Explain his argument using the Solow model, assess whether he was right, and discuss what it implies for China's future growth.",
  "explain": "Growth accounting (Young) showed tiger growth came mostly from inputs (higher employment share, education, investment rising to 40%+) with little TFP growth ('perspiration, not inspiration'); input growth is bounded and faces diminishing returns, so growth must slow. Growth did roughly halve, but the tigers kept converging where productivity grew (Singapore overtook the U.S.). China's growth is now mostly capital (about 3/4 in the 2010s), TFP growth about 1%, aging workforce, so it will slow unless productivity takes over.",
  "model": "Krugman, using Alwyn Young's growth accounting, argued that the tigers' growth, like the Soviet Union's, came mostly from rising inputs rather than efficiency. Singapore's employed share rose from 27% to 51%, education soared and investment rose from 11% to over 40% of output, while measured TFP growth was near zero. In Solow terms these are one-time changes: the employment share cannot double again, the investment share cannot keep rising, and capital runs into diminishing returns, so catch-up growth must slow unless productivity growth takes over. As predicted, growth of GDP per person roughly halved in all four tigers after 1990, but slowdown was not stagnation: South Korea rose from 38% to 71% of U.S. income, Taiwan from 43% to 91%, and Singapore overtook the U.S. as its productivity growth revived. China fits the pattern even more strongly: growth has fallen from about 10% to about 5%, about three-quarters of 2010s growth came from capital, TFP growth is about 1% or less, and the working-age population is shrinking. The bear case is a Solow slowdown; the bull case is that productivity is only about a fifth of the U.S. level, leaving room for catch-up.",
  "points": ["Growth accounting: tiger growth mostly from inputs (employment, education, investment), little TFP growth", "Input increases are one-time/bounded and capital has diminishing returns, so growth must slow (Solow)", "Evidence: growth roughly halved after 1990 but tigers kept converging; Singapore's productivity revival", "China: growth halved, about 3/4 from capital in 2010s, investment above 40%, low TFP growth, aging", "Future catch-up hinges on productivity growth and institutions (room to grow: productivity about 1/5 of U.S.)"]
}
]);
window.BANK_PART = (window.BANK_PART||[]).concat([
{
  "id": "L05-mc-01", "lec": 5, "type": "mc", "topic": "romer-growth-vs-level",
  "q": "In the Romer model, long-run growth of income per person is g* = γ x n̄. Which of the following permanent changes raises the long-run growth rate of income per person (rather than only its level)?",
  "options": ["The share of the population working as researchers doubles.", "AI tools double the number of ideas each researcher produces per year.", "The growth rate of the number of researchers in the world rises permanently.", "Patent protection is extended from 20 to 30 years, raising the reward for inventing."],
  "answer": [2],
  "explain": "The long-run growth rate γn̄ depends only on γ and the growth rate of the number of idea-producers, so only a permanent rise in that growth rate is a growth effect. A higher research share r̄ or higher research productivity z̄ raises the level of the balanced growth path (with faster growth during the transition) but not the long-run rate. A longer patent raises incentives, which moves r̄: again a level effect."
},
{
  "id": "L05-mc-02", "lec": 5, "type": "mc", "topic": "romer-model-solution",
  "q": "Earth and Mars are identical Romer economies that do not share ideas, except that Earth's population is 4 times larger. Both are on their balanced growth paths with γ = 1/2 and population growth of 2% per year. Which statement is correct?",
  "options": ["Both grow at 1% per year, and Earth's income per person is about 2 times Mars'.", "Both grow at 1% per year, and Earth's income per person is 4 times Mars'.", "Earth grows 4 times faster than Mars because it has 4 times as many researchers.", "Both grow at 2% per year, and income per person is the same on both planets."],
  "answer": [0],
  "explain": "Long-run growth is γn̄ = 0.5 x 2% = 1% on both planets, since it does not depend on the population level. The level is y* = (1 - r̄)(z̄ r̄ N / n̄)^γ, so income per person is proportional to N^γ: 4^(1/2) = 2. Scale raises the level because more people find more ideas and ideas are nonrival, but not by the full factor of 4 since γ < 1. Growth rates do not scale with the number of researchers, only with its growth rate; and per capita growth is γn̄, not n̄."
},
{
  "id": "L05-ma-01", "lec": 5, "type": "ma", "topic": "economics-of-ideas",
  "q": "Which of the following statements about the economics of ideas are correct? Select all that apply.",
  "options": ["The chemical formula of a patented antibiotic is nonrival but, because of the patent, excludable.", "Once a patent is granted, the idea becomes rival, because only the patent holder may use it.", "Including the fixed cost of discovering an idea, doubling workers and ideas together more than doubles output (increasing returns).", "Under perfect competition with price equal to marginal cost, firms can recover the fixed cost of research by selling enough units."],
  "answer": [0, 2],
  "explain": "Nonrivalry is a property of the idea itself: any number of factories could use the formula at once. Excludability is a property of the law (patents, copyrights, trade secrets), so a patent makes the idea excludable but never rival. Because ideas need to be invented only once, with Y = A^γ L doubling A and L multiplies output by 2^(1+γ), more than double. At price = marginal cost (e.g. $10 a dose), every unit earns zero margin, so the $2.5 billion fixed cost is never recovered no matter how many units are sold; a wedge between price and marginal cost is needed, which is why ideas need institutions."
},
{
  "id": "L05-mc-03", "lec": 5, "type": "mc", "topic": "romer-growth-vs-level",
  "q": "The chart shows output per person in a Romer economy that was on its balanced growth path until a permanent change in 2030. Output per person falls on impact, then grows faster than before for decades, ending above the old path. Which change is most consistent with this pattern?",
  "fig": {"kind": "line", "title": "Output per person (2020 = 100)", "x": [2020, 2025, 2030, 2035, 2040, 2045, 2050, 2055, 2060], "xlabel": "Year", "series": [{"name": "Old balanced growth path", "y": [100, 110.4, 121.9, 134.6, 148.6, 164.1, 181.1, 200, 220.8]}, {"name": "Actual", "y": [100, 110.4, 115.4, 137, 160.4, 186, 213.5, 242.7, 273.3]}]},
  "options": ["The research share of the population doubles from 5% to 10%.", "Research productivity z̄ doubles (each researcher finds twice as many ideas).", "A permanent fall in population growth.", "A temporary halt to research for one year."],
  "answer": [0],
  "explain": "Moving people from making goods to doing research lowers output per person on impact, since (1 - r̄) falls and the stock of ideas has not changed yet; the extra research then raises ideas faster, so growth exceeds the old rate for decades toward a higher path with the same long-run growth rate: a level effect paid for up front. A doubling of z̄ also gives a level effect but with no initial dip, because nobody leaves production. A fall in population growth lowers the long-run growth rate. A one-year halt would not leave output permanently above the old path."
},
{
  "id": "L05-mc-04", "lec": 5, "type": "mc", "topic": "idea-adoption",
  "q": "A follower country does no research of its own and each year closes a share δ = 0.06 of the gap between its stock of usable ideas and the world frontier, which grows at 2% per year. In the long run, its stock of ideas relative to the frontier (a* = δ/(δ + g_A)) and its growth rate are:",
  "options": ["a* = 0.75; it grows at the frontier's 2% rate.", "a* = 0.06; it grows at 6% per year.", "a* = 1; it fully catches up with the frontier.", "a* = 0.75; it grows more slowly than the frontier forever."],
  "answer": [0],
  "explain": "On the balanced path a* = δ/(δ + g_A) = 0.06/0.08 = 0.75. Whatever the adoption speed, the follower's gap settles at a constant proportion, so it grows at the frontier's rate in the long run; adoption speed sets the level relative to the frontier, not the growth rate. 0.06 confuses the adoption speed with the relative level. Full catch-up would need infinitely fast adoption (or a non-growing frontier). Slower growth forever contradicts the constant gap."
},
{
  "id": "L05-es-01", "lec": 5, "type": "es", "topic": "economics-of-ideas",
  "q": "A pharmaceutical firm spends about $2.5 billion to develop a new antibiotic that then costs $10 a dose to make. Use this example to explain what is different about ideas compared with objects, why pure competition fails to deliver new ideas, and what institutions can address the problem (with their drawbacks).",
  "explain": "The formula is nonrival: invented once, usable for every dose. Including the fixed cost, production has increasing returns. At price = marginal cost ($10) the firm never recovers $2.5 billion, so no drug is developed; a markup is needed, which prices some patients out. Institutions: patents (monopoly pricing, harder to build on), prizes and subsidies/purchase commitments (no market test, government must pick), education subsidies.",
  "model": "Objects (doses, factories) are rival; the antibiotic's formula is an idea, which is nonrival: once discovered it can be used to make every dose, by any number of factories, without being used up. Counting the fixed cost, doubling spending from $2.5 billion to $5 billion raises output from one dose to 250 million doses, so production has increasing returns. Under perfect competition price falls to marginal cost, $10, which allocates existing doses efficiently but never recovers the $2.5 billion, so no firm would develop the drug. Paying for ideas requires a wedge between price and marginal cost, which prices out some patients who value the drug above $10: a single price cannot both allocate the idea efficiently and pay for finding it. Patents grant a 20-year monopoly in exchange for publishing the idea, but bring monopoly pricing and make it costlier to build on earlier ideas; prizes free the idea but require knowing in advance what is worth a prize; subsidies, public research (NIH, NSF) and purchase commitments (Operation Warp Speed) avoid the markup but lack a market test. Romer's safe measure: subsidize the education of scientists and engineers.",
  "points": ["Ideas are nonrival (formula used for all doses) vs rival objects", "Fixed cost plus nonrivalry gives increasing returns", "Price = marginal cost means fixed cost never recovered, so no research; a markup is needed, with welfare loss", "Patents: monopoly profits but higher prices and harder to build on", "Prizes, subsidies, purchase commitments, education subsidies, each with limits"]
},
{
  "id": "L05-es-02", "lec": 5, "type": "es", "topic": "romer-growth-vs-level",
  "q": "Using the Romer model, explain the effect on long-run growth of income per person of (i) the U.S. cutting NIH and NSF research funding by a third, and (ii) fertility staying below replacement in every rich country. Why do the two answers differ?",
  "explain": "Income per person y* = (1 - r̄)(z̄ r̄ N/n̄)^γ grows at γn̄. A funding cut lowers r̄ (fewer researchers): lower level, slower growth during the transition, same long-run growth: a level effect. Below-replacement fertility lowers n̄, the growth rate of idea-producers, so it lowers long-run growth: the one growth effect.",
  "model": "In the Romer model, ideas grow with the number of researchers, ΔA = z̄ x r̄ x N, and along the balanced growth path income per person is y* = (1 - r̄)(z̄ r̄ N / n̄)^γ, so long-run growth is g* = γn̄: the strength of increasing returns times the growth rate of the number of people looking for ideas. (i) Cutting NIH and NSF funding reduces the share of the population doing research r̄. Fewer new ideas are found, so the economy grows more slowly for a while and ends on a lower balanced growth path, but the long-run growth rate γn̄ is unchanged: a level effect. Because basic science has large spillovers, the level loss can be larger than the budget share suggests. (ii) Below-replacement fertility lowers the growth rate of population and hence of researchers, n̄. That changes the long-run growth rate itself: the stock of ideas grows at n̄ along the balanced path, so growth of income per person falls in proportion. The difference is that only changes in the growth rate of idea-producers (not their number or productivity) move long-run growth.",
  "points": ["Romer solution: y* = (1 - r̄)(z̄ r̄ N/n̄)^γ and g* = γn̄", "Funding cut lowers r̄: lower level, temporarily slower growth, same long-run rate (level effect)", "Low fertility lowers n̄, the growth of idea-producers: lower long-run growth (growth effect)", "Key distinction: number/productivity of researchers affect levels; their growth rate affects long-run growth"]
},
{
  "id": "L05-es-03", "lec": 5, "type": "es", "topic": "china-ideas-world-growth",
  "q": "China now awards more science and engineering doctorates than the U.S. and publishes about twice as many scientific articles. Through the lens of the Romer model, is China's rise good or bad for U.S. income per person? Discuss the level effect, the growth effect, and the conditions under which the gains materialize.",
  "explain": "More researchers anywhere raise the world stock of nonrival ideas, raising income everywhere with access: a level effect (tripling world researchers with γ = 1/2 raises the long-run level by √3, about 73%). Growth effect only while world researchers grow faster than before. Gains require ideas to flow (trade, FDI, licensing, people, publication); restricting flows lowers followers' adoption speed and the level.",
  "model": "The Romer model is best read as a model of the world stock of ideas: because ideas are nonrival, a battery chemistry found in China can lower costs in Ohio. More researchers in China raise the world stock of ideas and therefore income per person in every country that can use them. This is a level effect: income is proportional to the number of researchers raised to γ, so if China's and India's development tripled the world's researchers, rich countries with access would end up about √3 = 1.73 times (73%) richer with γ = 1/2. There is also a growth effect, but only temporarily: China's researchers kept world research employment growing about 3% a year while U.S. and OECD growth slowed; as Chinese research growth normalizes, the growth effect fades and the level effect remains. The crucial condition is access: the gains materialize only if ideas flow across borders through trade in goods embodying ideas, multinationals, licensing, the movement of students and researchers, and open publication. Export controls, IP walls or decoupling lower followers' adoption speed and their level relative to the frontier, and deprive the frontier of foreign ideas.",
  "points": ["Ideas are nonrival, so the relevant stock is the world's", "More Chinese researchers raise income everywhere with access: level effect (e.g. √3 for tripling with γ = 1/2)", "Growth effect only while world researcher growth is higher than before", "Gains conditional on access/diffusion (trade, FDI, licensing, mobility, publication)", "Restricting idea flows lowers levels for followers and the frontier"]
}
]);
window.BANK_PART = (window.BANK_PART||[]).concat([
{
  "id": "L06-mc-01", "lec": 6, "type": "mc", "topic": "growth-accounting-labor",
  "q": "Over 1991-2023, Japan's GDP grew 0.79% a year with total hours worked shrinking 0.43% a year; U.S. GDP grew 2.60% a year with hours growing 0.98% a year. Using g_Y = g_(Y/L) + g_L, what would Japan's GDP growth have been with U.S. labor growth but its own labor productivity growth?",
  "options": ["About 0.4%", "About 1.2%", "About 2.2%", "About 2.6%"],
  "answer": [2],
  "explain": "Japan's productivity growth per hour is 0.79% - (-0.43%) = 1.22%. Adding U.S. labor growth of 0.98% gives 1.22% + 0.98% = 2.20%. (Conversely, the U.S. with Japan's labor growth would have grown only 1.62% - 0.43% = 1.19%.) 1.2% is Japan's productivity growth alone; 2.6% is actual U.S. growth, which assumes U.S. productivity too. The 'stagnant Japan' story is mostly demographics, not poor productivity."
},
{
  "id": "L06-mc-02", "lec": 6, "type": "mc", "topic": "growth-accounting-tfp",
  "q": "Using the decomposition g_(Y/L) = (1/3) g_(K/L) + (2/3) g_e + g_A, suppose output per hour grows 2.2% a year, capital per hour grows 2.4%, and the labor-skill index grows 0.45%. What is TFP growth?",
  "options": ["1.1%", "-0.65%", "0.45%", "1.4%"],
  "answer": [0],
  "explain": "TFP growth is the residual: g_A = 2.2% - (1/3)(2.4%) - (2/3)(0.45%) = 2.2% - 0.8% - 0.3% = 1.1%. -0.65% subtracts capital and skill growth without their income-share weights. 0.45% swaps the weights (2/3 on capital, 1/3 on skills). 1.4% forgets the labor-composition (education and experience) contribution."
},
{
  "id": "L06-ma-01", "lec": 6, "type": "ma", "topic": "ai-romer-model",
  "q": "Through the lens of the Romer and Solow models, which of the following statements about AI are correct? Select all that apply.",
  "options": ["If AI makes every researcher twice as productive (a rise in z̄), the result is a level effect: faster growth for a while, then back to the same long-run growth rate.", "If AI replaces human researchers, so that research machines accumulated out of output produce ideas, AI can raise the long-run growth rate itself.", "Any AI that raises research productivity permanently raises the long-run growth rate, because ideas are nonrival.", "Mainstream forecasts such as the Penn Wharton Budget Model's predict that AI permanently raises the U.S. growth rate by several percentage points."],
  "answer": [0, 1],
  "explain": "In the Romer model long-run growth is γn̄; a rise in z̄ leaves it unchanged because the human bottleneck remains (researchers cannot be doubled every year), so it is a level effect, possibly large. If machines do the research (ΔA = z̄K_a), the bottleneck is gone because machines can be accumulated: the same logic that turns Solow into an AK model, so the growth rate changes. A better research tool is not enough for a growth effect. Penn Wharton predicts a hump: about 0.2 points extra TFP growth at the peak around 2032, falling to under 0.04 points in the long run, i.e. essentially a level effect (GDP about 1.5% higher by 2035)."
},
{
  "id": "L06-mc-03", "lec": 6, "type": "mc", "topic": "ai-forecasts-level-effect",
  "q": "The chart is a stylized version of the Penn Wharton Budget Model's projection of generative AI's contribution to U.S. TFP growth. What does it imply for the U.S. economy?",
  "fig": {"kind": "line", "title": "AI contribution to TFP growth (percentage points)", "x": [2025, 2027, 2030, 2032, 2040, 2050, 2065], "xlabel": "Year", "series": [{"name": "AI contribution", "y": [0.01, 0.09, 0.18, 0.2, 0.12, 0.06, 0.03]}]},
  "options": ["A growth effect: AI permanently raises U.S. productivity growth by about 0.2 points a year.", "A level effect: AI makes the economy permanently larger (GDP about 1.5% higher by 2035), but once adoption saturates growth returns close to trend.", "An explosion: AI-driven growth keeps accelerating once adoption begins.", "No effect: AI's contribution is too small to change either the level or the growth rate of GDP."],
  "answer": [1],
  "explain": "The hump is the diffusion wave: the contribution rises as AI is adopted, peaks at about 0.2 points in the early 2030s, and falls back toward zero (under 0.04 points in the long run) once adoption saturates. Extra growth for a while that then fades leaves output permanently higher: a level effect (about 1.5% higher GDP by 2035, 3.7% by 2075). It is not a permanent growth effect because the contribution does not stay at 0.2; it is not an explosion because growth does not accelerate; and a permanently higher level is not 'no effect'."
},
{
  "id": "L06-mc-04", "lec": 6, "type": "mc", "topic": "levels-vs-growth-rates",
  "q": "Moll and Imas suggest thinking in levels before growth rates. If AI enthusiasts are right that GDP per person grows 10% a year for the next 15 years, GDP per person in 15 years would be about what percent of today's level?",
  "options": ["150%", "250%", "418%", "1,000%"],
  "answer": [2],
  "explain": "1.10^15 = 4.18, so GDP per person would be about 418% of today's (four times richer); by the Rule of 70 it doubles every 7 years, about two doublings in 15 years. 250% adds 10% x 15 = 150% without compounding. 150% is roughly what 3% growth would deliver (1.03^15 = 1.56). 1,000% corresponds to about 16.6% a year. For comparison, being twice as rich in 15 years requires only 4.7% a year, which Moll and Imas already call massive."
},
{
  "id": "L06-es-01", "lec": 6, "type": "es", "topic": "growth-accounting-labor",
  "q": "Fernández-Villaverde and Norrick write that around 2000 U.S. trend growth was '3.0% = 2% + 1%', but that by 2050 it could be '1.5% = 2% + (-0.5%)'. Explain the growth-accounting logic behind these equations, the demographic forces behind the change, the role of immigration, and why total GDP (not only GDP per person) matters for this question.",
  "explain": "g_Y = g_(Y/L) + g_L. Productivity growth of 2% plus labor growth of 1% gave 3%; with fertility below replacement and an aging population, working-age population without immigration shrinks about 0.5% a year by the 2040s, giving 1.5%. Immigration is worth about half a point. Debt, pensions and defense are paid in levels, so total GDP matters.",
  "model": "Output is labor productivity times labor, Y = (Y/L) x L, so g_Y = g_(Y/L) + g_L. Around 2000, labor productivity grew about 2% and labor about 1%, giving 3% trend growth. Holding productivity growth at 2%, the labor term turns negative: fertility has fallen below the replacement rate of about 2.1, and the large boomer cohorts are retiring, so the working-age population falls faster than total population. In the Census zero-immigration projection, the 18-64 population shrinks about 0.5% a year in the 2040s, giving 2% - 0.5% = 1.5%. This is a fall in potential output, not a shortfall of demand, so stimulus cannot fix it. Immigration is the main lever: immigrants arrive mostly of working age, and with CBO's immigration path labor growth stays near zero, giving about 2.1%, so immigration is worth about half a point of growth a year. Japan shows the effect: per hour it grew almost as fast as the U.S., but shrinking hours held total growth to 0.8%. Total GDP matters because debt service, pensions, health care and defense are paid in levels: 'bondholders and retirees are paid in levels, not in ratios.'",
  "points": ["Identity: g_Y = g_(Y/L) + g_L", "2000: 2% productivity + 1% labor = 3%; 2050: 2% + (-0.5%) = 1.5%", "Cause: below-replacement fertility and aging shrink the working-age population", "Immigration lever worth about 0.5 points a year (working-age arrivals)", "Total GDP matters because debts, pensions, defense are fixed in levels; shortfall is potential output, not demand"]
},
{
  "id": "L06-es-02", "lec": 6, "type": "es", "topic": "productivity-j-curve",
  "q": "Generative AI has spread rapidly since 2022, yet it is hard to see in U.S. productivity statistics. Using the history of electricity and information technology, explain the productivity J-curve and what it implies for how we should read the current data.",
  "explain": "General-purpose technologies need complementary intangible investment (reorganization, new processes, skills) that the accounts treat as expenses, so measured productivity first falls or stalls, then surges when the investment pays off. Electricity: invented 1830s-1880s, productivity surge 1920-40 after factories were rebuilt around unit-drive motors. IT: 1970s-80s slowdown, then 1995-2003 resurgence. AI is at the start of the J; absence from data proves little, but no double-digit growth soon.",
  "model": "A general-purpose technology like steam, electricity, computing or possibly AI spreads across the whole economy, but its gains require complementary intangible investment: new processes, business models, reorganized workflows and training. The national accounts count most of this as an expense rather than capital, so while it is being made measured productivity falls or stalls; when it pays off, output rises with no corresponding measured input and productivity surges. The dip and surge trace a J (Brynjolfsson, Rock and Syverson). Electricity's principles date from the 1830s and Edison's bulb from 1879, but the U.S. productivity surge came in 1920-40, once factories were rebuilt around unit-drive motors. Computers were bought in quantity in the 1970s and 1980s, a period of slow TFP growth (Solow's paradox), and the payoff came in 1995-2003, when output per hour grew 3.2% a year. For AI, the 2023-2025 data-center spending is the input side of a wave whose output, if it comes, lies years ahead. As Mary Daly puts it, 'transformations take time': the absence of AI in the data proves little to pessimists, but optimists should not expect double-digit growth next year.",
  "points": ["General-purpose technologies require complementary intangible investment (reorganization, training)", "Intangibles counted as expenses, so measured productivity dips first, then surges: the J-curve", "Electricity: invented 1830s-1880s, productivity payoff 1920-40 after factory redesign", "IT: slow 1970s-80s, resurgence 1995-2003", "AI is at the start of the curve: current data says little; gains take time"]
},
{
  "id": "L06-es-03", "lec": 6, "type": "es", "topic": "pessimist-vs-optimist-growth",
  "q": "U.S. GDP per person grew about 2% a year since 1950. Summarize Chad Jones's accounting of where this growth came from and explain why it supports the pessimists' view of future growth. Then explain under what condition AI could overturn that view, and why Moll and Imas think double-digit growth is unlikely in the next 10-15 years.",
  "explain": "Jones: of the 2 points, about 0.5 education, 0.2 rising employment ratio, 1.3 TFP; of the TFP, only about 0.3 from population growth (the Romer engine), 0.7 from rising research intensity and 0.3 from better talent allocation. Most sources are transitory, leaving about 0.3 points permanent, and population growth is falling. AI changes long-run growth only if it replaces researchers; Moll and Imas cite slow economy-wide automation, Baumol effects and physical build-out constraints.",
  "model": "Jones's growth accounting splits the 2% into about 0.5 points from rising educational attainment, 0.2 from a rising employment-to-population ratio, essentially nothing from the capital-output ratio, and 1.3 from TFP growth. Of the TFP growth, only about 0.3 points came from population growth, the permanent engine in the Romer model; about 0.7 came from rising research intensity (from about 1% to 6% of GDP) and about 0.3 from a better allocation of talent. Roughly 85% of growth came from transitions that must end: education is leveling off, the employment ratio is falling as boomers retire, research intensity cannot rise forever, and misallocation has already fallen a lot. The remaining Romer engine is small, population growth is falling, and ideas are getting harder to find. AI overturns this only if it changes the long-run growth rate, which requires AI to replace human researchers; AI as a better research tool raises z̄, a level effect. Moll and Imas argue double-digit growth needs fast, economy-wide automation (historically about 2% of tasks a year), continued spending on automated goods despite Baumol's cost disease, and a physical build-out of power, chips and data centers.",
  "points": ["2% = about 0.5 education + 0.2 employment ratio + 1.3 TFP", "TFP: only about 0.3 from population growth; 0.7 research intensity, 0.3 talent allocation", "Most sources transitory (level effects), and population growth is falling: pessimist case", "AI changes long-run growth only if it replaces researchers (not just a better tool)", "Moll-Imas constraints: slow automation diffusion, Baumol effect, physical bottlenecks and demand"]
}
]);
window.BANK_PART = (window.BANK_PART||[]).concat([
{
  "id": "L07-mc-01", "lec": 7, "type": "mc", "topic": "labor-market-rates",
  "q": "A country has 250 million adults (civilian, non-institutional, 16+). 150 million are employed and 10 million are unemployed. What are the unemployment rate, the participation rate and the employment-population ratio?",
  "options": ["6.25%; 64%; 60%", "4.0%; 64%; 60%", "6.67%; 60%; 64%", "6.25%; 60%; 64%"],
  "answer": [0],
  "explain": "The labor force is E + U = 160 million. Unemployment rate = U/(E + U) = 10/160 = 6.25%; participation rate = (E + U)/P = 160/250 = 64%; employment-population ratio = E/P = 150/250 = 60%. Check: (1 - 0.0625) x 0.64 = 0.60. 4.0% divides the unemployed by the whole adult population instead of the labor force; 6.67% divides by the employed. The last option swaps participation and the employment ratio."
},
{
  "id": "L07-mc-02", "lec": 7, "type": "mc", "topic": "natural-rate-bathtub",
  "q": "In the bathtub model of unemployment, each month 1.5% of the employed lose their jobs and 28.5% of the unemployed find one. What is the natural rate of unemployment?",
  "options": ["5.0%", "5.3%", "1.5%", "4.8%"],
  "answer": [0],
  "explain": "The natural rate is where inflows equal outflows, s(1 - u) = f u, so u* = s/(s + f) = 0.015/(0.015 + 0.285) = 0.015/0.30 = 5.0%. 5.3% is s/f, which forgets that the separation rate applies to the employed, not the whole labor force. 1.5% is just the separation rate. 4.8% is the textbook number for s = 1% and f = 20%, not these flow rates."
},
{
  "id": "L07-ma-01", "lec": 7, "type": "ma", "topic": "labor-market-rates",
  "q": "Holding everything else constant, which of the following events lower the measured (headline) unemployment rate? Select all that apply.",
  "options": ["An unemployed worker becomes discouraged and stops looking for work.", "An unemployed worker finds a job.", "An employed worker retires.", "A student who was not looking for work starts searching for a job."],
  "answer": [0, 1],
  "explain": "The unemployment rate is U/(E + U). A discouraged worker moves from U to not in the labor force, so U falls and the rate falls, for a bad reason, which is why the rate must be read together with participation. Finding a job moves a person from U to E, lowering U while leaving the labor force unchanged. A retiring worker leaves E, so the labor force shrinks while U is unchanged and the rate rises slightly. A student starting to search moves from N to U, raising the rate."
},
{
  "id": "L07-mc-03", "lec": 7, "type": "mc", "topic": "labor-tax-wedge",
  "q": "Suppose the payroll tax is 20%, the labor income tax 30%, and the consumption tax (VAT) 15%. A worker's last hour of work produces 100 euros of output. Using the tax wedge (1 + τp)(1 + τc)/(1 - τL), how many euros of consumption (at pre-tax prices) does the worker get for that hour?",
  "options": ["About 51 euros", "About 35 euros", "About 72 euros", "About 61 euros"],
  "answer": [0],
  "explain": "The wedge is (1.20 x 1.15)/0.70 = 1.97, so the worker gets 100/1.97 = about 51 euros. Step by step: the firm can pay a contract wage of 100/1.20 = 83.3; after income tax the worker keeps 0.70 x 83.3 = 58.3; with VAT that buys 58.3/1.15 = 50.7. 35 subtracts the tax rates additively (100 - 65). 72 forgets the income tax (100/1.38). 61 adds the rates to the wedge (100/1.65). The wedge above 1 means too little work is done relative to the efficient MPL = MRS."
},
{
  "id": "L07-mc-04", "lec": 7, "type": "mc", "topic": "break-even-job-growth",
  "q": "An economy has 260 million adults, a participation rate of 62% and an unemployment rate of 4%. The adult population grows by 120,000 a month and the participation rate is constant. Using ΔE* = (1 - u)[l x ΔP + P x Δl], how many jobs must the economy add each month to keep the unemployment rate constant?",
  "options": ["About 71,000", "About 120,000", "About 74,000", "About 115,000"],
  "answer": [0],
  "explain": "With constant participation the second term is zero: ΔE* = 0.96 x 0.62 x 120,000 = about 71,000 a month. 120,000 assumes every new adult needs a job; 74,000 (0.62 x 120,000) forgets that 4% of new labor-force entrants would be unemployed at a constant rate; 115,000 (0.96 x 120,000) forgets that only 62% of new adults participate. This logic explains why low job growth in 2025-26 was consistent with stable unemployment: net immigration near zero and falling participation lowered break-even job growth to between zero and 90,000."
},
{
  "id": "L07-es-01", "lec": 7, "type": "es", "topic": "labor-demand-supply-trends",
  "q": "The U.S. employment-population ratio of women rose from 35.5% in 1960 to 57.5% in 2000, while that of men fell from 78.9% in 1960 to 72% in 1980; since 2000 both have declined. Using the labor demand - labor supply model, explain each of these three episodes, including what shifted and why.",
  "explain": "Women 1960-2000: demand shifted out (productivity, capital, services, less discrimination) and supply shifted out (norms, education, lower fertility, household technology), so employment rose a lot. Men 1960-1980: demand shifted out but the income effect of permanently higher wages/wealth shifted supply left by more, so employment fell while wages rose. Since 2000: supply shifted left (boomer retirement, mismatch/discouragement of less-educated men).",
  "model": "Labor demand comes from MPL = w and shifts out with higher productivity or capital; labor supply reflects the leisure-consumption trade-off and shifts with population, participation, wealth and expected future wages. A permanent wage increase has a large income effect, which we treat as a leftward shift of supply. Women, 1960-2000: labor demand shifted out (rising productivity and capital, the move toward services, declining discrimination) and labor supply also shifted out (changing social norms, more education, lower birth rates, labor-saving household technology). With both curves moving right, employment rose sharply along with wages. Men, 1960-1980: demand shifted out for the same reasons, but men's labor supply shifted left because permanently higher pay made them wealthier and they chose more leisure (income effect). Since the supply shift outweighed the demand shift, employment fell while wages rose. Women had the same income effect, but it was outweighed by the factors pushing their supply out. Since 2000: demand kept rising at least for skilled workers, but supply shifted left as baby boomers retired and less-educated prime-age men dropped out due to skill mismatch and discouragement, so the employment rate of both sexes fell; aging will keep pressure on it.",
  "points": ["Demand from MPL = w, shifts with A and K; supply shifts with population, participation, wealth", "Women: both demand and supply shifted out (norms, education, fertility, household technology)", "Men 1960-80: demand out but income effect of higher permanent wages shifted supply left by more", "Since 2000: supply shifted left (retiring boomers, mismatch/discouraged less-educated men)", "Wages rose in all episodes; employment depends on relative size of shifts"]
},
{
  "id": "L07-es-02", "lec": 7, "type": "es", "topic": "natural-rate-bathtub",
  "q": "Explain why there is unemployment even in the best of times and why unemployment spikes in recessions. Use the bathtub model (with the natural rate formula) and the role of wage rigidity in your answer, and explain why generous labor market protections in some European countries can raise the natural rate.",
  "explain": "Frictional (matching takes time) and structural (skill mismatch) unemployment make up the natural rate u* = s/(s + f), about 4.8% with s = 1%, f = 20%. In recessions labor demand falls; with rigid wages employment falls more and unemployment opens up; separations rise and, above all, the job-finding rate falls. Firing costs and generous benefits lower f, raising u*.",
  "model": "Even in good times workers quit, are laid off or enter the market, and matching them to jobs takes time (frictional unemployment); workers' skills may also not fit the jobs on offer, as when construction workers lost jobs in 2008 while health care was hiring (structural unemployment). Together they form the natural rate. In the bathtub model, Δu = s(1 - u) - f u, where s is the monthly separation rate and f the job-finding rate; setting Δu = 0 gives u* = s/(s + f), about 0.01/0.21 = 4.8% with historical averages. Cyclical unemployment is the gap between actual and natural rates. In a recession labor demand shifts left. With flexible wages the wage would fall and the market would clear at lower employment; because wages are rigid (norms, contracts, minimum wages), firms move down their new demand curve at the old wage, employment falls by more, and the gap between labor supplied and demanded is unemployment. In flow terms, separations rise and, above all, the job-finding rate falls. High firing costs lower s but make firms reluctant to hire, and generous benefits reduce search urgency; both lower f, so the natural rate can rise.",
  "points": ["Frictional (matching time) and structural (mismatch) unemployment form the natural rate", "Bathtub: Δu = s(1 - u) - f u; u* = s/(s + f), about 4.8% with s = 1%, f = 20%", "Recession: labor demand falls; rigid wages mean employment falls more and unemployment opens up", "Separations rise and especially job-finding rate falls", "Firing costs and generous benefits lower f, raising the natural rate"]
},
{
  "id": "L07-es-03", "lec": 7, "type": "es", "topic": "labor-tax-wedge",
  "q": "In 1960 the French worked more hours per person than Americans (111 vs 88, U.S. 2019 = 100); by 2019 they worked 75 vs 100. Are the French lazy? Explain using the labor demand - labor supply model how labor income, consumption and payroll taxes affect employment, summarize Prescott's evidence, and note what the tax explanation leaves out.",
  "explain": "Income and consumption taxes lower what an hour of work buys, shifting labor supply up/left; payroll taxes shift labor demand down/left. Combined wedge MPL/MRS = (1 + τp)(1 + τc)/(1 - τL) > 1: too little work, regardless of who writes the check. Prescott: France wedge 2.60 vs U.S. 1.66; model predicts French hours 0.189 vs data 0.183. But Sweden has high taxes and high employment (revenue spent on child care, individual taxation, family policy).",
  "model": "Preferences are unlikely to have reversed in a generation; incentives changed. A labor income tax lowers the take-home wage and a consumption tax (VAT) lowers what an hour of pay buys, so both shift labor supply up and left. A payroll tax raises the firm's cost per hour, shifting labor demand down and left. Combining the hiring and leisure-consumption conditions gives the tax wedge MPL/MRS = (1 + τp)(1 + τc)/(1 - τL). Without taxes it is 1 and work is efficient; above 1, people work too little. What matters is the combined wedge, not who writes the check. Prescott calibrated such a model to U.S. hours and plugged in other countries' taxes: France's wedge of 2.60 (vs 1.66 in the U.S.) means a French worker producing 100 at the margin gets 38 in consumption vs 60 for an American, and the model predicts French hours of 0.189 of available time vs 0.183 in the data. So the French respond rationally to incentives. Taxes are not the whole story: Sweden has a higher wedge yet higher employment, because revenue funds child and elder care, couples are taxed individually, and family policy supports work.",
  "points": ["Income and consumption taxes shift labor supply up/left; payroll tax shifts labor demand down/left", "Tax wedge (1 + τp)(1 + τc)/(1 - τL) > 1 means inefficiently low hours; incidence independent of who pays", "Prescott: France wedge 2.60 vs U.S. 1.66; model predicts French hours close to data", "Conclusion: French respond to incentives, not laziness", "Not the whole story: Sweden/Canada (use of revenue, individual taxation, family policy; hours vs employment)"]
}
]);
window.BANK_PART = (window.BANK_PART||[]).concat([
{
  "id": "L08-mc-01", "lec": 8, "type": "mc", "topic": "labor-share-measurement",
  "q": "In an economy, compensation of employees is 6,000, proprietors' income is 1,200, GDP is 12,000 and taxes on production less subsidies are 800. Using the whole-economy definition of the labor share, (compensation + 2/3 x proprietors' income)/(GDP - taxes on production less subsidies), the labor share is:",
  "options": ["60.7%", "50.0%", "64.3%", "56.7%"],
  "answer": [0],
  "explain": "The numerator counts two-thirds of proprietors' income as labor income, since the self-employed are paid partly for their work and partly for their capital: 6,000 + 0.667 x 1,200 = 6,800. The denominator removes taxes on production, which go to neither labor nor capital: 12,000 - 800 = 11,200. Labor share = 6,800/11,200 = 60.7%. 50.0% uses only compensation over GDP; 64.3% counts all proprietors' income as labor; 56.7% forgets to subtract production taxes."
},
{
  "id": "L08-mc-02", "lec": 8, "type": "mc", "topic": "market-power-labor-share",
  "q": "Firms in an economy with Y = A x K^(1/3) x L^(2/3) have monopoly power in their product markets and set prices 20% above marginal cost (markup P/mc = 1/ψ = 1.2). Labor markets are competitive. What is the labor share?",
  "options": ["55.6%", "80.0%", "46.7%", "66.7%"],
  "answer": [0],
  "explain": "With monopoly power the firm takes into account that selling more lowers its price, so it hires until ψ x P x MPL = W, and the labor share is ψ x 2/3 = (2/3)/markup = 0.667/1.2 = 55.6%. The firm holds back output and employment, and the markup goes to profits rather than labor. 80.0% multiplies by the markup instead of dividing; 46.7% subtracts 20 percentage points; 66.7% is the competitive benchmark. (For comparison, the notes' 10% markup gives 60.6%, about the size of the observed fall.)"
},
{
  "id": "L08-mc-03", "lec": 8, "type": "mc", "topic": "monopsony-minimum-wage",
  "q": "A firm with monopsony power must raise wages by 0.25% to expand employment by 1% (ε = 0.25); its production function is Cobb-Douglas with labor exponent 2/3. What is its labor share, and what does a moderate minimum wage set somewhat above the monopsony wage (but below the marginal product of labor) do?",
  "options": ["53.3%; the wage and employment both rise.", "53.3%; the wage rises and employment falls, as in the competitive model.", "66.7%; the wage rises and employment falls.", "83.3%; neither the wage nor employment changes."],
  "answer": [0],
  "explain": "Under monopsony the firm hires until MPL = w + (dw/dL) x L, the marginal cost of labor, so the labor share is (2/3)/(1 + ε) = 0.667/1.25 = 53.3%: the wage is marked down below the marginal product. A moderate minimum wage means hiring one more worker no longer raises everyone's pay, so the reason to hold back employment disappears; the firm hires everyone willing to work at the minimum, and wage and employment both rise. Only a minimum wage above the marginal product (Puerto Rico in the 1970s, employment down 8-10%) lowers employment. 66.7% is the competitive share; 83.3% adds ε instead of dividing."
},
{
  "id": "L08-mc-04", "lec": 8, "type": "mc", "topic": "superstar-firms",
  "q": "Each firm has labor share S = 2/3 + wF/Y, where wF is the cost of its fixed overhead labor. An economy has two firms, each with output Y = 100 and overhead cost wF = 10, so each has a labor share of 76.7%. Firm B becomes much more productive and its output rises to 300; firm A is unchanged and overhead costs stay at 10 in both firms. What is the aggregate labor share?",
  "options": ["About 71.7%", "About 76.7%", "About 70.0%", "About 66.7%"],
  "answer": [0],
  "explain": "Total labor cost is 2/3 x 400 + 10 + 10 = 286.7 out of total output 400, so the aggregate share is 2/3 + 20/400 = 71.7%. Firm A still has 76.7%, firm B now has 2/3 + 10/300 = 70.0%, and B's weight rises to 75% of output: 0.25 x 76.7% + 0.75 x 70.0% = 71.7%. That is the superstar-firm mechanism: the aggregate share falls because activity moves toward highly productive firms whose overhead is small relative to output (scale without mass), even though no firm pays its workers less. 76.7% ignores the change; 70.0% is firm B alone; 66.7% drops overhead entirely."
},
{
  "id": "L08-ma-01", "lec": 8, "type": "ma", "topic": "college-premium",
  "q": "The college wage premium rose from about 30% in 1980 to almost 50% in 2010, even though the share of hours worked by college graduates rose steadily. Using the two-market labor demand - labor supply model, which statements are correct? Select all that apply.",
  "options": ["From 1980 to the 2000s, demand for college graduates shifted out by more than their supply.", "The rising supply of college graduates is by itself enough to explain the rising premium.", "In the 1970s and since about 2010, the supply of college graduates grew faster than demand, so the premium fell or stalled.", "With a single labor market and unchanged demand, more college graduates would raise their relative wage."],
  "answer": [0, 2],
  "explain": "More graduates shift the supply curve in the college market out, which by itself would lower their wage. Since the wage and employment of graduates both rose, demand must have shifted out by more than supply (skill-biased technical change, offshoring of routine work): a race between education and technology that technology won from 1980 to the 2000s. When education ran ahead, in the 1970s and since about 2010, the premium fell or stagnated. A larger supply against unchanged demand lowers, not raises, the relative wage, which is exactly why the single-market model fails to fit the data."
},
{
  "id": "L08-es-01", "lec": 8, "type": "es", "topic": "technology-three-effects",
  "q": "Many people fear that technology destroys jobs. Explain the three effects of a new technology on labor demand, illustrate each with an example from class, and summarize what Acemoglu and Restrepo find about their size before and after 1987. What happened to total U.S. employment and to manufacturing employment?",
  "explain": "Net effect = productivity + reinstatement - displacement. Displacement: machines take over tasks (loom, robots). Productivity: cheaper output raises demand (Jevons, ATMs: tellers per branch 20 to 13 but 43% more branches). Reinstatement: new tasks for labor. 1947-87 displacement 0.48% vs reinstatement 0.47% per year; 1987-2017 0.70% vs 0.35%, with slower productivity. Payroll employment more than tripled since 1950; manufacturing fell from 19.6m (1979) to 12.6m while other sectors gained about 76m.",
  "model": "In the task-based view, technology changes labor demand through three effects: net effect = productivity + reinstatement - displacement. Displacement is the fall in labor demand when machines take over tasks workers used to do, as power looms replaced weavers and robots replace assembly workers. The productivity effect works through cheaper output: lower costs raise demand and with it labor in the remaining tasks. Cheaper steam power raised total coal use (Jevons); ATMs cut the tellers needed per urban branch from 20 to 13, but banks opened 43% more branches, so teller jobs did not fall. Reinstatement is the creation of new tasks in which labor has an advantage. Acemoglu and Restrepo find that from 1947 to 1987 displacement (0.48% per year) and reinstatement (0.47%) roughly offset, so labor demand grew with productivity. From 1987 to 2017 displacement was stronger (0.70%), reinstatement weaker (0.35%) and productivity growth slower, so labor demand grew more slowly. Still, technology has not reduced total jobs: payroll employment has more than tripled since 1950. Manufacturing employment fell from 19.6 million in 1979 to 12.6 million, but jobs elsewhere rose by about 76 million.",
  "points": ["Net effect on labor demand = productivity + reinstatement - displacement", "Displacement: machines take over tasks (looms, robots)", "Productivity: cheaper output raises demand (Jevons, ATMs and 43% more branches)", "Reinstatement: new tasks for labor", "Acemoglu-Restrepo: roughly offsetting before 1987 (0.48 vs 0.47); displacement stronger after (0.70 vs 0.35)", "Total employment more than tripled since 1950; manufacturing down 19.6m to 12.6m, other sectors up about 76m"]
},
{
  "id": "L08-es-02", "lec": 8, "type": "es", "topic": "labor-share-explanations",
  "q": "The U.S. labor share fell from about 2/3 to about 60% (in the corporate sector to 55.3% in 2025), and since 2000 output per hour has grown 2.0% per year against 0.8% for real compensation per hour. Explain why the Cobb-Douglas model with perfect competition predicts a constant labor share, and discuss the three explanations for the decline that the course considers. Which, if any, is the right one?",
  "explain": "MPL = (2/3)Y/L = w implies wL/Y = 2/3 regardless of A, K, L, resting on Cobb-Douglas, perfect competition and no fixed costs. Automation/task model (displacement outpacing reinstatement after 1987: bigger pie, smaller slice); failure of competition (monopoly: share = (2/3)/markup, e.g. 60.6% with a 10% markup; monopsony: (2/3)/(1 + ε)); superstar firms with fixed overhead (reallocation toward low-share, high-productivity firms; concentration and labor share falls correlate). Autor: all three have support.",
  "model": "A competitive firm with Y = A x K^(1/3) x L^(2/3) hires until MPL = (2/3) x Y/L = w, so wL/Y = 2/3 whatever A, K and L are. The result rests on Cobb-Douglas production, perfect competition and no fixed costs; each explanation relaxes one. First, automation: if production is a range of tasks and displacement outpaces the productivity and reinstatement effects, labor's range of tasks shrinks and its share falls. Acemoglu and Restrepo find this after 1987: the pie grows but labor gets a smaller slice. Second, a failure of competition: a firm with monopoly power restricts output, so the labor share becomes (2/3)/markup; a 10% markup lowers it from 66.7% to 60.6%, about the observed fall. Monopsony power gives (2/3)/(1 + ε), a markdown of wages below marginal product. Third, superstar firms: with fixed overhead labor, a firm's share is 2/3 + wF/Y, low for highly productive firms; as sales shift toward them (scale without mass), the aggregate share falls although no firm pays less, and concentration rose most where the labor share fell most. As Autor says, all three have support; anyone claiming only one is correct overstates the case.",
  "points": ["MPL = w implies wL/Y = 2/3 regardless of A, K, L", "Rests on Cobb-Douglas, perfect competition, no fixed costs; each explanation relaxes one", "Automation: displacement > reinstatement after 1987, bigger pie but smaller labor slice", "Market power: monopoly share (2/3)/markup (60.6% at 10% markup); monopsony (2/3)/(1 + ε)", "Superstar firms: fixed overhead, reallocation toward low-labor-share firms", "All three have support (Autor); no single answer"]
},
{
  "id": "L08-es-03", "lec": 8, "type": "es", "topic": "china-shock",
  "q": "Summarize what research has found about the effect of the China shock on U.S. labor markets. Compare the findings of Autor, Dorn and Hanson with those of Bloom, Handley, Kurmann and Luck, explain who the winners and losers were, and draw the policy lesson.",
  "explain": "ADH compare local labor markets by pre-shock industry exposure: up to 1.5 million manufacturing jobs lost 1990-2007, about a quarter of the decline, with persistent local effects (and most manufacturing job loss is still due to machines). BHKL (Census firm data, 1997-2007): manufacturing losses but larger services gains on average, much of it inside the same firms (80% of losses in firms expanding services; 40% from plants switching to related services) - a reinstatement effect. Winners: high-skill workers in high-human-capital areas; losers: low-skill manufacturing workers in low-human-capital areas. Policy: help for displaced workers and places.",
  "model": "China's exports of manufactured goods surged after 1990, especially after WTO entry in 2001. Autor, Dorn and Hanson compare local labor markets by how exposed their pre-existing industries were to Chinese imports. They attribute up to 1.5 million lost manufacturing jobs from 1990 to 2007 to the shock, about a quarter of the manufacturing decline, concentrated among low-wage workers. Displaced workers rarely moved, and exposed places had higher unemployment and lower participation a decade later. Still, machines, not trade, explain most manufacturing job loss. Bloom, Handley, Kurmann and Luck use Census data on every establishment from 1997 to 2007. More exposed areas lost more manufacturing jobs but gained more service jobs, ruling out a large negative effect on total employment. Much of the reallocation occurred inside firms: about 80% of the manufacturing loss was in firms expanding services, and about 40% came from plants switching to R&D, management and wholesale, a reinstatement effect. Winners were high-skill workers in high-human-capital areas such as the coasts and large cities; losers were low-skill manufacturing workers in the Midwest and South. China's rise was fabulous for global welfare, but the U.S. lacked policies to help displaced workers and places, which fed protectionism.",
  "points": ["ADH: exposure by pre-shock industry mix; up to 1.5m manufacturing jobs lost 1990-2007, about a quarter of the decline; persistent local effects", "Machines, not trade, explain most manufacturing job loss", "BHKL: manufacturing losses offset by services gains; no large negative effect on total employment", "Reallocation largely inside firms (80%, 40% plant switches): a reinstatement effect", "Winners: high-skill workers in high-human-capital areas; losers: low-skill manufacturing workers in low-human-capital areas", "Policy: support for displaced workers and places; backlash toward protectionism"]
}
]);
window.BANK_PART = (window.BANK_PART||[]).concat([
{
  "id": "L09-mc-01", "lec": 9, "type": "mc", "topic": "jobs-report-household-survey",
  "q": "In a month's household survey the labor force participation rate rises from 62.5% to 62.8% and the employment rate (employment-population ratio) rises from 60.0% to 60.2%. Using u = 1 - EPOP/LFPR, what happens to the unemployment rate?",
  "options": ["It rises, from 4.0% to about 4.1%.", "It falls, from 4.0% to about 3.9%, because more people are employed.", "It is unchanged at 4.0%, because both rates rose.", "It rises, from 2.5% to 2.6%."],
  "answer": [0],
  "explain": "u = 1 - 60.0/62.5 = 4.00% before and 1 - 60.2/62.8 = 4.14% after. Participation rose by proportionally more (0.48%) than the employment rate (0.33%), so a larger share of the new labor-force entrants was unemployed than of the existing labor force, and the unemployment rate rose along with the other two rates, as in September 2026. A rise in employment alone does not guarantee a lower rate. 2.5% and 2.6% are percentage-point differences of the two ratios, which is not the unemployment rate (it divides by the labor force, not the population). A change of this size is also well inside the household survey's confidence interval of about +/-0.3 points."
},
{
  "id": "L09-mc-02", "lec": 9, "type": "mc", "topic": "gdp-growth-contributions",
  "q": "In a quarter the contributions to real GDP growth (percentage points, annual rate) are: consumption +1.8, investment +0.6 (of which inventories -0.4), government +0.3, exports +0.4 and imports -1.2. Much of the import rise is servers installed in U.S. data centers. Which statement is correct?",
  "options": ["GDP grew 1.9%; the imported servers raised investment and imports by equal amounts and did not by themselves lower GDP.", "GDP grew 4.3%; the imported servers lowered GDP by 1.2 points.", "GDP grew 3.1%, since imports do not count in GDP growth.", "GDP grew 1.5%, once the inventory drag is subtracted from the total."],
  "answer": [0],
  "explain": "Contributions add up to GDP growth: 1.8 + 0.6 + 0.3 + 0.4 - 1.2 = 1.9. The import contribution is already negative, so subtracting it again (4.3) is double counting; leaving it out gives 3.1. Inventories are part of investment's +0.6, so subtracting them again (1.5) double counts too. Imports carry a minus sign only to remove foreign-made goods already counted in C, I and G: an imported server raises investment and imports by the same amount and leaves GDP unchanged. U.S. output would be higher only if domestic production replaced the imports, which is very limited in the short run."
},
{
  "id": "L09-ma-01", "lec": 9, "type": "ma", "topic": "tariffs-labor-demand",
  "q": "The U.S. imposes tariffs on imported household appliances and on steel. Consider a U.S. appliance maker that competes with imported washers and buys imported steel. Which of the following shift its labor demand curve to the LEFT? Select all that apply.",
  "options": ["Higher prices of the imported steel it uses as an input.", "Higher prices of competing imported washers and dryers.", "Trading partners retaliate with tariffs on U.S. exports, and higher prices lower households' real incomes.", "Domestic competitors raise their own prices in response to the tariff (strategic complementarity)."],
  "answer": [0, 2],
  "explain": "Input costs (partial equilibrium) and general equilibrium channels (retaliation, lower real incomes, higher interest rates) reduce demand for what the firm produces or raise its costs, shifting labor demand left. Higher prices of competing imports are the protection channel, which shifts labor demand right. Competitors raising their prices dampens the rightward shift, because part of the protection goes into markups instead of output (as with washers in 2018, prices up about 12%), but it does not by itself shift labor demand left. The net effect is ambiguous: in 2018-19 Flaaen and Pierce found +0.4% from protection, -2.0% from input costs and -1.1% from retaliation."
},
{
  "id": "L09-es-01", "lec": 9, "type": "es", "topic": "jobs-report-reading",
  "q": "The September 2026 jobs report showed payrolls up 29,000 (with July and August revised down by a combined 60,000), the unemployment rate up from 4.1% to 4.2%, participation up from 61.6% to 61.8%, and household employment up 406,000. Explain how to read these numbers: the two surveys and what each is good for, revisions and sampling error, why slow job growth has not raised unemployment, and what the wage data add. Is the labor market weakening?",
  "explain": "Establishment survey (about 119,000 firms): larger, precise for job growth; household survey (about 60,000 households): the only source for unemployment, participation, the employment rate and self-employment. Payrolls are revised twice plus annually; 90% CI about +/-122,000 jobs and +/-0.3 points for u. 4.14% to 4.18% unrounded is noise. Break-even job growth 0 to 90,000 with near-zero immigration and falling participation, so about 50,000 a month keeps u stable. Wages 3.0% vs CPI 3.4%: real wages slightly falling. Cooled, not cracked.",
  "model": "The jobs report combines two surveys. The establishment survey asks about 119,000 employers about payrolls; its large sample makes it the better guide to job growth. The household survey asks about 60,000 households whether each adult worked or looked for work; it alone gives the unemployment, participation and employment rates and counts the self-employed, but its employment change is noisy, which is why it showed +406,000 against +29,000 payroll jobs. First estimates are revised twice and each February, and the 90% confidence interval is about +/-122,000 for the monthly payroll change and +/-0.3 points for the unemployment rate. Unrounded, unemployment rose from 4.14% to 4.18%, which is noise; since u = 1 - EPOP/LFPR, it can rise alongside participation and employment. Job growth of about 51,000 a month is slow by 2010s standards, but break-even job growth, (1 - u)[l x ΔP + P x Δl], is only zero to 90,000 a month with net immigration near zero and participation drifting down, so unemployment has barely moved. Average hourly earnings grew 3.0% against 3.4% inflation: real wages are falling slightly, consistent with firms not competing hard for workers. The market has cooled, but not cracked.",
  "points": ["Establishment survey: large, precise job growth; household survey: unemployment, participation, employment rate, self-employed", "Revisions and sampling error (+/-122,000 jobs, +/-0.3 points); 4.14% to 4.18% is noise", "Rising u with rising participation: u = 1 - EPOP/LFPR", "Break-even job growth 0-90,000 with low immigration and falling participation explains stable unemployment", "Wages 3.0% vs CPI 3.4%: slightly falling real wages; cooled but not cracked"]
},
{
  "id": "L09-es-02", "lec": 9, "type": "es", "topic": "tariffs-labor-demand",
  "q": "A politician argues that tariffs will bring back manufacturing jobs. Using the labor demand model and the evidence discussed in class, evaluate this claim. Discuss the channels through which tariffs shift labor demand, the evidence from 2018-19 and 2025-26, and the long-run trend in manufacturing employment.",
  "explain": "Channels: protection (right), strategic pricing (dampens), input costs (left), GE retaliation/real incomes/interest rates (left); no protection without higher prices. Flaaen-Pierce 2018-19: +0.4 - 2.0 - 1.1 = -2.7%. 2025-26: U.S. buyers paid about 90% at the border, small employment effects, collected tariffs about half of statutory, hours cut instead of jobs; manufacturing index 99.9. Manufacturing share fell from 38.8% (1943) to 8% while output rose about sevenfold (industrial production): productivity, not imports, so Strain's quip.",
  "model": "A tariff is a tax on imports. The protection channel raises the price of competing imports, shifting demand toward domestic producers and their labor demand right; but domestic competitors also raise prices, so part of the protection goes into markups, and there is no protection without higher prices. Tariffs on imported inputs such as steel raise costs and shift labor demand left, and in general equilibrium retaliation, lower real incomes and higher interest rates shift it left across industries. The net effect is ambiguous. In 2018-19, Flaaen and Pierce found that moving an industry from low to high exposure changed employment by +0.4% through protection, -2.0% through input costs and -1.1% through retaliation: -2.7% in total. In 2025-26 U.S. buyers paid about 90% of the tariffs at the border, and studies find small employment effects, partly because collected tariffs were about half the statutory rates and firms cut hours rather than jobs; manufacturing employment is essentially unchanged since March 2025. More fundamentally, manufacturing's share of jobs fell from 38.8% in 1943 to 8% while industrial production rose about sevenfold: productivity growth, not imports, explains the trend. The claim is not supported.",
  "points": ["Protection shifts labor demand right, dampened by strategic pricing; no protection without higher prices", "Input costs and GE channels (retaliation, real incomes, interest rates) shift labor demand left; net effect ambiguous", "2018-19 Flaaen-Pierce: +0.4% - 2.0% - 1.1% = -2.7%", "2025-26: about 90% paid by U.S. buyers at border; small job effects; collected rates about half statutory; hours cut", "Long-run decline in manufacturing share driven by productivity, not trade; output rose"]
},
{
  "id": "L10-mc-01", "lec": 10, "type": "mc", "topic": "ai-jobs-demand-elasticity",
  "q": "A firm employs 10 workers who each make 1 calculator a day. With AI, each worker makes 10 calculators a day, and the firm passes the cost savings on in a much lower price. How many calculators a day must customers buy at the new price for the firm to keep all 10 workers, and what does this illustrate?",
  "options": ["100; employment rises only if demand is elastic enough, as in Jevons' paradox.", "10; the firm keeps all workers as long as sales do not fall.", "1,000; each worker must make 100 times as much.", "20; any rise in quantity bought keeps employment unchanged."],
  "answer": [0],
  "explain": "Employment = calculators sold / output per worker. With 10 per worker, keeping 10 workers requires 100 calculators a day, ten times the old quantity. If customers buy about the same number (10), the firm needs only 1 worker; if they buy more than 100, it hires. Employment rises if demand is elastic (quantity rises by more than 1% when the price falls 1%) and falls if it is inelastic. This is the productivity effect of Lecture 8 and Huang's radiologist argument: whether AI raises jobs depends on how strongly demand responds to lower costs."
},
{
  "id": "L10-ma-01", "lec": 10, "type": "ma", "topic": "intelligence-saturation",
  "q": "Which of the following are features of Ioana Marinescu's model of AI and the labor market, as presented in class? Select all that apply.",
  "options": ["AI can automate up to 87% of tasks in the intelligence sector, but the physical sector cannot be automated by AI.", "Intelligence output and physical output are complements, so explosive growth of AI capital does not produce explosive growth of GDP or wages.", "AI makes researchers more productive, which raises the long-run growth rate.", "Automation creates new tasks for displaced workers (a reinstatement effect), which is the main adjustment channel."],
  "answer": [0, 1],
  "explain": "The model has an intelligence sector (12 industries whose output can be transmitted) automatable up to 87%, the share of its jobs that can be done remotely, and a physical sector that AI cannot automate because computing costs fall exponentially and robot costs do not. Because the two outputs are complements, physical output becomes the bottleneck: intelligence saturation. AI does not change how ideas are produced in the model (and by Lecture 6, AI that only made researchers more productive would raise the level, not the long-run growth rate). The model has displacement and a delayed productivity effect but no reinstatement effect; the main channel is reallocation of workers into existing physical jobs, one reason its worker outcomes may be pessimistic in the long run."
},
{
  "id": "L10-es-01", "lec": 10, "type": "es", "topic": "ai-and-jobs",
  "q": "Will AI destroy jobs? Using the task framework of Lecture 8, explain why exposure is not displacement, contrast Jensen Huang's and Ezra Klein's views, summarize what the data show so far, and explain what Marinescu's model implies about how large the effects could become and what drives them.",
  "explain": "A job is a bundle of tasks; exposure (80% of workers have 10%+ tasks exposed) is not displacement; focus effect. Huang: task vs purpose, radiologists, productivity effect with elastic demand; single-task jobs (call centers) at risk. Klein: GPT can automate new tasks too, mimics judgment, no frictions so faster than China shock. Data: young coders flat vs older +14%, Brynjolfsson et al. -13%/-19% early-career, evidence contested; executives see little effect yet. Marinescu: intelligence saturation; central scenario (AI capital doubling yearly) +8.4 points unemployment after 7 years then wages +47.5% after ten; slower booms +1.4 points; no reinstatement; growth of AI capital is key.",
  "model": "A job is a bundle of tasks. Exposure means AI could cut the time some tasks take (80% of U.S. workers have at least 10% of tasks exposed), but then the worker can focus on the rest, so output per worker and pay can rise; whether jobs rise depends on demand. Huang argues that reading scans is a task while diagnosis is the purpose: faster reads let hospitals handle more patients and hire more radiologists, a productivity effect with elastic demand, though jobs where task and job coincide, like phone customer service, can be automated away. Klein airs the case for mass job loss: AI, a general-purpose technology, can also take over new tasks and mimics judgment, and without frictions of distance, language or culture adjustment could be faster than in the China shock. So far AI shows up mainly at the entry level of coding: young coders' employment is flat since ChatGPT while older coders are up about 14%, though attribution is contested. In Marinescu's model, with no new tasks, outcomes hinge on how fast AI capital grows: doubling every year raises unemployment 8.4 points within about seven years, slower booms at most 1.4 points over 20 years.",
  "points": ["Job is a bundle of tasks; exposure is not displacement; focus effect", "Huang: task vs purpose, radiologists, productivity effect plus elastic demand; single-task jobs at risk", "Klein: GPT automates new tasks too, mimics judgment, faster adjustment than China shock", "Data so far: entry-level coders hit, older coders and total employment grew; evidence contested; executives see little effect yet", "Marinescu: intelligence saturation, no reinstatement; outcomes depend on growth of AI capital (8.4 points vs at most 1.4 points)"]
}
]);

// FNCE 6130 practice bank: Lectures 11-13 (business cycles, IS-MP/AS-AD, Great Inflation)
window.BANK_PART = (window.BANK_PART||[]).concat([
 {
  "id": "L11-mc-01",
  "lec": 11,
  "type": "mc",
  "topic": "output-gap",
  "q": "CBO estimates U.S. potential output at $22.0 trillion this year, while actual real GDP is $21.34 trillion. What is the output gap Ỹ?",
  "options": [
   "+3.0%",
   "−3.1%",
   "−3.0%",
   "−$0.66 trillion, the gap is a dollar amount"
  ],
  "answer": [
   2
  ],
  "explain": "The output gap is the percentage deviation of actual from potential output: Ỹ = (Y − Ȳ)/Ȳ = (21.34 − 22.0)/22.0 = −0.03 = −3.0%. It is negative because actual output is below potential, so +3.0% has the wrong sign. The gap is measured in percent of potential, not in dollars, so −$0.66 trillion is not the output gap. −3.1% divides by actual output (0.66/21.34) instead of potential output."
 },
 {
  "id": "L11-mc-02",
  "lec": 11,
  "type": "mc",
  "topic": "okun-law",
  "q": "CBO's estimate of the natural rate of unemployment is 4.0%, and the output gap is −4%. According to Okun's law, u − ū = −½Ỹ, what is the unemployment rate approximately?",
  "options": [
   "6%",
   "2%",
   "4%",
   "8%"
  ],
  "answer": [
   0
  ],
  "explain": "Okun's law gives u = ū − ½Ỹ = 4.0 − ½ × (−4) = 4.0 + 2 = 6%. 8% forgets the factor of one half. 2% gets the sign wrong: a negative output gap raises unemployment above its natural rate, it does not lower it. 4% would only hold if the output gap were zero."
 },
 {
  "id": "L11-mc-03",
  "lec": 11,
  "type": "mc",
  "topic": "okun-law",
  "q": "In mid-2009 the output gap was about −5%, yet unemployment was more than 4 percentage points above CBO's estimate of its natural rate. What does this tell us about Okun's law in the Great Recession?",
  "options": [
   "The output gap must have been positive, since unemployment and output move in the same direction",
   "Okun's law held exactly, since −½ × (−5%) = 4%",
   "Okun's law predicted about 10 points of cyclical unemployment, so unemployment rose by less than the rule predicts",
   "Okun's law predicted about 2.5 points of cyclical unemployment, so unemployment rose by more than the rule of thumb predicts; the rule is only approximate"
  ],
  "answer": [
   3
  ],
  "explain": "With Ỹ = −5%, Okun's law predicts u − ū = −½ × (−5) = 2.5 points, but the actual figure was more than 4 points, so unemployment rose by more than the rule predicts. 10 points doubles instead of halving the gap. −½ × (−5%) is 2.5, not 4. Output and unemployment move in opposite directions over the cycle, so a high unemployment rate goes with a negative gap."
 },
 {
  "id": "L11-mc-04",
  "lec": 11,
  "type": "mc",
  "topic": "nber-dating",
  "q": "The NBER dated a recession that started after the February 2020 peak, although the decline in activity lasted only two months. Which statement best describes how the NBER dates recessions and why it called this one?",
  "options": [
   "A recession lasts until output returns to potential, which in 2020 took two months",
   "A recession is a significant decline in activity that is spread across the economy and lasts more than a few months; an extreme reading on depth and diffusion can make up for a short duration",
   "A recession is two consecutive quarters of falling real GDP, and 2020 had two such quarters",
   "A recession begins whenever the unemployment rate rises above 5%"
  ],
  "answer": [
   1
  ],
  "explain": "The NBER weighs depth, diffusion and duration, mainly from monthly indicators, and an extreme reading on one criterion can make up for a weaker one. In 2020 the fall was so large and widespread that it qualified despite lasting only two months. The two-quarter rule is a rule of thumb the NBER does not use (the 2001 recession did not have two falling quarters). There is no unemployment threshold. Recessions end at the trough, when activity starts to rise, usually long before output returns to potential."
 },
 {
  "id": "L11-mc-05",
  "lec": 11,
  "type": "mc",
  "topic": "leverage",
  "q": "A bank has total assets of $500 billion, funded with $300 billion of deposits and $150 billion of short-term debt; the rest is equity. What is its leverage ratio, and by how much can the value of its assets fall before it becomes insolvent?",
  "options": [
   "Leverage 1.1; assets can fall by 90%",
   "Leverage 9; assets can fall by 10%",
   "Leverage 10; assets can fall by 10%",
   "Leverage 9; assets can fall by about 11%"
  ],
  "answer": [
   1
  ],
  "explain": "Liabilities are 300 + 150 = $450 billion, so equity is 500 − 450 = $50 billion and leverage = liabilities/equity = 450/50 = 9. The bank is insolvent once losses exceed equity: $50 billion is 10% of assets. A leverage of 10 uses assets/equity instead of liabilities/equity. About 11% divides equity by liabilities instead of by assets. 1.1 (assets/liabilities) and 90% confuse the bank's funding with its cushion."
 },
 {
  "id": "L11-mc-06",
  "lec": 11,
  "type": "mc",
  "topic": "leverage",
  "q": "Consider Jones's hypothetical bank: total assets of $2,000 billion, total liabilities of $1,800 billion and equity of $200 billion. If the value of its assets falls by 2%, what happens to shareholders' equity?",
  "options": [
   "Equity falls by 18%",
   "Equity is wiped out",
   "Equity falls by 2%",
   "Equity falls by 20%"
  ],
  "answer": [
   3
  ],
  "explain": "A 2% fall in assets is a loss of $40 billion. Liabilities are fixed in dollars, so the whole loss falls on equity: 40/200 = 20%. Leverage of 9 magnifies losses on assets into much larger percentage losses on equity. Equity would fall by only 2% if the bank had no debt. 18% has no basis in the calculation. Equity is wiped out only by a loss of $200 billion, 10% of assets."
 },
 {
  "id": "L11-mc-07",
  "lec": 11,
  "type": "mc",
  "topic": "leverage",
  "q": "When Bear Stearns collapsed in 2008 its leverage (liabilities divided by equity) was about 35 to 1. Roughly what fall in the value of its assets would have wiped out its equity?",
  "options": [
   "About 2.8%",
   "About 3.5%",
   "About 35%",
   "About 0.35%"
  ],
  "answer": [
   0
  ],
  "explain": "With leverage of 35, liabilities are 35 times equity, so assets are 36 times equity. Equity is therefore 1/36 ≈ 2.8% of assets, and a fall of about 2.8% in asset values wipes it out. 35% confuses leverage with the loss cushion. 3.5% would be right only for a cushion of one-tenth of 35. 0.35% is far too small. This is why small losses on mortgage securities could sink highly leveraged institutions."
 },
 {
  "id": "L11-mc-08",
  "lec": 11,
  "type": "mc",
  "topic": "solvency-liquidity",
  "q": "In September 2008, an investment bank holds assets worth somewhat more than its liabilities, but its lenders in the repo market refuse to roll over its overnight loans and it must sell mortgage securities at fire-sale prices. The bank is best described as",
  "options": [
   "insolvent and illiquid",
   "neither insolvent nor illiquid",
   "solvent but illiquid",
   "insolvent but liquid"
  ],
  "answer": [
   2
  ],
  "explain": "Solvency is about the balance sheet: assets worth more than liabilities means the bank is solvent. Liquidity is about cash: if it cannot pay what is due because lenders refuse to roll over short-term debt, it is illiquid. A liquidity crisis can still bankrupt a solvent bank, because fire sales lower the value of its assets. In 2008 the two were hard to tell apart because no one knew what the assets were worth."
 },
 {
  "id": "L11-mc-09",
  "lec": 11,
  "type": "mc",
  "topic": "shadow-bank-run",
  "q": "Which statement best describes the bank run of 2008?",
  "options": [
   "Depositors lined up to withdraw cash from insured checking accounts at commercial banks",
   "The Fed stopped lending to banks and raised its policy rate",
   "Lenders in the repo and commercial paper markets refused to roll over short-term funding to financial institutions whose assets might be worth less than thought",
   "Foreign governments sold U.S. Treasury securities, raising Treasury yields"
  ],
  "answer": [
   2
  ],
  "explain": "The 2008 run was a new kind of bank run: it hit the short-term funding (repo and commercial paper) that banks and other financial institutions used to finance their holdings, not insured deposits. Because no one knew who held the bad assets, lenders stopped lending, like no one drinking from ten bottles if one is poisoned. The Fed did the opposite of stopping lending: it cut rates and lent as lender of last resort. Investors bought Treasuries in a flight to safety, which lowered their yields."
 },
 {
  "id": "L11-mc-10",
  "lec": 11,
  "type": "mc",
  "topic": "flight-to-safety",
  "q": "Between 2006 and December 2008, the spread between yields on Baa-rated corporate bonds and 10-year Treasuries rose from about 1.7 to 6.0 percentage points, and the TED spread reached 4.6 points in October 2008. Which interpretation is correct?",
  "options": [
   "In a flight to safety investors bought Treasuries and sold risky bonds, so the spread, a measure of the risk premium on borrowing, rose: firms could borrow only at much higher rates, if at all",
   "The spreads rose because the Fed raised its policy rate in 2008",
   "Both yields fell by the same amount, so borrowing costs for firms were unchanged",
   "Treasury yields rose as investors sold Treasuries, and the risk premium fell"
  ],
  "answer": [
   0
  ],
  "explain": "During the flight to safety investors moved into the safest, most liquid assets, raising Treasury prices and lowering their yields, while selling risky bonds, which raised their yields. The spread widened: it measures the risk premium that households and firms pay over riskless rates. Rising Treasury yields with a falling risk premium reverses the direction of both. Equal falls would leave the spread unchanged, but it rose sharply. The Fed was cutting, not raising, its rate in 2008."
 },
 {
  "id": "L11-mc-11",
  "lec": 11,
  "type": "mc",
  "topic": "mbs-cdo-tranches",
  "q": "In the Jenga scene of The Big Short, defaults on the mortgages in a mortgage-backed security rise from 4% to 8%. Why did a pile of risky mortgages nonetheless receive mostly AAA ratings before the crisis?",
  "options": [
   "Because the AAA tranches absorbed the first losses, which made them safer",
   "Because the Fed guaranteed all mortgage-backed securities",
   "Because subprime borrowers had higher credit scores than prime borrowers",
   "Because the pools looked diversified, so defaults in many places were assumed not to happen at once, and the rating agencies were paid by the issuers; but a nationwide fall in house prices made defaults correlated"
  ],
  "answer": [
   3
  ],
  "explain": "Diversification protects investors only if defaults are not correlated. A nationwide fall in house prices made many borrowers default at the same time everywhere, so the cushion beneath the AAA tranches was wiped out. Rating agencies were also paid by the banks whose securities they rated, and the securities were opaque. The AAA tranches are paid first and absorb losses last, not first. There was no Fed guarantee, and subprime borrowers had low, not high, credit scores."
 },
 {
  "id": "L11-mc-12",
  "lec": 11,
  "type": "mc",
  "topic": "investment-vs-consumption",
  "q": "From the 2007 Q4 peak to their lows in 2009, real private investment fell by 30% while real consumption fell by only 2%. Which is NOT one of the reasons discussed in class for why investment fell so much more?",
  "options": [
   "Investment depends on expected future demand, which collapsed",
   "Spending on services and nondurable goods, which make up most of investment, collapsed",
   "Investment depends on credit, which froze",
   "The boom had left far too many houses, so residential construction collapsed"
  ],
  "answer": [
   1
  ],
  "explain": "Services and nondurables are part of consumption, not investment, and spending on them barely fell; that is why consumption fell so little. The fall in consumption came from durable goods (down 14%), whose purchase can be postponed. Investment fell much more because it depends on expected future demand, which collapsed, on credit, which froze, and because the housing boom had left too many houses, so residential construction collapsed."
 },
 {
  "id": "L11-mc-13",
  "lec": 11,
  "type": "mc",
  "topic": "potential-output-revisions",
  "q": "Measured against CBO's current estimate of potential output, the U.S. output gap closed in 2018 Q1. Yet in 2017 real GDP was about 7.5% below the path of potential output that CBO projected in January 2008. What explains the difference?",
  "options": [
   "BEA revised real GDP up by 7.5%",
   "Output caught up with an estimate of potential that had been revised down; CBO lowered its estimate of potential growth for 2008–17 from 2.6% to 1.8% a year",
   "Output returned to the path expected before the crisis by 2018",
   "CBO stopped estimating potential output after 2008"
  ],
  "answer": [
   1
  ],
  "explain": "The gap closed only because potential itself was revised down. Relative to the January 2008 projection, output stayed about 7.5% lower. CBO's own accounting attributes about two-thirds of its downward revision to trends that began before the recession and about one-fourth to the recession and weak recovery. Revisions to historical data contributed only 0.1 point, so a large GDP revision is not the explanation."
 },
 {
  "id": "L11-mc-14",
  "lec": 11,
  "type": "mc",
  "topic": "gr-as-demand-shock",
  "q": "Consider the shift in the AS-AD diagram below. Which event from the 2006–09 case study is best represented by this shift, seen through the lens of the IS-MP/AS-AD model?",
  "fig": {
   "kind": "asad",
   "moves": [
    "AD-"
   ]
  },
  "options": [
   "The global saving glut, which lowered mortgage rates and boosted spending on houses",
   "The rise in labor productivity from new technologies, which raised potential output",
   "The rise in oil prices from about $38 to about $71 a barrel between 2004 and 2006",
   "The collapse of house and stock prices, which wiped out household wealth, together with the freeze in credit markets that raised the risk premium on borrowing"
  ],
  "answer": [
   3
  ],
  "explain": "The figure shows the AD curve shifting left, so the output gap and inflation both fall. Lost wealth lowers consumption (a fall in ā), and a higher risk premium raises borrowing rates at every inflation rate. Both shift AD left. An oil price rise is a cost-push shock that shifts AS up. The saving glut lowered borrowing rates and raised spending, which would shift AD right. A rise in potential output is not a shift of AD."
 },
 {
  "id": "L11-ma-01",
  "lec": 11,
  "type": "ma",
  "topic": "financial-crises-deeper",
  "q": "Which of the following are reasons, discussed in class, why recessions that come with financial crises are deeper and longer than other recessions? Select all that apply.",
  "options": [
   "Households and banks pay down debt instead of spending and lending, and investment stays low for years, lowering potential output",
   "House prices typically rise quickly after a crisis, which raises household debt",
   "Interest rates hit zero, so the Fed runs out of its usual policy tool",
   "Banks are highly leveraged, so small losses wipe out their equity, and they fund long-term assets with short-term debt that lenders can run on"
  ],
  "answer": [
   0,
   2,
   3
  ],
  "explain": "Leverage and short-term funding explain why crises are deeper: losses wipe out equity, lenders run, lending freezes and the risk premium jumps, so aggregate demand collapses. Debt repair, years of low investment (less capital, lower potential), the erosion of skills during long unemployment, and the zero lower bound explain why recoveries are slow. Rising house prices would speed up a recovery, not slow it; after crises house prices typically fall (35% on average in Reinhart and Rogoff's sample)."
 },
 {
  "id": "L11-ma-02",
  "lec": 11,
  "type": "ma",
  "topic": "housing-boom-causes",
  "q": "Which of the following contributed to the doubling of U.S. house prices between 1998 and 2006? Select all that apply.",
  "options": [
   "A global saving glut: emerging economies and oil exporters wanted safe U.S. assets, which pushed down U.S. interest rates, including mortgage rates",
   "Looser lending standards and securitization into MBS and CDOs rated mostly AAA",
   "The Fed's seventeen rate increases from 1% to 5¼% between June 2004 and June 2006",
   "The Fed kept its policy rate at 1% until mid-2004"
  ],
  "answer": [
   0,
   1,
   3
  ],
  "explain": "Foreign demand for safe U.S. assets and the Fed's low rates after 2001 made mortgages cheap. Subprime lending and securitization created huge demand for mortgage-backed assets, and with it for mortgages and houses. The rate hikes of 2004–06, together with higher oil prices, slowed the economy and raised rates on adjustable mortgages. That helped end the boom, so it did not contribute to it."
 },
 {
  "id": "L11-ma-03",
  "lec": 11,
  "type": "ma",
  "topic": "financial-crises-deeper",
  "q": "A study of 323 recessions in 88 countries from 1948 to 2025 (Donovan, Lu, Pedtke and Schoellman) compares recessions with and without financial crises. Which statements are consistent with its findings? Select all that apply.",
  "options": [
   "In a compound crisis, unemployment rises about three times as much (6.6 vs. 2.2 points) and for about twice as long (11.4 vs. 5.7 quarters) as in a recession without a crisis",
   "The study proves that financial crises cause the deeper recessions",
   "Nine of the ten worst labor-market downturns came with a financial crisis, and seven of the ten with a compound crisis",
   "Long-term unemployment rises by about as much in normal recessions as in compound crises"
  ],
  "answer": [
   0,
   2
  ],
  "explain": "Nine of the ten worst downturns came with a financial crisis, and seven with two kinds at once (banking panic, sudden stop, house-price bust). Compound crises raise unemployment by 2.2 + 4.4 = 6.6 points over 5.7 + 5.7 = 11.4 quarters. The authors stress that these are descriptive comparisons, not proof of causation. Long-term unemployment barely moves in normal recessions but rises by 6.6 points in compound crises."
 },
 {
  "id": "L11-mc-15",
  "lec": 11,
  "type": "mc",
  "topic": "gr-as-demand-shock",
  "q": "The IS-MP diagram below has the real borrowing rate on the vertical axis and the output gap on the horizontal axis. With the Fed's rate and the risk premium unchanged, which event from the 2006–09 case study would produce the shift shown?",
  "fig": {
   "kind": "ismp",
   "moves": [
    "IS-"
   ]
  },
  "options": [
   "The fall in house prices (−35% in real terms) and stock prices (−57%), which destroyed household wealth and, together with the overhang of houses, cut consumption and residential investment",
   "The jump in the spread between Baa corporate bonds and Treasuries to 6 points",
   "The Fed's increase in its policy rate from 1% to 5¼% between 2004 and 2006",
   "The rise in oil prices from about $38 to about $71 a barrel"
  ],
  "answer": [
   0
  ],
  "explain": "A leftward shift of the IS curve means lower spending at every interest rate: a negative demand shock (ā falls). Lost housing and stock wealth cut consumption, and the overhang of houses cut residential investment. A jump in the credit spread raises the borrowing rate, which shifts the MP line up rather than IS. Fed rate hikes also move the MP line, not IS. An oil price rise is a cost-push shock that shifts the AS curve."
 },
 {
  "id": "L11-es-01",
  "lec": 11,
  "type": "es",
  "topic": "financial-crises-deeper",
  "q": "When the dot-com bubble burst in the early 2000s, stock prices fell by almost half, yet the 2001 recession was mild and short. When house prices fell from 2006 on, the U.S. suffered its deepest recession since the Great Depression, even though expected write-downs on subprime CDOs ($420 billion) were less than 3% of GDP. Explain why the housing bust did so much more damage.",
  "explain": "What made the housing losses dangerous was where they sat: at highly leveraged financial institutions funded with short-term debt. Small losses wiped out equity, uncertainty about who held the bad assets set off a run on short-term funding, lending froze and the risk premium jumped, so aggregate demand collapsed.",
  "model": "A fall in asset prices by itself does not have to cause a deep recession; what matters is who holds the losses and how they are funded. The mortgage losses sat at banks and other financial institutions that were highly leveraged (Bear Stearns at 35 to 1), so even small percentage losses on assets wiped out their equity and raised doubts about their solvency. They also funded long-term assets with short-term debt (repo, commercial paper). Because MBS and CDOs were opaque, no one knew who held the bad assets, so lenders refused to roll over short-term funding: a run, and a flight to safety into Treasuries. Institutions failed or were rescued (Bear Stearns, Lehman, AIG), credit markets froze and spreads exploded (Baa–Treasury spread to 6 points). Households and firms could borrow only at much higher rates, if at all, while lost housing and stock wealth cut consumption. Through the lens of the model, AD shifted far to the left. Stock losses in 2000–02 were held mostly by unleveraged investors and did not freeze credit.",
  "points": [
   "Losses in 2008 sat at highly leveraged institutions: small losses on assets wipe out equity",
   "Short-term funding made institutions vulnerable to a run (repo, commercial paper); solvency doubts turned into a liquidity crisis",
   "Opacity: no one knew who held the bad assets, so lending froze (flight to safety, spreads jumped)",
   "Higher risk premium plus lost household wealth cut investment and consumption: AD shifts left, deep fall in output",
   "Dot-com losses were not concentrated in leveraged, short-term funded institutions, so credit did not freeze"
  ]
 },
 {
  "id": "L11-es-02",
  "lec": 11,
  "type": "es",
  "topic": "leverage",
  "q": "Using Jones's hypothetical bank (assets $2,000 billion: loans $1,000, investments $900, cash $100; liabilities $1,800 billion: deposits $1,000, short-term debt $400, long-term debt $400; equity $200 billion), compute its leverage and explain how leverage magnifies gains and losses. Then explain why funding with short-term debt adds a second danger.",
  "explain": "Leverage = 1,800/200 = 9. A $100 billion gain is a 50% return on equity; a $200 billion loss (10% of assets) wipes equity out. Short-term debt adds liquidity risk: if lenders refuse to roll it over, the bank must sell assets at fire-sale prices even if it is solvent.",
  "model": "Leverage is liabilities divided by equity: 1,800/200 = 9. Because liabilities are fixed in dollars, any change in the value of assets goes entirely to equity. If the investments gain $100 billion (11% of $900 billion), equity rises from $200 to $300 billion, a 50% return for shareholders; a $200 billion gain doubles equity. But a $200 billion loss, only 10% of total assets, wipes equity out, and any larger loss makes the bank insolvent (liabilities exceed assets). The second danger comes from funding: $400 billion is short-term debt that must be rolled over continuously. If lenders merely suspect that equity is gone, they can refuse to roll it over, forcing the bank to sell assets quickly at low prices. That is a liquidity crisis, which can bankrupt a bank that would be solvent in normal times. In 2008 both dangers hit at once.",
  "points": [
   "Leverage = liabilities/equity = 1,800/200 = 9",
   "Gains and losses on assets go fully to equity: a $100bn gain is a +50% return on equity",
   "A loss of 10% of assets ($200bn) wipes out equity; larger losses mean insolvency",
   "Short-term debt can be withdrawn: refusal to roll over forces fire sales, a liquidity crisis even for a solvent bank"
  ]
 },
 {
  "id": "L11-es-03",
  "lec": 11,
  "type": "es",
  "topic": "mbs-cdo-tranches",
  "q": "Explain how mortgage-backed securities (MBS) and collateralized debt obligations (CDOs) were constructed, and why investors believed AAA-rated tranches were safe. What went wrong when house prices fell nationwide, and how did synthetic CDOs amplify the losses?",
  "explain": "MBS pool mortgages and slice them into tranches by priority; CDOs repackage the lower (BBB) tranches and slice them again, mostly rated AAA because the pool looked diversified. A nationwide price fall made defaults correlated and wiped out the cushions. Synthetic CDOs allowed many bets on the same bonds, multiplying losses.",
  "model": "An MBS pools thousands of mortgages and pays investors from the mortgage payments. It is cut into tranches: the AAA tranche is paid first and loses money only after every tranche below it is wiped out; the BBB and lower tranches absorb the first losses and pay higher interest. Banks pooled the low tranches of many MBS into CDOs and sliced them again, and rating agencies rated most of each CDO AAA because the pool looked diversified: houses in many places would not all default at once. The securities were opaque, the raters were paid by the issuers, and credit default swaps priced default as unlikely. When house prices fell nationwide, defaults became highly correlated: the BBB slices that CDOs were built from were wiped out after a few percent of losses, and even senior AAA CDO tranches lost 55% on average. Synthetic CDOs, which were bets through CDS with no mortgages behind them, let the same bonds be bet on many times ($64 billion of BBB bonds became $140 billion of CDO assets), amplifying the losses.",
  "points": [
   "Tranching: senior (AAA) paid first, junior (BBB) absorbs first losses",
   "CDOs repackage junior tranches and are rated mostly AAA because the pool looks diversified",
   "Diversification fails when defaults are correlated: a nationwide price fall",
   "Opacity and issuer-paid ratings made the securities look safer than they were",
   "Synthetic CDOs and CDS allowed multiple bets on the same securities, amplifying losses"
  ]
 },
 {
  "id": "L11-es-04",
  "lec": 11,
  "type": "es",
  "topic": "gr-as-demand-shock",
  "q": "Seen through the lens of the IS-MP/AS-AD model, explain the effects of the two shocks behind the Great Recession: the fall in house and stock prices, and the freeze in credit markets. Which curve(s) shift, and what happens to the output gap and inflation? Is the evidence on investment, consumption and the output gap consistent with your answer?",
  "explain": "The wealth loss is a negative demand shock (ā falls) and the credit freeze raises the risk premium, so borrowing rates rise at any Fed rate. Both shift the IS and AD curves left, lowering the output gap and inflation. The data fit: investment fell by 30%, durables by 14%, the gap reached −5.0% and inflation fell.",
  "model": "The fall in house prices (−35% real) and stock prices (−57%) destroyed household wealth, so households cut consumption, especially of durables. In the model, ā falls and the IS curve shifts left. The credit freeze raised the risk premium: the Baa–Treasury spread jumped to 6 points, so firms and households faced higher borrowing rates even as the Fed cut its rate, which lowers investment and consumption further. A higher risk premium shifts AD left just like a fall in ā. With AD shifting left along an upward-sloping AS curve, both the output gap and inflation fall. This is a demand-driven recession, unlike a cost-push recession in which inflation rises. The data agree: investment fell by 30% (credit-dependent and forward-looking), durables by 14%, payrolls by 8.7 million, the output gap reached −5.0% in 2009 Q2, and inflation fell. Leverage and short-term funding made the shift in AD unusually large.",
  "points": [
   "Wealth loss: negative demand shock (ā falls), IS/AD shift left",
   "Credit freeze: risk premium f̄ rises, so borrowing rates rise even when the Fed cuts; AD shifts further left",
   "Result: output gap falls and inflation falls (demand shock moves both in the same direction)",
   "Evidence: investment −30%, durables −14%, consumption −2%, gap −5.0%, unemployment 10%"
  ]
 },
 {
  "id": "L11-es-05",
  "lec": 11,
  "type": "es",
  "topic": "investment-vs-consumption",
  "q": "During the Great Recession, real private investment fell by 30% while real consumption fell by only 2%. Explain why investment is so much more volatile than consumption over the business cycle, and why this was especially true in 2008–09.",
  "explain": "Consumption is mostly services and nondurables, which households keep buying; only durables can be easily postponed. Investment depends on expected future demand and on credit, both of which collapsed, and the housing boom had left too many houses, so residential construction collapsed.",
  "model": "Over every business cycle, investment swings far more than GDP, often falling 10–20% in recessions, while consumption barely falls. Consumption consists mostly of services and nondurable goods such as food, rent and health care, which households need and keep buying. The part that does fall is durable goods (cars, furniture), whose purchase can be postponed; in 2008–09 durables fell by 14% while total consumption fell by only 2%. Investment is different for three reasons that all applied with force in 2008–09. First, firms invest based on expected future demand, which collapsed. Second, investment depends on credit, which froze when the risk premium jumped and banks stopped lending. Third, the boom had left far too many houses, so residential construction collapsed along with business investment. In the model, investment is the most interest-sensitive component of the IS curve, so a jump in borrowing rates hits it hardest.",
  "points": [
   "Consumption is mostly services and nondurables, which barely fall; only durables (−14%) are postponed",
   "Investment depends on expected future demand, which collapsed",
   "Investment depends on credit, which froze (higher risk premium, interest-sensitive)",
   "Overbuilding during the housing boom made residential investment collapse"
  ]
 },
 {
  "id": "L11-es-06",
  "lec": 11,
  "type": "es",
  "topic": "cost-of-recessions",
  "q": "The shortfall of real GDP below CBO's potential output from 2008 Q3 to 2017 Q4 adds up to about $3.8 trillion (2017 dollars). Compute the cost per person (U.S. population about 315 million) and discuss two caveats about measuring the cost of business cycles this way.",
  "explain": "$3.8 trillion/315 million ≈ $12,000 per person. The caveats: the number depends on the estimate of potential, and with CBO's pre-crisis estimate the shortfall would be much larger; and booms are costly too, so the cost should be measured with absolute deviations in both directions.",
  "model": "Dividing the cumulative shortfall by the population gives $3.8 trillion / 315 million ≈ $12,000 per person, one reason the episode is called the Great Recession. Two caveats apply. First, the number is only as reliable as the estimate of potential output, which cannot be observed and keeps being revised. CBO cut its projection of potential for 2017 by 7.3% between 2007 and 2014. Measured against the path CBO projected in January 2008, GDP in 2017 was still about 7.5% below potential, so the shortfall would be much larger. If the deep recession itself lowered potential (less capital, eroded skills), the $3.8 trillion understates the true cost. Second, booms are costly too: when output runs above potential, people work more than they would like at the going wage, machines wear out faster and inflation rises. The cost of business cycles is better measured by the absolute deviations of output from potential in both directions.",
  "points": [
   "$3.8 trillion / 315 million ≈ $12,000 per person",
   "Depends on the estimate of potential output, which is revised (against the pre-crisis path the shortfall is much larger)",
   "If the recession lowered potential (hysteresis), the measure understates the true cost",
   "Booms are costly too (overwork, wear, inflation); use absolute deviations in both directions"
  ]
 },
 {
  "id": "L11-es-07",
  "lec": 11,
  "type": "es",
  "topic": "potential-output-revisions",
  "q": "By 2017, U.S. real GDP was about 7.5% below the path of potential output CBO projected in January 2008. Was this output lost for good because of the crisis, or was potential mismeasured before the crisis? Discuss the arguments on both sides.",
  "explain": "CBO's accounting says about two-thirds of its downward revision reflects trends under way before the crisis (slower labor force and productivity growth), so the old path was too optimistic. But part may be caused by the crisis: years of low investment shrink the capital stock and long unemployment erodes skills, which lowers potential output.",
  "model": "There are arguments on both sides. On the mismeasurement side, CBO's own accounting of its 7.3% cut to projected potential output for 2017 attributes about two-thirds (4.8 points) to reassessing trends that began before the recession: once the 2001–07 expansion was over, CBO concluded that trend growth in the 2000s had been lower than in the 1990s, with slower growth of the labor force and productivity. On that view the pre-crisis path was too optimistic to begin with. On the other side, about one-fourth (1.8 points) of the revision was the effect of the recession and weak recovery itself. A deep financial crisis can lower potential output: years of low investment mean a smaller capital stock, and long spells of unemployment erode workers' skills. Financial crises also involve too much borrowing, and the debt repair that follows may explain why recoveries after them are weak. If so, a deep recession lowers not just output but potential, and the conventional cost of the business cycle understates the true cost.",
  "points": [
   "Two-thirds of CBO's revision: pre-existing trends (slower labor force and productivity growth); the old path was too optimistic",
   "About one-fourth: the recession and weak recovery itself",
   "Hysteresis channels: low investment reduces capital; long unemployment erodes skills",
   "Implication: if potential fell because of the crisis, measured output gaps understate the cost"
  ]
 },
 {
  "id": "L11-es-08",
  "lec": 11,
  "type": "es",
  "topic": "output-gap",
  "q": "Plotted over decades, the U.S. output gap does not swing symmetrically around zero: recessions are short, sharp drops, recoveries are slower, and in expansions output rises only modestly above potential (Friedman's \"plucking\" model). Explain what the output gap measures and, previewing the IS-MP/AS-AD model, why output does not rise far above potential.",
  "explain": "The output gap Ỹ = (Y − Ȳ)/Ȳ measures how much of the economy's productive capacity is used. Output does not rise far above potential because a positive gap raises inflation (Phillips curve), and the Fed raises interest rates to bring demand back down.",
  "model": "The output gap is the percentage deviation of actual output from potential output, Ỹ = (Y − Ȳ)/Ȳ, where potential is what the economy produces with labor, capital and ideas used at normal rates. A positive gap means overtime and extra shifts; a negative gap means idle resources. Its mirror image is cyclical unemployment (Okun's law: u − ū ≈ −½Ỹ). The gap looks like a string plucked downward from a ceiling: in every recession it turns sharply negative (−5.0% in 2009 Q2, almost −9% in 2020 Q2), and it then recovers slowly. Output does not rise far above potential because, when it does, firms raise prices faster than expected inflation and inflation rises (the Phillips curve). The Fed responds by raising its real interest rate, which reduces consumption and investment and brings demand, and output, back toward potential. So the ceiling reflects capacity together with a policy response to inflation.",
  "points": [
   "Definition: Ỹ = (Y − Ȳ)/Ȳ, the percentage deviation from potential (capacity used at normal rates)",
   "Sign interpretation: positive = overtime and extra shifts; negative = idle resources (cyclical unemployment)",
   "Asymmetry: sharp drops in recessions (−5.0% in 2009, about −9% in 2020) and slow recoveries",
   "Above potential, inflation rises (Phillips curve) and the Fed raises real rates, pulling demand back down"
  ]
 },
 {
  "id": "L11-es-09",
  "lec": 11,
  "type": "es",
  "topic": "financial-crises-deeper",
  "q": "Country A's recession comes with a house-price bust and a banking panic; Country B's recession comes with neither. Using the evidence and the mechanisms discussed in class, explain which country is likely to have the deeper and longer downturn, and why.",
  "explain": "Country A has a compound crisis: unemployment typically rises about three times as much (6.6 vs. 2.2 points) for about twice as long (11.4 vs. 5.7 quarters). Leverage, runs and frozen credit deepen the fall; debt repair, low investment, skill erosion and the ZLB slow the recovery.",
  "model": "Country A is likely to suffer the deeper and longer downturn. A recession that comes with two kinds of crisis is a compound crisis. In the cross-country study of 323 recessions, unemployment rose on average by 2.2 points over 5.7 quarters without a crisis, but by 6.6 points over 11.4 quarters in compound crises: three times as much, for twice as long, and long-term unemployment rose by 6.6 points. Nine of the ten worst labor-market downturns came with financial crises. The mechanisms explain why. It is deeper because banks are highly leveraged, so house-price losses wipe out their equity, and they fund long-term assets with short-term debt, so lenders run. No one knows who holds the bad assets, lending freezes and the risk premium jumps, so households and firms cut spending and AD collapses. It is longer because households and banks pay down debt instead of spending and lending, investment stays low (less capital, lower potential), long unemployment erodes skills, and interest rates hit zero, limiting monetary policy. The authors caution that the evidence is descriptive.",
  "points": [
   "Country A has a compound crisis",
   "Evidence: about +6.6 vs +2.2 points of unemployment, 11.4 vs 5.7 quarters",
   "Deeper: leverage, runs on short-term funding, frozen lending and a higher risk premium collapse demand",
   "Longer: debt repair, low investment and lower potential, skill erosion, zero lower bound",
   "Caveat: the comparisons are descriptive, not proof of causation"
  ]
 },
 {
  "id": "L12-mc-01",
  "lec": 12,
  "type": "mc",
  "topic": "is-mp-risk-premium",
  "q": "Suppose rising defaults on commercial real-estate loans trigger worries about bank solvency, and lenders start demanding substantially higher spreads on loans to businesses and households, while the Fed leaves its policy rate unchanged. What is the primary effect of this increase in the risk premium, seen through the lens of the IS-MP/AS-AD model?",
  "options": [
   "The AS curve shifts up, resulting in a decline of the output gap and an increase in inflation",
   "The AD curve shifts right, resulting in an increase of the output gap and inflation",
   "The AD curve shifts left, resulting in a decline of the output gap and inflation",
   "The AS curve shifts down, resulting in an increase of the output gap and a decline in inflation"
  ],
  "answer": [
   2
  ],
  "explain": "The real borrowing rate is R = R^ff + f̄, so a higher risk premium raises the rate at which households and firms borrow at any given Fed rate. Consumption and investment fall. In the AD curve, Ỹ = ā − b̄f̄ − b̄m̄(π − π̄), a higher f̄ shifts AD left, just like a fall in ā, so the output gap and inflation both fall. The risk premium is a demand-side shock: it does not shift the AS (Phillips) curve, which moves with expected inflation and cost-push shocks."
 },
 {
  "id": "L12-mc-02",
  "lec": 12,
  "type": "mc",
  "topic": "irf-identify-shock",
  "q": "Consider the following responses of the output gap, inflation and the real interest rate to a shock in our IS-MP/AS-AD model (simulator values: π̄ = 2%, r̄ = 2%, b̄ = 1, v̄ = 0.4, m̄ = 0.3). What type of shock is this?",
  "fig": {
   "kind": "multi",
   "charts": [
    {
     "kind": "line",
     "title": "Output gap (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Output gap",
       "y": [
        0,
        -0.27,
        -0.24,
        -0.21,
        -0.19,
        -0.17,
        -0.15
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "Inflation (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Inflation",
       "y": [
        2,
        2.89,
        2.8,
        2.71,
        2.64,
        2.57,
        2.51
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "Real interest rate (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Real rate",
       "y": [
        2,
        2.27,
        2.24,
        2.21,
        2.19,
        2.17,
        2.15
       ]
      }
     ]
    }
   ]
  },
  "options": [
   "A government spending shock",
   "A financial frictions (risk premium) shock",
   "A cost-push shock",
   "A monetary policy shock (e.g., a cut in the inflation target)"
  ],
  "answer": [
   2
  ],
  "explain": "Output falls while inflation jumps (to 2.89% in year 1) and only slowly decays, and the real rate rises: the signature of a one-time cost-push shock (ō = 1 in year 1). The AS curve shifts up, the Fed raises its real rate, and the economy moves along AD to higher inflation and lower output. Because expectations follow last year's inflation, inflation comes down only gradually. A government spending shock would raise output. A cut in the inflation target would lower inflation. A risk premium shock would lower both output and inflation."
 },
 {
  "id": "L12-mc-03",
  "lec": 12,
  "type": "mc",
  "topic": "irf-identify-shock",
  "q": "Consider the following responses of the output gap, inflation and the real interest rate (which here equals the real fed funds rate) to a shock in our IS-MP/AS-AD model. Which shock most likely produced these responses?",
  "fig": {
   "kind": "multi",
   "charts": [
    {
     "kind": "line",
     "title": "Output gap (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Output gap",
       "y": [
        0,
        -0.89,
        -0.8,
        -0.71,
        -0.64,
        -0.57,
        -0.51
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "Inflation (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Inflation",
       "y": [
        2,
        1.64,
        1.32,
        1.04,
        0.79,
        0.56,
        0.36
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "Real interest rate (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Real rate",
       "y": [
        2,
        1.89,
        1.8,
        1.71,
        1.64,
        1.57,
        1.51
       ]
      }
     ]
    }
   ]
  },
  "options": [
   "A negative aggregate demand shock, such as a fall in household wealth (ā falls)",
   "A cut in the Fed's inflation target",
   "A cost-push shock, such as a rise in oil prices",
   "A rise in the Fed's inflation target"
  ],
  "answer": [
   0
  ],
  "explain": "Output and inflation both fall, and the real rate falls: the Fed responds to lower inflation by cutting its rate more than one for one, moving along the MP curve. This is a negative demand shock that shifts AD left. A cost-push shock would raise inflation, not lower it. A cut in the inflation target would also lower output and inflation, but the Fed would raise the real rate, not lower it. A higher target would raise inflation and the output gap."
 },
 {
  "id": "L12-mc-04",
  "lec": 12,
  "type": "mc",
  "topic": "irf-identify-shock",
  "q": "The graphs show the responses of the output gap, inflation and two real interest rates to a shock: the real fed funds rate that the Fed targets, and the real rate at which households and firms borrow. Which shock is this?",
  "fig": {
   "kind": "multi",
   "charts": [
    {
     "kind": "line",
     "title": "Output gap (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Output gap",
       "y": [
        0,
        -0.89,
        -0.8,
        -0.71,
        -0.64,
        -0.57,
        -0.51
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "Inflation (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Inflation",
       "y": [
        2,
        1.64,
        1.32,
        1.04,
        0.79,
        0.56,
        0.36
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "Real interest rate (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Real fed funds rate",
       "y": [
        2,
        1.89,
        1.8,
        1.71,
        1.64,
        1.57,
        1.51
       ]
      },
      {
       "name": "Real borrowing rate",
       "y": [
        2,
        2.89,
        2.8,
        2.71,
        2.64,
        2.57,
        2.51
       ]
      }
     ]
    }
   ]
  },
  "options": [
   "A tightening of monetary policy (a rise in the real fed funds rate)",
   "A fall in household wealth (ā falls) with no change in financial conditions",
   "A cost-push shock",
   "A jump in the risk premium f̄"
  ],
  "answer": [
   3
  ],
  "explain": "The Fed cuts its real rate (it falls below 2%), yet the rate at which households and firms borrow rises (to about 2.9%): the spread between the two jumped. That is a risk premium shock, R = R^ff + f̄, which shifts AD left so output and inflation fall. A pure fall in ā would lower output and inflation too, but the borrowing rate would fall with the Fed's rate. A cost-push shock would raise inflation. A monetary tightening would raise the real fed funds rate, not lower it."
 },
 {
  "id": "L12-mc-05",
  "lec": 12,
  "type": "mc",
  "topic": "is-mp-shifts",
  "q": "The IS-MP diagram below shows two shifts (real interest rate on the vertical axis, output gap on the horizontal axis). Which scenario from Lecture 12 does it depict?",
  "fig": {
   "kind": "ismp",
   "moves": [
    "IS-",
    "MP-"
   ]
  },
  "options": [
   "A rise in the risk premium shifts the IS curve right, and the Fed raises its rate",
   "A fall in household wealth shifts the IS curve left, and the Fed lowers its real rate, shifting the MP curve down, which brings the output gap back toward zero",
   "An oil price shock shifts the IS curve left, and the Fed lowers the natural rate r̄",
   "A rise in government purchases shifts the IS curve left, and the Fed responds by tightening"
  ],
  "answer": [
   1
  ],
  "explain": "This is Jones Figure 14.2(a), the basic model of the Great Recession: a fall in wealth lowers ā and shifts IS left (A to B), and the Fed lowers its rate, shifting MP down (B to C). Without any other shock, monetary policy could neutralize the recession. A risk premium shock raises borrowing rates rather than shifting IS right. Higher government purchases would shift IS right. The Fed does not set the natural rate r̄, which is determined by long-run forces."
 },
 {
  "id": "L12-ma-01",
  "lec": 12,
  "type": "ma",
  "topic": "is-mp-shifts",
  "q": "In the IS-MP diagram below, the vertical axis is the real rate at which households and firms borrow, R = R^ff + f̄. Which of the following could produce the shift shown? Select all that apply.",
  "fig": {
   "kind": "ismp",
   "moves": [
    "MP+"
   ]
  },
  "options": [
   "The Fed raising its real fed funds rate to fight inflation, as under Volcker in 1981–82",
   "A jump in the risk premium f̄, as in the fall of 2008",
   "A fall in household wealth",
   "A rise in government purchases"
  ],
  "answer": [
   0,
   1
  ],
  "explain": "The MP line represents the real borrowing rate. It shifts up if the Fed raises its real rate R^ff, or if the risk premium f̄ rises at an unchanged Fed rate (Jones Figure 14.2(b)). Either way the economy moves up along the IS curve to a lower output gap. Government purchases and household wealth are demand shocks in ā: they shift the IS curve (right and left respectively), not the MP line."
 },
 {
  "id": "L12-mc-06",
  "lec": 12,
  "type": "mc",
  "topic": "is-curve-calc",
  "q": "Suppose the IS curve is Ỹ = ā − b̄(R − r̄) with b̄ = 1 and r̄ = 2%. A fall in household wealth lowers ā to −1, and the real borrowing rate is R = 3.5%. What is the output gap?",
  "options": [
   "+0.5%",
   "−2.5%",
   "−0.5%",
   "−1.5%"
  ],
  "answer": [
   1
  ],
  "explain": "Ỹ = −1 − 1 × (3.5 − 2) = −1 − 1.5 = −2.5%. Both the demand shock and a borrowing rate above its natural level push output below potential. −0.5% subtracts the demand shock from the interest-rate effect instead of adding them. +0.5% gets the sign of the interest-rate term wrong. −1.5% ignores the demand shock ā."
 },
 {
  "id": "L12-mc-07",
  "lec": 12,
  "type": "mc",
  "topic": "phillips-curve-calc",
  "q": "Inflation last year was 3%. This year the output gap is −2.5%, v̄ = 0.4, and a rise in tariffs on imported inputs produces a cost-push shock of ō = 0.5. According to the Phillips curve π_t = π_{t−1} + v̄Ỹ_t + ō, what is inflation this year?",
  "options": [
   "3.5%",
   "4.5%",
   "1.5%",
   "2.5%"
  ],
  "answer": [
   3
  ],
  "explain": "π = 3 + 0.4 × (−2.5) + 0.5 = 3 − 1 + 0.5 = 2.5%. The negative gap lowers inflation by 1 point, and the cost-push shock raises it by 0.5. 1.5% leaves out the cost-push shock. 3.5% adds the output-gap effect instead of subtracting it. 4.5% gets the sign of the gap wrong and also adds the shock."
 },
 {
  "id": "L12-mc-08",
  "lec": 12,
  "type": "mc",
  "topic": "taylor-principle",
  "q": "The Fed follows the rule i = ī + θ(π − π̄) with r̄ = 2%, π̄ = 2% and θ = 1.5. Inflation rises to 4%. What are the nominal and the real federal funds rates (using the Fisher equation)?",
  "options": [
   "Nominal 7%; real 3%",
   "Nominal 7%; real 5%",
   "Nominal 5%; real 1%",
   "Nominal 6%; real 2%"
  ],
  "answer": [
   0
  ],
  "explain": "ī = r̄ + π̄ = 4%, so i = 4 + 1.5 × (4 − 2) = 7%. By the Fisher equation, R^ff = i − π = 7 − 4 = 3%. Equivalently, R^ff − r̄ = m̄(π − π̄) with m̄ = θ − 1 = 0.5, so R^ff = 2 + 0.5 × 2 = 3%. Because θ > 1 (the Taylor principle), the real rate rises when inflation rises. 'Real 5%' subtracts the target instead of actual inflation. 'Nominal 5%, real 1%' uses θ = 0.5. 'Nominal 6%, real 2%' uses θ = 1, which leaves the real rate unchanged."
 },
 {
  "id": "L12-mc-09",
  "lec": 12,
  "type": "mc",
  "topic": "is-mp-risk-premium",
  "q": "Initially the real fed funds rate equals the natural rate r̄ = 2% and the risk premium is at its normal level (f̄ = 0). In a financial crisis, the Fed cuts its real rate to 0.5% while the risk premium jumps to f̄ = 2.5. With ā = 0 and b̄ = 1, what is the output gap?",
  "options": [
   "−2.5%",
   "+1.5%",
   "−1%",
   "−4%"
  ],
  "answer": [
   2
  ],
  "explain": "The borrowing rate is R = R^ff + f̄ = 0.5 + 2.5 = 3%, one point above r̄ despite the Fed's cut. The IS curve gives Ỹ = 0 − 1 × (3 − 2) = −1%. +1.5% looks only at the Fed's cut and ignores the premium. −2.5% looks only at the premium and ignores the cut. −4% adds the two instead of netting them."
 },
 {
  "id": "L12-mc-10",
  "lec": 12,
  "type": "mc",
  "topic": "zlb-deflation",
  "q": "The Fed's nominal rate is stuck at the zero lower bound and the risk premium is constant at f̄ = 1.5. Inflation falls from 1% to −1%. What happens to the real borrowing rate R?",
  "options": [
   "It falls from 2.5% to 0.5%",
   "It falls below zero because the Fed cuts its nominal rate below zero",
   "It rises from 0.5% to 2.5%",
   "It stays at 1.5%"
  ],
  "answer": [
   2
  ],
  "explain": "At the zero lower bound i = 0, so R = −π + f̄. With π = 1%, R = −1 + 1.5 = 0.5%; with π = −1%, R = 1 + 1.5 = 2.5%. Falling inflation raises the real rate, which lowers demand further: the mechanism behind a deflationary spiral. A fall from 2.5% to 0.5% reverses the sign. The rate would stay at 1.5% only if inflation were constant. The Fed cannot push its rate far below zero, since savers would switch to cash."
 },
 {
  "id": "L12-mc-11",
  "lec": 12,
  "type": "mc",
  "topic": "cost-push-trade-off",
  "q": "A one-year cost-push shock of ō = 1 hits the economy in year 1. Using the simulator values (π̄ = 2%, r̄ = 2%, b̄ = 1, v̄ = 0.4) but an aggressive Fed with m̄ = 1, and starting from π_0 = 2%, what are the output gap and inflation in year 1? Use Ỹ_1 = −b̄m̄ō/(1 + b̄m̄v̄).",
  "options": [
   "Gap −0.71%, inflation 2.71%",
   "Gap −0.27%, inflation 2.89%",
   "Gap −1.00%, inflation 2.60%",
   "Gap 0%, inflation 3.00%"
  ],
  "answer": [
   0
  ],
  "explain": "Ỹ_1 = −1 × 1 × 1/(1 + 1 × 1 × 0.4) = −1/1.4 = −0.71%. Then π_1 = 2 + 0.4 × (−0.71) + 1 = 2.71%. −0.27% and 2.89% are the results with the mild Fed (m̄ = 0.3). −1.00% ignores the feedback from the gap to inflation (the 1 + b̄m̄v̄ term). Gap 0 and inflation 3% would require the Fed not to react at all."
 },
 {
  "id": "L12-mc-12",
  "lec": 12,
  "type": "mc",
  "topic": "cost-push-trade-off",
  "q": "The graphs show the responses to the same one-year cost-push shock (ō = 1 in year 1) under two Fed rules, Fed A and Fed B. Which statement is correct?",
  "fig": {
   "kind": "multi",
   "charts": [
    {
     "kind": "line",
     "title": "Output gap (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Fed A",
       "y": [
        0,
        -0.27,
        -0.24,
        -0.21,
        -0.19,
        -0.17,
        -0.15
       ]
      },
      {
       "name": "Fed B",
       "y": [
        0,
        -0.71,
        -0.51,
        -0.36,
        -0.26,
        -0.19,
        -0.13
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "Inflation (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Fed A",
       "y": [
        2,
        2.89,
        2.8,
        2.71,
        2.64,
        2.57,
        2.51
       ]
      },
      {
       "name": "Fed B",
       "y": [
        2,
        2.71,
        2.51,
        2.36,
        2.26,
        2.19,
        2.13
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "Real interest rate (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Fed A",
       "y": [
        2,
        2.27,
        2.24,
        2.21,
        2.19,
        2.17,
        2.15
       ]
      },
      {
       "name": "Fed B",
       "y": [
        2,
        2.71,
        2.51,
        2.36,
        2.26,
        2.19,
        2.13
       ]
      }
     ]
    }
   ]
  },
  "options": [
   "Fed A responds more aggressively to inflation: it raises the real rate by more and causes a smaller recession",
   "Both Feds avoid a recession; they differ only in how fast inflation returns to target",
   "Fed B has a lower inflation target, which is why inflation is lower",
   "Fed B responds more aggressively to inflation (higher m̄): it causes a deeper recession but a smaller rise in inflation, which returns to target faster"
  ],
  "answer": [
   3
  ],
  "explain": "Fed B raises the real rate by more (to 2.71% vs. 2.27%), so the year-1 gap is deeper (−0.71% vs. −0.27%), but inflation rises less (2.71% vs. 2.89%) and is back near target sooner. This is m̄ = 1 vs. m̄ = 0.3: a more aggressive rule means a flatter AD curve, a larger recession and a smaller rise in inflation. That is the central bank's trade-off after a supply shock. Fed A is the milder one. Both Feds have the same 2% target (inflation converges to 2% under both). Both cause a recession."
 },
 {
  "id": "L12-mc-13",
  "lec": 12,
  "type": "mc",
  "topic": "ad-slope",
  "q": "Why does the aggregate demand (AD) curve slope down in the IS-MP/AS-AD model?",
  "options": [
   "Firms produce less when prices rise",
   "When inflation rises above the target, the Fed raises the real interest rate, which lowers consumption and investment",
   "When the general price level rises, consumers switch to cheaper goods",
   "Higher inflation lowers people's incomes, so they buy less"
  ],
  "answer": [
   1
  ],
  "explain": "In the model, AD slopes down because of the Fed: by the Taylor principle (θ > 1) it raises the nominal rate more than one for one with inflation, so the real rate rises and demand falls. The slope depends on m̄ and b̄. The micro reasons do not work for the whole economy: when all prices rise there are no cheaper goods to switch to, and a general rise in prices also raises the incomes of the people who sell the goods. Firms supply whatever is demanded at their sticky prices, so output is demand-determined in the short run."
 },
 {
  "id": "L12-mc-14",
  "lec": 12,
  "type": "mc",
  "topic": "zlb-deflation",
  "q": "At the zero lower bound, the AD curve becomes Ỹ = ā − b̄f̄ + b̄r̄ + b̄π. What does this imply?",
  "options": [
   "AD disappears because monetary policy has no effect",
   "AD slopes up: lower inflation raises the real rate and lowers demand, which opens the door to a deflationary spiral",
   "AD slopes down more steeply, so lower inflation raises demand",
   "AD becomes vertical, so inflation has no effect on output"
  ],
  "answer": [
   1
  ],
  "explain": "With i stuck at zero, R = −π + f̄, so lower inflation means a higher real borrowing rate and lower demand: AD slopes up (it bends backward at the inflation rate at which the Fed's rule calls for a zero nominal rate, about −1.1% with the slide-72 values). If falling demand lowers inflation, which lowers demand further, the economy spirals down. It does not slope down more steeply, it is not vertical (output depends on π through R), and the curve still exists."
 },
 {
  "id": "L12-mc-15",
  "lec": 12,
  "type": "mc",
  "topic": "four-recessions",
  "q": "In one of the four recessions from the anatomy exercise, the output gap fell to about −4.7% while inflation rose to about 12%. The Fed raised its nominal rate to about 12%, only as much as inflation, and later cut it to about 6% while inflation was still 11%. The credit spread rose only modestly. What caused this recession, and what happened to the real fed funds rate?",
  "options": [
   "The Fed fighting inflation in 1981–82; the real rate rose to about +8%",
   "The 2020 pandemic; the real rate fell to −8%",
   "A housing bust and financial crisis in 2007–09; the real rate fell, then rose as prices fell at the ZLB",
   "An oil price (supply) shock in 1973–75; the real rate fell, to below zero"
  ],
  "answer": [
   3
  ],
  "explain": "Output falling while inflation rises is a supply (cost-push) shock: recession A, 1973–75, when oil prices quadrupled. Because the nominal rate rose only as much as inflation and was then cut, the real rate fell from +3.7% to about zero and then to −4.8%. In 1981–82 inflation fell sharply and the real rate was very high. In 2007–09 inflation fell and the credit spread jumped to 5.6 points. In 2020 inflation stayed flat at first and output fell for one quarter."
 },
 {
  "id": "L12-ma-02",
  "lec": 12,
  "type": "ma",
  "topic": "gr-policy-response",
  "q": "In 2008–09, with the federal funds rate at the zero lower bound, which of the following policies could shift the AD curve to the right or keep the AS curve from shifting down, according to the IS-MP/AS-AD model? Select all that apply.",
  "options": [
   "Credit easing: the Fed lends to financial institutions and buys commercial paper, lowering the risk premium f̄",
   "Forward guidance and large-scale asset purchases that lower longer-term rates and raise expected inflation",
   "The ARRA fiscal stimulus: tax cuts, transfers and higher government purchases, raising ā",
   "Cutting the federal funds rate to −5%, as the Taylor rule prescribed"
  ],
  "answer": [
   0,
   1,
   2
  ],
  "explain": "Lowering f̄ (credit easing, TARP capital injections) and raising ā (ARRA) both shift AD right even with the Fed's rate at zero. Forward guidance and QE lower longer-term rates, which were still above zero, and raise expectations of future inflation and output. That stimulates demand and keeps AS from shifting down as much (forward-looking Phillips curve). A deeply negative policy rate is not feasible: it would tax banks in a crisis and push savers into cash, which is why the zero lower bound binds."
 },
 {
  "id": "L12-ma-03",
  "lec": 12,
  "type": "ma",
  "topic": "cost-push-dynamics",
  "q": "After a one-time cost-push shock (ō = 1 in year 1 only), which statements are correct according to the IS-MP/AS-AD model with adaptive expectations? Select all that apply.",
  "fig": {
   "kind": "asad",
   "moves": [
    "AS+"
   ]
  },
  "options": [
   "The AS curve shifts up and the economy moves along the AD curve to higher inflation and a negative output gap",
   "Inflation stays above target for several years because expected inflation follows last year's inflation, so AS shifts back only gradually",
   "The AD curve shifts left because the cost-push shock reduces household wealth",
   "The Fed raises its real interest rate in response to higher inflation"
  ],
  "answer": [
   0,
   1,
   3
  ],
  "explain": "The cost-push shock raises inflation at any output gap (AS shifts up). The Fed raises its real rate, so demand falls and the economy moves along AD from A to B. In year 2 the shock is gone, but with π^e = π_{t−1} expected inflation is higher, so AS stays up and comes back only as the slump pulls inflation down (2.80% in year 2 and 2.71% in year 3 with the slide-72 values). AD does not shift: the higher interest rate is a movement along AD, not a shift of it."
 },
 {
  "id": "L12-ma-04",
  "lec": 12,
  "type": "ma",
  "topic": "gr-policy-response",
  "q": "The AS-AD diagram below shows a shift that policymakers tried to achieve in 2008–09 while the federal funds rate was at the zero lower bound. Which of the following could produce it? Select all that apply.",
  "fig": {
   "kind": "asad",
   "moves": [
    "AD+"
   ]
  },
  "options": [
   "A further fall in household wealth",
   "Credit easing and TARP capital injections that lowered the risk premium",
   "A rise in oil prices",
   "The American Recovery and Reinvestment Act (tax cuts, transfers, government purchases)"
  ],
  "answer": [
   1,
   3
  ],
  "explain": "AD shifts right when ā rises or f̄ falls, because AD is Ỹ = ā − b̄f̄ − b̄m̄(π − π̄). ARRA raised ā through tax cuts, transfers and higher government purchases, and fiscal policy works even when the Fed's rate is at zero. Credit easing and TARP lowered the risk premium f̄. A rise in oil prices is a cost-push shock that shifts AS up. A fall in wealth lowers ā and shifts AD left."
 },
 {
  "id": "L12-es-01",
  "lec": 12,
  "type": "es",
  "topic": "cost-push-trade-off",
  "q": "Suppose new tariffs raise the cost of imported inputs for one year (a cost-push shock). Explain, using the IS-MP/AS-AD model, what happens to inflation, the output gap and the real interest rate in the short run and over the following years. How would the outcome differ if the Fed responds more aggressively to inflation (a higher m̄)?",
  "explain": "AS shifts up; the Fed raises the real rate, so output falls and inflation rises (stagflation). With adaptive expectations inflation stays elevated and comes down only slowly as the negative gap pulls it down. A more aggressive Fed (flatter AD) means a deeper recession but a smaller, shorter rise in inflation: the Fed cannot stabilize both.",
  "model": "A tariff on inputs is a cost-push shock ō > 0: firms pass higher costs on to customers, so the AS (Phillips) curve shifts up and inflation is higher at any output gap. Following its rule, R^ff − r̄ = m̄(π − π̄), the Fed raises its real rate, which lowers consumption and investment. The economy moves along the AD curve to a point with higher inflation and a negative output gap. With the simulator values (m̄ = 0.3), ō = 1 gives a gap of −0.27% and inflation of 2.89% in year 1. When the shock ends, inflation does not return at once: firms expect last year's inflation, so AS stays above its original position and shifts back only as the negative gap gradually pulls inflation down (2.80% in year 2, still 2.57% in year 5). The real rate stays above r̄ during this period. A more aggressive Fed (m̄ = 1) makes AD flatter: it raises the real rate more, causing a deeper recession (−0.71%) but a smaller rise in inflation (2.71%) and a faster return to target (2.19% by year 5). This is the trade-off after a supply shock.",
  "points": [
   "Cost-push shock shifts AS up: inflation rises at any output gap",
   "The Fed raises the real rate (movement along AD): output gap falls, so higher inflation comes with a recession",
   "Adaptive expectations: inflation stays above target and declines only gradually",
   "Higher m̄: flatter AD, deeper recession, smaller and shorter rise in inflation",
   "Trade-off: the Fed cannot stabilize output and inflation at the same time after a supply shock"
  ]
 },
 {
  "id": "L12-es-02",
  "lec": 12,
  "type": "es",
  "topic": "is-mp-risk-premium",
  "q": "The Fed began cutting its target for the federal funds rate in September 2007 and reached 0–¼% by December 2008. Yet the rates at which firms and households could borrow rose. Explain this using the risk premium in the IS-MP model, and explain what this implied for the output gap and for the Fed's ability to respond.",
  "explain": "Borrowing rates are R = R^ff + f̄. The risk premium jumped (Baa–Treasury spread to 6 points), so R rose even as R^ff fell, shifting the economy to a deep negative output gap. The Fed wanted to cut further to offset the premium but hit the zero lower bound.",
  "model": "Households and firms do not borrow at the fed funds rate; they borrow at R = R^ff + f̄, where the risk premium compensates lenders for default, term and liquidity risk. In normal times f̄ is small and stable, so the Fed controls R through R^ff. In 2008 the financial crisis caused f̄ to jump: the Baa–10-year Treasury spread rose from about 2 points to 6.0 points in December 2008. So even as the Fed cut R^ff, the borrowing rate rose. In the IS-MP diagram the effective MP line shifts up (Jones Figure 14.2(b)), and the economy moves up the already left-shifted IS curve (lower wealth) to a much deeper recession, point D. In AS-AD terms, a higher f̄ shifts AD left, lowering both the output gap and inflation. The natural response would be to cut R^ff even further so that R falls despite the higher premium, but the Fed hit the zero lower bound: it could not push the nominal rate meaningfully below zero without taxing banks in a crisis and pushing savers into cash. So its usual tool stopped working.",
  "points": [
   "Borrowing rate R = R^ff + f̄; the risk premium jumped (spread to about 6 points)",
   "R rose although the Fed cut R^ff: MP line shifts up, economy moves along IS",
   "Higher f̄ shifts AD left: output gap and inflation fall",
   "The Fed would need to cut further but hit the zero lower bound"
  ]
 },
 {
  "id": "L12-es-03",
  "lec": 12,
  "type": "es",
  "topic": "zlb-deflation",
  "q": "Explain what a deflationary spiral is and why the zero lower bound makes it possible. Use the Fisher equation and the IS curve in your answer.",
  "explain": "Normally falling inflation leads the Fed to cut rates more than one for one, lowering real rates. At the ZLB, R = −π + f̄, so falling inflation raises real rates, lowering demand and inflation further. AD slopes up and the economy can spiral down.",
  "model": "Normally, when inflation falls the Fed lowers its nominal rate by more than one for one (θ > 1), so the real rate falls and demand recovers. That is why AD slopes down. At the zero lower bound the nominal rate cannot fall further, so by the Fisher equation the real borrowing rate becomes R = i − π + f̄ = −π + f̄. Now a fall in inflation raises the real rate. Putting this in the IS curve gives Ỹ = ā − b̄f̄ + b̄r̄ + b̄π: the AD curve slopes up. A deflationary spiral follows: a drop in demand lowers inflation (Phillips curve), which raises the real rate, which lowers demand further, which lowers inflation further, and so on. With adaptive expectations the AS curve keeps shifting down. In the simulator's Great Recession preset (ā = −3 for six years, f̄ = 2 for three), the ZLB binds in year 2 and by year 4 the gap is −9.6% and inflation −8.6%. Without the bound the Fed would have cut to −4.2% and the economy would have recovered.",
  "points": [
   "Normal times: Taylor principle, real rate falls when inflation falls, AD slopes down",
   "At the ZLB: R = −π + f̄, so lower inflation means a higher real rate",
   "AD at the ZLB slopes up: Ỹ = ā − b̄f̄ + b̄r̄ + b̄π",
   "Spiral: lower demand, lower inflation, higher real rate, lower demand, ...",
   "Simulator illustration: Great Recession preset spirals once the ZLB binds"
  ]
 },
 {
  "id": "L12-es-04",
  "lec": 12,
  "type": "es",
  "topic": "gr-policy-response",
  "q": "Despite the zero lower bound, the U.S. did not experience a deflationary spiral after 2008: core CPI inflation never turned negative (its low was 0.6% in October 2010). Explain, using the IS-MP/AS-AD model, how credit easing, unconventional monetary policy and fiscal policy (TARP and ARRA) helped prevent a spiral.",
  "explain": "Credit easing and TARP lowered the risk premium; ARRA raised ā; QE and forward guidance lowered longer-term rates and raised expected future output and inflation. AD shifted right and AS did not shift down as much, so the economy stayed on the downward-sloping part of AD.",
  "model": "With the fed funds rate at zero, policy worked through other channels. First, credit easing: acting as lender of last resort, the Fed lent to banks and bought commercial paper, raising the price of risky assets and lowering their yields, which reduced the risk premium f̄. TARP's capital injections into banks did the same. A lower f̄ shifts AD right. Second, ARRA ($787 billion when passed, $831 billion by CBO's final estimate) cut taxes, raised transfers and increased government purchases, raising ā and shifting AD right even at the ZLB. Third, quantitative easing and forward guidance lowered longer-term rates, which were still above zero, and raised expectations of future stimulus. In the forward-looking Phillips curve, π_t = π̄ + v̄Ỹ_t + v̄ΣE_tỸ_{t+k}, expected future output gaps and trust that inflation returns to target keep inflation from falling much today, so AS does not shift down as much. Together AD shifted right and AS stayed up, so the economy remained on the downward-sloping part of AD (C′ rather than a spiral). In the simulator, the gap stays near −1.6% and inflation near 0.6% instead of spiraling.",
  "points": [
   "Credit easing and TARP lower the risk premium f̄: AD shifts right",
   "ARRA fiscal stimulus raises ā: AD shifts right even at the ZLB",
   "QE and forward guidance lower long rates and raise expected future output and inflation",
   "Forward-looking Phillips curve: anchored expectations keep AS from shifting down",
   "Result: economy stays on the downward-sloping AD, no deflationary spiral (core inflation stayed positive)"
  ]
 },
 {
  "id": "L12-es-05",
  "lec": 12,
  "type": "es",
  "topic": "ad-slope",
  "q": "Derive the AD curve from the IS curve, the risk premium and the MP curve, and explain in words why it slopes down. What determines how steep it is, and what shifts it?",
  "explain": "Substituting R = R^ff + f̄ and R^ff − r̄ = m̄(π − π̄) into the IS curve gives Ỹ = ā − b̄f̄ − b̄m̄(π − π̄). It slopes down because the Fed raises the real rate when inflation rises. The slope depends on b̄ and m̄; ā and f̄ shift it.",
  "model": "Start from the IS curve Ỹ = ā − b̄(R − r̄). Substitute the risk premium R = R^ff + f̄ to get Ỹ = ā − b̄f̄ − b̄(R^ff − r̄). Then use the MP curve R^ff − r̄ = m̄(π − π̄), with m̄ = θ − 1 > 0, to get the AD curve Ỹ = ā − b̄f̄ − b̄m̄(π − π̄). It slopes down because of the Fed's reaction: when inflation rises above target, the Fed raises its nominal rate more than one for one, so the real rate rises and consumption and investment fall. The usual micro reasons (switching to cheaper goods, being poorer) do not apply to the economy as a whole. The slope depends on b̄m̄: a more aggressive Fed (higher m̄) or more interest-sensitive demand (higher b̄) makes AD flatter. Demand shocks ā (wealth, government spending) and the risk premium f̄ shift AD; a higher f̄ shifts it left just like a fall in ā. A change in inflation is a movement along AD, and cost-push shocks shift AS, not AD.",
  "points": [
   "Substitution: Ỹ = ā − b̄f̄ − b̄m̄(π − π̄)",
   "Slopes down because the Fed raises the real rate when inflation rises (θ > 1), lowering demand",
   "Not due to micro substitution or income effects",
   "Slope set by b̄ and m̄ (more aggressive Fed means flatter AD)",
   "Shifted by ā and f̄; a cost-push ō shifts AS, not AD"
  ]
 },
 {
  "id": "L12-es-06",
  "lec": 12,
  "type": "es",
  "topic": "taylor-principle",
  "q": "Starting from the rule i = ī + θ(π − π̄) and the Fisher equation, show how the MP curve R^ff − r̄ = m̄(π − π̄) is derived. Explain why the Taylor principle (θ > 1) matters and why the Fed can move the real rate by setting a nominal rate.",
  "explain": "ī = r̄ + π̄; subtracting π gives R^ff = r̄ + (θ − 1)(π − π̄), so m̄ = θ − 1. With θ > 1 the real rate rises when inflation rises, which cools demand. Because prices are sticky, inflation does not jump when the Fed moves i, so a change in i moves the real rate.",
  "model": "By the Fisher equation, R^ff = i − π, and in the long run i equals ī = r̄ + π̄. Subtracting π from both sides of the rule gives R^ff = r̄ + π̄ − π + θ(π − π̄) = r̄ − (π − π̄) + θ(π − π̄) = r̄ + (θ − 1)(π − π̄). Defining m̄ = θ − 1 gives the MP curve R^ff − r̄ = m̄(π − π̄). The Taylor principle θ > 1 means the Fed moves its nominal rate more than one for one with inflation, so m̄ > 0 and the real rate rises when inflation rises. That is what cools demand and brings inflation back, and it gives AD its downward slope. If θ were below 1, a rise in inflation would lower the real rate and stimulate demand further, as in the 1970s. The Fed can steer the real rate because prices are sticky (the median price stays unchanged for about 11 months), so inflation does not jump one for one when the Fed changes its nominal rate; for given inflation, choosing i effectively chooses R^ff.",
  "points": [
   "ī = r̄ + π̄ (long-run Fisher relation)",
   "Subtract π: R^ff − r̄ = (θ − 1)(π − π̄), so m̄ = θ − 1",
   "θ > 1: real rate rises when inflation rises, cooling demand (AD slopes down)",
   "θ < 1 would let real rates fall as inflation rises (destabilizing)",
   "Sticky prices: inflation does not jump with i, so the nominal rate moves the real rate"
  ]
 },
 {
  "id": "L12-es-07",
  "lec": 12,
  "type": "es",
  "topic": "phillips-curve",
  "q": "You are the CEO of a large manufacturing company. Explain how you set your prices when (i) inflation is expected to stay at 2% and demand equals your profit-maximizing output, (ii) demand is expected to be stronger because the economy is booming, and (iii) a tight labor market forces you to raise wages. Relate your answers to the Phillips curve, and explain why, with sticky prices, output can deviate from potential.",
  "explain": "(i) Raise prices 2% (expected inflation); (ii) more than 2% (positive output gap, v̄Ỹ); (iii) more than 2% (cost push ō). This gives π_t = π^e_t + v̄Ỹ_t + ō. With sticky prices, firms supply whatever is demanded as long as price exceeds marginal cost, so output can be above or below potential in the short run.",
  "model": "(i) With inflation expected at 2% and demand at the profit-maximizing level, I raise my prices by 2%, keeping up with competitors so demand stays where I want it. (ii) If the economy is booming, I raise prices by more than 2%: I widen my margin without having to produce more than my profit-maximizing amount. (iii) If I must raise wages to recruit and keep workers, I raise prices by more than 2% to pass on the higher costs. These are the three pieces of the Phillips curve: π_t = π^e_t + v̄Ỹ_t + ō. The first term is expected inflation, the second is demand relative to capacity (v̄ ≈ 0.4 in U.S. data), and the third is cost-push shocks. With adaptive expectations π^e_t = π_{t−1}, so Δπ = v̄Ỹ + ō. Prices are sticky: firms do not adjust them fully and immediately (the median price is unchanged for about 11 months). As long as the price exceeds the cost of one more unit, it pays a firm to meet demand at its posted price, so output is determined by demand in the short run and can deviate from potential. The Phillips curve is therefore the short-run AS curve.",
  "points": [
   "(i) Raise by expected inflation (2%)",
   "(ii) Booming demand: raise by more (positive output gap term v̄Ỹ)",
   "(iii) Higher wage costs: raise by more (cost-push ō)",
   "Phillips curve π = π^e + v̄Ỹ + ō; with π^e = π_{t−1}, Δπ = v̄Ỹ + ō",
   "Sticky prices plus meeting demand (price above marginal cost) means output is demand-determined in the short run"
  ]
 },
 {
  "id": "L12-es-08",
  "lec": 12,
  "type": "es",
  "topic": "four-recessions",
  "q": "Output fell in the recessions of 1973–75, 1981–82 and 2007–09, but inflation rose in the first and fell in the other two, and the real fed funds rate behaved very differently. Using the IS-MP/AS-AD model, explain which type of shock caused each recession and how the Fed responded.",
  "explain": "1973–75 was a supply shock (oil): AS shifts up, inflation up and output down; the Fed let the real rate fall below zero. 1981–82 was a monetary demand shock: Volcker raised the real rate to +7–8%, so output and inflation both fell. 2007–09 was a wealth and credit demand shock: AD shifted left, so output and inflation both fell; the Fed cut to zero, and the real rate rose later as prices fell.",
  "model": "The model's test is simple: a demand shock moves output and inflation in the same direction, while a supply shock moves them in opposite directions. In 1973–75 oil prices quadrupled, a cost-push shock that shifted AS up: inflation rose to about 12% while the gap fell to about −4.7%. The Fed raised its nominal rate only as much as inflation and then cut it, so the real rate fell from +3.7% to −4.8%: it accommodated. In 1981–82 the Fed under Volcker deliberately raised the real rate to about +7–8% to bring inflation down. That is a monetary (demand) shock: AD shifts left and the economy moves down along AS, so the gap fell to −7.3% and inflation from 13% to 2.5%. In 2007–09 the housing bust (lost wealth, lower ā) and the jump in the risk premium (credit spread to 5.6 points) shifted AD left, so output and inflation fell together. The Fed cut its rate to zero; the real rate first fell to about −3%, then rose to +1.5–1.8% as prices fell with the nominal rate stuck at the ZLB.",
  "points": [
   "Test: demand shocks move output and inflation together; supply shocks move them oppositely",
   "1973–75: oil cost-push, AS up; inflation up, gap down; real rate fell below zero (accommodation)",
   "1981–82: Fed tightening (real rate about +8%), AD left; gap and inflation fall",
   "2007–09: wealth loss and risk premium, AD left; gap and inflation fall; Fed to zero, real rate rose at the ZLB"
  ]
 },
 {
  "id": "L12-es-09",
  "lec": 12,
  "type": "es",
  "topic": "forward-looking-phillips",
  "q": "Suppose firms set prices looking ahead, so that π_t = E_tπ_{t+1} + v̄Ỹ_t + ō_t. Explain what this implies for how today's inflation depends on future output gaps, why the terminal condition (inflation expected to return to the Fed's target) matters, and how forward guidance can therefore fight a deflationary spiral.",
  "explain": "Iterating forward gives π_t = π̄ + v̄Ỹ_t + v̄ΣE_tỸ_{t+k} + ō_t: today's inflation depends on all expected future output gaps and on trust that inflation returns to target. A credible promise of future stimulus raises expected future gaps, so inflation does not fall much today even with a deeply negative gap, and AS does not shift down.",
  "model": "Because firms keep prices fixed for a while, they should set them based on expected future inflation. Substituting the same equation for next year, and using the law of iterated expectations, repeatedly gives π_t = E_tπ_{t+K+1} + v̄ΣE_tỸ_{t+k} + ΣE_tō_{t+k}. If inflation is expected to return to the Fed's target in the long run (the terminal condition) and no future cost shocks are expected, then π_t = π̄ + v̄Ỹ_t + v̄Σ_{k≥1}E_tỸ_{t+k} + ō_t. Today's inflation thus depends on today's output gap and on all future output gaps firms expect. The terminal condition captures credibility: firms trust the Fed to bring inflation back to target, which anchors inflation near π̄. Forward guidance, a credible promise to keep rates low far into the future, raises expected future output gaps. Then inflation and inflation expectations do not fall much today even if today's gap is deeply negative, so the AS curve does not shift down as much. That breaks the link in the deflationary spiral where falling inflation raises real rates at the ZLB.",
  "points": [
   "Iterate forward: π_t = π̄ + v̄Ỹ_t + v̄ΣE_tỸ_{t+k} + ō_t",
   "Today's inflation depends on all expected future output gaps",
   "Terminal condition = trust that inflation returns to target (credibility anchors π near π̄)",
   "Forward guidance raises expected future gaps, so inflation falls less today and AS does not shift down",
   "This prevents falling inflation from raising real rates at the ZLB (no spiral)"
  ]
 },
 {
  "id": "L13-mc-01",
  "lec": 13,
  "type": "mc",
  "topic": "irf-identify-shock",
  "q": "Consider the following responses of the output gap, inflation and the real interest rate to a shock in our IS-MP/AS-AD model. Inflation starts at 8%. What type of shock is this?",
  "fig": {
   "kind": "multi",
   "charts": [
    {
     "kind": "line",
     "title": "Output gap (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Output gap",
       "y": [
        0,
        -4.29,
        -3.06,
        -2.19,
        -1.56,
        -1.12,
        -0.8
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "Inflation (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Inflation",
       "y": [
        8,
        6.29,
        5.06,
        4.19,
        3.56,
        3.12,
        2.8
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "Real interest rate (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Real rate",
       "y": [
        2,
        6.29,
        5.06,
        4.19,
        3.56,
        3.12,
        2.8
       ]
      }
     ]
    }
   ]
  },
  "options": [
   "A monetary policy shock (e.g., a change in the inflation target)",
   "A financial frictions shock",
   "A government spending shock",
   "A cost-push shock"
  ],
  "answer": [
   0
  ],
  "explain": "The Fed raises the real rate sharply (to 6.29%), output falls deeply (−4.29% in year 1), and inflation falls only gradually from 8% toward 2%. This is the simulator's Volcker disinflation: the Fed cuts its inflation target to 2% and responds strongly to inflation (m̄ = 1). AD shifts left, and AS shifts down only as expectations adjust. A government spending shock would raise output. A cost-push shock would raise inflation. A financial frictions (risk premium) shock would lower output and inflation, but the Fed would cut its real rate rather than raise it."
 },
 {
  "id": "L13-mc-02",
  "lec": 13,
  "type": "mc",
  "topic": "irf-identify-shock",
  "q": "Consider the following responses of the output gap, inflation and the real interest rate to a shock in our IS-MP/AS-AD model (starting from inflation at the 2% target). Which shock is the most likely cause?",
  "fig": {
   "kind": "multi",
   "charts": [
    {
     "kind": "line",
     "title": "Output gap (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Output gap",
       "y": [
        0,
        1.07,
        0.96,
        0.85,
        0.76,
        0.68,
        0.61
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "Inflation (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Inflation",
       "y": [
        2,
        2.43,
        2.81,
        3.15,
        3.46,
        3.73,
        3.97
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "Real interest rate (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Real rate",
       "y": [
        2,
        0.93,
        1.04,
        1.15,
        1.24,
        1.32,
        1.39
       ]
      }
     ]
    }
   ]
  },
  "options": [
   "A cost-push shock, such as the 1973–74 oil shock",
   "A cut in the Fed's inflation target, as under Volcker",
   "A rise in the Fed's (implicit) inflation target, as in the 1970s",
   "An increase in government spending"
  ],
  "answer": [
   2
  ],
  "explain": "Output rises above potential and inflation climbs steadily, while the real rate falls below the natural rate (to 0.93% in year 1). The Fed lets the real rate fall because inflation is below its new, higher target. That is a rise in the inflation target (here by 4 points), one way to read the accommodating 1970s Fed. A government spending shock also raises output and inflation, but the Fed would raise the real rate in response. A cost-push shock would lower output. A cut in the target would lower output and inflation and raise the real rate."
 },
 {
  "id": "L13-mc-03",
  "lec": 13,
  "type": "mc",
  "topic": "volcker-credibility",
  "q": "The graphs show the simulator's Volcker disinflation (inflation starts at 8%; the Fed cuts its target to 2% and sets m̄ = 1) under three assumptions about how firms form expectations, π^e = (1 − z)π_{t−1} + z·π̄′. Which statement is correct?",
  "fig": {
   "kind": "multi",
   "charts": [
    {
     "kind": "line",
     "title": "Output gap (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "z = 0",
       "y": [
        0,
        -4.29,
        -3.06,
        -2.19,
        -1.56,
        -1.12,
        -0.8
       ]
      },
      {
       "name": "z = 0.5",
       "y": [
        0,
        -2.14,
        -0.77,
        -0.27,
        -0.1,
        -0.03,
        -0.01
       ]
      },
      {
       "name": "z = 1",
       "y": [
        0,
        0,
        0,
        0,
        0,
        0,
        0
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "Inflation (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "z = 0",
       "y": [
        8,
        6.29,
        5.06,
        4.19,
        3.56,
        3.12,
        2.8
       ]
      },
      {
       "name": "z = 0.5",
       "y": [
        8,
        4.14,
        2.77,
        2.27,
        2.1,
        2.03,
        2.01
       ]
      },
      {
       "name": "z = 1",
       "y": [
        8,
        2,
        2,
        2,
        2,
        2,
        2
       ]
      }
     ]
    }
   ]
  },
  "options": [
   "Credibility affects only the speed at which inflation falls, not the size of the recession",
   "With z = 1 inflation stays at 8% because firms ignore the announcement",
   "The more firms trust the new target (higher z), the smaller the recession and the faster inflation falls; with full credibility (z = 1) inflation falls to 2% at once with no recession",
   "Higher credibility deepens the recession because the Fed must convince more firms"
  ],
  "answer": [
   2
  ],
  "explain": "With adaptive expectations (z = 0), the year-1 gap is −4.29% and inflation falls below 3% only in year 6. With z = 0.5 the gap is −2.14% and inflation falls to 4.14% in year 1 and below 3% in year 2. With z = 1, expected inflation drops to 2% immediately, AS shifts down together with AD, and there is no recession. Credibility makes disinflation cheaper, not more costly, and it affects both the depth of the recession and the speed of disinflation. With z = 1 firms fully believe the new target, so inflation falls at once rather than staying at 8%."
 },
 {
  "id": "L13-mc-04",
  "lec": 13,
  "type": "mc",
  "topic": "volcker-credibility",
  "q": "During his confirmation hearing in 1979, Paul Volcker pledged to make fighting inflation the Fed's top priority. Suppose that from the very beginning everyone had believed this pledge was fully credible. According to the IS-MP/AS-AD model, then",
  "options": [
   "expected inflation would have dropped right away, the AS curve would have shifted down immediately, and inflation could have fallen without a deep recession",
   "the oil price shock of 1979 would have had no effect on the U.S. economy",
   "inflation would have fallen even though the Fed kept real interest rates negative",
   "the Fed would have had to raise interest rates even more to convince firms"
  ],
  "answer": [
   0
  ],
  "explain": "With full credibility, expected inflation falls to the new target as soon as the policy is announced, so AS shifts down together with AD and inflation falls with little or no output loss (Figure 19, the simulator's z = 1). The actual disinflation was so costly because the Fed first had to rebuild the credibility it had lost in the 1970s. Credibility does not make cost-push shocks disappear. It does not let the Fed fight inflation with negative real rates. And it means the Fed would have had to raise rates by less, not more."
 },
 {
  "id": "L13-mc-05",
  "lec": 13,
  "type": "mc",
  "topic": "disinflation-calc",
  "q": "Inflation is 10% and firms expect last year's inflation (adaptive expectations). The Fed permanently cuts its target to π̄′ = 2% and responds strongly to inflation (m̄ = 1); b̄ = 1, v̄ = 0.4. Using Ỹ_1 = −b̄m̄(π^e_1 − π̄′)/(1 + b̄m̄v̄), what are the output gap and inflation in year 1?",
  "options": [
   "Gap −8.00%, inflation 6.80%",
   "Gap −4.29%, inflation 6.29%",
   "Gap 0%, inflation 2%",
   "Gap −5.71%, inflation 7.71%"
  ],
  "answer": [
   3
  ],
  "explain": "Ỹ_1 = −1 × 1 × (10 − 2)/(1 + 0.4) = −8/1.4 = −5.71%. Then π_1 = π^e + v̄Ỹ_1 = 10 + 0.4 × (−5.71) = 10 − 2.29 = 7.71%. −8.00% ignores the 1 + b̄m̄v̄ feedback (as inflation falls, the Fed raises rates by less). −4.29% and 6.29% are the notes' results for a starting inflation of 8%. Gap 0 and inflation 2% would require full credibility (z = 1), not adaptive expectations."
 },
 {
  "id": "L13-mc-06",
  "lec": 13,
  "type": "mc",
  "topic": "disinflation-calc",
  "q": "Inflation is 8% and the Fed cuts its target to π̄′ = 2% with m̄ = 1 (b̄ = 1, v̄ = 0.4). Expectations are half anchored to the new target: π^e_1 = (1 − z)π_0 + z·π̄′ with z = 0.5. What are expected inflation and the output gap in year 1?",
  "options": [
   "Expected inflation 2%; gap 0%",
   "Expected inflation 5%; gap −2.14%",
   "Expected inflation 5%; gap −3.00%",
   "Expected inflation 8%; gap −4.29%"
  ],
  "answer": [
   1
  ],
  "explain": "π^e_1 = 0.5 × 8 + 0.5 × 2 = 5%. Then Ỹ_1 = −1 × 1 × (5 − 2)/(1 + 0.4) = −3/1.4 = −2.14%, half the recession under adaptive expectations, and inflation is 5 + 0.4 × (−2.14) = 4.14%. 8% and −4.29% is the z = 0 case. −3.00% forgets to divide by 1 + b̄m̄v̄. 2% and 0 is full credibility (z = 1)."
 },
 {
  "id": "L13-mc-07",
  "lec": 13,
  "type": "mc",
  "topic": "time-inconsistency",
  "q": "A central bank minimizes L = (π − π̄)² + λ(Ỹ − Ỹ*)² subject to the Phillips curve π = π^e + v̄Ỹ, with λ = 0.8, v̄ = 0.4, a desired output gap Ỹ* = 1 and a 2% target. Under discretion and rational expectations, what are inflation and the output gap?",
  "options": [
   "Inflation 2%; output gap 1%",
   "Inflation 4%; output gap 0",
   "Inflation 2.32%; output gap 0",
   "Inflation 4%; output gap 1%"
  ],
  "answer": [
   1
  ],
  "explain": "Under discretion, π = π̄ + (λ/v̄)Ỹ* = 2 + (0.8/0.4) × 1 = 4%. Because firms anticipate the temptation to create surprise inflation, π^e = π and the Phillips curve gives Ỹ = 0. This is the inflation bias: higher inflation with no gain in output. Inflation 2% with a gap of 1% is what the central bank would like but cannot get. A gap of 1% with inflation 4% assumes the surprise works, which rational expectations rule out. 2.32% multiplies λ by v̄ instead of dividing."
 },
 {
  "id": "L13-mc-08",
  "lec": 13,
  "type": "mc",
  "topic": "taylor-rule",
  "q": "Taylor's 1993 rule is i = 2 + π + 0.5(π − 2) + 0.5(y − y*). Suppose inflation is 3.5% and the output gap is +1%. What federal funds rate does the rule prescribe, and what is the implied real rate?",
  "options": [
   "4.25%; real rate 0.75%",
   "6.25%; real rate 2.75%",
   "5.50%; real rate 2.00%",
   "6.75%; real rate 3.25%"
  ],
  "answer": [
   3
  ],
  "explain": "i = 2 + 3.5 + 0.5 × (3.5 − 2) + 0.5 × 1 = 2 + 3.5 + 0.75 + 0.5 = 6.75%. Subtracting inflation gives a real rate of 3.25%, above the 2% natural rate, so policy restrains demand to bring inflation and output back. 5.50% leaves out both the inflation-gap and the output-gap terms. 6.25% leaves out the output-gap term. 4.25% leaves out the inflation term π."
 },
 {
  "id": "L13-mc-09",
  "lec": 13,
  "type": "mc",
  "topic": "real-rate-1970s",
  "q": "In the 1970s the Fed raised nominal interest rates, but by less than inflation rose. In June 1981, by contrast, the federal funds rate averaged 19.1% while inflation over the previous twelve months was 9.6%. Which statement is correct?",
  "options": [
   "In the 1970s real rates fell and were often negative, stimulating demand; in June 1981 the real rate was about +9.5%, far above anything seen in the 1970s, restraining demand",
   "In the 1970s real rates rose because nominal rates rose; in 1981 the real rate was 19.1%",
   "Real rates were negative both in the 1970s and in 1981 because inflation was high",
   "The real rate in 1981 was about 28.7%, the sum of the nominal rate and inflation"
  ],
  "answer": [
   0
  ],
  "explain": "The real rate is the nominal rate minus (expected) inflation. When nominal rates rise by less than inflation, real rates fall: they were negative for much of 1974–80, so the Fed was stimulating demand when it should have been holding it back. In June 1981, 19.1 − 9.6 ≈ 9.5%, a very high real rate that caused the deep 1981–82 recession. A rising nominal rate does not imply a rising real rate. 19.1% is the nominal rate, and adding inflation instead of subtracting it is wrong."
 },
 {
  "id": "L13-mc-10",
  "lec": 13,
  "type": "mc",
  "topic": "costs-of-inflation",
  "q": "Savings pay a real return of 3% before taxes, and interest income is taxed at 33% (one third). If inflation is 6%, the nominal interest rate is 9%. What is the real after-tax return?",
  "options": [
   "About 3%",
   "About 2%",
   "About 0%",
   "About −1%"
  ],
  "answer": [
   2
  ],
  "explain": "After tax the saver keeps two-thirds of 9%, that is 6%; subtracting 6% inflation leaves a real after-tax return of about 0%. Taxes apply to nominal income, so higher inflation raises the effective tax on the real return. 2% applies the tax to the real return only (two-thirds of 3%). 3% ignores taxes. −1% is the notes' result with 9% inflation (nominal 12%)."
 },
 {
  "id": "L13-ma-01",
  "lec": 13,
  "type": "ma",
  "topic": "costs-of-inflation",
  "q": "Which of the following gain from a surprise rise in inflation? Select all that apply.",
  "options": [
   "A firm that has issued long-term bonds at a fixed nominal interest rate",
   "A retiree with a pension fixed in dollars",
   "A bank that has made fixed-rate loans funded by deposits whose rates follow the market",
   "A household with a 30-year fixed-rate mortgage"
  ],
  "answer": [
   0,
   3
  ],
  "explain": "Surprise inflation moves wealth from lenders to borrowers: borrowers repay fixed dollar amounts with dollars that are worth less. The mortgage holder and the bond-issuing firm are borrowers at fixed nominal rates, so they gain. The retiree loses because the fixed pension buys less (a 1970 pension was worth only about 40% as much by 1983). The bank loses twice: its fixed-rate loans lose real value, and its funding costs rise with market rates."
 },
 {
  "id": "L13-mc-11",
  "lec": 13,
  "type": "mc",
  "topic": "misread-potential",
  "q": "In the early 1970s, productivity growth and with it potential output growth slowed, but policymakers assumed potential was still growing at the pace of the 1950s and 1960s. The IS-MP diagram below shows what happened. Which explanation is correct?",
  "fig": {
   "kind": "ismp",
   "moves": [
    "MP-"
   ]
  },
  "options": [
   "The IS curve shifted left because of the productivity slowdown, and the Fed correctly offset it",
   "The Fed raised the real rate to fight inflation, pushing output below potential",
   "Believing the slowdown was a negative demand shock, the Fed lowered the real rate; in truth the IS curve never shifted, so output rose above true potential and inflation rose",
   "The risk premium fell, lowering borrowing rates and raising inflation"
  ],
  "answer": [
   2
  ],
  "explain": "Overestimating potential (Y^est > Y^true) makes the measured gap too negative, so a Fed that responds to the output gap sets its rate too low. The MP curve shifts down, but because the IS curve never shifted, output rises above true potential and the Phillips curve pushes inflation up (Jones Figure 12.21). The other options do not fit: no left shift of IS occurred, the Fed lowered rather than raised the rate, and the 1970s story is not about the risk premium."
 },
 {
  "id": "L13-mc-12",
  "lec": 13,
  "type": "mc",
  "topic": "misread-potential",
  "q": "The simulator stands in for the Fed's 1970s mistake of reading a slowdown in potential as a recession with a positive demand shock (ā = 1 for five years). Based on the responses below, which statement is correct?",
  "fig": {
   "kind": "multi",
   "charts": [
    {
     "kind": "line",
     "title": "Output gap (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Output gap",
       "y": [
        0,
        0.89,
        0.8,
        0.71,
        0.64,
        0.57,
        -0.39
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "Inflation (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Inflation",
       "y": [
        2,
        2.36,
        2.68,
        2.96,
        3.21,
        3.44,
        3.29
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "Real interest rate (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Years after shock",
     "series": [
      {
       "name": "Real rate",
       "y": [
        2,
        2.11,
        2.2,
        2.29,
        2.36,
        2.43,
        2.39
       ]
      }
     ]
    }
   ]
  },
  "options": [
   "The mistake works like a rightward shift of AD: output rises above potential and inflation keeps rising while it lasts; when it ends, inflation is still high, the Fed's rate stays up and the economy slips into a mild recession",
   "Inflation returns to 2% as soon as the mistake is corrected in year 6",
   "The mistake works like a cost-push shock: output falls and inflation rises from year 1",
   "Because the output gap is positive, output must be growing faster than in the 1960s"
  ],
  "answer": [
   0
  ],
  "explain": "In year 1 the gap rises to 0.89% and inflation to 2.36%, and inflation climbs to 3.44% by year 5. In year 6, with inflation still high, the real rate stays above r̄ and the gap turns negative (−0.39%). Output rises in years 1–5, so this is not a cost-push pattern. Inflation does not return to 2% right away because expectations follow past inflation. A positive gap measured against a slowed trend does not mean fast growth."
 },
 {
  "id": "L13-mc-13",
  "lec": 13,
  "type": "mc",
  "topic": "volcker-disinflation-dynamics",
  "q": "The AS-AD diagram below shows the first phase of the Volcker disinflation. What does it show, and what happens next?",
  "fig": {
   "kind": "asad",
   "moves": [
    "AD-"
   ]
  },
  "options": [
   "An oil shock shifts AD down; next, AS shifts up",
   "AD shifts down because firms lowered their inflation expectations; next, the Fed raises rates further",
   "Higher real rates shift AD down; inflation then rises because output is below potential",
   "Higher real rates shift AD down; the economy moves along AS to a negative output gap and lower inflation. Next, as firms revise expected inflation down, AS shifts down and the Fed can gradually lower rates, moving along the new AD to the new steady state"
  ],
  "answer": [
   3
  ],
  "explain": "In the first phase (Jones Figure 13.10), the Fed's tighter policy (lower target, higher m̄) shifts AD down: output falls below potential and inflation declines along AS. In the second phase (Figure 13.11), lower expected inflation shifts AS down, letting the Fed lower rates and the economy move from B to the new steady state C. Oil shocks shift AS, not AD. Lower expectations shift AS, not AD. A negative gap lowers inflation, it does not raise it."
 },
 {
  "id": "L13-ma-02",
  "lec": 13,
  "type": "ma",
  "topic": "unanchored-expectations",
  "q": "The AS-AD diagram below shows a shift that, according to Lecture 13, occurred repeatedly during the 1970s. Which of the following could produce it? Select all that apply.",
  "fig": {
   "kind": "asad",
   "moves": [
    "AS+"
   ]
  },
  "options": [
   "The Fed underestimating potential output",
   "A higher implicit inflation target",
   "OPEC's oil price increases in 1973–74 and 1979",
   "Firms doubting the Fed's commitment to low inflation, so that expected inflation rises"
  ],
  "answer": [
   2,
   3
  ],
  "explain": "The AS curve shifts up when costs rise (cost-push shock ō, such as oil price increases) or when expected inflation rises (unanchored expectations). In both cases firms raise prices by more at any output gap. A higher inflation target shifts AD right, not AS. In the 1970s the Fed overestimated potential output, not underestimated it, and the resulting policy mistake shifted AD right."
 },
 {
  "id": "L13-ma-03",
  "lec": 13,
  "type": "ma",
  "topic": "great-inflation-causes",
  "q": "Which of the following contributed to the Great Inflation of the 1970s, according to Lecture 13? Select all that apply.",
  "options": [
   "A slowdown in productivity that the Fed misread as a recession, leading it to keep interest rates too low",
   "Oil price shocks in 1973–74 and 1979",
   "Revenue from the inflation tax used to finance the Vietnam War",
   "Political pressure and the belief in an exploitable Phillips-curve trade-off, so the Fed did not respond enough to rising inflation and real rates turned negative"
  ],
  "answer": [
   0,
   1,
   3
  ],
  "explain": "Three factors drove inflation up: oil shocks (AS up); a productivity slowdown misread as a negative output gap, so rates were set too low; and an accommodating Fed under political pressure (Nixon and Burns) that believed it could buy lower unemployment with a little more inflation. Together they unanchored inflation expectations. Revenue from the inflation tax was far too small to explain the Great Inflation (Jones 8.6)."
 },
 {
  "id": "L13-mc-14",
  "lec": 13,
  "type": "mc",
  "topic": "phillips-curve-history",
  "q": "In the 1960s, inflation and unemployment moved along a stable downward-sloping line, which Samuelson and Solow presented as a menu of choices. Why did this \"exploitable\" trade-off break down in the 1970s?",
  "options": [
   "The Fed raised real interest rates too aggressively in the 1970s",
   "The original Phillips curve hides the expectations term: once the Fed tolerates higher inflation, expected inflation rises and the curve shifts up, so the trade-off is only temporary (Friedman and Phelps)",
   "Unemployment stopped responding to output because of Okun's law",
   "The Phillips curve became vertical because prices became fully flexible"
  ],
  "answer": [
   1
  ],
  "explain": "π = μ − φu matches our Phillips curve only if expected inflation is constant at μ. Friedman and Phelps argued that if the Fed keeps unemployment low by tolerating higher inflation, expectations rise and the curve shifts up: the same unemployment comes with higher inflation. The 1970s confirmed this, with stagflation in 1973–74 and 1979–80. The Fed's real rates were too low, not too high, and Okun's law and flexible prices are not the explanation."
 },
 {
  "id": "L13-ma-04",
  "lec": 13,
  "type": "ma",
  "topic": "central-bank-commitment",
  "q": "Which of the following help a central bank commit credibly to low inflation, according to Lecture 13? Select all that apply.",
  "options": [
   "Wage and price controls, as President Nixon imposed in 1971",
   "Keeping fiscal policy responsible, without large unfunded deficits",
   "Laws that make the central bank independent of political pressure",
   "Announcing an explicit inflation target, with consequences if it is missed repeatedly"
  ],
  "answer": [
   1,
   2,
   3
  ],
  "explain": "The notes list making the case for low inflation, an explicit target, appointing central bankers who will not deviate systematically, central bank independence, and responsible fiscal policy. Nixon's price controls failed: when they were relaxed while policy stayed loose, inflation returned, and renewed controls led to shortages. Price controls cannot hold inflation down when monetary policy keeps pushing prices up."
 },
 {
  "id": "L13-mc-15",
  "lec": 13,
  "type": "mc",
  "topic": "rules-vs-discretion",
  "q": "Suppose oil prices jump temporarily, and the Fed, which has built strong credibility as an inflation fighter, decides to \"look through\" the shock rather than raise rates as aggressively as a simple rule would prescribe. According to Lecture 13, which statement best describes this choice?",
  "options": [
   "It is always a mistake, because any deviation from a rule immediately unanchors inflation expectations",
   "With well-anchored expectations, an occasional departure from the rule can avoid unnecessary damage to the economy without a big hit to credibility, as long as such departures are not systematic",
   "It guarantees that the shock has no effect on inflation",
   "It is the time inconsistency problem at work, so inflation will be permanently higher by λ/v̄ · Ỹ*"
  ],
  "answer": [
   1
  ],
  "explain": "Once a central bank has strong credibility, it may be better to look through an inflation shock such as an oil price jump, especially during a recovery. Non-systematic departures do not cost much credibility, but the Sirens' song of discretion is always there. Deviations do not automatically unanchor expectations. The inflation bias arises from systematic attempts to push output above potential, not from a one-off decision to look through. Looking through does not remove the direct effect of the shock on inflation."
 },
 {
  "id": "L13-mc-16",
  "lec": 13,
  "type": "mc",
  "topic": "taylor-rule",
  "q": "Nakamura, Riblier and Steinsson (2025) compare the federal funds rate with Taylor's rule computed using the data the Fed had at the time. What do they find for the 1970s and the early 1980s?",
  "options": [
   "From 1982 to 1987 the Fed set rates far below the rule",
   "Through the 1970s the Fed set rates far above the rule, causing the Great Inflation",
   "The rule fits closely in every period from 1965 to 2025",
   "Through the 1970s the rule tracks the fed funds rate closely: what went wrong were the inputs, above all estimates of potential output that were far too optimistic; from 1982 to 1987 the Fed kept its rate far above the rule"
  ],
  "answer": [
   3
  ],
  "explain": "With real-time data, 1970s policy was not far from the rule; the problem was the input, an overestimate of potential output that made measured gaps too negative (Orphanides 2002). From 1982 to 1987 the Fed kept its rate far above the rule while bringing inflation down. In the 2010s the rule called for higher rates than the Fed set, and in 2021–22 for far higher rates, so the fit is uneven outside Taylor's 1987–92 sample."
 },
 {
  "id": "L13-mc-17",
  "lec": 13,
  "type": "mc",
  "topic": "volcker-disinflation-dynamics",
  "q": "The AS-AD diagram below shows a shift that occurred in the second phase of the Volcker disinflation (1982–83). What produced it?",
  "fig": {
   "kind": "asad",
   "moves": [
    "AS-"
   ]
  },
  "options": [
   "Firms and households became convinced the Fed was serious, so expected inflation fell and firms raised prices by less at any output gap",
   "The Fed lowered interest rates, which moved the economy along the AD curve",
   "The Fed raised its inflation target",
   "A new round of oil price increases"
  ],
  "answer": [
   0
  ],
  "explain": "The AS (Phillips) curve shifts down when expected inflation falls: π = π^e + v̄Ỹ + ō. As people became convinced the Fed would keep inflation low, π^e fell, AS shifted down, and inflation dropped to about 3% in 1983. Lower Fed rates are a movement along AD, made possible by the AS shift, not the cause of it. A higher target would shift AD right. Oil price increases shift AS up, not down."
 },
 {
  "id": "L13-es-01",
  "lec": 13,
  "type": "es",
  "topic": "great-inflation-causes",
  "q": "Explain, through the lens of the IS-MP/AS-AD model, the three main causes of the Great Inflation of the 1970s, and how unanchored inflation expectations made matters worse.",
  "explain": "Oil shocks shifted AS up. A misread productivity slowdown led the Fed to keep rates too low, shifting AD right. An accommodating Fed (weaker response to inflation, rising implicit target, negative real rates) shifted AD right and made it steeper. As inflation rose, expected inflation rose too, shifting AS up further.",
  "model": "First, OPEC's oil price increases in 1973–74 and 1979 were cost-push shocks (ō > 0): the AS curve shifted up, raising inflation and lowering output (stagflation). Second, productivity growth slowed, but the Fed assumed potential was growing as before. Overestimating potential made the measured gap too negative, so a Fed responding to the gap set rates too low. In the model this works like a positive demand shock: AD shifts right, output rises above true potential and inflation rises. Third, the Fed accommodated: under political pressure (Nixon and Burns) and believing in an exploitable Phillips-curve trade-off, it raised nominal rates by less than inflation, so real rates were negative for much of 1974–80. In the model, a creeping implicit target shifts AD right, and a weaker response to inflation (lower m_π, higher m_y) makes AD steeper, even upward-sloping if m_π < 0. As inflation rose, firms doubted the Fed's commitment and expected inflation rose (survey forecasts followed actual inflation up), so AS shifted up at any output gap. The Phillips curve shifted up and inflation reached 13.5% in 1980.",
  "points": [
   "Oil shocks: cost-push, AS shifts up (stagflation)",
   "Misread productivity slowdown: Fed overestimates potential, rates too low, AD shifts right",
   "Accommodating Fed: political pressure and trade-off belief; negative real rates; higher implicit target and weaker m_π (AD right and steeper)",
   "Unanchored expectations: π^e rises, AS shifts up further; the Phillips curve shifted up"
  ]
 },
 {
  "id": "L13-es-02",
  "lec": 13,
  "type": "es",
  "topic": "volcker-credibility",
  "q": "The Volcker disinflation brought inflation down from 13.5% in 1980 to about 3% in 1983, but at the cost of a deep recession (unemployment reached 10.8% in late 1982). Explain, using the IS-MP/AS-AD model, why bringing inflation down required a recession, and how the outcome would have differed had the Fed been fully credible from the start.",
  "explain": "Raising real rates shifts AD left; with adaptive expectations inflation falls only when Ỹ < 0 (Δπ = v̄Ỹ), so a recession is needed until expectations adjust and AS shifts down. With full credibility, expected inflation drops to the new target at once, AS shifts down immediately and disinflation is (nearly) costless.",
  "model": "Volcker's Fed raised nominal rates by more than inflation (19.1% in June 1981 with inflation at 9.6%), so real rates rose sharply. In the model this is a lower inflation target and/or a higher m̄: the MP curve shifts up and AD shifts left. The economy moves along AS to a negative output gap and lower inflation (A to B). With adaptive expectations, π^e = π_{t−1}, the Phillips curve gives Δπ = v̄Ỹ, so inflation falls only when output is below potential. Only as firms revise expected inflation down does AS shift down, allowing the Fed to lower rates and the economy to reach the new steady state (B to C). In the simulator the cumulative loss is about 15 points of output. If the Fed had been fully credible, expected inflation would have dropped to the new target as soon as the policy was announced (z = 1): AS would have shifted down at once with AD, and inflation would have fallen without a recession. (With z = 0.5 the loss is only 3.3 points.) The disinflation was costly because the Fed had to rebuild the credibility it lost in the 1970s.",
  "points": [
   "Higher real rates (lower target or higher m̄) shift AD left: output gap falls, inflation declines along AS",
   "With adaptive expectations Δπ = v̄Ỹ: inflation falls only with a negative output gap",
   "AS shifts down only as expectations adjust; then the Fed can lower rates (B to C)",
   "Full credibility: expectations drop at once, AS shifts down immediately, little or no recession",
   "The cost reflected lost credibility (simulator: about −15 points with z = 0 vs. −3.3 with z = 0.5)"
  ]
 },
 {
  "id": "L13-es-03",
  "lec": 13,
  "type": "es",
  "topic": "time-inconsistency",
  "q": "Explain the time inconsistency problem of discretionary monetary policy (Kydland and Prescott). Why does a central bank that wants output above potential end up with higher inflation but no more output? What factors make the inflation bias larger or smaller?",
  "explain": "Once expectations are set, surprise inflation buys output (1/v̄ per point), so a central bank with Ỹ* > 0 is tempted to inflate. Firms anticipate this, so in equilibrium Ỹ = 0 and π = π̄ + (λ/v̄)Ỹ* > π̄. The bias rises with λ and Ỹ*, and falls with a steeper Phillips curve (larger v̄).",
  "model": "The central bank minimizes L = (π − π̄)² + λ(Ỹ − Ỹ*)² with Ỹ* > 0: it would like output somewhat above potential, for example because politicians push for a boom. The timing is that it announces a target, firms and workers set expectations, and then the bank sets policy taking those expectations as given. Once expectations are set, the Phillips curve π = π^e + v̄Ỹ means each point of surprise inflation raises output by 1/v̄, so the bank is tempted to deviate from its target. But firms understand this incentive and build it into their wages and prices. In the rational-expectations equilibrium π^e = π, so Ỹ = 0, and the bank's first-order condition gives π = π̄ + (λ/v̄)Ỹ*. Inflation is above target with no extra output. The bias is larger with a larger weight on output λ or a more ambitious Ỹ*, and smaller with a steeper Phillips curve (larger v̄). Commitment (a credible target, independence) delivers π = π̄ with the same output and a lower loss.",
  "points": [
   "Loss function with Ỹ* > 0; timing: expectations set before policy",
   "Temptation: surprise inflation raises output by 1/v̄ per point",
   "Rational expectations: firms anticipate, so Ỹ = 0 and π = π̄ + (λ/v̄)Ỹ* (inflation bias)",
   "Bias rises with λ and Ỹ*, falls with v̄",
   "Commitment gives π̄ with the same output and a lower loss"
  ]
 },
 {
  "id": "L13-es-04",
  "lec": 13,
  "type": "es",
  "topic": "misread-potential",
  "q": "Explain how mistaking a slowdown in potential output for a recession contributed to the Great Inflation. Use the Fed's rule with the estimated output gap, R^ff − r̄ = m_π(π − π̄) + m_y·Ỹ^est, and explain why this episode is one reason the Fed today puts more weight on inflation than on measures of real activity.",
  "explain": "If the Fed overestimates potential (Y^est > Y^true), the measured gap is too negative, so the rule sets the real rate too low. In truth the IS curve never shifted, so output rises above true potential and inflation rises. Potential is unobservable, but inflation is observed, so responding to inflation is more robust.",
  "model": "In the early 1970s productivity growth, and with it potential output growth, slowed. Policymakers assumed potential was still growing along the old trend, so they read slower growth of actual output as a negative output gap. With a dual-mandate rule, R^ff − r̄ = m_π(π − π̄) + m_y·Ỹ^est, an overestimate of potential (Y^est > Y^true) makes Ỹ^est < Ỹ^true, so the Fed sets its real rate lower than it should. In the IS-MP diagram the Fed lowers the real rate in the belief that IS has shifted left, but IS never shifted, so output rises above true potential and the Phillips curve pushes inflation up. In AS-AD terms it acts like a positive demand shock: AD shifts right, and as expected inflation rises AS shifts up, so a Fed that keeps stimulating shifts AD out further. Orphanides (2002) shows that real-time gap estimates were far too negative; with real-time data, policy was close to the Taylor rule and the inputs were what went wrong. Because potential output is unobservable and estimates are revised, while inflation is observed, focusing on inflation would have avoided the mistake.",
  "points": [
   "Slowdown in potential growth was not recognized; the old trend was assumed",
   "Overestimated potential means the measured gap is too negative, so the rule sets the rate too low",
   "IS never shifted: lower real rate pushes output above true potential and inflation rises (AD right, then AS up)",
   "Real-time evidence (Orphanides; Taylor rule with real-time data): the inputs were wrong",
   "Lesson: potential is unobservable, so put more weight on observed inflation"
  ]
 },
 {
  "id": "L13-es-05",
  "lec": 13,
  "type": "es",
  "topic": "phillips-curve-history",
  "q": "Compare the original Phillips curve, π = μ − φu, with the expectations-augmented Phillips curve, π = π^e + v̄Ỹ + ō. Explain Friedman and Phelps's critique and how the data on inflation and the output gap from 1960 to 1981 (and after 1982) support it.",
  "explain": "The original curve equals ours only if expected inflation is constant and there are no cost shocks. If the Fed exploits the trade-off, expectations rise and the curve shifts up, so the trade-off is temporary. In the 1970s the curve shifted up (stagflation in 1973–74 and 1979–80); after the Volcker disinflation the economy moved along a lower curve.",
  "model": "The original curve, found by Phillips for British wages and presented by Samuelson and Solow as a menu, says lower unemployment comes with higher inflation. It coincides with π = π^e + v̄Ỹ + ō only if expected inflation is constant at μ, the output gap moves opposite to unemployment (v̄Ỹ = −φu), and there are no cost shocks. It hides the expectations term. Friedman and Phelps argued that the trade-off is temporary: if the Fed keeps unemployment low by tolerating, say, 5% inflation, firms and workers come to expect 5%, and the curve shifts up so the same unemployment comes with higher inflation. The data bear this out. In the 1960s inflation and the output gap moved along a fairly stable upward-sloping curve. In the 1970s the whole curve shifted up, and twice (1973–74, 1979–80) inflation jumped while the gap fell: stagflation from oil shocks and rising expectations. After the Volcker disinflation, once expectations had come down, the economy moved along a lower curve, with inflation mostly 1½–3½% after 1991 even in booms such as 1998–2000.",
  "points": [
   "The original curve is our curve with constant expectations, v̄Ỹ = −φu and no cost shocks",
   "Friedman–Phelps: exploiting the trade-off raises expected inflation and shifts the curve up; the trade-off is temporary",
   "1960s: stable curve; 1970s: curve shifted up, stagflation in 1973–74 and 1979–80",
   "Post-1982: lower curve with anchored expectations (low inflation even in booms)"
  ]
 },
 {
  "id": "L13-es-06",
  "lec": 13,
  "type": "es",
  "topic": "real-rate-1970s",
  "q": "During the 1970s the Fed raised nominal interest rates, yet monetary policy is described as \"accommodating.\" Explain why, using the Fisher equation and the MP and AD curves. What happens to the slope of the AD curve if nominal rates rise by less than inflation?",
  "explain": "Nominal rates rose by less than inflation, so real rates (i − π^e) fell and were negative for much of 1974–80, stimulating demand. In the model, a weaker response to inflation (lower m_π) and a stronger one to the gap make AD steeper, and a creeping target shifts AD right. If m_π < 0 (θ < 1), AD slopes up and higher inflation brings more stimulus.",
  "model": "What matters for spending is the real interest rate, R = i − π^e. In the 1970s the Fed raised nominal rates, but by less than inflation rose, so real rates fell and were negative for much of 1974 to 1980. A negative real rate stimulates consumption and investment, so the Fed was effectively adding to demand at a time when it should have been restraining it to bring inflation down. In the model, R^ff − r̄ = m_π(π − π̄) + m_y·Ỹ: accommodation means m_π fell (and m_y rose), and the implicit target π̄ crept up. A higher target shifts AD right. A weaker response to inflation makes AD steeper, because higher inflation now brings a smaller rise in the real rate and so a smaller fall in demand. If the nominal rate rises by less than one for one with inflation (θ < 1, so m_π < 0), the real rate falls when inflation rises, and AD slopes up: higher inflation brings more stimulus, a destabilizing loop. This violates the Taylor principle and helped unanchor expectations.",
  "points": [
   "Real rate = nominal rate − expected inflation; nominal rose less than inflation, so real rates fell (negative 1974–80)",
   "Negative real rates stimulate demand when the Fed should restrain it",
   "Model: lower m_π, higher m_y, creeping π̄; a higher target shifts AD right",
   "Weaker inflation response makes AD steeper; m_π < 0 (θ < 1) makes AD slope up"
  ]
 },
 {
  "id": "L13-es-07",
  "lec": 13,
  "type": "es",
  "topic": "costs-of-inflation",
  "q": "If everyone knew inflation would be 10% a year forever, it would be little more than an annoyance. Explain why the high, variable inflation of the 1970s was nonetheless costly. Include a numerical example of how inflation interacts with taxes on interest income.",
  "explain": "Unpredictable inflation redistributes from lenders to borrowers and from fixed-income earners, makes long-term lending scarce, raises effective taxes on saving (taxes apply to nominal income), muddies price signals, and imposes menu, shoe-leather and renegotiation costs. With a 3% real return and a 33% tax, 3% inflation leaves a 1% after-tax real return and 9% inflation leaves −1%.",
  "model": "The real costs come from inflation that is high, variable and hard to predict. First, redistribution: surprise inflation moves wealth from lenders to borrowers and from people with incomes fixed in dollars to everyone else. A pension fixed in dollars in 1970 was worth only about 40% as much by 1983, and prices more than doubled between 1972 and 1982. Second, lending breaks down: lenders fear inflation will rise and borrowers fear it will fall, so long-term fixed-rate lending becomes scarcer and costlier, and banks funding fixed-rate loans with market-rate deposits can fail. Third, taxes apply to nominal income. With a 3% real return and a 33% tax, 3% inflation means a 6% nominal rate, 4% after tax and a 1% real return; 9% inflation means a 12% nominal rate, 8% after tax and a −1% real return. Fourth, noisy prices and money illusion make relative price signals harder to read, firms must change prices more often (menu costs), and people manage cash more (shoe-leather costs). Finally, renegotiating contracts and wages is costly.",
  "points": [
   "Fully anticipated inflation is mostly built into contracts; costs come from high, variable, unpredictable inflation",
   "Redistribution from lenders and fixed-income earners to borrowers",
   "Long-term lending breaks down; bank fragility",
   "Taxes on nominal income: 3% inflation gives a 1% after-tax real return, 9% gives −1%",
   "Noisy price signals, menu and shoe-leather costs, costly renegotiation"
  ]
 },
 {
  "id": "L13-es-08",
  "lec": 13,
  "type": "es",
  "topic": "rules-vs-discretion",
  "q": "Should the Fed commit to a monetary policy rule such as the Taylor rule or exercise discretion? Discuss the arguments on both sides, using the lessons of the 1970s, the Volcker disinflation and the Fed's record relative to the Taylor rule.",
  "explain": "Rules build credibility and avoid the inflation bias of discretion, which matters most when credibility is low (the 1970s). But no central bank follows a rule mechanically: extraordinary events, mismeasured inputs (potential output) and the option to look through temporary shocks argue for flexibility. Non-systematic departures cost little credibility: constrained discretion.",
  "model": "For rules: discretion faces the time inconsistency problem. A central bank tempted to push output above potential ends up with higher inflation and no more output, which is the 1970s experience. A rule such as R^ff − r̄ = m̄(π − π̄) embodies a commitment to bring inflation back to target. Rules help build credibility, which anchors expectations and makes disinflations cheap, so they are especially valuable when credibility is low. Taylor's rule fit 1987–92 policy well. For discretion: no central bank follows a simple rule mechanically. Central banks need flexibility for extraordinary events such as a pandemic or financial panic. A rule is only as good as its inputs: with real-time data, 1970s policy was close to the Taylor rule, and the problem was overestimated potential output. A credible central bank may do better by looking through temporary inflation shocks such as oil price jumps, especially in a recovery. The modern compromise is constrained discretion: an explicit 2% target (since 2012) with short-run flexibility. As long as departures are not systematic, credibility holds, but the Sirens' song of discretion is always there.",
  "points": [
   "Rules counter the time inconsistency and inflation bias; they build credibility (most valuable when credibility is low)",
   "Taylor rule fit 1987–92 and works as a guide",
   "Discretion handles extraordinary events; rules depend on mismeasured inputs (1970s potential output)",
   "A credible Fed can look through temporary shocks; non-systematic departures cost little credibility",
   "Modern compromise: explicit target plus flexibility (constrained discretion)"
  ]
 },
 {
  "id": "L13-es-09",
  "lec": 13,
  "type": "es",
  "topic": "unanchored-expectations",
  "q": "Suppose a large oil price shock hits the U.S. economy today. Using the IS-MP/AS-AD model, compare how the shock would play out if inflation expectations are firmly anchored by a credible Fed with how it played out in the 1970s, when expectations were unanchored.",
  "explain": "In both cases AS shifts up on impact, raising inflation and lowering output. With anchored expectations, firms expect inflation to return to target, so AS shifts back quickly and the Fed can look through, limiting the recession. With unanchored expectations (the 1970s), higher inflation feeds into expected inflation, AS keeps shifting up, and an accommodating Fed let inflation spiral; ending it required a deep recession.",
  "model": "On impact the oil shock is a cost-push shock ō > 0: AS shifts up, inflation rises and, as the Fed raises its real rate, output falls. What happens next depends on expectations. With anchored expectations, firms trust the Fed to return inflation to target (in the anchored Phillips curve, a high z, or the forward-looking curve with a terminal condition at π̄). Expected inflation barely moves, AS returns to its original position once the shock passes, and inflation comes down quickly. A credible Fed can even look through the temporary shock rather than cause a large recession, with little cost to credibility as long as this is not systematic. In the 1970s expectations followed actual inflation up (survey forecasts rose with inflation). Each oil shock raised expected inflation, so AS kept shifting up even after the shock, and an accommodating Fed with negative real rates shifted AD right instead of restraining demand. The result was stagflation and inflation of 13.5% in 1980. Bringing it down required the Volcker recession, because expectations had to be broken. Credibility is what makes the modern response far less costly.",
  "points": [
   "Impact: cost-push shifts AS up, inflation rises and output falls",
   "Anchored: expected inflation stays near target, AS shifts back quickly, inflation returns fast",
   "Credible Fed can look through the shock and limit the recession",
   "1970s: unanchored expectations, AS kept shifting up; accommodating Fed shifted AD right (stagflation)",
   "Unwinding unanchored expectations required a deep recession (Volcker)"
  ]
 }
]);

window.BANK_PART = (window.BANK_PART||[]).concat([
 {
  "id": "L14-mc-01",
  "lec": 14,
  "type": "mc",
  "topic": "ample-reserves-ior",
  "q": "The graph below shows (approximately) the reserves held by U.S. banks and the effective federal funds rate from 2007 to 2019. After the 2008-09 financial crisis, the Fed's asset purchases left banks with trillions of dollars of reserves, far more than they needed. Between December 2015 and December 2018 the FOMC nevertheless raised its target for the fed funds rate from near zero to 2.25-2.5%. How did the Fed achieve this increase?",
  "fig": {
   "kind": "multi",
   "charts": [
    {
     "kind": "line",
     "title": "Reserves held by banks ($ trillion, approx.)",
     "x": [
      2007,
      2008,
      2009,
      2010,
      2011,
      2012,
      2013,
      2014,
      2015,
      2016,
      2017,
      2018,
      2019
     ],
     "xlabel": "Year",
     "series": [
      {
       "name": "Reserves",
       "y": [
        0.04,
        0.8,
        1.1,
        1,
        1.6,
        1.5,
        2.2,
        2.6,
        2.4,
        2.2,
        2.2,
        1.7,
        1.6
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "Effective fed funds rate (%, approx.)",
     "x": [
      2007,
      2008,
      2009,
      2010,
      2011,
      2012,
      2013,
      2014,
      2015,
      2016,
      2017,
      2018,
      2019
     ],
     "xlabel": "Year",
     "series": [
      {
       "name": "Fed funds",
       "y": [
        5,
        1.9,
        0.15,
        0.15,
        0.1,
        0.15,
        0.1,
        0.1,
        0.15,
        0.4,
        1,
        1.8,
        2.2
       ]
      }
     ]
    }
   ]
  },
  "options": [
   "It sold securities in open market operations until reserves became scarce again and the fed funds rate rose to its target.",
   "It raised reserve requirements, which shifted the demand for reserves to the right until the fed funds rate reached the target.",
   "It raised the discount rate, which shifted the supply of reserves to the left.",
   "It raised the interest rate it pays on reserves (and on overnight reverse repos), which pulled the fed funds rate up roughly one for one."
  ],
  "answer": [
   3
  ],
  "explain": "With abundant reserves, the demand curve for reserves crosses the supply curve on its flat part, at the interest rate on reserves (IOR): no bank lends reserves overnight for less than it earns by keeping them at the Fed. Raising IOR therefore raises the fed funds rate one for one, and ON RRP extends the floor to money market funds and GSEs. Selling securities would have required dumping trillions of dollars of long-term assets to get back to the sloped part of the demand curve, which could have destabilized the markets the Fed had just stabilized. The discount rate only matters when banks need to borrow reserves, which they did not. Reserve requirements were not raised; they were cut to zero in March 2020."
 },
 {
  "id": "L14-mc-02",
  "lec": 14,
  "type": "mc",
  "topic": "reserves-market-pre2008",
  "q": "It is 2006. Reserves are scarce: banks hold only about $2 billion of excess reserves. The FOMC decides to lower its target for the federal funds rate. In the market for reserves, how does the trading desk of the New York Fed implement this decision?",
  "options": [
   "It sells Treasuries to banks, which shifts the supply of nonborrowed reserves to the left and lowers the fed funds rate.",
   "It lowers the interest rate on reserves, which shifts the flat part of the demand curve down.",
   "It buys Treasuries from banks (an open market purchase), which shifts the supply of nonborrowed reserves to the right and lowers the fed funds rate along the sloped demand curve.",
   "It raises reserve requirements, which shifts the demand for reserves to the right."
  ],
  "answer": [
   2
  ],
  "explain": "Before 2008 reserves were scarce, so supply crossed demand on the downward-sloping part of the demand curve. An open market purchase pays for Treasuries with new reserves, shifting the vertical part of supply (NBR) to the right and moving the equilibrium down the demand curve to a lower fed funds rate. A sale does the opposite and would raise the rate. The Fed only started paying interest on reserves in October 2008, so that tool did not exist in 2006. A higher reserve requirement shifts demand right and raises the rate, the wrong direction."
 },
 {
  "id": "L14-mc-03",
  "lec": 14,
  "type": "mc",
  "topic": "ample-reserves-ior",
  "q": "From 2008 until 2018 the effective federal funds rate traded a little below the interest rate the Fed paid on reserves, even though no bank should be willing to lend reserves for less than it earns by keeping them at the Fed. What explains this gap?",
  "options": [
   "Some large lenders, such as the government-sponsored enterprises, cannot earn IOR, and banks borrow from them and park the money at the Fed only at a spread that covers balance-sheet costs such as FDIC fees.",
   "The Fed deliberately set the fed funds target below IOR to discourage banks from holding reserves.",
   "Reserves were scarce, so the fed funds rate was determined on the sloped part of the demand curve.",
   "The discount rate was below IOR, so banks borrowed at the discount window and lent the proceeds in the fed funds market."
  ],
  "answer": [
   0
  ],
  "explain": "The notes explain that GSEs are not eligible for interest on reserves and money market funds have no Fed accounts at all. Banks will borrow from them in the fed funds market and hold the proceeds as reserves earning IOR, but only at a spread, because a larger balance sheet costs regulatory capital and FDIC fees (10 to 15 basis points on average). That is why the Fed added overnight reverse repos, open to these institutions, to put a floor under rates across the system. Reserves were abundant, not scarce, during this period. The discount rate sits above market rates; it is the ceiling of the supply curve, not a source of cheap funding."
 },
 {
  "id": "L14-mc-04",
  "lec": 14,
  "type": "mc",
  "topic": "bond-price-yield",
  "q": "A one-year zero-coupon Treasury bill pays $100 at maturity and currently sells for $96. Shortly after, the Fed announces large-scale purchases of short- and long-term Treasuries, and the price of the bill rises to $98. What is the yield before the announcement, and what happens to it?",
  "options": [
   "About 4.0% before; it rises to about 4.1% because the bond is now more valuable.",
   "About 4.2% before; it falls to about 2.0%, because a higher price means a lower yield.",
   "About 4.2% before; it rises, because higher demand for bonds raises interest rates.",
   "About 9.6% before; it falls to about 9.8%."
  ],
  "answer": [
   1
  ],
  "explain": "For a one-year zero-coupon bond, 1 + i = 100/P, so the yield is 100/96 - 1 = 4.17%, about 4.2%. At a price of $98 it is 100/98 - 1 = 2.04%, about 2.0%: higher prices mean lower yields. This is exactly how asset purchases work, by raising demand for bonds, pushing up their price and lowering their yield. Option 1 computes the yield as 4/100 rather than 4/96 and gets the direction wrong. Option 4 confuses the price with the yield."
 },
 {
  "id": "L14-mc-05",
  "lec": 14,
  "type": "mc",
  "topic": "expectations-theory",
  "q": "Today the one-year Treasury yield is 4% and the two-year Treasury yield is 5% per year. According to the expectations theory of the term structure (no term premium), what one-year interest rate do markets expect for next year?",
  "options": [
   "About 4.5%",
   "About 5.0%",
   "About 6.0%",
   "About 9.0%"
  ],
  "answer": [
   2
  ],
  "explain": "No arbitrage requires (1 + i2)^2 = (1 + i1)(1 + i1,t+1 expected), so the expected rate is 1.05^2/1.04 - 1 = 6.0%. Equivalently, the two-year yield is about the average of today's and next year's expected one-year rate: 5 = (4 + x)/2 gives x = 6. 4.5% is the average of the two yields, which reverses the logic. 5.0% assumes the expected future rate equals the long rate. 9.0% adds the two rates instead of averaging."
 },
 {
  "id": "L14-mc-06",
  "lec": 14,
  "type": "mc",
  "topic": "term-premium",
  "q": "The one-year Treasury yield is 3%. Markets expect the one-year rate to be 4% next year and 5% the year after. Investors require a term premium of 0.5 percentage point to hold a three-year bond rather than rolling over one-year bonds. What is the three-year Treasury yield?",
  "options": [
   "About 4.0%",
   "About 5.0%",
   "About 4.5%",
   "About 12.5%"
  ],
  "answer": [
   2
  ],
  "explain": "The long rate is the average of expected short rates plus the term premium: (3 + 4 + 5)/3 + 0.5 = 4 + 0.5 = 4.5%. 4.0% is the pure expectations-theory answer that ignores the term premium. 5.0% takes the last expected rate rather than the average. 12.5% sums the rates and adds the premium instead of averaging."
 },
 {
  "id": "L14-mc-07",
  "lec": 14,
  "type": "mc",
  "topic": "yield-curve-shape",
  "q": "Consider the following U.S. Treasury yield curve, similar to the one observed in June 2023 after the Fed had raised rates sharply to fight inflation. Seen through the lens of the expectations theory of the term structure, what does this shape tell us?",
  "fig": {
   "kind": "line",
   "title": "Treasury yield curve (illustrative), %",
   "x": [
    0.25,
    0.5,
    1,
    2,
    3,
    5,
    7,
    10,
    20,
    30
   ],
   "xlabel": "Maturity (years)",
   "series": [
    {
     "name": "Yield",
     "y": [
      5.5,
      5.5,
      5.2,
      4.6,
      4.3,
      3.9,
      3.8,
      3.7,
      4,
      3.9
     ]
    }
   ]
  },
  "options": [
   "Markets expect short-term interest rates to rise, because the economy is expected to overheat.",
   "The Fed is buying large amounts of short-term Treasury bills, which pushes their yields up.",
   "The term premium on long bonds must be very large.",
   "Markets expect short-term interest rates to fall in the future, so the average of expected short rates is below today's short rate."
  ],
  "answer": [
   3
  ],
  "explain": "Under the expectations theory, a long rate is the average of expected future short rates. Long rates below short rates (an inverted curve) therefore mean markets expect short rates to fall, typically because the Fed is expected to cut once inflation comes down or the economy slows. Expected rising short rates would produce an upward-sloping curve. A large term premium would push long rates up, not down, making inversion less likely. Fed purchases of bonds raise their prices and lower their yields, so they could not explain high short yields."
 },
 {
  "id": "L14-ma-01",
  "lec": 14,
  "type": "ma",
  "topic": "term-premium",
  "q": "Suppose that over the past year the Fed lowered its policy rate, yet long-term Treasury yields rose, as in the graph below (the 10-year yield is now about 5% and the 30-year about 5.4%). According to the term structure analysis seen in class, what are possible explanations for why the long end of the yield curve did not decline? Select all that apply.",
  "fig": {
   "kind": "line",
   "title": "Treasury yield curve (illustrative), %",
   "x": [
    0.25,
    0.5,
    1,
    2,
    3,
    5,
    7,
    10,
    20,
    30
   ],
   "xlabel": "Maturity (years)",
   "series": [
    {
     "name": "One year earlier",
     "y": [
      4.5,
      4.5,
      4.4,
      4.2,
      4.15,
      4.2,
      4.35,
      4.6,
      4.9,
      5
     ]
    },
    {
     "name": "Today",
     "y": [
      3.9,
      3.9,
      3.85,
      3.8,
      3.85,
      4.1,
      4.4,
      5,
      5.3,
      5.4
     ]
    }
   ]
  },
  "options": [
   "Markets expect a recession, which would lead the Fed to cut rates further.",
   "Term premia rose, because of the large increase in government debt, lower foreign demand for Treasuries and higher inflation risk.",
   "Lower short rates mechanically raise long rates because the yield curve must always slope up.",
   "Markets expect higher inflation and therefore higher short-term rates further in the future."
  ],
  "answer": [
   1,
   3
  ],
  "explain": "A long rate equals the average of expected future short rates plus a term premium, so it rises if either component rises. The notes list the recent drivers of higher term premia: more government debt (more supply of long bonds), lower foreign demand and higher inflation risk. Higher expected inflation raises expected future short rates, as markets expect the Fed to keep rates higher later. An expected recession would lower expected future short rates and pull long rates down, not up. There is no mechanical rule that the curve must slope up; it inverted in 2023."
 },
 {
  "id": "L14-mc-08",
  "lec": 14,
  "type": "mc",
  "topic": "forward-guidance-lsap",
  "q": "On August 9, 2011, with the fed funds rate already at zero, the FOMC announced that economic conditions were likely to warrant exceptionally low levels for the federal funds rate \"at least through mid-2013.\" The graph shows the change in Treasury yields around the announcement. Which channel best explains the decline?",
  "fig": {
   "kind": "line",
   "title": "Change in Treasury yields since 1 hour before the announcement (pp, illustrative)",
   "x": [
    -1,
    0,
    1,
    2,
    3
   ],
   "xlabel": "Hours relative to the FOMC announcement",
   "series": [
    {
     "name": "2-year",
     "y": [
      0,
      0,
      -0.06,
      -0.09,
      -0.1
     ]
    },
    {
     "name": "10-year",
     "y": [
      0,
      0,
      -0.12,
      -0.18,
      -0.2
     ]
    }
   ]
  },
  "options": [
   "Forward guidance: the statement lowered markets' expected path of future short-term rates, which lowered longer-term yields today.",
   "Large-scale asset purchases: the statement raised the Fed's demand for long bonds and lowered the term premium.",
   "Interest on reserves: the Fed cut IOR below zero.",
   "The money multiplier: the statement raised the money supply, which lowered interest rates."
  ],
  "answer": [
   0
  ],
  "explain": "The August 2011 statement was pure forward guidance: a promise about the future path of the policy rate, with no new purchases. Since long rates are averages of expected short rates (plus a term premium), lowering the expected path of short rates lowers the 2-year and 10-year yields immediately; the notes report falls of about 0.1 and 0.2 point, roughly what a 0.75-1 point fed funds cut would typically do. Asset purchases work through the term premium, but no purchase was announced here. The Fed did not set negative IOR. The money multiplier plays no role; the Fed does not target the money supply."
 },
 {
  "id": "L14-mc-09",
  "lec": 14,
  "type": "mc",
  "topic": "money-multiplier",
  "q": "Suppose the public holds $0.25 of currency for every $1 of deposits, and banks hold reserves equal to 10% of deposits. The Fed buys $200 billion of Treasuries from banks. If both ratios stay constant, what is the money multiplier, and by how much does the money supply increase?",
  "options": [
   "Money multiplier of 10; money supply rises by $2,000 billion.",
   "Money multiplier of 12.5; money supply rises by $2,500 billion.",
   "Money multiplier of about 3.6; money supply rises by about $714 billion.",
   "Money multiplier of about 2.9; money supply rises by about $571 billion."
  ],
  "answer": [
   2
  ],
  "explain": "The money multiplier is mm = (cu + 1)/(cu + res) = 1.25/0.35 = 3.57, so $200 billion of new base supports about 3.57 x 200 = $714 billion of new money. A multiplier of 10 is 1/res, which assumes the public holds no extra cash (cu = 0). 12.5 is (cu + 1)/res, which drops cu from the denominator. 2.9 is 1/(cu + res), which drops cu from the numerator. The more cash people hold and the more reserves banks keep, the smaller the multiplier."
 },
 {
  "id": "L14-mc-10",
  "lec": 14,
  "type": "mc",
  "topic": "money-multiplier-depression",
  "q": "Between 1930 and 1933 more than a third of U.S. banks failed or were taken over. The graph shows the pattern of the currency-deposit ratio and the reserve-deposit ratio over this period (illustrative). Even though the monetary base rose, the money supply fell by about 35%. Why?",
  "fig": {
   "kind": "line",
   "title": "Currency-deposit and reserve-deposit ratios (illustrative)",
   "x": [
    1929,
    1930,
    1931,
    1932,
    1933,
    1934,
    1935,
    1936
   ],
   "xlabel": "Year",
   "series": [
    {
     "name": "Currency-deposit ratio (cu)",
     "y": [
      0.17,
      0.17,
      0.21,
      0.29,
      0.33,
      0.3,
      0.27,
      0.27
     ]
    },
    {
     "name": "Reserve-deposit ratio (res)",
     "y": [
      0.08,
      0.08,
      0.08,
      0.09,
      0.11,
      0.15,
      0.18,
      0.2
     ]
    }
   ]
  },
  "options": [
   "The Fed shrank the monetary base by selling Treasuries.",
   "Depositors pulled out cash and banks hoarded reserves, so both cu and res rose and the money multiplier collapsed.",
   "The government raised taxes, which reduced deposits.",
   "Lower interest rates reduced the demand for money."
  ],
  "answer": [
   1
  ],
  "explain": "The money supply equals the money multiplier times the base, and mm = (cu + 1)/(cu + res) falls when either ratio rises. Bank runs raised the currency-deposit ratio as people took their money out, and banks stopped lending to hold reserves against possible runs, raising the reserve-deposit ratio. The multiplier fell so much that money fell despite a rising base. The base did not shrink, so the first option is wrong. Taxes and money demand are not the mechanism discussed; Friedman and Schwartz blamed the Fed for letting the money supply collapse."
 },
 {
  "id": "L14-ma-02",
  "lec": 14,
  "type": "ma",
  "topic": "reserves-not-money",
  "q": "After 2008 the Fed's asset purchases quadrupled the monetary base, yet the money supply grew only moderately and inflation stayed mostly below 2%. After 2020 the Fed again bought about $4 trillion of assets, but this time M2 grew by 26.8% in the twelve months to February 2021 and inflation followed. Which of the following help explain the difference? Select all that apply.",
  "options": [
   "After 2020 large fiscal transfers to households and state and local governments were spent quickly, and banks expanded lending much faster, so the money multiplier fell much less.",
   "After 2020 the Fed raised reserve requirements, which increased the money multiplier.",
   "After 2008 banks held the new reserves rather than lending them out, so the reserve-deposit ratio jumped and the money multiplier fell.",
   "After 2020 the Fed paid for its purchases by printing currency instead of crediting banks' reserve accounts."
  ],
  "answer": [
   0,
   2
  ],
  "explain": "Reserves are not money: the money supply only grows if banks turn reserves into loans and deposits. After 2008 cautious banks held the reserves as excess reserves, the reserve-deposit ratio jumped and the multiplier fell, so money grew moderately. After 2020 the big fiscal transfers were spent and banks lent much more, so the multiplier fell far less and M2 surged. In both episodes the Fed paid with reserves, not printed currency. Reserve requirements were cut to zero in March 2020, not raised."
 },
 {
  "id": "L14-ma-03",
  "lec": 14,
  "type": "ma",
  "topic": "yield-curve-predicts-growth",
  "q": "The term spread (10-year minus 3-month Treasury yield) was negative for 30 months in a row, from November 2022 to August 2025, falling to -1.7 points in May 2023, yet no recession has followed so far. Based on the discussion of the case \"The Yield Curve and Growth Forecasts,\" which of the following are valid reasons why the spread can be an unreliable recession signal? Select all that apply.",
  "options": [
   "Term premia vary over time; a fall in the term premium lowers long rates and the spread, but lower long rates stimulate demand, so growth can be higher, not lower.",
   "Sack showed the relationship is imprecise and driven by a few outliers; it largely disappears in samples starting in 1984.",
   "Under the expectations theory, a negative spread signals that markets expect short rates to rise, which is a sign of strong growth.",
   "The spread mainly reflects default risk of the U.S. government, which is unrelated to growth."
  ],
  "answer": [
   0,
   1
  ],
  "explain": "Time-varying term premia blur the signal: a lower term premium flattens the curve but lowers long-term borrowing costs and raises demand. Sack found a 95% confidence band about seven points wide and showed that dropping 1971, 1975, 1981 and 1983, or starting in 1984, makes the relationship disappear. Under the expectations theory, a negative spread means markets expect short rates to fall, not rise, so option 3 reverses the logic. Estrella uses Treasuries precisely to keep credit risk out, so option 4 is wrong."
 },
 {
  "id": "L14-mc-11",
  "lec": 14,
  "type": "mc",
  "topic": "taylor-rule",
  "q": "Recall the Taylor rule seen in class: i = 2 + pi + 0.5(pi - 2) + 0.5(output gap). Suppose inflation is 4% and the output gap is -1%. What federal funds rate does the rule prescribe, and what does this mean for the real interest rate?",
  "options": [
   "About 6.5%, which raises the real rate to 2.5%, above the natural rate of 2%, to lower demand and inflation.",
   "About 6.5%, which lowers the real rate below the natural rate of 2% to support output.",
   "About 4.5%, which keeps the real rate at about 0.5%.",
   "About 5.5%, which keeps the real rate equal to the natural rate of 2%."
  ],
  "answer": [
   0
  ],
  "explain": "Plug in: i = 2 + 4 + 0.5(4 - 2) + 0.5(-1) = 2 + 4 + 1 - 0.5 = 6.5%. The real rate is 6.5 - 4 = 2.5%, half a point above the 2% natural rate: the inflation term (+1) outweighs the output-gap term (-0.5), so policy is contractionary. This follows the Taylor principle, raising the nominal rate more than one for one with inflation. Option 2 has the right number but the wrong real-rate logic. 4.5% forgets the 2% natural rate component, and 5.5% drops the inflation-gap response."
 },
 {
  "id": "L14-mc-12",
  "lec": 14,
  "type": "mc",
  "topic": "bond-market-news",
  "q": "On November 10, 2026, the October consumer price index came in hotter than expected. The two-year and ten-year Treasury yields jumped right after the 8:30 a.m. release and were still about 0.1 percentage point higher at 4 p.m. What is the best interpretation, consistent with the lecture?",
  "options": [
   "Markets expected the Fed to cut rates sooner, which raised long-term yields.",
   "The release raised the term premium only; expected short rates were unaffected.",
   "Higher inflation automatically raises the yield on all bonds by the amount of the inflation surprise.",
   "Markets revised up the expected path of the fed funds rate (fears of a rate hike), and since longer yields average expected short rates, they rose; stronger-than-expected data can even push stock prices down."
  ],
  "answer": [
   3
  ],
  "explain": "Markets react to the surprise, the difference between what was expected and what was announced (Siegel). A hotter-than-expected CPI raised the odds that the Fed would keep fighting inflation with higher rates, so expected future short rates rose and with them the 2-year and 10-year yields; the Wall Street Journal reported revived fears of a rate hike. Stronger data can push stock prices down because they raise interest rates. Expected cuts would lower yields, not raise them. Yields did not rise one for one with the inflation surprise, and the notes attribute the reaction to the expected Fed path, not just term premia."
 },
 {
  "id": "L14-mc-13",
  "lec": 14,
  "type": "mc",
  "topic": "term-spread",
  "q": "Recall the decomposition of the term spread seen in class: i10 - i1 = sum over j = 1..9 of [(10 - j)/10] x (expected change in the one-year rate in year j) + tp. Suppose markets expect the one-year rate to fall by 1 percentage point next year and by another 1 point the year after, and to stay constant thereafter. The term premium is 0.5 point. What is the term spread i10 - i1?",
  "options": [
   "About +0.5 point",
   "About -1.5 points",
   "About -1.7 points",
   "About -1.2 points"
  ],
  "answer": [
   3
  ],
  "explain": "The change expected in year 1 enters the next nine one-year rates, so its weight is 9/10; the change in year 2 has weight 8/10. The spread is (9/10)(-1) + (8/10)(-1) + 0.5 = -0.9 - 0.8 + 0.5 = -1.2 points: an inverted curve, signaling expected rate cuts. -1.7 forgets the term premium. -1.5 gives each expected change a full weight of 1 before adding the premium. +0.5 ignores the expected rate cuts altogether."
 },
 {
  "id": "L14-es-01",
  "lec": 14,
  "type": "es",
  "topic": "ample-reserves-ior",
  "q": "Using the market for reserves, explain how the Fed set the federal funds rate before 2008 and how it sets it today, in the regime of ample reserves. Why did the Fed not simply sell securities to raise rates after 2015, and what role do overnight reverse repos play?",
  "explain": "Before 2008 reserves were scarce and the Fed moved the fed funds rate along the sloped demand curve with open market operations. Asset purchases created abundant reserves, so demand now crosses supply on its flat part at IOR, and the Fed sets rates by moving IOR (and the ON RRP rate).",
  "model": "Before 2008 reserves were scarce (about $41 billion required and $1.9 billion excess in 2007), so the supply of nonborrowed reserves crossed the downward-sloping part of the demand curve. Small open market purchases shifted supply right and lowered the fed funds rate; sales raised it. After 2008, credit easing and three rounds of QE were paid for with reserves, shifting supply far to the right: in 2015 banks held about $2.3 trillion of excess reserves. Supply now crosses demand on its flat part, at the interest rate on reserves, because no bank lends reserves for less than it can earn at the Fed. To raise rates the Fed simply raises IOR, and the fed funds rate follows one for one. Selling securities would have required dumping trillions of dollars of long-term assets, which could have destabilized the markets the Fed had worked to stabilize. Because GSEs and money market funds cannot earn IOR, the fed funds rate traded slightly below it; overnight reverse repos, open to these institutions, set a floor under short-term rates across the whole system. The fed funds rate is now mainly a communication device.",
  "points": [
   "Pre-2008: scarce reserves, equilibrium on sloped part of demand; OMOs shift NBR supply to move the rate",
   "Post-2008: LSAPs/credit easing flooded the market with reserves (abundant reserves)",
   "Demand now flat at IOR, so raising IOR raises the fed funds rate one for one",
   "Selling trillions of assets to make reserves scarce again would destabilize markets",
   "ON RRP sets a floor for non-banks (MMFs, GSEs) who cannot earn IOR; fed funds rate is mainly a communication device"
  ]
 },
 {
  "id": "L14-es-02",
  "lec": 14,
  "type": "es",
  "topic": "reserves-not-money",
  "q": "In 2009-2010 some commentators warned that the Fed's asset purchases would cause an explosion of the money supply and hyperinflation. Explain, using the money multiplier, why this did not happen. Then explain why the money supply did grow very fast after 2020, and why the notes describe \"excess demand from fiscal stimulus\" and \"fast money growth\" as two sides of the same explanation of pandemic inflation.",
  "explain": "The money supply is mm x BASE with mm = (cu + 1)/(cu + res). After 2008 banks held the new reserves, res jumped and mm fell, so M grew moderately. After 2020 transfers were spent and banks lent, so mm fell much less and M2 surged; the money growth was the counterpart of the excess spending.",
  "model": "The money supply equals the money multiplier times the monetary base, with mm = (cu + 1)/(cu + res). The Fed controls the base, but cu is chosen by the public and res by banks. After 2008 the base rose from about $0.85 trillion (August 2008) to $4.1 trillion (August 2014), but banks, cautious after the crisis and earning interest on reserves, did not lend the reserves out. The reserve-deposit ratio jumped, the multiplier fell, and the money supply grew only moderately; inflation stayed mostly below 2%. Reserves are not money. After 2020 the base rose from $3.5 to $6.4 trillion, but this time large fiscal transfers to households and state and local governments were spent quickly and banks expanded lending, so the multiplier fell much less and M2 grew 26.8% in the year to February 2021. Excess demand from fiscal stimulus pushed the output gap positive and firms raised prices while the Fed did not raise rates; the faster money growth is simply the monetary counterpart of that spending. Both stories point to demand rather than cost-push shocks as a main driver.",
  "points": [
   "M = mm x BASE, mm = (cu + 1)/(cu + res); cu and res are not controlled by the Fed",
   "After 2008 banks held excess reserves: res rose, mm fell, M grew moderately; reserves are not money",
   "After 2020 fiscal transfers were spent and banks lent: mm fell much less, M2 +26.8%",
   "Excess demand (positive output gap, Fed accommodating) and fast money growth are the same story",
   "Implies demand, not only cost-push shocks, drove pandemic inflation"
  ]
 },
 {
  "id": "L14-es-03",
  "lec": 14,
  "type": "es",
  "topic": "expectations-theory",
  "q": "A one-year zero-coupon Treasury bond paying $100 at maturity sells for $96, and a two-year zero-coupon bond paying $100 sells for $91. (a) Compute the yield on each bond (the two-year yield annualized). (b) Using the expectations theory, compute the one-year rate markets expect for next year. (c) Explain what the shape of the yield curve tells you about expected monetary policy.",
  "explain": "i1 = 100/96 - 1 = 4.17%; i2 = (100/91)^(1/2) - 1 = 4.83%; expected next-year rate = (1.0483^2)/1.0417 - 1 = 5.49%. The upward slope means markets expect short rates, and thus Fed policy, to tighten.",
  "model": "(a) The one-year yield is 1 + i1 = 100/96 = 1.0417, i.e. 4.17%. The two-year annualized yield is (100/91)^(1/2) = 1.0483, i.e. 4.83% a year. (b) Under the expectations theory, investors must be indifferent between buying the two-year bond and rolling over two one-year bonds: (1 + i2)^2 = (1 + i1)(1 + expected i1 next year). So 1 + expected rate = (100/91)/(100/96) = 1.0989/1.0417 = 1.0549, an expected one-year rate of about 5.5% next year. Check: the two-year yield is about the average of 4.17% and 5.49%, which is 4.83%. (c) The yield curve slopes up, which under the expectations theory (with no term premium) means markets expect short-term rates to rise from about 4.2% to about 5.5%: they expect the Fed to tighten, for example because they expect strong demand and higher inflation. In practice part of the slope could also be a term premium, so the expected rise in short rates would be somewhat smaller.",
  "points": [
   "i1 = 100/96 - 1 = 4.17%",
   "i2 = (100/91)^0.5 - 1 = 4.83% per year",
   "No arbitrage: (1 + i2)^2 = (1 + i1)(1 + expected i1 next year), giving about 5.5%",
   "Upward slope implies markets expect higher short rates (Fed tightening)",
   "Caveat: part of the slope may be a term premium"
  ]
 },
 {
  "id": "L14-es-04",
  "lec": 14,
  "type": "es",
  "topic": "yield-curve-predicts-growth",
  "q": "Explain the mechanism through which the slope of the yield curve could predict economic growth, using the decomposition of the term spread into expected changes in short rates and the term premium, and the two stories discussed in class. Then apply it: in November 2026 the term spread was about +0.9 point and the ten-year term premium about 0.7 point. What does this suggest about growth?",
  "explain": "The spread equals a weighted sum of expected increases in short rates plus the term premium. Strong demand (Fed expected to raise rates) or good productivity news (Fed cuts today, rates expected to rise later) both widen the spread before strong growth. Netting out a 0.7 term premium, the Nov. 2026 spread of 0.9 implies expected-rate changes close to zero.",
  "model": "Writing the ten-year yield as the average of expected one-year rates plus a term premium and subtracting today's one-year rate gives i10 - i1 = sum over j of (10 - j)/10 times the expected change in short rates in year j, plus tp. With a term premium near zero, the spread is high when markets expect short rates to rise. Two stories link this to growth. Strong demand: a positive output gap and higher expected inflation lead markets to expect the Fed to raise rates, long rates rise, the spread widens, and demand-driven growth follows. Good productivity news: expected productivity lowers inflation today, the Fed cuts now and markets expect rates to rise back as demand picks up; short rates fall, the spread widens, and growth follows. In November 2026 the spread of about 0.9 point includes a term premium of about 0.7, so the part reflecting expected rate increases is only about 0.2 point, close to zero, which at face value predicts slow growth. But long rates were high because the Fed was still fighting inflation, so there was not much evidence of a coming recession, and little sign of the productivity story either.",
  "points": [
   "Spread = weighted sum of expected changes in short rates + term premium",
   "Strong-demand story: Fed expected to raise rates, long rates up, spread wide, growth strong",
   "Productivity story: inflation lower, Fed cuts today, rates expected to rise later, spread wide",
   "Nov 2026: 0.9 - 0.7 = about 0.2, expected-rate component near zero, slow growth at face value",
   "Caveat: high long rates reflect the Fed fighting inflation; little evidence of recession or of productivity story"
  ]
 },
 {
  "id": "L14-es-05",
  "lec": 14,
  "type": "es",
  "topic": "yield-curve-predicts-growth",
  "q": "Your CEO reads that the yield curve \"has predicted every recession since 1950\" and asks whether the company should plan for a downturn whenever the term spread turns negative. Drawing on the Estrella and Sack arguments from the case, give a balanced answer, including the 2022-2025 episode and what other indicators you would check.",
  "explain": "Estrella: the 10-year minus 3-month spread predicts growth four to six quarters ahead and preceded every recession since 1950. Sack: imprecise (seven-point band), driven by outliers, false signals; term premia blur it. 2022-25 inversion without recession illustrates the limits; check the real fed funds rate and other indicators.",
  "model": "Estrella's case is strong: the slope of the Treasury yield curve, best measured as the 10-year minus 3-month spread, predicts real GDP growth four to six quarters ahead, and a flat or inverted curve preceded every recession since 1950, with one near-miss false signal in 1967. The level matters, and signals lasting a month or more should be taken seriously. But Sack shows the relationship is imprecise: the 95% confidence band is about seven points wide, so a 3.5% forecast means anything from 0% to 7%, and it is driven by a few outliers and disappears if the sample starts in 1984. Low spreads were sometimes followed by strong growth, and in December 2008 a high spread predicted 3% growth for 2009 when GDP fell 2.6%. One reason is time-varying term premia: a lower term premium flattens the curve while stimulating demand. The 2022-2025 episode, 30 months of inversion without a recession so far, fits this caution. I would not plan for a downturn on the spread alone; I would also check the real fed funds rate (Sack's alternative), stock prices, housing permits, jobless claims, consumer surveys, professional forecasts and betting markets.",
  "points": [
   "Estrella: 10y-3m spread predicts growth 4-6 quarters ahead; preceded every recession since 1950",
   "Sack: wide confidence band, outlier-driven, disappears after 1984; false signals (2008-09 high spread)",
   "Time-varying term premia blur the signal",
   "2022-25: 30 months of inversion with no recession so far",
   "Check other indicators: real fed funds rate, stocks, housing, claims, surveys, forecasts, betting markets"
  ]
 },
 {
  "id": "L14-es-06",
  "lec": 14,
  "type": "es",
  "topic": "taylor-rule",
  "q": "In September 2026 core PCE inflation was 3.1%, the fed funds rate was 3.75%, and the output gap (against CBO's potential) was about +1.5%. (a) Compute the fed funds rate prescribed by the Taylor rule i = 2 + pi + 0.5(pi - 2) + 0.5(output gap), and the implied real rate. (b) Compare with the actual real fed funds rate. (c) Give two reasons from class why the Fed might deliberately set a rate below the rule.",
  "explain": "Taylor rate = 2 + 3.1 + 0.55 + 0.75 = 6.4%, real rate 3.3%, versus an actual real rate of about 3.75 - 3.1 = +0.65%. Possible reasons: looking through temporary cost-push shocks with anchored expectations, a different estimate of potential output, or a lower natural rate.",
  "model": "(a) The rule prescribes i = 2 + 3.1 + 0.5(3.1 - 2) + 0.5(1.5) = 2 + 3.1 + 0.55 + 0.75 = 6.4%. The implied real rate is 6.4 - 3.1 = 3.3%, well above the 2% natural rate, because both inflation and the output gap are above target. (b) The actual real fed funds rate was only 3.75 - 3.1, about +0.6%, so policy was far looser than the rule, close to neutral or even stimulative relative to a 2% natural rate. Sack's real-rate indicator therefore did not signal a slowdown. (c) First, the rule is a guide, not optimal in all circumstances: if part of inflation reflects temporary cost-push shocks (such as tariffs or higher oil and gas prices) and long-term expectations are anchored, a credible Fed can look through them to avoid an unnecessary recession, though looking through repeatedly risks credibility. Second, the inputs are uncertain: the Fed may believe potential output is higher than CBO estimates (a smaller gap), or that the natural real rate is below 2%. Taylor himself stressed the rule cannot be followed mechanically.",
  "points": [
   "Taylor rate = 2 + 3.1 + 0.55 + 0.75 = 6.4%; real rate 3.3%",
   "Actual real fed funds rate = 3.75 - 3.1, about 0.6%: far below the rule",
   "Look through temporary cost-push shocks when expectations are anchored (with credibility limits)",
   "Uncertain inputs: potential output / output gap, or a lower natural rate",
   "Rule is a guide, not to be followed mechanically"
  ]
 },
 {
  "id": "L14-es-07",
  "lec": 14,
  "type": "es",
  "topic": "term-premium",
  "q": "Explain what the term premium is and why long-term bonds carry an inflation risk premium. Then explain why term premia fell from the 1990s on and why they have risen more recently, and how large-scale asset purchases by the Fed affect them.",
  "explain": "The term premium is the part of a long rate not explained by expected short rates. Long bonds' real returns vary with unexpected inflation, unlike rolling over short bonds, so investors demand compensation; preferred habitat adds a supply/demand component. Term premia fell with stable inflation and high demand (pension funds, foreign governments, Fed QE), and rose with more debt, less foreign demand and higher inflation risk.",
  "model": "The term premium is the part of a long-term interest rate that is not explained by the average of expected future short rates: i(n) is approximately the average of expected one-year rates plus tp. One explanation is preferred habitat: many investors prefer shorter maturities and must be paid to hold longer ones, so the premium depends on relative supply and demand for bonds of different maturities. The other is inflation risk: a long bond's nominal return is fixed when it is bought, so if inflation turns out higher than expected its real return falls, while someone rolling over one-year bonds gets new yields that reflect the new inflation. In the class example, a rise in expected inflation from 5% to 7% lowers the two-year bond's real return from about 6.8% to 5.8%, while rolling over still earns about 6.8%. Term premia fell from the 1990s as pension funds and foreign governments bought more long Treasuries, the Great Moderation and a more transparent Fed lowered inflation volatility, and later the Fed itself bought long bonds: LSAPs raise the relative demand for long bonds and lower the term premium. More recently, larger government debt, lower foreign demand and higher inflation risk have raised term premia.",
  "points": [
   "Definition: long rate minus average of expected short rates",
   "Preferred habitat: relative demand/supply by maturity",
   "Inflation risk: real return on long bonds varies with unexpected inflation; rolling over does not",
   "Fell after 1990s: pension/foreign demand, Great Moderation and transparent Fed, Fed QE",
   "LSAPs lower the term premium by raising demand for long bonds; recent rise: debt, less foreign demand, inflation risk"
  ]
 },
 {
  "id": "L14-es-08",
  "lec": 14,
  "type": "es",
  "topic": "money-multiplier-depression",
  "q": "Start from the economy in class: the public holds $700 of currency, banks hold $300 of reserves against $3,000 of deposits, so the monetary base is $1,000. (a) Compute the money multiplier and the money supply. (b) Suppose a wave of bank runs raises the currency-deposit ratio to 0.4 and banks raise their reserve-deposit ratio to 0.2, with the base unchanged at $1,000. Compute the new multiplier and money supply. (c) Relate your result to the Great Depression and explain why the Fed targets interest rates rather than the money supply.",
  "explain": "Initially cu = 0.233, res = 0.1, mm = 1.233/0.333 = 3.7, M = $3,700. With cu = 0.4 and res = 0.2, mm = 1.4/0.6 = 2.33, M = $2,333, a 37% fall, close to the 35% fall in 1930-33. Because cu and res are outside its control, the Fed targets the interest rate.",
  "model": "(a) cu = 700/3000 = 0.233 and res = 300/3000 = 0.1, so mm = (cu + 1)/(cu + res) = 1.233/0.333 = 3.7 and M = 3.7 x $1,000 = $3,700 (the $700 of currency plus $3,000 of deposits). (b) With cu = 0.4 and res = 0.2, mm = 1.4/0.6 = 2.33 and M = $2,333, a fall of about 37% with no change in the base. (c) This is what happened in 1930-33: farm loan defaults, the failure of the Bank of United States in December 1930 and the runs that followed made depositors pull out cash (cu up) and banks hoard reserves against runs (res up). The money multiplier collapsed, and although the monetary base rose, the money supply fell by about 35% and prices by about a third; Friedman and Schwartz blamed the Fed, and Bernanke apologized in 2002. Because cu and res depend on the decisions of households and banks, and shift with bank runs, payment technologies and when the Fed floods banks with reserves, the link between the base and money is unstable. That is why the Fed targets an interest rate rather than the money supply.",
  "points": [
   "mm = (cu + 1)/(cu + res) = 1.233/0.333 = 3.7; M = $3,700",
   "New mm = 1.4/0.6 = 2.33; M = $2,333 (about 37% lower) with an unchanged base",
   "Great Depression: runs raised cu, banks raised res, mm collapsed, M fell about 35% though base rose",
   "cu and res are outside Fed control and unstable, so the Fed targets the interest rate"
  ]
 },
 {
  "id": "L15-mc-01",
  "lec": 15,
  "type": "mc",
  "topic": "fiscal-multiplier-effect",
  "q": "Suppose consumption rises by 0.6% of potential output whenever the output gap rises by 1% (x = 0.6), because many households are borrowing constrained. The government raises purchases by 2% of potential output. Holding the real interest rate constant, by how much does the output gap rise?",
  "options": [
   "By 5%, since the multiplier is 1/(1 - 0.6) = 2.5.",
   "By about 3.3%, since the multiplier is 1/(1 - 0.4) = 1.67.",
   "By 1.2%, since only 60% of the stimulus is spent.",
   "By 3.2%, since the multiplier is 1 + 0.6 = 1.6."
  ],
  "answer": [
   0
  ],
  "explain": "With excess sensitivity of consumption, the IS curve becomes Y = [1/(1 - x)](a - b(R - r)), so a shock to a is multiplied by 1/(1 - x) = 1/0.4 = 2.5; at a constant real rate the output gap rises by 2.5 x 2% = 5%. The second option uses 1 - x in the wrong place. The third treats x as the share of the stimulus that is spent, ignoring the successive rounds of spending. The fourth counts only the first round (1 + x) and ignores that each round of extra income raises consumption again."
 },
 {
  "id": "L15-mc-02",
  "lec": 15,
  "type": "mc",
  "topic": "crowding-out",
  "q": "The economy starts at potential output with inflation at the Fed's target. Congress passes a large and persistent increase in government purchases. The diagram shows the initial effect. Seen through the lens of the IS-MP/AS-AD model, what happens in the short run and why is the output effect smaller than the multiplier effect alone would imply?",
  "fig": {
   "kind": "asad",
   "moves": [
    "AD+"
   ]
  },
  "options": [
   "The AS curve shifts down, so output rises with lower inflation and the Fed cuts rates, amplifying the stimulus.",
   "The AD curve shifts right and the economy moves horizontally to a higher output gap with unchanged inflation, because the Fed keeps rates constant.",
   "The AD curve shifts right; as the output gap opens, inflation rises and the Fed raises the real interest rate, which lowers consumption and investment and partly offsets the stimulus (crowding out).",
   "The AD curve shifts right, but the higher government debt immediately raises the risk premium so that output falls."
  ],
  "answer": [
   2
  ],
  "explain": "Higher purchases raise a and shift the AD curve to the right. Moving along the upward-sloping AS curve, inflation rises with the output gap; following its MP rule the Fed raises the real interest rate, which lowers consumption and investment. This crowding out effect offsets part of the multiplier effect, so the economy ends at a point with higher inflation and a smaller output gap than at a constant real rate. A stimulus is a demand shock, not a downward AS shift. A horizontal move would require the Fed not to react (as at the ZLB), contrary to the scenario. The risk premium channel is not the mechanism in the model."
 },
 {
  "id": "L15-mc-03",
  "lec": 15,
  "type": "mc",
  "topic": "crowding-out",
  "q": "Which IS-MP diagram best depicts the crowding out of a debt-financed increase in government purchases when the economy starts at potential and the Fed follows its usual MP rule?",
  "fig": {
   "kind": "ismp",
   "moves": [
    "IS+",
    "MP+"
   ]
  },
  "options": [
   "The diagram shown: the IS curve shifts right (more demand at any real rate) and the MP line shifts up as the Fed raises the real rate in response to higher inflation, so output rises by less than the IS shift.",
   "The IS curve shifts left and the MP line shifts down.",
   "Only the MP line shifts up; the IS curve does not move, since government purchases are not part of aggregate demand.",
   "The IS curve shifts right and the MP line shifts down, as the Fed accommodates the stimulus."
  ],
  "answer": [
   0
  ],
  "explain": "Government purchases raise a, so the IS curve shifts right. As output rises above potential, inflation rises and the Fed raises the real rate: the MP line shifts up. The higher real rate moves the economy back along the new IS curve, so the output gap rises by less than the horizontal shift of the IS curve; that difference is crowding out. A left IS shift would be a negative demand shock. Government purchases are part of demand, so IS must shift. An MP shift down would be accommodation (as in 2021), the opposite of crowding out."
 },
 {
  "id": "L15-mc-04",
  "lec": 15,
  "type": "mc",
  "topic": "multiplier-recession-zlb",
  "q": "Empirical studies find that $1 of additional government purchases raises GDP by $0.6 to $1 on average, but by $1 to $2 when the Fed is at the zero lower bound. Through the lens of the IS-MP/AS-AD model, what is the main reason for the larger effect at the zero lower bound?",
  "options": [
   "At the ZLB the Fed cannot cut rates, so households expect higher future taxes and save more.",
   "At the ZLB the money multiplier rises, so the stimulus is financed by money creation.",
   "At the ZLB the AS curve is vertical, so all of the stimulus goes into output.",
   "At the ZLB the real interest rate is already higher than the Fed would like, so the Fed does not raise it in response to the stimulus: crowding out is small or zero."
  ],
  "answer": [
   3
  ],
  "explain": "Crowding out works through the Fed raising the real rate as inflation rises. At the zero lower bound the Fed would like a lower real rate than it can set, so it does not respond to a stimulus by raising rates; there is little or no crowding out and the multiplier effect operates fully. In a recession the multiplier effect itself is also larger because more households are borrowing constrained. Saving in anticipation of taxes (Ricardian equivalence) would reduce, not increase, the effect. A vertical AS curve would send the stimulus entirely into inflation. The money multiplier is not the mechanism."
 },
 {
  "id": "L15-ma-01",
  "lec": 15,
  "type": "ma",
  "topic": "multiplier-recession-zlb",
  "q": "Under which of the following conditions would a fiscal stimulus of a given size have a LARGER effect on output, according to the analysis in class? Select all that apply.",
  "options": [
   "The Fed responds strongly (hawkishly) to inflation, which makes the AD curve flat.",
   "The stimulus is spent on infrastructure or research that raises potential output.",
   "The stimulus comes when the economy is in a deep recession and the Fed is at the zero lower bound.",
   "The stimulus is a transfer targeted at low-income, borrowing-constrained households, delivered when they need it."
  ],
  "answer": [
   1,
   2,
   3
  ],
  "explain": "If a stimulus raises potential output, part of the higher income is permanent (larger multiplier) and the output gap, inflation and interest rates rise by less (smaller crowding out). In a recession at the ZLB, the multiplier effect is larger and the Fed does not raise rates. Targeted, timely transfers to borrowing-constrained households are spent, which raises the multiplier effect; transfers to richer households are mostly saved. A hawkish Fed raises rates sharply in response to inflation, which flattens the AD curve and increases crowding out, so the output effect is smaller."
 },
 {
  "id": "L15-mc-05",
  "lec": 15,
  "type": "mc",
  "topic": "stimulus-potential-output",
  "q": "The graphs below show the response of the economy to a fiscal stimulus over time. Actual GDP growth and potential GDP growth both rise from 2% to 3%, while inflation and the real interest rate stay at 2%. What kind of stimulus is consistent with these responses?",
  "fig": {
   "kind": "multi",
   "charts": [
    {
     "kind": "line",
     "title": "GDP growth (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5
     ],
     "xlabel": "Years",
     "series": [
      {
       "name": "Actual",
       "y": [
        2,
        3,
        3,
        3,
        3,
        3
       ]
      },
      {
       "name": "Potential",
       "y": [
        2,
        3,
        3,
        3,
        3,
        3
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "Inflation (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5
     ],
     "xlabel": "Years",
     "series": [
      {
       "name": "Inflation",
       "y": [
        2,
        2,
        2,
        2,
        2,
        2
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "Real interest rate (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5
     ],
     "xlabel": "Years",
     "series": [
      {
       "name": "Real rate",
       "y": [
        2,
        2,
        2,
        2,
        2,
        2
       ]
      }
     ]
    }
   ]
  },
  "options": [
   "A stimulus that is fully crowded out by the Fed.",
   "A stimulus at the zero lower bound that closes a negative output gap.",
   "A stimulus that raises potential output by as much as actual output, so the output gap, inflation and the real rate are unchanged.",
   "A stimulus financed by tax increases, so that it has no effect on demand."
  ],
  "answer": [
   2
  ],
  "explain": "If potential output rises as much as actual output, the output gap does not change, so neither inflation nor the real interest rate changes, even though output grows faster. In the AS-AD diagram nothing moves, because its horizontal axis is the output gap, not output. Full crowding out would raise inflation and the real rate while output growth returns to potential. Closing a negative gap would show actual growing faster than potential. A stimulus with no effect on demand would leave growth at 2%."
 },
 {
  "id": "L15-mc-06",
  "lec": 15,
  "type": "mc",
  "topic": "crowding-out",
  "q": "Consider the following responses of the output gap, inflation and the real interest rate to a shock in the IS-MP/AS-AD model, starting from potential output with inflation at a 2% target. What type of shock is this?",
  "fig": {
   "kind": "multi",
   "charts": [
    {
     "kind": "line",
     "title": "Output gap (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Periods after shock",
     "series": [
      {
       "name": "Output gap",
       "y": [
        0,
        1,
        1.8,
        2,
        2,
        2,
        2
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "Inflation (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Periods after shock",
     "series": [
      {
       "name": "Inflation",
       "y": [
        2,
        2.4,
        2.9,
        3.3,
        3.5,
        3.5,
        3.5
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "Real interest rate (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
     ],
     "xlabel": "Periods after shock",
     "series": [
      {
       "name": "Real rate",
       "y": [
        2,
        2.1,
        2.25,
        2.4,
        2.5,
        2.5,
        2.5
       ]
      }
     ]
    }
   ]
  },
  "options": [
   "A cost-push shock (higher oil prices).",
   "An increase in the risk premium (financial frictions).",
   "A monetary tightening (lower inflation target).",
   "A persistent increase in government spending."
  ],
  "answer": [
   3
  ],
  "explain": "The output gap, inflation and the real rate all rise: a positive demand shock such as more government spending shifts AD right, inflation rises along the AS curve, and the Fed raises the real rate (crowding out). A cost-push shock would raise inflation but lower the output gap. A higher risk premium is a negative demand shock that lowers both the gap and inflation. A monetary tightening raises the real rate but lowers the output gap and inflation."
 },
 {
  "id": "L15-mc-07",
  "lec": 15,
  "type": "mc",
  "topic": "covid-shocks-asad",
  "q": "In spring 2020 stay-at-home orders and infection risk caused spending on services and business investment to collapse. At the same time, working from home, testing and cleaning raised firms' costs and infections reduced labor supply. The diagram shows the corresponding shifts. What does the IS-MP/AS-AD model predict, and what does the data tell us?",
  "fig": {
   "kind": "asad",
   "moves": [
    "AD-",
    "AS+"
   ]
  },
  "options": [
   "The output gap falls and inflation rises for sure; the data confirm this.",
   "The output gap falls for sure while the effect on inflation is ambiguous; since inflation fell but stayed positive (1.8% to 0.5%), the demand shock was larger.",
   "The output gap is unchanged because potential output fell; inflation fell because of lower demand.",
   "Both the output gap and inflation rise; the recovery was driven by supply."
  ],
  "answer": [
   1
  ],
  "explain": "The demand collapse lowers a and shifts AD left; higher production and labor costs raise o and shift AS up. Both lower the output gap, so a deep recession is certain, but the demand shock lowers inflation while the supply shock raises it. PCE inflation fell from 1.8% in January 2020 to 0.5% in April 2020 and stayed positive, so the demand shock dominated. Inflation rising for sure is wrong because the shifts work in opposite directions on inflation. Lower potential output could offset part of the gap, but the gap still reached -8.8%. Both rising describes 2021-22, not spring 2020."
 },
 {
  "id": "L15-mc-08",
  "lec": 15,
  "type": "mc",
  "topic": "ricardian-equivalence",
  "q": "The government sends every household a $1,400 check financed by issuing bonds. A colleague argues that the checks will have no effect on aggregate demand. Which reasoning supports her view, and why might she be wrong in practice?",
  "options": [
   "Ricardian equivalence: households anticipate higher future taxes and save the whole transfer; in practice many households are borrowing constrained or myopic, so they spend much of it.",
   "Crowding out: the Fed will immediately raise interest rates by enough to offset the full transfer; in practice the Fed never responds to fiscal policy.",
   "Transfers are not part of GDP, so they cannot affect demand; in practice transfers are counted as government purchases.",
   "The money multiplier: bond issuance reduces the money supply one for one; in practice the multiplier is zero."
  ],
  "answer": [
   0
  ],
  "explain": "Ricardian equivalence says that a debt-financed tax cut or transfer implies higher taxes later; fully forward-looking households save it and consumption is unchanged. It holds only in part, because borrowing constraints, precautionary saving and myopia make consumption sensitive to transitory income, so low-income households in particular spend transfers. Crowding out works through inflation and the Fed's reaction over time, not as an automatic full offset, and the Fed does respond to inflation. Transfers are not purchases, but they affect demand when spent as consumption. The money multiplier is not the relevant mechanism."
 },
 {
  "id": "L15-mc-09",
  "lec": 15,
  "type": "mc",
  "topic": "covid-fiscal-transfers",
  "q": "Between February 2020 and April 2020 real GDP collapsed, yet real disposable personal income was 13.3% higher in April 2020 than in February, and 29.0% higher in March 2021. What explains this, and what was its macroeconomic consequence?",
  "options": [
   "Wages rose sharply as firms competed for workers; this triggered a wage-price spiral in 2020.",
   "The Fed's asset purchases were paid directly to households; this raised inflation immediately in 2020.",
   "Large government transfers (stimulus checks, an extra $600 a week of unemployment benefits, forgivable PPP loans); households saved much of the money at first and spent it when the economy reopened, fueling the rapid recovery.",
   "Taxes were raised, which increased disposable income through Ricardian equivalence."
  ],
  "answer": [
   2
  ],
  "explain": "Disposable income is income after taxes and transfers. The CARES Act and later laws (about $5.5 trillion in total) paid three rounds of checks, added $600 a week to unemployment benefits from April to July 2020 and gave forgivable loans to firms. Households saved much of it at first and spent it once vaccines arrived, contributing to the sharp recovery and later to excess demand. Wages did not cause the jump, and there was no wage-price spiral in 2020 (inflation fell). The Fed's purchases were paid with bank reserves, not payments to households. Higher taxes would lower disposable income."
 },
 {
  "id": "L15-mc-10",
  "lec": 15,
  "type": "mc",
  "topic": "inflation-2021-22",
  "q": "In 2021-22, the American Rescue Plan raised demand further, while energy price hikes, supply-chain disruptions and labor shortages raised firms' costs. The diagram shows the shifts. Seen through the lens of the IS-MP/AS-AD model, what is the effect?",
  "fig": {
   "kind": "asad",
   "moves": [
    "AD+",
    "AS+"
   ]
  },
  "options": [
   "Inflation falls and the output gap rises.",
   "Inflation rises for sure; the effect on the output gap depends on the relative size of the two shifts.",
   "The output gap falls for sure; inflation is ambiguous.",
   "Nothing happens, because the two shifts cancel out."
  ],
  "answer": [
   1
  ],
  "explain": "The extra stimulus raises a and shifts AD right, which raises inflation and the output gap. Higher costs raise o and shift AS up, which raises inflation and lowers the output gap. Both shifts push inflation up, so inflation rises for sure; the output gap rises if the demand shift dominates, as it did when the gap turned positive in 2021. Option 1 gets inflation wrong. Option 3 describes spring 2020 (AD left, AS up). The shifts reinforce each other on inflation, so they cannot cancel."
 },
 {
  "id": "L15-mc-11",
  "lec": 15,
  "type": "mc",
  "topic": "fed-accommodation-2021",
  "q": "Throughout 2021 the federal funds rate stayed at zero while inflation rose. In the rule R - r = m_pi(pi - pi_target) + m_y(output gap), this means the nominal rate rose less than one for one with inflation (the case m_pi < 0 in the notes). What does this imply in the IS-MP/AS-AD model?",
  "options": [
   "The real interest rate rises as inflation rises, so the AD curve becomes flatter and inflation stays contained.",
   "Nothing changes, because only the real interest rate matters and it is fixed at the natural rate.",
   "The AS curve shifts down because firms expect the Fed to keep rates low.",
   "The real interest rate falls as inflation rises, which adds to demand: the AD curve pivots and becomes steeper (vertical at m_pi = 0, upward sloping when m_pi < 0), raising inflation and the output gap."
  ],
  "answer": [
   3
  ],
  "explain": "With the nominal rate stuck at zero, higher inflation means a lower real rate (Fisher equation), so instead of cooling demand, rising inflation stimulates it. In the model the AD curve pivots: it would be vertical if the real rate did not respond to inflation and slopes up if the real rate falls with inflation, which amplifies both inflation and the output gap. A rising real rate describes the Taylor principle, the opposite case. Low rates do not shift AS down; if anything, rising inflation expectations shift it up. The real rate was not fixed; it fell deeply negative."
 },
 {
  "id": "L15-ma-02",
  "lec": 15,
  "type": "ma",
  "topic": "fed-late-2021",
  "q": "According to the case \"How to Fight Inflation: March 2022 FOMC Meeting\" and the lecture, which of the following were reasons why the Fed waited until March 2022 to raise rates? Select all that apply.",
  "options": [
   "It saw inflation as \"transitory,\" concentrated in durable goods such as used cars and in energy, with anchored long-term expectations.",
   "Its August 2020 framework (flexible average inflation targeting) aimed for inflation moderately above 2% for some time after years below 2%.",
   "Its staff misread the recovery: in December 2020 they expected slack until late 2021, while by today's estimate the output gap was already positive in spring 2021.",
   "The zero lower bound prevented the Fed from raising its policy rate."
  ],
  "answer": [
   0,
   1,
   2
  ],
  "explain": "The notes list five reasons: the transitory view (Powell at Jackson Hole, August 2021), the new framework, promises made in the downturn (rates near zero through 2023, asset purchases until March 2022), political pressure, and a wrong read of the recovery and output gap. The Tealbook of December 2020 put the spring 2020 gap at about -4% and expected slack until late 2021; today's estimate shows -8.8% then, but a positive gap from spring 2021, reaching 2.1% by end-2021. The zero lower bound limits cutting rates, not raising them, so it was no obstacle to tightening."
 },
 {
  "id": "L15-mc-12",
  "lec": 15,
  "type": "mc",
  "topic": "soft-landing",
  "q": "The graph shows (approximately) the lower limit of the fed funds target range and PCE inflation from 2021 to 2024. Inflation fell from a peak of 7.2% in June 2022 to below 3% in November 2023 without a recession. Based on the Phillips curve pi = pi_expected + v(output gap) + o, what made this soft landing possible?",
  "fig": {
   "kind": "line",
   "title": "Fed funds target (lower limit) and PCE inflation, % (approx.)",
   "x": [
    2021,
    2021.5,
    2022,
    2022.5,
    2023,
    2023.5,
    2024
   ],
   "xlabel": "Year",
   "series": [
    {
     "name": "Fed funds (lower limit)",
     "y": [
      0,
      0,
      0,
      1.5,
      4.25,
      5,
      5.25
     ]
    },
    {
     "name": "PCE inflation",
     "y": [
      1.5,
      4,
      6,
      6.8,
      5.3,
      3.3,
      2.6
     ]
    }
   ]
  },
  "options": [
   "Supply shocks faded (o back toward 0) and long-term inflation expectations stayed anchored near 2%, so inflation could fall without a negative output gap.",
   "A large negative output gap created by the Fed's rate hikes.",
   "The Fed raised its inflation target, which lowered inflation expectations.",
   "Inflation expectations rose sharply, which made firms cut prices."
  ],
  "answer": [
   0
  ],
  "explain": "For inflation to fall with a roughly zero output gap, the Phillips curve requires o to fall and expected inflation to stay near target. Both happened: supply shocks subsided, and market measures of long-term expectations (the 5-year, 5-year forward rate) stayed between about 2.05% and 2.46%. Inflation started falling in mid-2022, before the fed funds rate was high, because supply shocks were fading and forward guidance had already raised longer-term rates. There was no large negative output gap; that would have been a Volcker-style recession. The Fed reaffirmed, not raised, its 2% target, and rising expectations would push inflation up, not down."
 },
 {
  "id": "L15-mc-13",
  "lec": 15,
  "type": "mc",
  "topic": "look-through-credibility",
  "q": "Nakamura, Riblier and Steinsson (2025) compare \"early risers\" (such as Brazil, Chile, Hungary and Poland), which raised policy rates sooner and by more (8.5 points on average), with \"late risers\" (such as the United States and the euro area, 4.2 points). Inflation rose by 10.8 points in the early risers and only 5.9 points in the late risers. What is the authors' interpretation?",
  "options": [
   "Raising rates early causes inflation, so central banks should always wait.",
   "Late risers had smaller supply shocks because they are larger economies.",
   "Early risers were mostly countries with a history of high inflation; lacking credibility, they had to fight both the supply shock and the rise in inflation expectations it triggered, while credible central banks like the Fed could look through the shock.",
   "Early risers had pegged exchange rates, which forced them to raise rates."
  ],
  "answer": [
   2
  ],
  "explain": "The rise in policy rates from January 2021 to July 2022 is closely related to a country's average inflation in 1990-2019: past inflation explains about two-thirds of the variation. A central bank with a poor record must respond to supply shocks, because otherwise expectations rise and inflation becomes entrenched; a credible central bank can look through them because expectations stay put. The data do not show that raising rates causes inflation; causality runs from poor credibility to both. Size and pegs are not the explanation offered."
 },
 {
  "id": "L15-es-01",
  "lec": 15,
  "type": "es",
  "topic": "crowding-out",
  "q": "The economy is at potential output with inflation at the 2% target. Congress enacts a large, persistent increase in government purchases that is later reversed. Using the IS-MP/AS-AD model, explain step by step what happens to the output gap, inflation and the real interest rate (i) on impact, (ii) while the stimulus lasts and (iii) when it ends. What is the net output gain over time, and which two assumptions drive that result?",
  "fig": {
   "kind": "asad",
   "moves": [
    "AD+"
   ]
  },
  "explain": "The stimulus shifts AD right; the economy moves up the AS curve with higher inflation and a positive gap, and the Fed raises the real rate (crowding out). Persistent above-target inflation raises expectations, AS shifts up until the gap is zero with higher inflation and real rate. When the stimulus ends, AD shifts back and the economy goes into recession before returning. Boom and bust offset: no net gain, because potential is unchanged and the economy started at potential.",
  "model": "On impact the stimulus raises a and shifts AD right. Multiplier effect: higher income raises consumption in successive rounds. As the output gap opens, firms raise prices, so the economy moves up the AS curve to point B with higher inflation; following its rule, the Fed raises the real interest rate, which lowers consumption and investment and offsets part of the stimulus (crowding out). While the stimulus lasts, inflation stays above target and expected inflation rises, so the AS curve shifts up period after period; the Fed keeps raising the real rate until the stimulus is fully neutralized at point C, with a zero output gap but higher inflation and a higher real rate. When the stimulus ends, AD shifts back, but inflation expectations are still high, so the Fed keeps the real rate above its natural level: the economy jumps to D, a recession, and only gradually returns to A as expectations fall. The boom and the bust offset each other, so there is no net output gain. This relies on two assumptions: the stimulus does not raise potential output, and the economy starts at potential rather than in a deep recession at the zero lower bound.",
  "points": [
   "Impact: AD right; move up AS (A to B); higher inflation and positive gap; Fed raises real rate, crowding out",
   "Persistence: expectations rise, AS shifts up until gap is zero at C with higher inflation and real rate",
   "End: AD shifts back, Fed keeps real rate high, recession (D), gradual return to A",
   "Boom and bust offset: no net gain",
   "Assumptions: potential output unchanged; economy starts at potential (not a ZLB recession)"
  ]
 },
 {
  "id": "L15-es-02",
  "lec": 15,
  "type": "es",
  "topic": "multiplier-recession-zlb",
  "q": "Studies find that government purchases raise GDP by $0.6 to $1 per dollar on average, by $1 to $2 at the zero lower bound, and recent studies by about 0 to 0.5 in expansions versus 1 to 1.5 in recessions. Explain these findings using the multiplier effect and the crowding out effect. Why was the COVID stimulus of 2020 highly effective by these standards, and why was the 2021 American Rescue Plan arguably \"too much of a good thing\"?",
  "explain": "In recessions the multiplier effect is larger (more borrowing-constrained households, confidence), and crowding out is smaller, especially at the ZLB where the Fed does not raise the real rate. The 2020 stimulus was timely, targeted and came at the ZLB. By 2021 the gap was closing, so the extra stimulus mostly raised inflation.",
  "model": "Fiscal stimulus equals the multiplier effect minus crowding out. The multiplier effect, 1/(1 - x), depends on how much consumption responds to transitory income. In a recession more households are borrowing constrained and confidence is low, so a stimulus relaxes constraints and more of it is spent: x and the multiplier are larger. Crowding out depends on how much the Fed raises the real rate as inflation rises. In a recession the Fed is less eager to raise rates, and at the zero lower bound the real rate is already higher than it would like, so it does not raise it at all and the stimulus has its full effect; starting from a negative output gap, the stimulus only closes the gap and there is no bust afterward. In 2020 the stimulus (about $5.5 trillion in four laws) was timely, targeted at households and firms that needed it, and came with the Fed at zero, so it was very effective: GDP regained its pre-pandemic level by early 2021. But by spring 2021 the output gap was already turning positive. The American Rescue Plan, about three times the remaining gap by Blanchard's estimate, then mainly raised demand above potential and inflation, especially as the Fed kept rates at zero.",
  "points": [
   "Stimulus = multiplier effect minus crowding out",
   "Recessions: larger multiplier (borrowing constraints, confidence)",
   "ZLB/recession: Fed does not raise real rate, little crowding out; no bust if gap starts negative",
   "2020: timely, targeted, at ZLB, so effective",
   "2021 ARP: gap already closing, too large relative to remaining gap, so inflation"
  ]
 },
 {
  "id": "L15-es-03",
  "lec": 15,
  "type": "es",
  "topic": "fiscal-multiplier-effect",
  "q": "Use the IS curve with the multiplier, output gap = [1/(1 - x)] x (a - b(R - r)). Let x = 0.5 and b = 0.5. The government raises purchases so that a rises by 1.5% of potential output. (a) What is the multiplier, and how much does the output gap rise if the real interest rate is unchanged, as at the zero lower bound? (b) Suppose instead the Fed responds by raising the real interest rate by 1 percentage point. How much does the output gap rise now, and how large is crowding out? (c) Explain what determines x and why a larger x also makes monetary policy more powerful.",
  "explain": "Multiplier = 1/(1 - 0.5) = 2. At constant R the gap rises by 2 x 1.5 = 3%. With R up 1 point, the gap rises by 2 x (1.5 - 0.5) = 2%, so crowding out is 1 point. x reflects excess sensitivity of consumption (borrowing constraints, precautionary saving, myopia); it scales the effect of any demand shock, including interest rate changes.",
  "model": "(a) The multiplier is 1/(1 - x) = 1/(1 - 0.5) = 2. With the real rate unchanged, the output gap rises by 2 x 1.5% = 3% of potential output: the initial 1.5% increase in purchases raises income, which raises consumption by half of the gap, which raises income again, and so on. (b) If the Fed raises the real rate by 1 point, the term b(R - r) rises by 0.5 x 1 = 0.5, so the output gap rises by 2 x (1.5 - 0.5) = 2%. Crowding out reduces the output effect by 1 percentage point, one third of the ZLB effect: higher rates lower consumption and investment, and the multiplier amplifies that decline too. (c) x captures the sensitivity of consumption to transitory income, which the permanent income hypothesis understates. It is large when many households face borrowing constraints, save for precautionary reasons and spend when income comes in, or are myopic. Because the multiplier applies to the whole term a - b(R - r), a larger x amplifies not only fiscal shocks but also interest rate changes and other demand shocks: small shocks can have large effects, and so can monetary policy.",
  "points": [
   "Multiplier = 1/(1 - 0.5) = 2",
   "Constant real rate: gap +3%",
   "Real rate +1: gap = 2 x (1.5 - 0.5) = +2%; crowding out = 1 point",
   "x = excess sensitivity of consumption (borrowing constraints, precautionary saving, myopia)",
   "Multiplier scales all demand shocks, including interest rate changes"
  ]
 },
 {
  "id": "L15-es-04",
  "lec": 15,
  "type": "es",
  "topic": "covid-shocks-asad",
  "q": "Explain the COVID recession of spring 2020 and the recovery to early 2021 using the IS-MP/AS-AD model. Which curves shifted and why? Why did inflation fall only modestly, from 1.8% to 0.5%, even though the output gap reached -8.8%? Discuss the role of potential output.",
  "fig": {
   "kind": "asad",
   "moves": [
    "AD-",
    "AS+"
   ]
  },
  "explain": "Collapsing services spending and investment lowered a (AD left); higher costs and lower labor supply raised o (AS up). The gap fell for sure, inflation was ambiguous and fell modestly because the supply shock offset part of the demand shock, and because part of the fall in GDP was a fall in potential output. Stimulus and reopening shifted AD back; AS only partly shifted back.",
  "model": "The pandemic hit with negative demand and supply shocks at once. Stay-at-home orders, business restrictions and infection risk collapsed spending on services, and uncertainty and tighter financing cut investment: a fell and the AD curve shifted left. Working from home, testing and cleaning raised firms' costs, capital was in the wrong places and infections reduced labor supply: o rose and the AS curve shifted up. Both shifts lower the output gap, so a deep recession was certain (real GDP -9.1%, unemployment 14.8% in April 2020). But the demand shock lowers inflation while the supply shock raises it, so inflation was ambiguous; it fell but stayed positive, showing the demand shock was larger, with sectoral differences (durable goods prices up, air travel down). In addition, lower productivity and labor supply may have lowered potential output; to the extent actual output fell in proportion, the gap did not change, so there was less downward pressure on inflation. From mid-2020 to early 2021, easing restrictions and massive fiscal and monetary stimulus raised a, shifting AD back right, while the AS curve shifted back down only partly because of supply-chain bottlenecks and labor shortages.",
  "points": [
   "Demand collapse lowers a: AD shifts left",
   "Higher costs/lower labor supply raise o: AS shifts up",
   "Output gap falls for sure; inflation ambiguous; data show demand shock dominated",
   "Lower potential output reduces the fall in the gap and the downward pressure on inflation",
   "Recovery: stimulus and reopening shift AD back; AS only partly back (bottlenecks)"
  ]
 },
 {
  "id": "L15-es-05",
  "lec": 15,
  "type": "es",
  "topic": "inflation-2021-22",
  "q": "Inflation reached 9.0% (CPI) and 7.2% (PCE) in June 2022, the highest since the early 1980s. Using the IS-MP/AS-AD model, explain why inflation rose so much in 2021-22. Discuss both the shocks and the three ways in which the Fed's accommodating policy can be read in the model.",
  "fig": {
   "kind": "asad",
   "moves": [
    "AD+",
    "AS+"
   ]
  },
  "explain": "More stimulus (ARP) shifted AD right; energy prices, supply-chain disruptions and labor shortages shifted AS up; both raise inflation. The Fed added to it: a temporarily higher target, a misread output gap (both shift AD further right), and a less than one-for-one response that made the real rate fall and pivoted AD.",
  "model": "In 2021-22 demand and supply pushed inflation up together. Vaccines and reopening raised demand, and the American Rescue Plan of March 2021 raised a further, shifting AD right; with potential output lower after the pandemic, output may have ended above potential. Meanwhile energy price hikes (partly the war in Ukraine), supply-chain disruptions and labor shortages raised o, shifting AS up. Both shifts raise inflation. Monetary policy added to the pressure: the Fed kept rates at zero while inflation rose. Using the rule R - r = m_pi(pi - target) + m_y(gap), this can be read three ways. First, a temporarily higher inflation target, like the 2020 average-inflation framework: AD shifts further right. Second, a misread output gap: the Fed thought slack remained (Tealbook expected slack until late 2021) when the gap was already positive, so it kept stimulating; AD shifts further right, the mistake of the 1970s. Third, a less than one-for-one response: with the nominal rate at zero, rising inflation lowered the real rate, so the AD curve pivoted and became steeper or even upward sloping. All three raise inflation and the output gap.",
  "points": [
   "Demand: reopening and American Rescue Plan raise a, AD right",
   "Supply: energy, supply chains, labor shortages raise o, AS up",
   "Reading 1: temporarily higher inflation target (2020 framework), AD right",
   "Reading 2: misread output gap, AD right (as in 1970s)",
   "Reading 3: nominal rate fixed at zero so real rate falls as inflation rises; AD pivots/steepens"
  ]
 },
 {
  "id": "L15-es-06",
  "lec": 15,
  "type": "es",
  "topic": "fed-late-2021",
  "q": "Why did the Fed react so late to the rise in inflation in 2021? Discuss the reasons given in the case and lecture, and use the comparison between the Fed staff's December 2020 output gap estimate and today's estimate to show how one of these reasons repeated a mistake of the 1970s.",
  "explain": "Transitory view, the new FAIT framework, promises of zero rates through 2023 and purchases until March 2022, political pressure, and a wrong read of the recovery. Staff estimated a -4% gap and expected slack until late 2021; today's estimate shows -8.8% but positive from spring 2021, partly because staff assumed potential output had fallen. Overestimating slack is the 1970s mistake.",
  "model": "The case gives five reasons. First, inflation looked transitory: at Jackson Hole in August 2021 Powell argued it was concentrated in durable goods and energy, with no wage-price spiral and anchored long-term expectations; he only retired the word on November 30, 2021. Second, the August 2020 framework of flexible average inflation targeting aimed for inflation moderately above 2% after years below. Third, promises made in the downturn: rates near zero through 2023 and asset purchases that were tapered only from November 2021 and ended just before the first hike. Fourth, political pressure, including the timing of Powell's reappointment. Fifth, a wrong read of the recovery: policymakers expected a slow recovery like after 2008-09. The Tealbook of December 2020 put the output gap at about -4% in spring 2020 and expected slack until late 2021. Today's estimate shows a much deeper trough, about -8.8%, but a positive gap from spring 2021, reaching 2.1% by the end of 2021, partly because staff assumed potential output had fallen. So in 2021 the Fed believed the economy had slack when it was already overheating. In the 1970s the Fed likewise read the productivity slowdown as weak demand and kept policy too loose; in the model both mistakes shift AD to the right.",
  "points": [
   "Transitory view (Jackson Hole 2021)",
   "New framework: aim for inflation moderately above 2%",
   "Forward guidance promises (zero through 2023, QE until March 2022) and political pressure",
   "Misread gap: staff -4% and slack until late 2021 vs today -8.8% but positive from spring 2021",
   "Same as 1970s: overestimating slack/misreading potential output shifts AD right"
  ]
 },
 {
  "id": "L15-es-07",
  "lec": 15,
  "type": "es",
  "topic": "soft-landing",
  "q": "Explain, using the Phillips curve pi = pi_expected + v(output gap) + o, how the Fed was able to bring inflation down from 2022 to 2024 without a recession, and why the outcome differed from the Volcker disinflation of the early 1980s. Use the evidence on inflation expectations from class.",
  "explain": "A soft landing requires o to fall and expected inflation to stay at target. Supply shocks faded and long-term expectations stayed at 2-2.5%, built by decades of credibility, so the needed real rate peaked below 3% vs over 9% in 1981. In the early 1980s expectations had to be brought down by a deep recession.",
  "model": "In the Phillips curve, inflation can fall with a zero output gap only if the supply shock term o falls and expected inflation stays at the target. If expectations had risen with inflation, as in the 1970s, only a negative output gap, a recession, could have brought inflation down. Both conditions held in 2022-24. Supply-chain and energy shocks subsided, and PCE inflation fell below 3% by November 2023. Long-term expectations stayed anchored: the 5-year, 5-year forward rate ranged only from 2.05% to 2.46% in 2021-24, even though household expectations for the next year rose to 5.4% in March 2022, moving with salient prices such as gasoline. The Fed raised rates from March 2022 to 5.25-5.5% by July 2023, and forward guidance had already raised long rates, so inflation started falling in mid-2022. The anchoring reflected decades of credibility: the Volcker disinflation, preemptive tightening under Greenspan, and the formal 2% target in 2012. As a result the real fed funds rate needed peaked below 3% in 2024, against more than 9% in 1981, when Volcker first had to convince people he was serious and a deep recession was required.",
  "points": [
   "Soft landing requires o falling and expected inflation near 2%",
   "Supply shocks faded; inflation below 3% by Nov 2023",
   "Long-term expectations anchored (5y5y 2.05-2.46%); household expectations volatile",
   "Credibility from Volcker, Greenspan, 2012 target",
   "Needed real rate below 3% vs over 9% in 1981; Volcker needed a recession to lower expectations"
  ]
 },
 {
  "id": "L15-es-08",
  "lec": 15,
  "type": "es",
  "topic": "look-through-credibility",
  "q": "In 2026, consumer price inflation is 3.7% (September), partly because of higher oil and gas prices. Some argue the Fed should again \"look through\" this supply shock. Using the evidence from Nakamura, Riblier and Steinsson and the lecture, explain when a central bank can afford to look through supply shocks, why there is a limit, and what the professor recommends.",
  "explain": "A credible central bank can look through supply shocks because expectations stay anchored and inflation fades with the shock; early risers with poor records had to fight expectations. Doing it again while the memory of post-COVID inflation is fresh risks unanchoring expectations, as in the 1970s second wave. The professor recommends bringing inflation back to 2% now, while the economy is strong.",
  "model": "Looking through a supply shock means not responding to its direct effect on inflation, which spares the economy a recession. It works only if inflation expectations stay anchored, so that inflation comes down by itself once the shock fades. Nakamura, Riblier and Steinsson show this across countries: early risers such as Brazil, Chile, Hungary and Poland raised rates by 8.5 points on average yet saw inflation rise by 10.8 points, while late risers such as the U.S. and euro area raised by 4.2 points and saw 5.9 points. The early risers had histories of high inflation; past inflation explains about two-thirds of the variation in rate increases. Without credibility, a central bank must fight both the shock and the rise in expectations it triggers. But credibility is not unlimited. Looking through a second time, while the memory of the 2021-22 inflation is fresh, may erode credibility and lift expectations; in the 1970s a second, larger wave of inflation followed the first as expectations came unanchored and the Fed accommodated. The professor's view is that the Fed should bring inflation back to 2% and re-establish credibility now, while the economy is doing well and political pressure is lower, since the dire fiscal outlook will only make it harder.",
  "points": [
   "Look through = not responding to direct effect of supply shock; requires anchored expectations",
   "Early risers (poor records) raised more and still had more inflation; late risers credible",
   "Limit: repeated looking through erodes credibility (1970s second wave)",
   "Professor: return inflation to 2% now while economy strong; fiscal outlook makes it harder later"
  ]
 },
 {
  "id": "L15-es-09",
  "lec": 15,
  "type": "es",
  "topic": "inflation-2021-22",
  "q": "Compare the causes of the Great Inflation of the 1970s with those of the pandemic inflation, using the three categories discussed in class (supply shocks, misread potential output, policy), and show how each maps into the AS-AD model. What made the outcome after 2022 different?",
  "explain": "Supply shocks (oil 1973-74, 1979 vs supply chains and energy) shift AS up; misread potential (productivity slowdown vs misread recovery/gap) shifts AD right; policy (political pressure and Fed mistakes) shifts AD right and steeper. The difference: anchored expectations after 2022 allowed a soft landing instead of a second wave.",
  "model": "The causes line up closely. Supply shocks: the oil shocks of 1973-74 and 1979 in the 1970s, supply-chain disruptions and energy price shocks in 2021-22. In the model these raise o and shift AS up, giving more inflation at any output gap. Misread potential output: in the 1970s the Fed read the productivity slowdown as weak demand; in 2021 it misread the recovery and the output gap, believing there was slack when the gap was already positive. Either way the Fed stimulates too much, shifting AD right, with more inflation and a higher output gap; Jones notes lower potential output after the pandemic played the role of the productivity slowdown. Policy: political pressure and Fed mistakes in both periods (Nixon and Burns; the transitory view, the 2020 framework and pressure for easy money), which shift AD right and make it steeper because the real rate does not rise enough with inflation. The difference is what came next. In the 1970s expectations came unanchored and a second, larger wave followed, ended only by Volcker's recession. After 2022 long-term expectations stayed near 2%, supply shocks faded, and the Fed tightened, so inflation fell without a recession.",
  "points": [
   "Supply shocks: oil vs supply chains/energy: AS up",
   "Misread potential: productivity slowdown vs misread recovery/gap: AD right",
   "Policy: political pressure and Fed mistakes: AD right and steeper",
   "Difference: expectations stayed anchored after 2022, so soft landing instead of second wave"
  ]
 },
 {
  "id": "L16-mc-01",
  "lec": 16,
  "type": "mc",
  "topic": "debt-dynamics-recipe",
  "q": "At the end of a fiscal year, federal debt held by the public is $32.1 trillion and nominal GDP is $31.8 trillion. For the next year, suppose the primary deficit is $0.8 trillion, the average interest rate on federal debt is 3.4%, and nominal GDP grows by 4.5%. Based on these numbers, debt held by the public at the end of next year will be about ______, and the debt-to-GDP ratio about ______.",
  "options": [
   "$33.2 trillion / 99.9%",
   "$33.2 trillion / 104.4%",
   "$34.0 trillion / 106.9%",
   "$34.0 trillion / 102.3%"
  ],
  "answer": [
   3
  ],
  "explain": "Next year's debt is last year's debt plus interest plus the primary deficit: 32.1 x 1.034 + 0.8 = 33.19 + 0.8 = $34.0 trillion. Next year's GDP is 31.8 x 1.045 = $33.23 trillion, so the ratio is 34.0/33.23 = 102.3%. $33.2 trillion forgets the primary deficit (only interest accrues). 106.9% divides by last year's GDP, forgetting nominal GDP growth. 104.4% makes both mistakes."
 },
 {
  "id": "L16-mc-02",
  "lec": 16,
  "type": "mc",
  "topic": "debt-dynamics-i-g",
  "q": "The debt-to-GDP ratio is 100%. The average interest rate on government debt is 5%, nominal GDP grows by 4%, and the government runs a primary deficit of 2% of GDP. Using the approximation change in (B/Y) = (i - g)(B/Y) + (G - T)/Y, by how much does the debt ratio change this year?",
  "options": [
   "It rises by about 3 points.",
   "It rises by about 1 point.",
   "It falls by about 1 point.",
   "It rises by about 7 points."
  ],
  "answer": [
   0
  ],
  "explain": "The interest-growth term is (0.05 - 0.04) x 100% = 1 point, and the primary deficit adds 2 points, so the ratio rises by about 3 points. One point forgets the primary deficit. Falling by 1 point reverses the sign of i - g. Seven points adds the full interest rate (5) to the primary deficit (2), ignoring that GDP growth also shrinks the ratio."
 },
 {
  "id": "L16-mc-03",
  "lec": 16,
  "type": "mc",
  "topic": "debt-steady-state",
  "q": "Suppose the government permanently runs a primary deficit of 2.5% of GDP, nominal GDP grows at 4.5% a year, and the average interest rate on the debt is 3.5%. According to the debt dynamics seen in class, what happens to the debt-to-GDP ratio in the long run?",
  "options": [
   "It explodes, because the government never runs primary surpluses.",
   "It converges to a steady state of 25% of GDP.",
   "It converges to a steady state of 250% of GDP.",
   "It converges to zero, because i < g."
  ],
  "answer": [
   2
  ],
  "explain": "With i < g, the debt ratio settles at (B/Y)* = [(G - T)/Y]/(g - i) = 2.5%/1% = 250% of GDP. Because the economy grows faster than interest accumulates, a constant primary deficit does not make the ratio explode. 25% divides by 10 instead of by 0.01. The ratio goes to zero with i < g only if the primary budget is balanced. The realistic caveat from class: such high debt would likely push i up until i > g."
 },
 {
  "id": "L16-mc-04",
  "lec": 16,
  "type": "mc",
  "topic": "debt-dynamics-i-g",
  "q": "The graph shows (approximately) CBO's February 2026 projections of nominal GDP growth g and the average interest rate on federal debt i. Based on this graph and the debt dynamics seen in class, which statement is correct?",
  "fig": {
   "kind": "line",
   "title": "CBO projections, % (approx.)",
   "x": [
    2026,
    2028,
    2032,
    2040,
    2048,
    2056
   ],
   "xlabel": "Fiscal year",
   "series": [
    {
     "name": "Nominal GDP growth g",
     "y": [
      5.2,
      4.1,
      3.75,
      3.65,
      3.55,
      3.5
     ]
    },
    {
     "name": "Average interest rate i",
     "y": [
      3.3,
      3.5,
      3.8,
      3.95,
      4.05,
      4.1
     ]
    }
   ]
  },
  "options": [
   "Because g stays positive, the debt ratio will stabilize as long as the primary deficit stays constant.",
   "Since i stays below 5%, the debt is sustainable regardless of primary deficits.",
   "Because i rises, the government's primary deficit automatically falls, which stabilizes the debt ratio.",
   "From about 2032 on, i > g, so the debt ratio rises even with a balanced primary budget; only primary surpluses can stabilize it."
  ],
  "answer": [
   3
  ],
  "explain": "The change in the debt ratio is about (i - g)(B/Y) plus the primary deficit. Once i exceeds g, which in CBO's projections happens from fiscal 2032, the first term is positive: the debt ratio rises even with zero primary deficit, and only primary surpluses keep it from rising. What matters is i relative to g, not whether g is positive or i is below some level. A higher interest rate raises the total deficit through net interest; it does not lower the primary deficit."
 },
 {
  "id": "L16-mc-05",
  "lec": 16,
  "type": "mc",
  "topic": "debt-dynamics-i-g",
  "q": "The graph shows three simulated paths of the debt-to-GDP ratio, each starting at 100%. Which combination of interest rate, growth rate and primary deficit generates the accelerating path (Path B)?",
  "fig": {
   "kind": "line",
   "title": "Debt-to-GDP ratio (%), simulated",
   "x": [
    0,
    5,
    10,
    15,
    20,
    25,
    30,
    35,
    40
   ],
   "xlabel": "Years",
   "series": [
    {
     "name": "Path A",
     "y": [
      100,
      105,
      110,
      114,
      118,
      122,
      125,
      128,
      131
     ]
    },
    {
     "name": "Path B",
     "y": [
      100,
      115,
      131,
      148,
      165,
      183,
      202,
      223,
      244
     ]
    },
    {
     "name": "Path C",
     "y": [
      100,
      91,
      83,
      75,
      68,
      62,
      56,
      51,
      46
     ]
    }
   ]
  },
  "options": [
   "i = 3%, g = 5%, primary deficit of 3% of GDP.",
   "i = 3%, g = 5%, balanced primary budget.",
   "i = 5%, g = 4%, primary deficit of 2% of GDP.",
   "i = 5%, g = 4%, primary surplus large enough to offset the interest-growth gap."
  ],
  "answer": [
   2
  ],
  "explain": "With i > g the debt grows faster than GDP, and each year the interest-growth term (i - g)(B/Y) gets bigger as the ratio rises; adding a primary deficit makes the path rise ever faster (Path B, from 100% to about 245% in 40 years, with each decade adding more than the last). With i < g and a 3% primary deficit, the ratio rises but levels off toward its steady state of about 3%/(5% - 3%) = 150% (Path A). With i < g and a balanced primary budget, the ratio falls (Path C). With a primary surplus that offsets the interest-growth gap, the ratio would stay flat at 100%."
 },
 {
  "id": "L16-ma-01",
  "lec": 16,
  "type": "ma",
  "topic": "cbo-projections",
  "q": "Which of the following statements about CBO's February 2026 budget projections (2026-2036) are correct? Select all that apply.",
  "options": [
   "Discretionary spending, such as defense, is the fastest-growing part of the budget.",
   "Debt held by the public rises from 101% of GDP in 2026 to 120% in 2036, passing the 1946 record of 106% in 2030.",
   "Revenues fall far below their 50-year average, which is the main driver of rising deficits.",
   "The primary deficit declines from 2.6% to 2.1% of GDP, while net interest rises from 3.3% to 4.6% of GDP: rising interest costs drive the increase in the total deficit."
  ],
  "answer": [
   1,
   3
  ],
  "explain": "CBO projects the total deficit rising from 5.8% to 6.7% of GDP even though the primary deficit falls, because net interest grows from $1.0 trillion (3.3%) to $2.1 trillion (4.6%); net interest is the fastest-growing item. Debt rises from $32.1 trillion (101%) to $56.2 trillion (120%), passing the 1946 record in 2030, and reaches 175% by 2056 in the long-term outlook. Revenues rise slightly to 17.8% of GDP, a bit above their 50-year average of 17.3%. Discretionary spending is falling as a share of GDP; mandatory spending on Social Security, Medicare and Medicaid and interest are what rise."
 },
 {
  "id": "L16-mc-06",
  "lec": 16,
  "type": "mc",
  "topic": "structural-deficits",
  "q": "From 1965 to 2017, the U.S. primary deficit was close to zero when the unemployment rate was around 5%. In 2018-19 and in CBO's projections for 2025-35, the primary deficit is about 2-3% of GDP with unemployment around 4%. What does this pattern indicate?",
  "options": [
   "The U.S. is in a new regime of structural deficits: large deficits persist even at full employment, so growth alone will not close them.",
   "Deficits are cyclical: they will disappear once the economy recovers.",
   "The deficits are entirely due to higher interest payments.",
   "Low unemployment causes primary deficits through higher transfer payments."
  ],
  "answer": [
   0
  ],
  "explain": "Structural deficits are deficits that persist when the economy is at full employment. Historically, deficits followed the business cycle; now they are large even with low unemployment. Cyclical deficits would shrink in a strong economy, which is not what we see. The primary deficit excludes interest by definition, so interest cannot explain it. The shift came from tax cuts (2001, 2003, 2017), higher spending on health care and Social Security and the responses to two recessions, not from low unemployment."
 },
 {
  "id": "L16-mc-07",
  "lec": 16,
  "type": "mc",
  "topic": "default",
  "q": "For fiscal 2026, CBO projected a primary deficit of about $0.8 trillion and net interest of about $1.0 trillion. Suppose the U.S. government defaulted on all interest payments. What would happen to its borrowing needs?",
  "options": [
   "They would disappear, because default eliminates the deficit.",
   "It would run a surplus of $0.2 trillion.",
   "It would need to borrow $1.8 trillion, since default does not change anything.",
   "It would still need to borrow about $0.8 trillion to cover the primary deficit, now from lenders who have just been defaulted on."
  ],
  "answer": [
   3
  ],
  "explain": "The total deficit equals net interest plus the primary deficit. Default wipes out the interest payments ($1.0 trillion), but spending other than interest still exceeds revenue by about $0.8 trillion, which still has to be borrowed, at much higher rates after a default. So default does not make the deficit go away. It also hits everyone who holds Treasuries (banks, pension funds, money market funds) and raises borrowing costs for years. There is no surplus: the primary deficit remains."
 },
 {
  "id": "L16-mc-08",
  "lec": 16,
  "type": "mc",
  "topic": "inflate-away-debt",
  "q": "The debt-to-GDP ratio is 100% and i = g = 4%. Prices unexpectedly jump by 5% once, and everyone expects inflation to return to its old rate afterward. What happens to the debt ratio?",
  "options": [
   "It falls once to about 95.2% and stays lower, since new bonds are issued at the same interest rate as before.",
   "It falls by 5 points every year from now on.",
   "It is unchanged, because the government owes more in real terms.",
   "It falls to 95.2% only for long-term bonds; Treasury bills are unaffected."
  ],
  "answer": [
   0
  ],
  "explain": "Nominal GDP is 5% higher while the nominal debt is not, so the ratio falls once to 100/1.05 = 95.2%. Because nobody expects more inflation afterward, new bonds are issued at the same i, so the ratio simply stays lower; there is no repeated effect. The government owes dollars, and inflation lowers their real value, so it owes less in real terms, not more. For a one-time jump, maturity does not matter: bills and long bonds both lose 5% in real terms. Maturity only matters when inflation lasts several years."
 },
 {
  "id": "L16-ma-02",
  "lec": 16,
  "type": "ma",
  "topic": "inflate-away-debt",
  "q": "Some commentators argue that the U.S. could simply inflate away its debt. According to the lecture, which of the following are reasons why inflation cannot fix the U.S. debt problem? Select all that apply.",
  "options": [
   "Inflation works on today's stock of debt, not on future primary deficits, which are largely indexed to prices.",
   "It works only as a surprise; once people expect inflation, new debt is priced with higher interest rates.",
   "U.S. debt reprices fast: bills are about 22% of marketable debt and the average maturity is only about six years, so sustained inflation reaches interest costs within a few years.",
   "Inflation raises the interest rate paid on existing fixed-rate bonds immediately."
  ],
  "answer": [
   0,
   1,
   2
  ],
  "explain": "The notes list four limits: inflation acts on the stock of debt while projected primary deficits of about 2-2.6% of GDP are indexed (Social Security, Medicare, tax brackets); only unexpected inflation works; U.S. debt reprices fast (bills 22%, inflation-protected bonds about 7%, average maturity 71 months, plus Fed reserves paying a floating rate); and attempts raise future rates through higher expected short rates and a higher inflation risk premium. The rate on an existing fixed-rate bond is fixed at issuance; that is precisely why surprise inflation hurts bondholders, so option 4 is wrong."
 },
 {
  "id": "L16-mc-09",
  "lec": 16,
  "type": "mc",
  "topic": "who-pays-inflation",
  "q": "The lecture discussed three ways of using inflation to reduce government debt. Which pairing of method and who pays is correct?",
  "options": [
   "Surprise inflation: holders of cash; financial repression: holders of long-term bonds; printing money: buyers of new bonds.",
   "Surprise inflation: buyers of new bonds; financial repression: holders of cash; printing money: holders of long-term bonds.",
   "Surprise inflation: holders of fixed-rate (mostly long-term) bonds; financial repression: buyers of new bonds; printing money (seigniorage): holders of cash.",
   "All three are paid by taxpayers through higher future taxes."
  ],
  "answer": [
   2
  ],
  "explain": "Surprise inflation lowers the real value of fixed-rate bonds already outstanding; bills reprice within months, so long-term bondholders bear most of it, and it works only once. Financial repression, keeping interest rates below inflation for years (as after World War II), taxes buyers of new bonds, and needs a central bank that goes along. Seigniorage, the inflation tax, is paid by people holding money whose value falls. None of these is a tax on taxpayers through future taxes; that is the conventional route of primary surpluses."
 },
 {
  "id": "L16-mc-10",
  "lec": 16,
  "type": "mc",
  "topic": "seigniorage",
  "q": "U.S. currency in circulation is about $2.4 trillion, roughly 7% of GDP, and reserves now pay interest. Approximately how much revenue would one extra percentage point of inflation raise each year through seigniorage, and what does this imply?",
  "options": [
   "About 7% of GDP a year, enough to close the primary deficit.",
   "About 0.07% of GDP a year: printing money is a small source of revenue for the U.S.",
   "About 1% of GDP a year, since all prices rise by 1%.",
   "About $2.4 trillion a year, the whole stock of currency."
  ],
  "answer": [
   1
  ],
  "explain": "The inflation tax base is currency held by the public; one point of inflation erodes about 1% of it, so 0.01 x 7% of GDP = 0.07% of GDP a year. Reserves pay interest close to the policy rate, so they are not part of this tax base. Seven percent confuses the tax base with the tax. One percent of GDP applies the inflation rate to all of GDP rather than to money holdings. In rich countries seigniorage is small; it becomes important only where governments cannot tax or borrow, as in hyperinflations."
 },
 {
  "id": "L16-mc-11",
  "lec": 16,
  "type": "mc",
  "topic": "quantity-theory",
  "q": "In a country, the money supply grows by 20% a year, velocity rises by 1% a year and real GDP grows by 3% a year. According to the quantity equation MV = PY, what is inflation, approximately?",
  "options": [
   "About 24%",
   "About 20%",
   "About 18%",
   "About 16%"
  ],
  "answer": [
   2
  ],
  "explain": "In growth rates the quantity equation gives pi = g_M + g_V - g_Y = 20 + 1 - 3 = 18%. 24% adds real growth instead of subtracting it. 20% assumes inflation equals money growth, which holds only if velocity and output growth are negligible. 16% subtracts velocity growth instead of adding it. In high-money-growth countries money growth and inflation line up closely; in the U.S. output and velocity matter too."
 },
 {
  "id": "L16-mc-12",
  "lec": 16,
  "type": "mc",
  "topic": "laffer-curve",
  "q": "A politician argues that cutting income tax rates will raise so much output that federal revenue increases, paying for the tax cut. According to the lecture, what does the U.S. evidence suggest?",
  "options": [
   "The U.S. is on the left side of the Laffer curve: lower taxes can raise GDP, but not by enough to raise revenue; revenue fell from 18.7% of GDP in 1981 to 16.5% in 1983-84 after the cuts.",
   "The U.S. is on the right side of the Laffer curve, so tax cuts raise revenue; revenue rose after the 1981 cuts.",
   "Tax cuts have no effect on output, so revenue falls one for one.",
   "Revenue fell after the tax increases of 1990 and 1993."
  ],
  "answer": [
   0
  ],
  "explain": "Revenue is the tax rate times the tax base, T = tau x Y. Only if the rate is above the revenue-maximizing peak does a cut raise revenue. After the 1981 cuts federal revenue fell from 18.7% to 16.5% of GDP, and after the increases of 1990 and 1993 it rose from 16.7% in 1992 to 19.8% in 2000 (helped by the late-1990s boom). Most economists agree lower taxes raise GDP somewhat, so the claim of no effect on output is too strong, but not enough to raise revenue."
 },
 {
  "id": "L16-mc-13",
  "lec": 16,
  "type": "mc",
  "topic": "fiscal-dominance-repression",
  "q": "Suppose a future administration, worried about rising interest costs, pressures the Fed to keep short-term rates low and requires banks and pension funds to hold long-term Treasuries at a fixed, low yield. What do economists call these policies, and what is the likely consequence according to the lecture?",
  "options": [
   "Forward guidance and quantitative easing; they lower inflation expectations and long-term rates permanently.",
   "Credit easing; it would lower risk premia and raise growth.",
   "Ricardian equivalence; households would save more, keeping rates low.",
   "Fiscal dominance and financial repression; inflation expectations and long-term rates would rise, and the \"tax on being a bank\" would reduce lending, investment and growth."
  ],
  "answer": [
   3
  ],
  "explain": "When monetary policy is subordinated to the government's financing needs, it is fiscal dominance: low and stable inflation is no longer the main objective, so inflation expectations and long-term interest rates rise. Forcing institutions to hold debt at below-market yields is financial repression, a tax on being a bank that leads to less lending and investment and lower growth. Forward guidance and QE are tools of an independent Fed aimed at its mandate. Ricardian equivalence and credit easing are unrelated concepts."
 },
 {
  "id": "L16-es-01",
  "lec": 16,
  "type": "es",
  "topic": "debt-dynamics-recipe",
  "q": "At the end of this year, government debt held by the public is $30 trillion and nominal GDP is $30 trillion. Next year the primary deficit is expected to be $0.9 trillion, the average interest rate on the debt 4.5%, and nominal GDP growth 4%. (a) Compute next year's debt and debt-to-GDP ratio. (b) What primary balance would keep the debt ratio at 100%? (c) Explain what your answer implies for fiscal sustainability when i > g.",
  "explain": "B = 30 x 1.045 + 0.9 = 32.25; Y = 31.2; ratio = 103.4%. To keep 100%, debt must equal 31.2, so primary balance = 31.2 - 31.35 = a surplus of $0.15 trillion (about 0.5% of GDP = (i - g) x B/Y). With i > g, stabilizing requires permanent primary surpluses.",
  "model": "(a) Next year's debt is this year's debt plus interest plus the primary deficit: 30 x 1.045 + 0.9 = 31.35 + 0.9 = $32.25 trillion. Nominal GDP is 30 x 1.04 = $31.2 trillion, so the debt ratio rises to 32.25/31.2 = 103.4%. (b) To keep the ratio at 100%, end-of-year debt must equal next year's GDP, $31.2 trillion. Interest alone takes debt to $31.35 trillion, so the government needs a primary surplus of 31.35 - 31.2 = $0.15 trillion, about 0.5% of GDP. This matches the approximation: (i - g) x B/Y = (4.5% - 4%) x 100% = 0.5 point. (c) Because i > g, the debt grows faster than the economy unless the government runs primary surpluses: a balanced primary budget is not enough, and the required surplus rises with the debt ratio. In CBO's projections i exceeds g from fiscal 2032 while primary deficits remain around 2% of GDP, so the debt ratio accelerates (175% by 2056). Unless the primary deficit is turned into a surplus, growth rises or interest rates fall, the path is unsustainable, and lenders may start to doubt: \"gradually, then suddenly.\"",
  "points": [
   "Debt = 30 x 1.045 + 0.9 = $32.25T; GDP = $31.2T; ratio = 103.4%",
   "To keep 100%: primary surplus = 31.35 - 31.2 = $0.15T (about 0.5% of GDP)",
   "Check: (i - g) x B/Y = 0.5 point",
   "With i > g, balanced primary budget not enough; need permanent surpluses rising with debt",
   "Link to CBO: i > g from 2032 with primary deficits, debt accelerates, unsustainable"
  ]
 },
 {
  "id": "L16-es-02",
  "lec": 16,
  "type": "es",
  "topic": "debt-dynamics-i-g",
  "q": "Using the debt-ratio dynamics change in (B/Y) = (i - g)(B/Y) + (G - T)/Y, explain the \"naive view\" and the \"more realistic view\" of fiscal sustainability discussed in class. Illustrate with a numerical steady-state example and with the 2026 CBO projections. Why does Jones say there is \"no magic threshold\" for debt?",
  "explain": "With i < g, a constant primary deficit leads to a finite steady state (e.g., 2%/1% = 200%), so the naive view says deficits are fine. The realistic view: higher debt and structural deficits raise i until i > g, at which point the ratio explodes absent surpluses (CBO: i > g from 2032). Sustainability depends on lenders' beliefs, not a fixed threshold (Argentina 65%, Japan 140%).",
  "model": "The change in the debt ratio has two parts: the interest-growth gap times the debt ratio and the primary deficit relative to GDP. If i < g, the economy grows faster than interest accumulates, so a constant primary deficit leads to a finite steady state, (B/Y)* = [(G - T)/Y]/(g - i). For example, a primary deficit of 2% of GDP with g - i = 1 point gives 200% of GDP. The naive view concludes that as long as i < g, the government can run permanent deficits; the ratio just converges to a higher steady state. The more realistic view is that larger structural deficits and higher debt eventually raise i, through higher expected rates and term premia, until i > g, when there is no steady state and the ratio rises at an increasing rate unless the government runs primary surpluses. France is an example of borrowing costs rising with debt. In CBO's February 2026 projections, g falls from 5.2% to 3.5% while i rises from 3.3% to 4.1%, and from 2032 i > g, so with primary deficits around 2% of GDP debt reaches 175% by 2056. Jones: there is no magic threshold; a government can borrow as much as lenders believe it can repay (Argentina's 2001 crisis at about 65% of GDP; Japan above 140% without one).",
  "points": [
   "Two parts: (i - g)(B/Y) and primary deficit",
   "i < g: steady state = PD/(g - i), e.g., 2%/1% = 200%; naive view: deficits sustainable",
   "Realistic view: higher debt/deficits raise i until i > g, no steady state, explosive (France)",
   "CBO 2026: i > g from 2032, debt 175% by 2056",
   "No magic threshold: depends on lenders' beliefs (Argentina 65% vs Japan 140%)"
  ]
 },
 {
  "id": "L16-es-03",
  "lec": 16,
  "type": "es",
  "topic": "inflate-away-debt",
  "q": "Debt held by the public fell from 98.0% of GDP at the end of 2020 to 90.7% in early 2023, even though the deficit was 11.7% of GDP in fiscal 2021 and 5.3% in 2022. Explain this using the debt dynamics equation. Who paid for it? Then explain why repeating this strategy cannot solve the U.S. debt problem.",
  "explain": "Surprise inflation raised nominal GDP growth (8.1% and 10.9%) far above the average interest rate (2.0% and 2.4%), so i - g was deeply negative. Bondholders paid: prices ended about 11% above the expected path, a real loss of about $2 trillion. It cannot be repeated: future deficits are indexed, it works only as a surprise, debt reprices fast and it raises term premia.",
  "model": "In the equation, the debt ratio falls when (i - g)(B/Y) is sufficiently negative to offset the primary deficit. Surprise inflation raised nominal GDP growth to 8.1% in fiscal 2021 and 10.9% in 2022, while the average interest rate on existing debt was fixed at issuance at about 2.0% and 2.4%. With i - g around -6 to -8 points on a debt ratio near 100%, the ratio fell despite large deficits. Bondholders paid, through lower realized real returns (r = i - pi): consumer prices rose 17.8% from December 2020 to December 2023 against about 6% on a 2% path, so the price level was about 11% higher than expected and holders of $21.7 trillion of debt lost roughly $2 trillion in real terms; even bill holders earned real rates of -5% to -8% for about a year. Repeating this cannot fix the problem. Inflation acts on the stock of debt, not on future primary deficits, which are indexed to prices. It works only as a surprise; once expected, new debt is priced with higher rates. U.S. debt reprices fast (bills 22%, average maturity about six years), and indeed i caught up, rising to 3.3% in 2025 and debt returned to 97.4% by mid-2026. Finally, it raises expected short rates and the inflation risk premium, making i > g more likely.",
  "points": [
   "Surprise inflation raised g (8.1%, 10.9%) while i fixed (2.0%, 2.4%): i - g very negative",
   "Bondholders paid via negative real returns; about 11% higher price level, about $2T real loss",
   "Works on stock of debt, not indexed future deficits",
   "Only works as surprise; debt reprices fast; i caught up (3.3% in 2025; 97.4% by mid-2026)",
   "Raises expected rates and inflation risk premium: i > g more likely"
  ]
 },
 {
  "id": "L16-es-04",
  "lec": 16,
  "type": "es",
  "topic": "who-pays-inflation",
  "q": "If deficits cannot be cut and growth does not come to the rescue, the remaining options are default, surprise inflation, financial repression and printing money. For each, explain who pays and how much it can realistically raise in the United States, and conclude whether any of them solves the U.S. debt problem.",
  "explain": "Default: bondholders, but the primary deficit remains and borrowing costs rise. Surprise inflation: holders of fixed-rate long bonds, large but only once. Financial repression: buyers of new bonds, large only if the Fed goes along. Seigniorage: holders of cash, small (0.07% of GDP per point). None solves the problem; all are costly.",
  "model": "Default wipes out interest payments and imposes losses on holders of Treasuries, including banks, pension funds and money market funds. But it does not eliminate the primary deficit (about $0.8 trillion projected for 2026), which must still be borrowed from lenders who were just defaulted on, at much higher rates for years. Surprise inflation is a partial default without a default event: it is paid by holders of fixed-rate bonds, mainly long-term ones since bills reprice within months. On debt of about $32 trillion it is large, but it works only once and on debt not yet refinanced. Financial repression, keeping interest rates below inflation for years, is paid by buyers of new bonds; it can be large if the Fed goes along, as after World War II, when negative real rates reduced debt by 3-4% of GDP a year, but it requires fiscal dominance and acts as a tax on banks that lowers lending and growth. Printing money is paid by holders of cash; with currency of about $2.4 trillion (7% of GDP), one extra point of inflation raises only about 0.07% of GDP. None of these is good for the economy, and all would almost certainly be counterproductive: they raise future interest rates, unanchor expectations and lower growth, without fixing structural primary deficits.",
  "points": [
   "Default: bondholders pay; primary deficit remains; higher borrowing costs",
   "Surprise inflation: long-term fixed-rate bondholders; large but one-time",
   "Financial repression: buyers of new bonds; large only with compliant Fed (post-WWII), lowers growth",
   "Seigniorage: cash holders; small (0.07% of GDP per point)",
   "Conclusion: none solves structural deficits; all counterproductive"
  ]
 },
 {
  "id": "L16-es-05",
  "lec": 16,
  "type": "es",
  "topic": "fiscal-dominance-repression",
  "q": "Federal debt held by the public fell from 106% of GDP in 1946 to 22% in 1974. Explain how this was achieved, the role of the Fed, and who bore the cost. Then explain why capping long-term Treasury yields at 3% today (with the 10-year yield at about 5% and the Fed paying 3.9% on reserves) would not lower the government's interest bill unless accompanied by more inflation or financial repression.",
  "explain": "Growth, primary surpluses and negative real rates: the Fed pegged the bill rate at 3/8% and long yields at or below 2.5% until 1947/1951 while inflation hit 14% in 1947; banks were kept holding Treasuries. Bondholders lost (about a fifth in real terms 1945-48). Today a cap would swap long debt at 3% for reserves paying 3.9%, shortening maturity without lowering cost.",
  "model": "Three things reduced the debt ratio after World War II: growth, primary surpluses and negative real interest rates. From 1942 the Fed held the Treasury bill rate at 3/8% and long-term yields at or below 2.5%, standing ready to buy any amount of Treasuries. With inflation of 14% in 1947, the real bill rate fell to -13.8%, and it averaged -5.4% over 1946-51. Regulation kept banks and other institutions holding Treasuries, a form of financial repression. Bondholders paid: prices rose 32% from December 1945 to December 1948, so holders of 2.5% bonds lost about a fifth in real terms; Reinhart and Sbrancia estimate negative real rates cut debt by 3-4% of GDP a year from 1945 to 1980. The bill peg ended in 1947 and the cap on long yields with the 1951 Treasury-Fed Accord. Today, if the Fed capped long yields at 3%, bondholders would sell at large gains (a 10-year 5.1% coupon bond would be worth about 118). The Fed would pay with reserves, which earn interest close to its policy rate, so long-term debt at 3% would be replaced with overnight debt at 3.9%: the maturity shortens and the interest bill moves to the Fed without falling. It saves money only if the Fed keeps the reserve rate low, meaning more inflation, or forces banks to hold low-yielding reserves, meaning financial repression.",
  "points": [
   "Growth, primary surpluses and negative real rates reduced the ratio",
   "Fed pegged bill rate 3/8% and long yields at or below 2.5%; inflation 14% in 1947; real bill rate -13.8%",
   "Bondholders paid (lost about a fifth 1945-48); regulation kept institutions holding debt",
   "Cap today: Fed buys bonds with reserves paying about 3.9%, swapping long debt at 3% for overnight debt",
   "Saves only with more inflation (low reserve rate) or financial repression"
  ]
 },
 {
  "id": "L16-es-06",
  "lec": 16,
  "type": "es",
  "topic": "structural-deficits",
  "q": "In 2001 the federal budget had a surplus of 1.2% of GDP; by 2023 it had a deficit of 6.3%. Explain where the deficits came from, why the U.S. is now in a regime of structural deficits, and why CBO projects debt to keep rising relative to GDP. Why does this matter more today than when Jones concluded that the U.S. debt ratio \"is not especially large\"?",
  "explain": "Higher spending (health care, Social Security: 5.0 points) and lower revenue (2.5 points), from tax cuts in 2001, 2003, 2017, Medicare expansion and two recessions. Deficits now persist at full employment. CBO: aging, health costs and rising interest; i > g from 2032. Interest costs and structural deficits are new relative to Jones's projections.",
  "model": "CBO and the Committee for a Responsible Federal Budget attribute the swing from a 1.2% surplus in 2001 to a 6.3% deficit in 2023 mostly to higher spending, mainly on health care and Social Security (5.0 points), and to lower revenue from individual income and other taxes (2.5 points). Major tax cuts in 2001, 2003 and 2017, spending increases including the expansion of Medicare, and the fiscal responses to the Great Recession and the COVID recession all contributed, and the 2025 budget act adds to them. Historically, deficits followed the business cycle, but since 2018 the primary deficit has been about 2-3% of GDP with unemployment around 4%: these are structural deficits that persist at full employment and will not disappear with growth. CBO projects deficits rising from 5.8% to 6.7% of GDP by 2036 and debt from 101% to 120%, reaching 175% by 2056, driven by an aging population, rising health costs and above all rising interest costs. Jones's calmer conclusion rested on older projections. Two things changed: net interest is now the fastest-growing item and i rises above g from 2032, and the deficits are structural, so the post-war route of growing out of the debt is much harder.",
  "points": [
   "Swing from +1.2% to -6.3%: spending (health, Social Security) 5.0 points, revenue 2.5 points",
   "Causes: tax cuts 2001/2003/2017, Medicare expansion, two recession responses",
   "Structural: primary deficits of 2-3% at about 4% unemployment",
   "CBO: aging, health costs, rising interest: debt 120% by 2036, 175% by 2056",
   "Different from Jones: interest costs, i > g from 2032, structural deficits"
  ]
 },
 {
  "id": "L16-es-07",
  "lec": 16,
  "type": "es",
  "topic": "debt-conventional-solutions",
  "q": "What are the two conventional ways to put U.S. debt on a sustainable path? For each, discuss the obstacles, using CBO's 2021 sensitivity analyses on productivity growth and interest rates and Jones's argument about health spending.",
  "explain": "Reduce structural deficits (hard: mandatory spending rises with aging and health costs, discretionary already falling; taxes hurt growth, VAT less distortionary; Jones: taxes 9% of GDP higher by 2075). Higher growth (TFP +/-0.5 pt: 2051 debt 156% vs 252% vs 202%), but uncertain, offset if interest rates rise (160%-260%), and health spending rises with income.",
  "model": "The first way is to reduce structural deficits. This is politically hard: mandatory spending on Social Security, Medicare and Medicaid keeps rising with an aging population and rising health costs, interest costs rise with the debt, and discretionary spending is already falling as a share of GDP, so there is little room to cut there. Raising taxes is equally hard and can hurt growth, so the choice of tax matters: a value-added tax on consumption distorts less. Jones estimates that balancing the budget in the long run would require taxes about 9% of GDP higher by 2075. The second way is higher growth, which raises g and lowers the debt ratio, for example through faster productivity growth from AI. In CBO's 2021 projections, TFP growth 0.5 point faster each year would have lowered debt in 2051 from 202% to 156% of GDP, and 0.5 point slower would have raised it to 252%. But this is an uncertain bet, and growth helps only if interest rates do not rise as well: in the same projections higher rates would have raised 2051 debt to 260%, lower rates lowered it to 160%. Jones adds that growth is a \"magic elixir\" for debt but does not solve the health-spending problem, because health spending tends to rise with income.",
  "points": [
   "Reduce structural deficits: mandatory spending and interest rising; discretionary already falling",
   "Taxes hurt growth; VAT less distortionary; Jones: taxes about 9% of GDP higher by 2075",
   "Higher growth: TFP +0.5 gives 156% vs 202% baseline vs 252% if slower (2051)",
   "Growth helps only if interest rates do not rise (160% vs 260%)",
   "Jones: health spending rises with income, so growth does not solve it"
  ]
 },
 {
  "id": "L16-es-08",
  "lec": 16,
  "type": "es",
  "topic": "fiscal-theory-price-level",
  "q": "Explain the fiscal theory of the price level and how it interprets the 2021-22 inflation. Using the IS-MP/AS-AD model, show how \"unfunded\" deficits generate inflation when monetary policy accommodates. What do Barro and Bianchi estimate, and how does Cochrane's view differ from the standard view of monetary policy?",
  "fig": {
   "kind": "asad",
   "moves": [
    "AD+"
   ]
  },
  "explain": "The real value of debt must equal the present value of future real primary surpluses. If deficits are not expected to be repaid, the price level must rise until the real debt matches expected surpluses. People spend the stimulus (AD shifts right) and the Fed accommodates. Barro-Bianchi: about 80% of extra 2020-21 spending paid for by inflation. Cochrane: without fiscal backing rate hikes mostly delay inflation.",
  "model": "Iterating the government budget constraint forward, the real value of today's debt, (1 + i)B/P, must equal the present value of future real primary surpluses. Read from left to right, a surprise rise in the price level lowers the real value of debt, a partial default for bondholders. Read from right to left, large deficits that nobody expects to be repaid by future surpluses, \"unfunded\" deficits, must raise the price level until the real value of the debt matches the surpluses people expect: the fiscal theory of the price level. In the IS-MP/AS-AD model, because households do not expect higher future taxes, they spend the transfers: a rises and AD shifts right, the output gap turns positive and inflation rises along the AS curve. If the central bank accommodates, as the Fed did by keeping rates at zero in 2021, the real rate falls and inflation rises further. Barro and Bianchi, studying 37 OECD countries, estimate that about 80% of the extra government spending of 2020-21 was paid for through inflation and about 20% through conventional financing. Cochrane goes further than the standard view: even if the central bank raises rates, without fiscal backing this mostly delays inflation, because higher rates raise interest costs and add to the unfunded deficit.",
  "points": [
   "Real debt = PV of future real primary surpluses",
   "Unfunded deficits must raise the price level until real debt matches expected surpluses",
   "Mechanism: people spend stimulus, AD right, positive gap, inflation; Fed accommodates",
   "Barro-Bianchi: about 80% of extra 2020-21 spending financed by inflation",
   "Cochrane: rate hikes without fiscal backing mostly delay inflation (raise interest costs)"
  ]
 },
 {
  "id": "L16-es-09",
  "lec": 16,
  "type": "es",
  "topic": "quantity-theory",
  "q": "Using the quantity equation, explain the link between money growth and inflation, and why Thomas Sargent argues that \"persistent high inflation is always and everywhere a fiscal phenomenon.\" Illustrate with Zimbabwe and with how hyperinflations end. Why is the quantity theory a poor guide to U.S. inflation over the business cycle, and what was different during the pandemic?",
  "explain": "pi = g_M + g_V - g_Y; with high money growth, money growth dominates, so inflation tracks it (Friedman). Sargent: money growth gets that high only when governments finance deficits by printing money (seigniorage) because they cannot tax or borrow; Zimbabwe 2007-08; post-WWI hyperinflations ended when budgets were fixed and central banks made independent. In the U.S., output and velocity growth matter and the multiplier varies; the pandemic (M2 +26.8%) was an exception.",
  "model": "The quantity equation MV = PY implies, in growth rates, pi = g_M + g_V - g_Y. If output and velocity growth are small relative to money growth, inflation is determined by money growth, which is Friedman's \"always and everywhere a monetary phenomenon,\" and across countries with high money growth the relation holds well. Sargent agrees but asks why money growth would ever be that high. His answer: hyperinflations happen when governments face large deficits they cannot finance by taxes or borrowing and print money instead; seigniorage, the inflation tax, is paid by holders of money. Zimbabwe after 2000 financed growing deficits by printing money; money growth and inflation rose together into hyperinflation, with prices rising 2,600% in July 2008 alone and a 100 trillion dollar note. Sargent showed that the post-World War I hyperinflations in Austria, Hungary, Poland and Germany ended abruptly once governments credibly fixed their budgets and made their central banks independent. In the U.S., money growth is modest, so output growth and velocity matter: in a recession both output and money growth can fall (the money multiplier falls), and velocity shifts with payment technologies, so money growth and inflation are not closely related over the cycle. The pandemic was an exception: M2 grew 26.8% in the year to February 2021, as transfers were spent, and inflation followed.",
  "points": [
   "pi = g_M + g_V - g_Y; with high money growth, inflation tracks money (Friedman)",
   "Sargent: high money growth arises from deficits financed by printing money (seigniorage)",
   "Zimbabwe: 2,600% monthly inflation in July 2008",
   "Hyperinflations end when budgets are credibly fixed and central banks made independent",
   "U.S.: output, velocity and multiplier vary so weak link; pandemic M2 +26.8% an exception"
  ]
 }
]);

window.BANK_PART = (window.BANK_PART||[]).concat([
 {
  "id": "L19-mc-01",
  "lec": 19,
  "type": "mc",
  "topic": "comparative-advantage",
  "q": "Home and Foreign produce apples and computers using only labor. In one year, a Home worker can produce 120 apples or 12 computers; a Foreign worker can produce 60 apples or 2 computers. Which statement is correct?",
  "options": [
   "Home has an absolute advantage in both goods, so there are no gains from trade between the two countries.",
   "Home has a comparative advantage in computers, because a computer costs Home 10 apples but costs Foreign 30 apples; Foreign has a comparative advantage in apples.",
   "Foreign has a comparative advantage in computers, because a Foreign worker gives up only 2 computers to produce 60 apples.",
   "Home has a comparative advantage in both goods, because its workers are more productive in both."
  ],
  "answer": [
   1
  ],
  "explain": "The opportunity cost of a computer is 120/12 = 10 apples in Home and 60/2 = 30 apples in Foreign, so Home gives up fewer apples per computer: comparative advantage in computers. Foreign's opportunity cost of an apple (2/60 = 1/30 computer) is lower than Home's (12/120 = 1/10 computer), so Foreign has the comparative advantage in apples. Option A confuses absolute with comparative advantage: gains from trade exist even when one country is better at everything. Option C reverses the opportunity cost, and option D is impossible: a country cannot have a comparative advantage in both goods."
 },
 {
  "id": "L19-mc-02",
  "lec": 19,
  "type": "mc",
  "topic": "free-trade-gains",
  "q": "Continuing the previous question: Home has 100 workers and Foreign has 300 workers. As in the North–South example, consumers in both countries spend half of their income on apples and half on computers, and prices are measured in apples. With free trade, each country specializes completely in its comparative-advantage good. What are the world price of a computer and the Home wage (in apples)?",
  "options": [
   "20 apples per computer (the midpoint of 10 and 30); Home wage 240 apples.",
   "10 apples per computer; Home wage 120 apples.",
   "15 apples per computer; Home wage 180 apples.",
   "30 apples per computer; Home wage 360 apples."
  ],
  "answer": [
   2
  ],
  "explain": "With complete specialization, Home makes 100 × 12 = 1,200 computers and Foreign makes 300 × 60 = 18,000 apples. With half of income spent on each good, the price of a computer equals world apple output divided by world computer output: 18,000/1,200 = 15 apples, which lies between the autarky prices of 10 and 30 as it must. A Home worker earns 12 × 15 = 180 apples (against 120 under autarky). The midpoint (A) has no basis in the model; 10 and 30 (B, D) are the autarky prices, at which one country would gain nothing."
 },
 {
  "id": "L19-mc-03",
  "lec": 19,
  "type": "mc",
  "topic": "free-trade-gains",
  "q": "Continuing the Home–Foreign example (world price of a computer 15 apples under free trade), what does a Foreign worker consume under autarky and under free trade?",
  "options": [
   "Autarky: 30 apples and 1 computer. Free trade: 30 apples and 2 computers. Foreign gains even though its wage in apples does not change.",
   "Autarky: 30 apples and 1 computer. Free trade: 30 apples and 1 computer. Foreign does not gain because its wage in apples does not change.",
   "Autarky: 60 apples and 2 computers. Free trade: 30 apples and 2 computers. Foreign loses because it gives up its computer industry.",
   "Autarky: 30 apples and 1 computer. Free trade: 90 apples and 6 computers."
  ],
  "answer": [
   0
  ],
  "explain": "A Foreign worker earns 60 apples in both cases (she can always make 60 apples). Under autarky a computer costs 30 apples, so she spends 30 on apples and buys 30/30 = 1 computer. Under free trade a computer costs only 15 apples, so the same 30 apples of spending buys 2 computers. As in the lecture's North–South example, the poorer country gains through cheaper computers, not through a higher wage in apples. Option C uses the wage as consumption of apples, and D is the Home worker's free-trade consumption (180/2 = 90 apples, 90/15 = 6 computers)."
 },
 {
  "id": "L19-ma-01",
  "lec": 19,
  "type": "ma",
  "topic": "free-trade-gains",
  "q": "In the Home–Foreign example (Home: 100 workers, 120 apples or 12 computers each; Foreign: 300 workers, 60 apples or 2 computers each; half of income spent on each good), which statements about the move from autarky to free trade are correct?",
  "options": [
   "The world produces more of both goods: 18,000 apples and 1,200 computers instead of 15,000 apples and 900 computers.",
   "Home workers' consumption rises from 60 apples and 6 computers to 90 apples and 6 computers.",
   "Any world price of a computer strictly between 10 and 30 apples would produce the same pattern of complete specialization.",
   "Foreign loses from trade because its workers are pushed out of the high-tech computer sector into agriculture."
  ],
  "answer": [
   0,
   1,
   2
  ],
  "explain": "Under autarky half the workers make each good: Home 50 × 120 = 6,000 apples and 50 × 12 = 600 computers, Foreign 150 × 60 = 9,000 apples and 150 × 2 = 300 computers, a world total of 15,000 apples and 900 computers; free trade gives 18,000 and 1,200. A Home worker consumes 120/2 = 60 apples and 60/10 = 6 computers under autarky and 180/2 = 90 apples and 90/15 = 6 computers under free trade. At any price between 10 and 30, Home workers earn more making computers and Foreign workers more making apples. Option D is the mistaken argument Jones rebuts: it is cheaper for Foreign to buy computers than to make them, and its workers consume more computers."
 },
 {
  "id": "L19-mc-04",
  "lec": 19,
  "type": "mc",
  "topic": "comparative-advantage",
  "q": "A German worker can produce 4 cars or 2 sailboats per year. A Korean worker can produce 12 cars or 3 sailboats per year. Which statement is correct?",
  "options": [
   "Korea has a comparative advantage in both goods because it is more productive in both.",
   "Germany has a comparative advantage in cars, because a car costs Germany only half a sailboat.",
   "Germany has a comparative advantage in sailboats and Korea has a comparative advantage in cars.",
   "There are no gains from trade, because Korea has an absolute advantage in both goods."
  ],
  "answer": [
   2
  ],
  "explain": "A sailboat costs Germany 4/2 = 2 cars but costs Korea 12/3 = 4 cars, so Germany gives up less to make one: comparative advantage in sailboats. A car costs Germany 1/2 sailboat but Korea only 1/4 sailboat, so Korea has the comparative advantage in cars. Korea's absolute advantage in both goods (options A and D) does not prevent gains from trade; what matters is relative cost. Option B gets Germany's cost of a car right but Korea's cost is even lower."
 },
 {
  "id": "L19-mc-05",
  "lec": 19,
  "type": "mc",
  "topic": "comparative-advantage",
  "q": "Country A can produce 400 tons of wheat or 100 chips; country B can produce 150 tons of wheat or 75 chips. If each country specializes completely in the good in which it has a comparative advantage, how much do the two countries produce together?",
  "options": [
   "550 tons of wheat and 175 chips.",
   "150 tons of wheat and 100 chips.",
   "275 tons of wheat and 87.5 chips.",
   "400 tons of wheat and 75 chips."
  ],
  "answer": [
   3
  ],
  "explain": "A chip costs A 400/100 = 4 tons of wheat but costs B only 150/75 = 2 tons, so B has the comparative advantage in chips and A in wheat. A produces 400 tons of wheat and B produces 75 chips. Option A adds what each country could make of both goods at once, which is impossible. Option B has each country specializing in the wrong good, and option C splits each country's resources in half."
 },
 {
  "id": "L19-ma-02",
  "lec": 19,
  "type": "ma",
  "topic": "free-migration",
  "q": "In the lecture's North–South example (North: 100 workers, each 160 apples or 16 computers; South: 400 workers, each 100 apples or 2 computers), suppose that instead of free trade, migration is free and costless. Which statements are correct?",
  "options": [
   "All 500 workers work in North, and the world produces 40,000 apples and 4,000 computers, more than the 40,000 apples and 1,600 computers under free trade.",
   "Workers born in North are worse off than under free trade: they consume 80 apples and 8 computers instead of 200 apples and 8 computers.",
   "The gains from free migration rest on comparative advantage, while the gains from free trade rest on absolute advantage.",
   "Because the gains to workers born in South exceed the losses to workers born in North, North could in principle charge migrants an entry fee that leaves everyone better off than under free trade."
  ],
  "answer": [
   0,
   1,
   3
  ],
  "explain": "With free migration every worker moves to North, where she is more productive at everything; with half in each sector the world makes 250 × 160 = 40,000 apples and 250 × 16 = 4,000 computers, and every worker earns 160 apples and consumes 80 apples and 8 computers. Northern-born workers are back at their autarky consumption, worse than the 200 apples of free trade; southern-born workers gain a lot (80 apples and 8 computers against 50 and 2). Option C is reversed: free trade rests on comparative advantage and free migration on absolute advantage (labor moves to where it is most productive). Because the world produces more, an entry fee could in principle share the gains (Jones 19.6)."
 },
 {
  "id": "L19-mc-06",
  "lec": 19,
  "type": "mc",
  "topic": "trade-winners-losers",
  "q": "Studies of international trade with realistic frictions (costly moving and retraining) find that trade ______.",
  "options": [
   "makes every worker in every country better off, because trade raises GDP everywhere.",
   "spreads its losses evenly across all workers, so compensation programs are unnecessary.",
   "lowers GDP in high-wage countries because the losses of displaced workers exceed the gains of consumers.",
   "creates winners and losers within each country; the gains to the winners usually exceed the losses to the losers, but the losses are concentrated on relatively few workers and communities while the gains are spread thinly over millions of consumers."
  ],
  "answer": [
   3
  ],
  "explain": "Winners are consumers (lower prices) and workers in comparative-advantage industries (productivity effect); losers are workers in import-competing industries, historically routine, manual jobs (displacement effect). Because moving and retraining are costly, the losses are concentrated in particular places and among less-educated workers, while the gains are spread thinly. In principle the winners could compensate the losers and still come out ahead, which is why a safety net and retraining matter for fairness and for political support. Options A, B and C contradict this evidence."
 },
 {
  "id": "L19-ma-03",
  "lec": 19,
  "type": "ma",
  "topic": "trade-growth",
  "q": "Which of the following statements about international trade are correct according to the lecture?",
  "options": [
   "World exports plus imports rose from about 27% of world GDP in 1970 to about 60% in the late 2010s, driven by lower tariffs and quotas and by lower transportation and communication costs such as the standardized container.",
   "Exports plus imports are a much smaller share of GDP in the United States than in many small European economies mainly because much U.S. trade crosses state borders rather than national borders.",
   "If the U.S. trade deficit is $900 billion, the combined trade balance of all other countries is about +$900 billion.",
   "Trade openness, exports plus imports as a share of GDP, can never exceed 100%."
  ],
  "answer": [
   0,
   1,
   2
  ],
  "explain": "Trade grew because tariffs fell (from about 14% to 4% on manufactures between the early 1960s and 2000) and shipping became much cheaper, above all thanks to the container. The United States is a large economy whose interstate trade does not count as international trade, so its openness is low (20–40% of GDP), not because of high tariffs. For the world as a whole trade must balance, so the U.S. deficit is matched by surpluses elsewhere. Option D is wrong: openness adds two flows, so a country that imports parts, assembles them and exports the result can trade more than its GDP."
 },
 {
  "id": "L19-mc-07",
  "lec": 19,
  "type": "mc",
  "topic": "tariff-welfare",
  "q": "In the market for bicycles, domestic supply is P = 20 + Q and domestic demand is P = 100 − Q (P in dollars, Q in units). Without trade the market clears at P = $60 and Q = 40. With free trade, foreign producers sell any quantity at $30. What is the net gain from free trade for the country as a whole (in dollars × units)?",
  "options": [
   "1,650",
   "900",
   "750",
   "1,800"
  ],
  "answer": [
   1
  ],
  "explain": "At $30, domestic firms produce 30 − 20 = 10 and consumers buy 100 − 30 = 70, so imports are 60. The gain from trade is the triangle ½ × imports × (autarky price − world price) = ½ × 60 × 30 = 900. Consumer surplus rises by 30 × 40 + ½ × 30 × 30 = 1,650 (option A), but 750 of that (option C) is a transfer from domestic producers, whose surplus falls by 30 × 10 + ½ × 30 × 30 = 750. Net: 1,650 − 750 = 900. Option D forgets the ½."
 },
 {
  "id": "L19-mc-08",
  "lec": 19,
  "type": "mc",
  "topic": "tariff-welfare",
  "q": "Continuing the bicycle market (supply P = 20 + Q, demand P = 100 − Q, world price $30), the government imposes a tariff of $10 per bicycle. Foreign sellers do not cut their price. What are the tariff revenue and the deadweight loss of the tariff?",
  "options": [
   "Tariff revenue 600; deadweight loss 100.",
   "Tariff revenue 400; deadweight loss 200.",
   "Tariff revenue 400; deadweight loss 100.",
   "Tariff revenue 150; deadweight loss 100."
  ],
  "answer": [
   2
  ],
  "explain": "The domestic price rises to $40: domestic firms produce 20 (up from 10), consumers buy 60 (down from 70), and imports fall from 60 to 40. Revenue = 40 imports × $10 = 400 (option A uses the free-trade imports). The production loss is ½ × 10 × $10 = 50 and the consumption loss is ½ × 10 × $10 = 50, so the deadweight loss (Harberger triangles) is 100 = ½ × tariff × fall in imports = ½ × 10 × 20. Check: consumers lose 10 × 60 + ½ × 10 × 10 = 650, producers gain 10 × 10 + ½ × 10 × 10 = 150, the government gets 400, and 650 − 150 − 400 = 100. Option D confuses the producer gain (150) with revenue."
 },
 {
  "id": "L19-mc-09",
  "lec": 19,
  "type": "mc",
  "topic": "tariff-welfare",
  "q": "The chart plots the deadweight loss of a tariff against the size of the tariff in the lecture's doll market (straight-line supply and demand, free-trade price $20, autarky price $36; a $10 tariff causes a loss of 125). Which statement correctly describes the chart?",
  "fig": {
   "kind": "line",
   "title": "Deadweight loss of a tariff, doll market",
   "x": [
    0,
    4,
    8,
    12,
    16,
    20
   ],
   "xlabel": "Tariff per doll ($)",
   "series": [
    {
     "name": "Deadweight loss",
     "y": [
      0,
      20,
      80,
      180,
      320,
      320
     ]
    }
   ]
  },
  "options": [
   "The loss rises in proportion to the tariff, so halving the $10 tariff to $5 halves the loss to about 62.",
   "The loss keeps rising above a tariff of $16, because higher tariffs always destroy more surplus.",
   "Above $16 the loss falls back toward zero, because imports stop and no more tariff revenue is lost.",
   "The loss rises with the square of the tariff up to the prohibitive tariff of $16, which pushes the price to the autarky price; any higher tariff wipes out the whole 320 gain from trade, but no more."
  ],
  "answer": [
   3
  ],
  "explain": "With straight-line curves both Harberger triangles grow with the square of the tariff: a $5 tariff causes a loss of about 31, a quarter of 125, not half (option A). At $16 the U.S. price reaches the autarky price of $36 and imports stop: the prohibitive tariff. From then on the country is back in autarky, so the loss equals the entire gain from free trade, 320, and stays there (options B and C are wrong). The chart's points follow 1.25 × tariff² up to $16."
 },
 {
  "id": "L19-mc-10",
  "lec": 19,
  "type": "mc",
  "topic": "tariff-incidence",
  "q": "The United States imposes an $8 tariff on an imported good whose foreign price is $40. Suppose that, unlike in 2018, foreign sellers bear the entire tariff. Which statement is correct?",
  "options": [
   "U.S. buyers pay $48 and foreign sellers receive $40; the tariff redistributes income within the United States, from consumers to producers and the government.",
   "U.S. buyers pay $40 and foreign sellers receive $32; the tariff shifts income from abroad to the United States, an improvement in the U.S. terms of trade.",
   "U.S. buyers pay $48 and foreign sellers receive $32; both sides bear the full tariff.",
   "U.S. buyers pay $44 and foreign sellers receive $36; the burden is always split evenly."
  ],
  "answer": [
   1
  ],
  "explain": "If foreign sellers bear the tariff, they cut their price by the full $8: the U.S. price stays at $40 (including the tariff) and the seller receives $32. The United States then buys its imports more cheaply relative to what it sells, an improvement in its terms of trade: this is the optimal-tariff argument, at the expense of foreign producers. Option A is the opposite extreme (U.S. consumers pay), which is close to what the 2018 evidence found. Option C double-counts the tariff, and nothing in the model makes the split even (D)."
 },
 {
  "id": "L19-ma-04",
  "lec": 19,
  "type": "ma",
  "topic": "tariff-evidence",
  "q": "Which of the following are findings of the research on the 2018 and 2025–26 U.S. tariffs discussed in class?",
  "options": [
   "2018: the prices received by foreign exporters hit by the tariffs moved no differently from those of exporters not hit, so the tariffs were paid in the United States.",
   "2018: places specializing in newly protected industries saw large and lasting employment gains.",
   "2025–26: at the border, U.S. importers paid about 90% of the tariff, and foreign sellers absorbed only about a tenth.",
   "2025–26: U.S. manufacturing employment has stayed roughly flat at about 12.7 million since January 2025."
  ],
  "answer": [
   0,
   2,
   3
  ],
  "explain": "Amiti et al. (2019) and Fajgelbaum et al. (2020) found no fall in foreign export prices, so the 2018 tariffs were paid in the United States, at a small welfare loss of 0.04% to 0.1% of GDP. Autor et al. (2024) found no measurable employment gain in protected places, while retaliation cost jobs in agriculture; Flaaen and Pierce (2024) found that higher input costs and retaliation outweighed the small gains from protection, so option B is wrong. For 2025–26, Amiti, Heise and Weinstein (2026) find about 90% pass-through at the border, and BLS data show manufacturing employment at 12.67 million in January 2025 and 12.68 million in October 2026."
 },
 {
  "id": "L19-mc-11",
  "lec": 19,
  "type": "mc",
  "topic": "tariff-rationale",
  "q": "A government wants to reduce the carbon emissions caused by deforestation for cattle ranching abroad, and considers a \"green tariff\" on imported beef. According to the targeting principle discussed in class (Costinot and Rodríguez-Clare), what is the best advice?",
  "options": [
   "A tariff is always the best tool, because it also raises revenue and protects domestic ranchers.",
   "Tariffs can never be justified, because the economy is always efficient to begin with.",
   "The tariff should be set to eliminate the bilateral trade deficit with the beef-exporting country.",
   "A tool aimed directly at the goal, such as a carbon tax, does better than a broad tariff; but if such finer tools cannot be enforced (e.g., in the Amazon), a tariff may be part of the best policy actually available (a second best)."
  ],
  "answer": [
   3
  ],
  "explain": "The targeting principle says a goal is best pursued with a tool aimed directly at it: a carbon tax beats a green tariff, a targeted transfer beats an across-the-board tariff (\"acupuncture with a fork\" versus needles). But when the needles do not exist, for example because a carbon tax cannot be enforced in the Amazon, tariffs can be part of the second best (Costinot and Werning, 2023). Option A ignores the distortions a tariff creates; option B ignores that a tariff can correct an existing distortion; option C is mercantilism, which is not a valid rationale."
 },
 {
  "id": "L19-mc-12",
  "lec": 19,
  "type": "mc",
  "topic": "vat-lerner",
  "q": "A U.S. politician argues that the European Union's value-added tax (VAT) of around 20% is an unfair tariff on American goods. Based on the lecture, how should an economist respond?",
  "options": [
   "The VAT is not protectionist: it taxes domestic and imported goods alike and is rebated on exports. The combination works like an import tariff plus an equal export subsidy, which cancel out (Lerner symmetry), so the VAT does not push European buyers toward European goods.",
   "The politician is right: the VAT raises the price of U.S. goods in Europe but not of European goods, so it works exactly like a 20% tariff.",
   "The VAT is protectionist, but it is offset by the much higher average U.S. tariff on European goods.",
   "The VAT only matters for services, which are not traded."
  ],
  "answer": [
   0
  ],
  "explain": "A VAT is charged on all goods sold in Europe, whoever made them, and rebated on European exports. Seen from U.S. exporters it looks like a tariff, and seen from European exporters like an export subsidy, but a tariff and an export subsidy of the same size cancel out: together they raise the European price level without changing relative prices (Lerner symmetry). Option B ignores that European goods pay the VAT too. Option C is wrong on the facts: in 2017 the average U.S. tariff was about 1.5%, lower than the 3.5% average foreign tariff on U.S. exports. Option D is unfounded."
 },
 {
  "id": "L19-mc-13",
  "lec": 19,
  "type": "mc",
  "topic": "saving-investment-nx",
  "q": "An economy has GDP Y = 20,000, consumption C = 13,000, government purchases G = 4,000, taxes T = 3,500 and investment I = 3,600. What are its net exports and foreign saving?",
  "options": [
   "Net exports +600; foreign saving −600.",
   "Net exports −100; foreign saving +100.",
   "Net exports −600; foreign saving +600.",
   "Net exports −1,100; foreign saving +1,100."
  ],
  "answer": [
   2
  ],
  "explain": "Private saving is Y − T − C = 20,000 − 3,500 − 13,000 = 3,500 and government saving is T − G = 3,500 − 4,000 = −500, so national saving S = 3,000. Then NX = S − I = 3,000 − 3,600 = −600, which matches the expenditure identity NX = Y − C − I − G = 20,000 − 13,000 − 3,600 − 4,000 = −600. Foreign saving is IM − EX = +600: the rest of the world finances part of investment. Option B ignores the government deficit (private saving minus investment), and option A flips the sign."
 },
 {
  "id": "L19-mc-14",
  "lec": 19,
  "type": "mc",
  "topic": "current-account",
  "q": "A country's trade balance is −$900 billion, its net factor payments (net primary income) are −$50 billion, and its net unilateral transfers (net secondary income) are −$200 billion. Ignoring the tiny capital account, what are its current account and the net inflow of foreign capital recorded in its financial account?",
  "options": [
   "Current account −$900 billion; net capital inflow $900 billion.",
   "Current account −$1,150 billion; net capital inflow $1,150 billion.",
   "Current account −$650 billion; net capital inflow $650 billion.",
   "Current account −$1,150 billion; net capital outflow $1,150 billion."
  ],
  "answer": [
   1
  ],
  "explain": "CA = NX + NFP + NUT = −900 − 50 − 200 = −1,150. The financial account mirrors the current account: every current-account deficit is matched by a net inflow of foreign capital of the same size (foreigners acquire U.S. Treasuries, stocks, real estate or factories), so foreign saving equals the current-account deficit, $1,150 billion. Option A ignores income and transfers, option C subtracts them with the wrong sign, and option D gets the direction of capital flows wrong."
 },
 {
  "id": "L19-mc-15",
  "lec": 19,
  "type": "mc",
  "topic": "persistent-deficit-niip",
  "q": "The United States has been a net debtor since the late 1980s (net international investment position of about −69% of GDP in mid-2026). Yet, as the chart shows, its net income on foreign assets was positive for years, peaking at 1.3% of GDP in 2017, before turning slightly negative in 2024–25. Which explanation is consistent with the lecture?",
  "fig": {
   "kind": "line",
   "title": "U.S. net income on foreign assets (% of GDP)",
   "x": [
    2017,
    2023,
    2024,
    2025
   ],
   "xlabel": "Year",
   "series": [
    {
     "name": "Balance on primary income",
     "y": [
      1.3,
      0.1,
      -0.23,
      -0.15
     ]
    }
   ]
  },
  "options": [
   "The United States repaid most of its foreign debt between 2017 and 2023, which is why net income fell.",
   "The United States ran trade surpluses until 2023, which generated positive income on foreign assets.",
   "U.S. holdings abroad are weighted toward high-return direct investment and equity, while foreign holdings in the U.S. are weighted toward low-return Treasuries and other debt; the advantage eroded as the return foreigners earn rose with interest rates and as foreigners came to own much more U.S. equity.",
   "Net income on foreign assets is always zero in the long run because of purchasing power parity."
  ],
  "answer": [
   2
  ],
  "explain": "This is the \"exorbitant privilege\": in 2025 U.S. assets abroad earned 3.9% and foreign assets in the United States 2.5%, so for decades the United States received net income despite being a net debtor, contrary to Buffett's 2005 forecast of \"tribute\". The privilege eroded because the return foreigners earn on U.S. holdings rose with interest rates (2.1% in 2017 to 2.7% in 2024) and because the U.S. stock boom raised the value of the U.S. equity foreigners own (about 40% of U.S. corporate equity). The United States has run trade deficits every year since the 1970s, so options A and B are wrong, and PPP (D) is unrelated."
 },
 {
  "id": "L19-mc-16",
  "lec": 19,
  "type": "mc",
  "topic": "deficit-output",
  "q": "From late 2024 to the third quarter of 2026, U.S. imports of computers, peripherals and parts rose by $521 billion at an annual rate, while investment in information processing equipment, software and data centers rose by $576 billion. A commentator proposes a tariff on these imports \"because imports subtract from GDP, so cutting them will raise output.\" What is the most likely effect according to the lecture?",
  "options": [
   "GDP rises little or not at all: imports carry a minus sign only to remove foreign-made goods already counted in investment, and domestic production rises only if it replaces the imports; taxing server imports would mostly mean less investment.",
   "GDP rises one for one with the fall in imports, because Y = C + I + G + EX − IM.",
   "GDP rises because a smaller trade deficit means the rest of the world saves more for the United States.",
   "GDP is unaffected but the trade deficit disappears, because the trade deficit depends only on tariffs."
  ],
  "answer": [
   0
  ],
  "explain": "Observation 3: a reduction in the trade deficit does not automatically lead to an equivalent increase in output. The expenditure equation is an accounting identity, not a theory; the imported servers are counted in investment and subtracted again in imports. Taxing them would not create a domestic supply of servers, so investment would fall along with imports. Option B reads the identity as causal. Option C reverses the logic (a smaller deficit means less foreign saving). Option D is wrong because the trade deficit reflects saving and investment, which tariffs barely move (the IMF finds tariffs do little to the current account)."
 },
 {
  "id": "L19-mc-17",
  "lec": 19,
  "type": "mc",
  "topic": "saving-investment-nx",
  "q": "A policymaker says: \"We want the United States to run a trade surplus and, at the same time, to attract more net foreign investment into the country.\" Based on the identity EX − IM = S − I, which response is correct?",
  "options": [
   "This is a contradiction: a trade surplus means S > I, so the country lends to the rest of the world on net and capital flows out on net. Gross flows can go both ways, but on net a country cannot attract foreign capital and run a trade surplus at the same time.",
   "Both goals can be achieved together if tariffs are high enough.",
   "Both goals reinforce each other, because foreign direct investment always raises exports more than imports.",
   "This is consistent, because the financial account and the current account have the same sign."
  ],
  "answer": [
   0
  ],
  "explain": "The left side of EX − IM = S − I is the current-account flow of goods and services; the right side is the net capital outflow recorded in the financial account. A trade surplus (EX > IM) means S > I: the country is a net lender to the rest of the world. A foreign carmaker can still build a U.S. plant while U.S. residents invest even more abroad, but net foreign investment into the country and a trade surplus are mutually exclusive. Tariffs do not change the identity (B), and the two accounts mirror each other with opposite signs (D)."
 },
 {
  "id": "L19-es-01",
  "lec": 19,
  "type": "es",
  "topic": "comparative-advantage",
  "q": "In the North–South example of the lecture, North's workers are more productive than South's at producing both apples (160 vs. 100 per worker) and computers (16 vs. 2 per worker). Explain why both countries nevertheless gain from free trade, which country specializes in what, and how the gains are distributed.",
  "explain": "Trade follows comparative, not absolute, advantage. North's opportunity cost of a computer (10 apples) is far below South's (50 apples), so North specializes in computers and South in apples, and the world produces more of both goods. Both countries consume more, but North gains most.",
  "model": "North has an absolute advantage in both goods, but what drives trade is comparative advantage: the cost of a good in terms of the other good given up. A computer costs North 160/16 = 10 apples and South 100/2 = 50 apples, so North has a comparative advantage in computers and South in apples. Under free trade, arbitrage pushes the price of a computer to a common world price between 10 and 50; with complete specialization North makes 1,600 computers and South 40,000 apples, so the price is 40,000/1,600 = 25 apples. World output rises from 28,000 apples and 1,200 computers under autarky to 40,000 apples and 1,600 computers. Northern wages rise from 160 to 400 apples (consumption from 80 apples and 8 computers to 200 apples and 8 computers). Southern wages stay at 100 apples, but computers are cheaper (25 instead of 50 apples), so southern workers consume 2 computers instead of 1. Both gain because scarce labor moves to where it is relatively most productive; the gains are unequal, with North gaining most. It is cheaper for South to buy computers than to make them.",
  "points": [
   "Comparative advantage, not absolute advantage, determines trade; opportunity cost of a computer is 10 apples in North vs. 50 in South",
   "North specializes in computers, South in apples",
   "World price settles between autarky prices (25 apples with complete specialization)",
   "World produces more of both goods (40,000 apples and 1,600 computers vs. 28,000 and 1,200)",
   "Both countries consume more: North 200 vs. 80 apples; South 2 vs. 1 computers",
   "Gains are unequal: North gains most, South's wage in apples is unchanged but computers become cheaper"
  ]
 },
 {
  "id": "L19-es-02",
  "lec": 19,
  "type": "es",
  "topic": "free-migration",
  "q": "Compare free trade and free migration in the North–South example. Which delivers higher world output, who gains and who loses under each relative to the other, and what is the economic logic behind the difference?",
  "explain": "Free trade rests on comparative advantage; free migration rests on absolute advantage, moving labor to where it is most productive. Free migration produces more (4,000 vs. 1,600 computers with the same 40,000 apples); southern-born workers gain and northern-born workers lose relative to free trade.",
  "model": "Under free trade each country's workers stay home and specialize in their comparative-advantage good; the world produces 40,000 apples and 1,600 computers. Under free and costless migration all 500 workers move to North, where they are more productive at everything (higher TFP, institutions, technology). With half in each sector, the world produces 40,000 apples and 4,000 computers, more than under free trade. Every worker earns 160 apples and consumes 80 apples and 8 computers. Southern-born workers gain a lot relative to free trade (80 apples and 8 computers vs. 50 and 2). Northern-born workers are back at their autarky consumption and worse off than under free trade (80 vs. 200 apples): with constant returns, newcomers do not raise northern productivity, and northern workers lose the favorable terms of trade they enjoyed. Because the winners gain more than the losers lose, North could in principle charge an entry fee that leaves everyone better off. The logic: free trade rests on comparative advantage, free migration on absolute advantage. The result relies on strong assumptions (constant returns, equal productivity of migrants), and migration may bring further benefits, such as innovation by skilled immigrants.",
  "points": [
   "Free migration yields higher world output: 4,000 vs. 1,600 computers with the same 40,000 apples",
   "Southern-born workers gain relative to free trade (80 apples and 8 computers vs. 50 and 2)",
   "Northern-born workers lose relative to free trade (80 vs. 200 apples), back to autarky",
   "Free trade rests on comparative advantage; free migration on absolute advantage (labor moves to where it is most productive)",
   "Winners' gains exceed losers' losses, so an entry fee could in principle make everyone better off; strong assumptions (constant returns, equal productivity)"
  ]
 },
 {
  "id": "L19-es-03",
  "lec": 19,
  "type": "es",
  "topic": "trade-winners-losers",
  "q": "Economists generally agree that free trade raises GDP, yet trade is politically contested. Explain who wins and who loses from trade, why the losses are concentrated, and what this implies for policy.",
  "explain": "Consumers and workers in comparative-advantage industries win (productivity effect); workers in import-competing, often routine manual jobs lose (displacement effect). Moving and retraining are costly, so losses concentrate in places and among less-educated workers. Winners could compensate losers; safety nets and retraining are first-order for fairness and political support.",
  "model": "Trade raises GDP because each country specializes where it is relatively most productive. But the gains are not shared by everyone. Winners are consumers, who pay lower prices, and workers in industries with a comparative advantage, historically jobs with cognitive, non-routine tasks, where labor demand rises (productivity effect). Losers are workers in import-competing industries, historically routine, manual jobs, where labor demand falls (displacement effect). In the textbook model, apple farmers become computer makers overnight; in reality finding a new job takes time, the expanding industries need different skills, and many workers never switch. Because industries cluster in particular places, the losses are concentrated in certain communities (furniture towns of Appalachia rather than Silicon Valley); the China shock may explain about a quarter of the decline in U.S. manufacturing employment between 1990 and 2007. The gains to winners usually exceed the losses, but they are spread thinly over millions of consumers while losses are concentrated, so losers organize politically. Policy implication: the winners could compensate the losers and still come out ahead, so a strong safety net and retraining programs are a first-order task, both for fairness and for maintaining political support for trade, even though economists do not yet know well how to design them.",
  "points": [
   "Winners: consumers (lower prices) and workers in comparative-advantage industries (productivity effect)",
   "Losers: workers in import-competing, often routine manual jobs (displacement effect)",
   "Losses concentrated by place and skill because moving and retraining are costly (China shock example)",
   "Gains exceed losses but are spread thinly; losses concentrated, hence political opposition",
   "Policy: compensate/share gains through safety net and retraining, for fairness and political support"
  ]
 },
 {
  "id": "L19-es-04",
  "lec": 19,
  "type": "es",
  "topic": "tariff-welfare",
  "q": "In the lecture's doll market, the free-trade price is $20 and U.S. firms produce 10 dolls while consumers buy 50. A $10 tariff raises the U.S. price to $30; U.S. firms then produce 20 and consumers buy 35. Assuming foreign sellers do not cut their price, compute the change in consumer surplus, producer surplus, tariff revenue and the net loss, and explain what the two \"Harberger triangles\" represent.",
  "explain": "Consumers lose 425, producers gain 150, the government collects 150 (15 imports × $10), and the net loss is 125: a production triangle of 50 and a consumption triangle of 75. Producer gain and revenue are transfers; the triangles are pure waste.",
  "model": "At $30, imports fall from 40 to 35 − 20 = 15. Consumers pay $10 more on the 35 dolls they still buy (350) and give up 15 dolls they valued between $20 and $30 (½ × 15 × $10 = 75): consumer surplus falls by 425. Producers get $10 more on the 10 dolls they already made (100) plus profit on 10 extra dolls (½ × 10 × $10 = 50): producer surplus rises by 150. Tariff revenue is 15 imports × $10 = 150. Producer gain and revenue are transfers from consumers, so the net loss is 425 − 150 − 150 = 125, about 40% of the 320 gain from free trade. The two Harberger triangles are the deadweight loss. The production loss (50): U.S. firms now make dolls costing between $20 and $30 that the country could have imported for $20, wasting resources (a firm making a doll for $25 wastes $5). The consumption loss (75): consumers who value a doll between $20 and $30 stop buying it and lose the surplus they would have had at $20. With straight-line curves the loss grows with the square of the tariff, up to the prohibitive tariff of $16, at which the whole 320 gain from trade is lost.",
  "points": [
   "Imports fall from 40 to 15; consumer surplus falls by 425 (350 + 75)",
   "Producer surplus rises by 150 (100 + 50)",
   "Tariff revenue = 15 × $10 = 150",
   "Net (deadweight) loss = 425 − 150 − 150 = 125 = 50 + 75",
   "Production triangle: resources wasted producing at home what could be imported for $20; consumption triangle: lost purchases valued above $20",
   "Loss grows with the square of the tariff, capped at the 320 gain at the prohibitive tariff ($16)"
  ]
 },
 {
  "id": "L19-es-05",
  "lec": 19,
  "type": "es",
  "topic": "tariff-incidence",
  "q": "Who pays a tariff? Explain how one can tell whether a tariff redistributes income within the United States or shifts income from foreigners to the United States, and summarize what the evidence on the 2018 and 2025–26 tariffs shows.",
  "explain": "Look at prices: if U.S. prices rise, the burden is in the U.S. (redistribution to protected producers and the government); if prices received by foreign sellers fall, foreigners pay (terms of trade gain). 2018: foreign export prices did not fall, U.S. paid; 2025–26: ~90% border pass-through, ~a quarter reached consumer prices so far.",
  "model": "A tariff drives a wedge between the price U.S. buyers pay and the price foreign sellers receive. The test is in prices. If the U.S. price rises by the full tariff (a $20 doll with a $10 tariff sells for $30 and the seller still gets $20), U.S. consumers and retailers bear it: the tariff redistributes income within the United States, toward protected producers and the government. If instead foreign sellers cut their price (the consumer pays $20, the seller gets $10), foreigners pay and the United States gains through better terms of trade, the optimal-tariff argument, which works only if foreign sellers cannot easily sell elsewhere and do not retaliate. Evidence: for 2018, Amiti et al. (2019) and Fajgelbaum et al. (2020) found that prices of foreign exporters hit by tariffs did not fall relative to those not hit, so the tariff was paid in the United States, at a small welfare loss (0.04–0.1% of GDP) and with no measurable job gains in protected industries. For 2025–26, U.S. importers paid about 90% at the border; about a quarter has reached consumer prices so far, and consumers bear about 45% according to Cavallo et al. A caveat is the missing-intercept problem: such comparisons cannot reveal economy-wide terms-of-trade changes.",
  "points": [
   "Tariff is a wedge between U.S. buyer price and foreign seller price",
   "If U.S. prices rise: U.S. pays, redistribution within U.S. (needed to help U.S. producers)",
   "If foreign seller prices fall: foreigners pay, terms-of-trade gain (optimal tariff), depends on foreign response/retaliation",
   "2018: foreign export prices did not fall; paid in U.S.; small welfare loss, no job gains",
   "2025–26: ~90% border pass-through; about a quarter reached consumer prices so far (consumers ~45% of burden)",
   "Caveat: missing-intercept problem for overall terms of trade"
  ]
 },
 {
  "id": "L19-es-06",
  "lec": 19,
  "type": "es",
  "topic": "tariff-rationale",
  "q": "Tariffs are taxes that distort consumption and production. Discuss the three possible arguments in favor of tariffs presented in class, and explain why economists nonetheless usually argue against them. Is reducing bilateral trade deficits a valid rationale?",
  "explain": "Three arguments: correcting a distortion (innovation spillovers, national security, deforestation), redistributing within the country (toward manufacturing workers), and redistributing between countries (terms-of-trade/optimal tariff). The targeting principle favors direct tools, partners can retaliate, and reducing bilateral deficits is mercantilism.",
  "model": "If the economy is efficient, a tariff only creates deadweight losses. Three arguments could justify one. First, correcting a distortion: a high-tech sector with innovation spillovers, imports that create national-security risks, or imports such as Brazilian beef or Indonesian palm oil whose production drives deforestation. Second, redistribution within the country: if tariffs raise prices of manufactured goods and this passes through to wages, income shifts toward manufacturing workers, e.g., from college graduates to high-school graduates. Third, redistribution between countries: a large buyer can push down the prices foreign sellers receive, improving its terms of trade (the optimal tariff). Economists still usually argue against tariffs because of the targeting principle: a tool aimed directly at the goal (a carbon tax, a targeted transfer, subsidies for chip plants) does better than \"acupuncture with a fork\". Tariffs can be a second best when finer tools are unavailable. The terms-of-trade gain lasts only if partners do not retaliate; with retaliation, all can end up worse off. Reducing bilateral trade deficits is not a valid rationale: it is mercantilism, since exports are the price paid for imports, and the trade balance reflects saving and investment, which tariffs barely move.",
  "points": [
   "Correcting distortions: innovation spillovers, national security, environmental externalities",
   "Redistribution within the country toward protected (manufacturing) workers",
   "Redistribution between countries: terms of trade / optimal tariff, if foreign sellers cut prices",
   "Targeting principle: direct tools work better; tariffs at most a second best",
   "Retaliation can make all countries worse off",
   "Reducing bilateral deficits = mercantilism; trade balance reflects S − I"
  ]
 },
 {
  "id": "L19-es-07",
  "lec": 19,
  "type": "es",
  "topic": "twin-deficits",
  "q": "Using the identity (Y − T − C) + (T − G) + (IM − EX) = I, explain what a trade deficit means, and why large U.S. federal budget deficits since the early 2000s have gone together with trade deficits (the \"twin deficits\"). Use the 2025 numbers from class.",
  "explain": "The three terms are private, government and foreign saving, which together finance investment. A trade deficit is foreign saving: the U.S. spends more than it produces. If government saving falls and private saving does not rise, investment must fall or foreign saving rise; U.S. investment held up, and part was financed by foreign saving.",
  "model": "Starting from Y = C + I + G + (EX − IM) and adding and subtracting taxes gives (Y − T − C) + (T − G) + (IM − EX) = I: private saving plus government saving plus foreign saving equals investment. A trade deficit, IM − EX > 0, means C + I + G > Y: the country spends more than it produces, and the rest of the world finances part of its investment (Observation 1). In return foreigners acquire claims on future U.S. output: Treasuries, stocks, real estate, factories (the financial account). When the federal deficit widens, government saving falls. If private saving does not rise one for one, either investment falls or foreign saving rises. In the 1980s and since the early 2000s, U.S. investment held up remarkably well; instead foreign saving rose, so budget and trade deficits appeared together: the twin deficits. In 2025, investment was 18.0% of GDP, the federal deficit 6.3% and the trade deficit 3.0%, so foreign saving financed about half of the federal deficit, and private saving in excess of private investment most of the rest. The IMF estimates that a budget deficit of 2% of GDP raises the current-account deficit by about 0.5% of GDP, so the link is real but not one for one.",
  "points": [
   "Identity: private + government + foreign saving = investment",
   "Trade deficit = foreign saving; C + I + G > Y (spend more than produce)",
   "Foreigners receive claims on future U.S. output (financial account inflow)",
   "Lower government saving must be matched by lower I or higher foreign saving if private saving does not rise",
   "2025: I 18.0%, federal deficit 6.3%, trade deficit 3.0%: foreign saving financed about half of the federal deficit",
   "Link not one for one (IMF: 2% budget deficit → ~0.5% CA deficit)"
  ]
 },
 {
  "id": "L19-es-08",
  "lec": 19,
  "type": "es",
  "topic": "persistent-deficit-niip",
  "q": "The United States has run trade deficits every year for five decades and has a net international investment position of about −69% of GDP. Is a persistent trade deficit necessarily a problem? Discuss, referring to the country's intertemporal budget constraint, Warren Buffett's 2005 warning and the \"exorbitant privilege\".",
  "explain": "Deficits must eventually be matched by surpluses (present value of trade balances equals initial debt), but borrowing can be sensible for consumption smoothing, faster expected growth or productive investment. Buffett's predicted tribute did not materialize because U.S. assets abroad earn more than foreign assets in the U.S.; this privilege has eroded. A problem arises when borrowing finances overspending, not investment.",
  "model": "A trade deficit is borrowing from abroad, and the intertemporal budget constraint says that the present value of future trade balances must cover the initial net debt: deficits today require surpluses later, when C + I + G < Y. That is not necessarily bad. As with Oddtopia and Eventopia, borrowing smooths consumption; a country that expects to grow faster than the rest of the world, or borrows to finance productive investment, can sensibly run deficits and service the debt from extra output. Buffett warned in 2005 that net foreign ownership would reach about $11 trillion and the U.S. would send abroad about 3% of GDP a year as \"tribute\". Instead, in 2015 the U.S. received net primary income of about 1% of GDP, and net income stayed positive until 2023. The reason is the exorbitant privilege: U.S. assets abroad are weighted to high-return FDI and equity, foreign holdings in the U.S. to low-return Treasuries (3.9% vs. 2.5% in 2025). The privilege is eroding: net income turned slightly negative in 2024–25 (about −0.2% of GDP), as U.S. interest rates rose and foreigners hold more U.S. equity. Still, payments are tiny. There is no magic threshold; debt becomes a problem when a country borrows to overspend year after year, or if lending stops suddenly.",
  "points": [
   "Intertemporal budget constraint: deficits today must be matched by surpluses later",
   "Deficits can be sensible: consumption smoothing, faster expected growth, productive investment",
   "Buffett predicted large \"tribute\"; instead U.S. received net income until 2023",
   "Exorbitant privilege: U.S. earns more on foreign assets (equity/FDI) than it pays (Treasuries)",
   "Privilege eroding (net income slightly negative 2024–25) but payments tiny; no magic threshold",
   "Problem if borrowing finances overspending rather than investment, or risk of sudden stop"
  ]
 },
 {
  "id": "L19-es-09",
  "lec": 19,
  "type": "es",
  "topic": "deficit-output",
  "q": "A politician argues: \"Tariffs will shrink our trade deficit, and since net exports are part of GDP, this will raise U.S. output.\" Evaluate this claim using the lecture's three observations about trade deficits.",
  "explain": "The identity Y = C + I + G + NX is accounting, not causation; imports carry a minus sign only to remove foreign goods counted in C, I, G. Output rises only if domestic production replaces imports, and C, I, G, EX respond to incomes, rates, exchange rates and retaliation. The trade balance reflects S − I, which tariffs barely move; a deficit is not necessarily a problem.",
  "model": "The claim misreads an accounting identity. Observation 1: a trade deficit means the rest of the world finances part of our investment, because we spend more than we produce; by EX − IM = S − I, the deficit is determined by saving and investment. Tariffs barely move saving or investment, so they do little to the overall deficit: the IMF finds that investment, consumption, saving and exchange rates adjust, while budget deficits matter much more. Observation 3: in Y = C + I + G + (EX − IM), imports carry a minus sign only to remove foreign-made goods already counted in C, I and G. Domestic output rises only if domestic production replaces the imports, and C, I, G and EX all respond to income, taxes, interest rates, exchange rates and retaliatory tariffs. The AI boom illustrates this: imported servers rose together with investment, and taxing them would mostly reduce investment rather than create domestic supply. The 2018 tariffs brought no manufacturing jobs back, and retaliation hurt agriculture. Observation 2: a persistent deficit is not necessarily a problem in the first place. Treating the deficit as a loss is mercantilism; exports are the price paid for imports.",
  "points": [
   "Y = C + I + G + NX is an identity, not a causal theory; IM subtracts foreign goods already in C, I, G",
   "Output rises only if domestic production replaces imports; C, I, G, EX respond (income, rates, exchange rate, retaliation)",
   "Trade balance = S − I; tariffs barely move it (IMF), budget deficits matter more",
   "AI example: imports rose with investment; taxing them lowers investment",
   "2018 evidence: no manufacturing jobs, retaliation costs",
   "Deficit not necessarily a problem; targeting deficits is mercantilism"
  ]
 },
 {
  "id": "L19-es-10",
  "lec": 19,
  "type": "es",
  "topic": "trade-war",
  "q": "Is the world trading system \"rigged\" against the United States, and what is really bad about trade wars? Discuss using the evidence on average tariffs, the 2018 trade war and the history of the 1930s.",
  "explain": "In 2017 the average U.S. tariff was ~1.5% vs. ~3.5% foreign tariffs on U.S. exports, a small difference; VAT is not protectionist. The 2018 trade war cost only 0.04–0.1% of GDP because the U.S. is relatively closed; total gains from trade are ~2–8% of GDP. The real danger is political: eroding cooperation, as in the 1930s.",
  "model": "There is an element of truth in the narrow claim: in 2017 the average U.S. tariff was about 1.5%, while the average foreign tariff on U.S. exports was about 3.5%. But this is a small difference in a world of small tariffs, and few economists would expect large gains from blowing up the system to reverse it. Some product standards protect producers (the EU ban on hormone-treated beef), but removing them would bring small gains, and Europe's VAT is not protectionist because it taxes domestic and imported goods alike (Lerner symmetry). As for trade wars, the 2018 U.S.–China trade war cost little, 0.04–0.1% of U.S. GDP, partly because the United States is relatively closed (imports about 15% of GDP). Even cutting off trade entirely would cost an estimated 2–8% of GDP, more if critical inputs such as rare earths were cut off: costly but not existential. The larger danger is political. The trade war of the 1930s, including Smoot–Hawley and retaliation, is remembered not for raising living costs but because eroding international cooperation may have contributed indirectly to World War II; postwar European integration was meant above all to prevent another war.",
  "points": [
   "Average tariffs 2017: U.S. ~1.5% vs. foreign ~3.5%: small difference",
   "VAT not protectionist (taxes domestic and imported goods alike)",
   "2018 trade war cost 0.04–0.1% of GDP; U.S. relatively closed",
   "Total gains from trade 2–8% of GDP; larger if critical inputs cut off",
   "Real danger is political: erosion of cooperation (1930s, Smoot–Hawley, WWII)"
  ]
 },
 {
  "id": "L19-es-11",
  "lec": 19,
  "type": "es",
  "topic": "reasons-for-trade",
  "q": "Explain the three reasons for trade discussed in class (with Jones's Oddtopia–Eventopia and LeBron James examples), and why the lecture argues that international trade is \"really no different from trade within a country\" and can be viewed as a better technology.",
  "explain": "Trade allows consumption smoothing/risk sharing (Oddtopia and Eventopia each consume 50 bushels every year by lending half of a good harvest), specialization, and comparative advantage (LeBron should play basketball even if he would teach macro better). These apply to people and nations alike; trade raises output like a new technology (corn into cars).",
  "model": "First, consumption smoothing or risk sharing: a country, like a household, wants a steady consumption path even when production fluctuates. In Jones's example, Oddtopia and Eventopia each harvest 100 bushels in alternate years and nothing in between. If each ships half of its good harvest to the other as a loan repaid the next year, both consume 50 bushels every year; each runs a trade surplus of 50 in good years and a deficit of 50 in bad years, averaging to zero. Second, specialization: people and countries become good at what they focus on; LeBron James should mostly play basketball and buy the rest. Third, comparative advantage: even if LeBron would also be a better macroeconomics teacher than the professor, he should still play basketball because his time is scarce and he is relatively better at it. Likewise, countries gain even when one is better at everything (Ricardo, 1817). These reasons apply to individuals as much as to nations, so international trade is no different from trade within a country. Because trade raises total production, it works like a better technology for turning scarce resources into output, as in Jones's story of farmers who \"turned corn into cars\" by shipping corn to Japan.",
  "points": [
   "Risk sharing/consumption smoothing: Oddtopia–Eventopia consume 50 every year; surpluses and deficits average out",
   "Specialization: focus on what you are good at (LeBron plays basketball)",
   "Comparative advantage: gains even if one party is better at everything (scarce time, relative productivity; Ricardo)",
   "Same reasons apply to people and countries: international trade no different from domestic trade",
   "Trade as a better technology for turning resources into output (corn into cars)"
  ]
 },
 {
  "id": "L20-mc-01",
  "lec": 20,
  "type": "mc",
  "topic": "nominal-real-exchange-rate",
  "q": "The nominal exchange rate is 20 pesos per dollar. A basket of goods costs $100 in the United States and 2,500 pesos in Mexico. Using the convention from class (E = foreign currency per unit of home currency, e = E × P/Pw, with the United States as home), what is the real exchange rate of the dollar?",
  "options": [
   "0.8 Mexican baskets per U.S. basket.",
   "1.25 Mexican baskets per U.S. basket.",
   "20 Mexican baskets per U.S. basket.",
   "0.04 Mexican baskets per U.S. basket."
  ],
  "answer": [
   0
  ],
  "explain": "e = E × P/Pw = 20 pesos/$ × $100 ÷ 2,500 pesos = 0.8: the dollars that buy one U.S. basket convert into 2,000 pesos, which buy 0.8 of a Mexican basket. Option B turns the answer upside down (U.S. baskets per Mexican basket). Option C is just the nominal rate, and option D forgets to convert currencies (100/2,500). Since e < 1, the U.S. basket is cheaper than the Mexican basket once converted, and absolute PPP (e = 1) does not hold."
 },
 {
  "id": "L20-mc-02",
  "lec": 20,
  "type": "mc",
  "topic": "big-mac",
  "q": "In July 2025, a Big Mac cost 25.50 yuan in China and $6.01 in the United States, and one dollar bought 7.19 yuan. Using the Big Mac as the basket, what are the real exchange rate of the dollar and the valuation of the yuan?",
  "options": [
   "e ≈ 0.59 Chinese Big Macs per U.S. Big Mac; the yuan is overvalued by about 69%.",
   "e ≈ 1.70 Chinese Big Macs per U.S. Big Mac; the yuan is undervalued by about 41%.",
   "e ≈ 1.70 Chinese Big Macs per U.S. Big Mac; the yuan is overvalued by about 70%.",
   "e ≈ 4.24 Chinese Big Macs per U.S. Big Mac; the yuan is undervalued by about 41%."
  ],
  "answer": [
   1
  ],
  "explain": "e = 7.19 × 6.01/25.50 ≈ 1.695: one U.S. Big Mac buys 1.7 Chinese ones. The dollar price of a Chinese Big Mac is 25.50/7.19 ≈ $3.55 against $6.01 in the United States, so the yuan is undervalued by (6.01 − 3.55)/6.01 ≈ 41%. Equivalently, the price-equalizing rate is 25.50/6.01 = 4.24 yuan per dollar, against an actual 7.19. Option A inverts the real exchange rate; option C gets the direction wrong (a cheap Big Mac abroad means an undervalued foreign currency); option D confuses the PPP exchange rate (4.24 yuan per dollar) with the real exchange rate."
 },
 {
  "id": "L20-mc-03",
  "lec": 20,
  "type": "mc",
  "topic": "big-mac",
  "q": "Suppose a Big Mac costs 90 zeds in the (hypothetical) country of Zedland and $6.00 in the United States, and the exchange rate is 20 zeds per dollar. According to the Big Mac index, which statement is correct?",
  "options": [
   "The zed is overvalued by about 33%; the Big Mac PPP exchange rate is 15 zeds per dollar.",
   "The zed is fairly valued, because the real exchange rate of 1.33 is close to one.",
   "The zed is undervalued by about 25%; the Big Mac PPP exchange rate is about 26.7 zeds per dollar.",
   "The zed is undervalued by about 25%; the Big Mac PPP exchange rate is 15 zeds per dollar."
  ],
  "answer": [
   3
  ],
  "explain": "The dollar price of a Zedland Big Mac is 90/20 = $4.50, against $6.00 in the United States, so the zed is undervalued by (6.00 − 4.50)/6.00 = 25%. The exchange rate that would equalize prices is 90/6.00 = 15 zeds per dollar, fewer zeds per dollar than the actual 20, which confirms that the zed is too weak. The real exchange rate is e = 20 × 6.00/90 ≈ 1.33 Zedland Big Macs per U.S. Big Mac, well above one (option B). Option A divides by the foreign dollar price and gets the direction wrong; option C computes the PPP rate upside down (6.00 × 20/4.50)."
 },
 {
  "id": "L20-mc-04",
  "lec": 20,
  "type": "mc",
  "topic": "balassa-samuelson",
  "q": "In July 2026, a Big Mac cost the equivalent of $9.04 in Switzerland but only $2.42 in Taiwan. The Economist compared the costs of the ingredients in the two places. Which finding explains the gap, and what principle does it illustrate?",
  "options": [
   "Onions and other freely traded ingredients cost several times more in Switzerland; the gap reflects higher Swiss transport costs.",
   "The gap reflects a fixed exchange rate between the Swiss franc and the Taiwan dollar.",
   "All inputs cost about the same in both places; the gap reflects McDonald's pricing power in Switzerland.",
   "Freely traded ingredients such as onions cost only about 20% more in Switzerland, while inputs that do not cross borders, labor and rent, cost more than two and three times as much: the Balassa-Samuelson effect, with PPP failing most for nontraded inputs."
  ],
  "answer": [
   3
  ],
  "explain": "The Economist found that traded ingredients such as onions cost only about 20% more in Switzerland, while Swiss labor cost more than twice as much and rent more than three times as much; beef, whose trade Switzerland restricts, cost 2.7 times as much. Electricity (local) was the exception at only 12% more. Arbitrage equalizes prices of traded inputs but not of nontraded ones, whose prices depend on local wages and productivity: the Balassa-Samuelson effect in a single product. Options A, B and C contradict the comparison; neither currency is pegged to the other."
 },
 {
  "id": "L20-ma-01",
  "lec": 20,
  "type": "ma",
  "topic": "balassa-samuelson",
  "q": "Which of the following statements are consistent with the Balassa-Samuelson effect as discussed in class?",
  "options": [
   "Price levels tend to rise with income per person, because high wages in productive traded industries spill over to nontraded services such as haircuts.",
   "Fast-growing countries tend to see their real exchange rates appreciate as their wages catch up, as Japan did between the mid-1970s and 1995.",
   "Adjusting the Big Mac index for GDP per person shrinks the measured undervaluation of the yuan, from 40.9% to 23.4% in July 2025.",
   "The currencies of poor countries tend to look overvalued relative to PPP, because their nontraded goods are expensive."
  ],
  "answer": [
   0,
   1,
   2
  ],
  "explain": "Productivity differences between rich and poor countries are much larger in traded goods than in services; since workers move between sectors, high traded-sector wages raise service prices in rich countries, so price levels rise with income. Fast-growing countries see real appreciation as wages catch up (Japan in the 1970s–80s). Richer countries have more expensive burgers, so the GDP-adjusted index shrinks the gaps: the yuan was 40.9% undervalued on the raw index and 23.4% on the adjusted one. Option D is reversed: in poor countries nontraded goods are cheap, so their currencies look undervalued."
 },
 {
  "id": "L20-mc-05",
  "lec": 20,
  "type": "mc",
  "topic": "relative-ppp",
  "q": "Inflation is expected to be 12% per year in Türkiye and 2% per year in the United States for the foreseeable future. Today one dollar buys 30 lira. With the United States as the home country (E = lira per dollar), which path in the chart is consistent with relative purchasing power parity?",
  "fig": {
   "kind": "line",
   "title": "Lira per dollar: three candidate paths",
   "x": [
    0,
    1,
    2,
    3
   ],
   "xlabel": "Years from today",
   "series": [
    {
     "name": "Path A",
     "y": [
      30,
      33,
      36.3,
      39.9
     ]
    },
    {
     "name": "Path B",
     "y": [
      30,
      27,
      24.3,
      21.9
     ]
    },
    {
     "name": "Path C",
     "y": [
      30,
      30,
      30,
      30
     ]
    }
   ]
  },
  "options": [
   "Path C: the nominal exchange rate stays at 30 lira per dollar, because relative PPP says that exchange rates are constant in the long run.",
   "Path B: the dollar depreciates by about 10% per year, to about 21.9 lira per dollar after three years, because U.S. inflation is lower.",
   "Path A: the dollar appreciates by about 10% per year, to about 39.9 lira per dollar after three years.",
   "Path A, but only because higher U.S. interest rates attract capital into dollars."
  ],
  "answer": [
   2
  ],
  "explain": "Relative PPP: ΔE/E = πw − π = 12% − 2% = +10% per year with the U.S. as home, so the dollar buys about 10% more lira each year: 30 → 33 → 36.3 → 39.9. The higher-inflation country's currency depreciates by roughly the inflation differential, keeping the real exchange rate constant. Option A confuses a constant real exchange rate with a constant nominal one. Option B gets the sign wrong. Option D gives the wrong mechanism: relative PPP is about inflation differentials, not interest rates. (In the data from 2000 to 2024, Türkiye's inflation exceeded U.S. inflation by 14.8 points a year and the lira lost 16.5% a year.)"
 },
 {
  "id": "L20-mc-06",
  "lec": 20,
  "type": "mc",
  "topic": "relative-ppp",
  "q": "From 1975 to 1995, U.S. consumer prices rose about 5.6% per year and Japanese prices about 3.4% per year. Over the same period the dollar fell from about 297 to 94 yen, about 5.7% per year. Which statement best interprets this episode?",
  "options": [
   "Relative PPP held exactly: the dollar depreciated by the inflation differential.",
   "Relative PPP predicted a depreciation of the dollar of about 2 percentage points per year, but it fell much more, so Japan's real exchange rate appreciated strongly; the main explanation is the Balassa-Samuelson effect as fast-growing Japan's wages caught up.",
   "Relative PPP predicted an appreciation of the dollar, since U.S. inflation was higher; the dollar's fall shows that PPP has no predictive power.",
   "The yen appreciated because Japan pegged its currency to the dollar."
  ],
  "answer": [
   1
  ],
  "explain": "Relative PPP predicts ΔE/E = πw − π = 3.4% − 5.6% ≈ −2.2% per year for the dollar, so the dollar should have fallen about 2 points a year; it fell about 5.7% a year. With the nominal rate falling faster than the inflation gap, Japanese goods became more expensive relative to U.S. goods: a real appreciation of the yen. In the 1970s and 1980s Japan grew much faster than the United States, so wages and the prices of land and nontraded goods rose faster in Japan (Balassa-Samuelson). Option A is contradicted by the numbers, option C gets the direction of relative PPP wrong, and Japan did not peg (D)."
 },
 {
  "id": "L20-mc-07",
  "lec": 20,
  "type": "mc",
  "topic": "ppp-short-run",
  "q": "From 2006 to 2026, the quarterly change in the real broad dollar index was almost identical to the quarterly change in the nominal index (correlation 0.99). Why?",
  "options": [
   "Because absolute PPP holds in the short run, so the real exchange rate stays at one.",
   "Because U.S. and foreign inflation are always equal.",
   "Because the Federal Reserve targets the real exchange rate.",
   "Because nominal exchange rates are asset prices that move by the minute while goods prices adjust slowly, so the inflation differential is small relative to nominal exchange rate movements."
  ],
  "answer": [
   3
  ],
  "explain": "From e = E × P/Pw, the change in the real exchange rate equals the change in the nominal rate plus the inflation differential. Over a quarter the nominal rate moves a lot (standard deviation 2.6% per quarter) while the inflation differential moves very little (0.4%), because goods prices are sticky. So in the short run the real rate moves almost one for one with the nominal rate, and relative PPP fails badly. Absolute PPP (A) does not hold even in the long run; the Fed does not target the exchange rate (C); inflation rates differ, just not by much each quarter (B)."
 },
 {
  "id": "L20-mc-08",
  "lec": 20,
  "type": "mc",
  "topic": "uip",
  "q": "The one-year U.S. interest rate is 4% and the one-year euro-area rate is 2%. Investors expect the dollar to be worth 1.10 euros one year from now. Using the approximate uncovered interest parity condition solved for today's exchange rate, what is today's exchange rate?",
  "options": [
   "About 1.078 euros per dollar.",
   "1.100 euros per dollar.",
   "About 1.122 euros per dollar.",
   "About 1.058 euros per dollar."
  ],
  "answer": [
   2
  ],
  "explain": "E_t = E^e_{t+1} / (1 − (i − i_FC)) = 1.10 / (1 − (0.04 − 0.02)) = 1.10/0.98 ≈ 1.122 euros per dollar. Because U.S. bonds pay 2 points more, the dollar must be expected to depreciate by about 2% over the year to make investors indifferent, so today's rate must be above the expected future rate. Option A multiplies by 0.98 instead of dividing (it would imply an expected appreciation). Option B ignores the interest differential, and option D divides by 1 + i, which is not the UIP condition."
 },
 {
  "id": "L20-mc-09",
  "lec": 20,
  "type": "mc",
  "topic": "uip",
  "q": "Continuing the previous question (euro-area rate 2%, expected future rate 1.10 euros per dollar), the Fed unexpectedly raises the U.S. one-year rate from 4% to 5%. The euro-area rate and the expected future exchange rate do not change. According to UIP, what happens to the dollar today?",
  "options": [
   "The dollar appreciates today to about 1.134 euros per dollar, roughly 1% stronger than before.",
   "The dollar depreciates today to about 1.089 euros per dollar, because higher U.S. rates signal higher U.S. inflation.",
   "Nothing happens today; the dollar appreciates only next year, when the higher interest is paid.",
   "The dollar stays at about 1.122 euros per dollar, because only the level of the foreign rate matters."
  ],
  "answer": [
   0
  ],
  "explain": "E_t = 1.10/(1 − (0.05 − 0.02)) = 1.10/0.97 ≈ 1.134, up from 1.122, an appreciation of about 1%. A wider interest differential in favor of dollar assets raises demand for dollars today; with an unchanged expected future rate, the dollar jumps until the expected depreciation over the coming year (now about 3%) offsets the higher U.S. return. This is the channel through which a Fed hike appreciates the dollar and lowers net exports. Options B, C and D contradict UIP, under which today's rate reacts immediately and the interest differential is what matters."
 },
 {
  "id": "L20-mc-10",
  "lec": 20,
  "type": "mc",
  "topic": "uip",
  "q": "A U.S. investor can buy a one-year U.S. Treasury paying 5% or a one-year German bond paying 8%. The dollar is expected to appreciate by 2% against the euro over the year. What happens according to uncovered interest parity?",
  "options": [
   "The German bond pays 6% in dollars, more than the U.S. bond, so investors sell dollars; the dollar depreciates today until its expected appreciation has risen to 3%.",
   "The German bond pays 10% in dollars, so investors sell dollars until German rates fall to 5%.",
   "The German bond pays 6% in dollars, so investors buy dollars and the dollar appreciates today.",
   "This is already an equilibrium, because the German rate exceeds the U.S. rate by more than the expected appreciation."
  ],
  "answer": [
   0
  ],
  "explain": "The German return in dollars is the German rate minus the expected appreciation of the dollar: 8% − 2% = 6% > 5%. Everyone wants German bonds, so investors sell dollars and the dollar depreciates today. With an unchanged expected future rate, a weaker dollar today means more expected appreciation from now on; the dollar falls until the expected appreciation is 3% and both bonds pay 5% in dollars. Option B adds the appreciation instead of subtracting it, option C gets the direction of the flow wrong, and option D is not an equilibrium (equilibrium requires equal expected returns)."
 },
 {
  "id": "L20-mc-11",
  "lec": 20,
  "type": "mc",
  "topic": "uip-expectations",
  "q": "Your company considers a 10-year investment in either Country A or Country B. Expected returns in local currency are the same in both. Ten-year government bonds (riskless) yield 3 percentage points more than U.S. Treasuries in Country A and 1 percentage point less in Country B. Taking current exchange rates as given, what does uncovered interest parity predict, and what is the implied advice?",
  "options": [
   "A's currency is expected to appreciate against the dollar and B's to depreciate, so investing in A gives the higher expected dollar return.",
   "A's currency is expected to depreciate against the dollar and B's to appreciate, so investing in A gives the higher expected dollar return.",
   "A's currency is expected to appreciate against the dollar and B's to depreciate, so investing in B gives the higher expected dollar return.",
   "A's currency is expected to depreciate against the dollar (by about 3% per year) and B's to appreciate (by about 1% per year), so investing in B gives the higher expected dollar return."
  ],
  "answer": [
   3
  ],
  "explain": "UIP says high-interest currencies must be expected to depreciate: investors accept lower U.S. rates only if they expect the dollar to appreciate against A's currency by about the 3-point differential, and to depreciate against B's currency by about 1 point. With equal local-currency returns, the expected dollar return is higher in B, whose currency is expected to gain value. Options A and C reverse the UIP prediction; option B gets the prediction right but draws the wrong conclusion. (In practice the forward premium puzzle means high-interest currencies often depreciate by less than predicted, but over 5- to 10-year horizons UIP does better.)"
 },
 {
  "id": "L20-ma-02",
  "lec": 20,
  "type": "ma",
  "topic": "uip-expectations",
  "q": "From July 2024 to October 2026, Japan's 10-year yield rose from 1.0% to 2.8% while the U.S. yield rose only from 4.3% to 5.1%, so the U.S.–Japan yield gap narrowed. Yet the dollar was still at about ¥158. Which explanations are consistent with the lecture?",
  "options": [
   "Markets came to expect more yen per dollar in the future (a weaker yen): with E_t = E^e_{t+1}/(1 − (i − i_FC)), an unchanged E_t and a smaller gap require a higher expected future rate.",
   "The risk premium investors demand for holding yen changed, which UIP leaves out.",
   "Markets came to expect a stronger yen in the future, which kept the yen from appreciating today.",
   "Only the level of interest rates matters for exchange rates, so the narrowing gap is irrelevant."
  ],
  "answer": [
   0,
   1
  ],
  "explain": "UIP implies that a narrower gap i − i_FC should, other things equal, weaken the dollar (fewer yen per dollar). If the rate stayed at ¥158, the expected future rate E^e_{t+1} must have risen, that is, markets expect a weaker yen, or a risk premium on yen assets that UIP ignores must have changed. Option C is the opposite of what the equation implies (an expected stronger yen would appreciate the yen today), and option D is wrong because it is the differential, not the level, that matters."
 },
 {
  "id": "L20-mc-12",
  "lec": 20,
  "type": "mc",
  "topic": "open-economy-is",
  "q": "The Fed raises the real interest rate, as shown in the IS-MP diagram. Seen through the lens of the open-economy IS-MP model, how does the effect on the output gap compare with a closed economy, and why?",
  "fig": {
   "kind": "ismp",
   "moves": [
    "MP+"
   ]
  },
  "options": [
   "The output gap falls by less than in a closed economy, because foreign investors buy U.S. bonds and finance more investment.",
   "The output gap falls by more than in a closed economy: the higher real rate also appreciates the dollar, which lowers net exports, so the open-economy IS curve is flatter (b̄ = b̄c + b̄i + b̄nx).",
   "The output gap falls by the same amount, because in the short run the real exchange rate does not move.",
   "The output gap rises, because a stronger dollar makes imports cheaper and raises consumption."
  ],
  "answer": [
   1
  ],
  "explain": "In the open economy, i ↑ ⇒ R ↑ ⇒ E ↑ ⇒ e ↑ (prices are sticky) ⇒ exports fall and imports rise ⇒ NX ↓. Net exports respond to the gap R − R̄w with sensitivity b̄nx, which adds to the interest sensitivity of consumption and investment, making the IS curve flatter: the same rate hike lowers output by more. Option A has no basis in the model, option C contradicts the evidence that in the short run the real exchange rate moves with the nominal rate, and option D ignores that cheaper imports reduce demand for home output."
 },
 {
  "id": "L20-mc-13",
  "lec": 20,
  "type": "mc",
  "topic": "foreign-shocks-asad",
  "q": "The AS-AD diagram shows the immediate effect of a shock on the U.S. economy, starting from the long-run steady state. Which of the following shocks could have produced it, seen through the lens of the open-economy IS-MP/AS-AD model?",
  "fig": {
   "kind": "asad",
   "moves": [
    "AD+"
   ]
  },
  "options": [
   "The European Central Bank raises its interest rate, raising the foreign real rate R̄w above r̄.",
   "The European Central Bank cuts its interest rate, lowering the foreign real rate R̄w below r̄.",
   "The Fed raises its inflation-adjusted policy rate, appreciating the dollar.",
   "Productivity rises sharply among competitors in U.S. export markets."
  ],
  "answer": [
   0
  ],
  "explain": "The diagram shows the AD curve shifting right: a positive demand shock that raises the output gap and inflation. When the ECB raises its rate, investors move toward euro assets, the euro appreciates and the dollar depreciates; with sticky prices the dollar depreciates in real terms, U.S. goods become cheaper and net exports rise. In the IS curve, ā rises through b̄nx(R̄w − r̄): the international transmission of monetary policy. An ECB cut (B) has the opposite effect; a Fed tightening (C) lowers U.S. output and inflation rather than raising them; more productive competitors (D) lower U.S. net exports, a negative demand shock."
 },
 {
  "id": "L20-mc-14",
  "lec": 20,
  "type": "mc",
  "topic": "foreign-shocks-asad",
  "q": "The charts show the responses of the U.S. economy to a temporary rise in foreign real interest rates (years 1 to 5), in the open-economy IS-MP/AS-AD model with adaptive inflation expectations. Which description of the adjustment matches the charts?",
  "fig": {
   "kind": "multi",
   "charts": [
    {
     "kind": "line",
     "title": "Foreign real rate minus r̄ (pp)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10
     ],
     "xlabel": "Years",
     "series": [
      {
       "name": "R̄w − r̄",
       "y": [
        0,
        1,
        1,
        1,
        1,
        1,
        0,
        0,
        0,
        0,
        0
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "U.S. output gap (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10
     ],
     "xlabel": "Years",
     "series": [
      {
       "name": "Output gap",
       "y": [
        0,
        1.5,
        1,
        0.5,
        0.2,
        0.1,
        -1.5,
        -1,
        -0.6,
        -0.3,
        0
       ]
      }
     ]
    },
    {
     "kind": "line",
     "title": "U.S. inflation (%)",
     "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10
     ],
     "xlabel": "Years",
     "series": [
      {
       "name": "Inflation",
       "y": [
        2,
        2.8,
        3.3,
        3.5,
        3.6,
        3.6,
        2.9,
        2.4,
        2.1,
        2,
        2
       ]
      }
     ]
    }
   ]
  },
  "options": [
   "Higher foreign rates appreciate the dollar, lowering U.S. net exports: the U.S. goes into a recession with falling inflation and recovers when foreign rates return to normal.",
   "The shock permanently raises U.S. potential output, so the output gap returns to zero at a permanently higher inflation rate.",
   "The shock is a cost-push shock: inflation rises and output falls on impact.",
   "The dollar depreciates and net exports rise, a positive demand shock (A → B). As inflation rises the Fed raises rates and expected inflation rises, so output returns to potential with higher inflation (C). When foreign rates return to normal the demand shock unwinds: a recession brings inflation back down (D) and the economy returns to the steady state (A)."
  ],
  "answer": [
   3
  ],
  "explain": "This is Jones's Figure 20.5 path A → B → C → D → A. Higher foreign rates depreciate the dollar in real terms and raise U.S. net exports, so the AD curve shifts right: output rises above potential and inflation rises. The Fed raises rates (moving along the flatter open-economy AD curve), and adaptive expectations shift the AS curve up until output is back at potential with higher inflation (years 4–5). When R̄w falls back to r̄, ā falls, a negative demand shock: a recession at D lowers inflation, and the economy returns to A. Option A has the wrong sign of the exchange-rate effect, option C contradicts the positive output response, and option B ignores the return of inflation to 2%."
 },
 {
  "id": "L20-ma-03",
  "lec": 20,
  "type": "ma",
  "topic": "trilemma",
  "q": "According to the Mundell-Fleming policy trilemma, a country can have at most two of monetary policy autonomy, a stable exchange rate and free financial flows. Which of the following pairings are correct?",
  "options": [
   "The United States, Japan, the United Kingdom and Switzerland float: they keep monetary autonomy and free financial flows and give up a stable exchange rate.",
   "Euro-area members, Hong Kong and Argentina under its 1991–2001 currency board keep a stable exchange rate and free financial flows and give up monetary autonomy.",
   "China, which kept the yuan at about 8.3 per dollar from 1998 to 2005 while setting its own monetary policy, did so by restricting financial flows (capital controls).",
   "A country can have all three goals as long as it holds enough foreign exchange reserves."
  ],
  "answer": [
   0,
   1,
   2
  ],
  "explain": "Each side of the trilemma triangle delivers two goals and gives up the third: floating (autonomy + free flows), monetary union or currency board (stable rate + free flows), capital controls (stable rate + autonomy). The examples in A, B and C are the ones from class. Option D is wrong: with a peg and free capital flows, UIP forces i = i_FC whatever the reserves, and reserves can run out in a speculative attack, as the UK learned in 1992."
 },
 {
  "id": "L20-mc-15",
  "lec": 20,
  "type": "mc",
  "topic": "peg-mechanics",
  "q": "A small open economy pegs its currency to the U.S. dollar and allows free capital flows. The Fed raises its policy rate from 3.0% to 4.5%. What interest rate must the small economy set (i) if markets fully believe the peg, and (ii) if markets instead come to expect a 2% devaluation of its currency over the coming year?",
  "options": [
   "(i) 3.0%, since its central bank is independent; (ii) 5.0%.",
   "(i) 4.5%; (ii) 2.5%, since the expected devaluation makes its assets cheaper.",
   "(i) 4.5%; (ii) 6.5%.",
   "(i) 6.0%; (ii) 6.0%, since pegs always require a premium over the anchor."
  ],
  "answer": [
   2
  ],
  "explain": "With a credible peg, E^e_{t+1} = E_t and UIP reduces to i = i_FC: the country must follow the Fed to 4.5%. If markets expect the home currency to lose 2%, the expected appreciation of the home currency is −2%, and UIP i = i_FC − expected appreciation gives i = 4.5% − (−2%) = 6.5%: investors must be compensated for the expected loss, as the UK had to pay a premium over German rates in 1992. Option A ignores the trilemma, option B subtracts the premium, and option D has no basis in UIP. Raising rates to defend the peg lowers aggregate demand at home."
 },
 {
  "id": "L20-mc-16",
  "lec": 20,
  "type": "mc",
  "topic": "peg-unravel",
  "q": "Lumen pegs its currency to that of its main trading partner. After the peg, Lumen's unit labor costs grow faster than its partner's, and Lumen's inflation runs at about 5% a year against 2% in the anchor country. The chart shows Lumen's nominal and real exchange rates (defined as the anchor country's goods per Lumen good). Everything else constant, what are the consequences?",
  "fig": {
   "kind": "line",
   "title": "Lumen vs. anchor country (index, year 0 = 100)",
   "x": [
    0,
    1,
    2,
    3,
    4
   ],
   "xlabel": "Years after the peg",
   "series": [
    {
     "name": "Nominal exchange rate E",
     "y": [
      100,
      100,
      100,
      100,
      100
     ]
    },
    {
     "name": "Real exchange rate e",
     "y": [
      100,
      103,
      106.1,
      109.3,
      112.6
     ]
    }
   ]
  },
  "options": [
   "Lumen's real exchange rate depreciates about 3% a year, so its net exports and aggregate demand rise.",
   "Lumen's real exchange rate appreciates about 3% a year, so its net exports and aggregate demand fall; to defend the peg its central bank must sell foreign reserves, and if markets start to doubt the reserves, an expected devaluation can trigger a sudden crisis.",
   "Nothing happens to competitiveness, because the nominal exchange rate is fixed.",
   "Lumen's real exchange rate appreciates, which raises its net exports because its goods are worth more abroad."
  ],
  "answer": [
   1
  ],
  "explain": "Δe/e = ΔE/E + π − πw = 0 + 5% − 2% = 3% per year: with a fixed nominal rate, higher inflation means a real appreciation (100 → 112.6 after four years). Lumen's goods become more expensive relative to foreign goods, imports rise and exports fall, lowering net exports and aggregate demand. Demand for foreign currency rises, so the central bank must sell reserves to buy its own currency. Once markets doubt the reserves, UIP says an expected devaluation lowers the currency's value today, so the unraveling can be sudden (\"gradually and then suddenly\"). Options A and D get the direction or the effect wrong; option C ignores that the real rate moves with inflation."
 },
 {
  "id": "L20-mc-17",
  "lec": 20,
  "type": "mc",
  "topic": "swiss-franc-floor",
  "q": "The chart sketches the Swiss franc against the euro around the Swiss National Bank's floor of 1.20 francs per euro (September 2011 to January 2015). Which statement about this episode is correct?",
  "fig": {
   "kind": "line",
   "title": "Swiss francs per euro (stylized)",
   "x": [
    2011,
    2012,
    2013,
    2014,
    2015
   ],
   "xlabel": "Year (2011: August low; 2015: January 15)",
   "series": [
    {
     "name": "CHF per EUR",
     "y": [
      1.05,
      1.2,
      1.2,
      1.2,
      1.04
     ]
    }
   ]
  },
  "options": [
   "The SNB defended the floor by selling euros from its reserves; it abandoned the floor when it ran out of reserves, and the franc depreciated sharply.",
   "The SNB defended the floor by raising interest rates, which attracted capital and weakened the franc.",
   "The SNB defended the floor by printing francs to buy euros, which faces no reserve constraint; but as the ECB moved toward large-scale asset purchases, its balance sheet ballooned and the inflation risk made the commitment less credible. When it abandoned the floor on January 15, 2015, the franc appreciated by about 16% in a day.",
   "The floor was imposed to protect Swiss importers from a weak franc caused by capital flight from Switzerland."
  ],
  "answer": [
   2
  ],
  "explain": "During the European debt crisis investors fled into the franc as a safe haven, pushing it nearly to parity in August 2011. To protect exporters, the SNB promised to sell as many francs as needed to keep the euro at 1.20 francs or more. Defending a floor against a strong currency does not run into a reserve constraint, because the SNB can create francs without limit; the constraint was a rapidly growing balance sheet and the inflation risk. Once the ECB moved toward QE, demand for francs rose again, and the SNB gave up: by FRED's noon rates the euro went from 1.201 to 1.036 francs, an appreciation of the franc of about 16%. Options A, B and D get the mechanics or the direction wrong."
 },
 {
  "id": "L20-ma-04",
  "lec": 20,
  "type": "ma",
  "topic": "greece-euro-exit",
  "q": "In July 2015, 61% of Greek voters rejected the creditors' terms, yet Greece accepted a third program and stayed in the euro. Which of the following were reasons, discussed in class, why leaving the euro would most likely have made Greece's situation worse?",
  "options": [
   "Greece would have been unable to borrow in international markets for some time, while its primary budget was barely balanced, forcing immediate further spending cuts.",
   "The prospect of having euro deposits converted into drachmas would have turned the ongoing bank run (deposits fell from about €238 billion in 2009 to about €148 billion in January 2015) into a stampede.",
   "Most Greeks held their savings in euros and wanted an end to austerity but not an end to the euro.",
   "Outside the euro, Greece could not have let its currency depreciate to restore competitiveness."
  ],
  "answer": [
   0,
   1,
   2
  ],
  "explain": "Leaving would have cut Greece off from borrowing at a time when its primary balance was about +0.2% of GDP (2014) and −2.3% (2015), so spending would have had to fall at once; and conversion of deposits into a new, rapidly depreciating drachma would have turned the bank run into a stampede. Most voters wanted an end to austerity but to keep the euro. Option D is wrong: regaining the ability to depreciate and monetary autonomy was the main argument for leaving, a pro, not a con."
 },
 {
  "id": "L20-mc-18",
  "lec": 20,
  "type": "mc",
  "topic": "france-r-g",
  "q": "French government debt is about 116% of GDP, and Lustig's measure of r − g (real 10-year yield minus expected real growth) is about +2 percentage points. France runs a primary deficit of about 3% of GDP. What primary balance keeps the debt-to-GDP ratio constant, and roughly how large a fiscal adjustment would that require?",
  "options": [
   "A primary surplus of about 2.3% of GDP, so an adjustment of about 5% of GDP.",
   "A primary deficit of about 2.3% of GDP is affordable, so an adjustment of about 0.7% of GDP.",
   "A primary surplus of about 2% of GDP, so an adjustment of about 2% of GDP.",
   "A balanced primary budget, because the debt ratio is stable whenever the primary deficit is zero."
  ],
  "answer": [
   0
  ],
  "explain": "The primary balance that keeps the ratio constant is (T − G)/Y = (r − g) × B/Y = 0.02 × 1.16 ≈ 2.3% of GDP, a surplus. Moving from a primary deficit of about 3% to a surplus of 2.3% takes an adjustment of about 5.3%, roughly 5% of GDP. With r − g > 0 the debt ratio grows on its own, so a zero primary deficit (option D) is not enough, and a primary deficit (option B) makes it rise faster. Option C forgets to multiply by the debt ratio and forgets the existing deficit. The adjustment needed today is somewhat smaller because old debt still carries lower rates."
 },
 {
  "id": "L20-es-01",
  "lec": 20,
  "type": "es",
  "topic": "balassa-samuelson",
  "q": "The Economist's Big Mac index has found the Swiss franc overvalued throughout its 40-year history (in July 2026 a Big Mac cost $9.04 in Switzerland vs. $6.22 in the U.S.), while the Taiwan dollar has not been overvalued in 25 years. Explain why absolute purchasing power parity fails, using the Balassa-Samuelson effect and the Economist's ingredient comparison, and what this implies for using the index.",
  "explain": "PPP rests on arbitrage, which fails for trade costs, market power and nontraded goods. Nontraded inputs (labor, rent) cost far more in rich, high-wage Switzerland, while traded inputs (onions) cost about the same: Balassa-Samuelson. Gaps persist, so the raw index overstates misalignment; the GDP-adjusted index is a better guide.",
  "model": "Absolute PPP says that, by arbitrage, a basket costs the same everywhere once converted, so the real exchange rate equals one. It fails for three reasons: trade costs and taxes, market structure (firms charging different prices across countries), and nontraded goods. The Swiss Big Mac (e = 0.8074 × 6.22/7.30 ≈ 0.69; franc overvalued by about 45%) shows the last one. The Economist found that freely traded ingredients such as onions cost only about 20% more in Switzerland than in Taiwan, but Swiss labor costs more than twice as much and Swiss rent more than three times as much; beef, whose trade Switzerland restricts, 2.7 times. This is the Balassa-Samuelson effect: productivity gaps between rich and poor countries are much larger in traded goods than in services; workers move between sectors, so high wages from productive traded industries spill over to haircuts, restaurant meals and rent. Rich countries thus have higher price levels and their currencies look overvalued; poor countries' currencies look undervalued. Because these gaps reflect fundamentals, they persist and are not arbitrage opportunities. The GDP-adjusted index, which compares a country's burger price with what its income predicts, shrinks the gaps (yuan: 40.9% raw vs. 23.4% adjusted); as a forecasting tool the index has a mixed record.",
  "points": [
   "Absolute PPP: arbitrage equalizes prices; e = 1",
   "Fails because of trade costs/taxes, market power, nontraded goods",
   "Ingredient comparison: traded onions ~20% more, but labor >2× and rent >3× in Switzerland",
   "Balassa-Samuelson: traded-sector productivity raises wages and nontraded prices in rich countries; price levels rise with income",
   "Gaps persist; GDP-adjusted index shrinks them; index is a weak short-run forecasting tool"
  ]
 },
 {
  "id": "L20-es-02",
  "lec": 20,
  "type": "es",
  "topic": "relative-ppp",
  "q": "Explain relative purchasing power parity, derive its prediction for the nominal exchange rate, and discuss how well it performs over long horizons (e.g., across 54 large economies from 2000 to 2024) versus over months or quarters.",
  "explain": "From e = E × P/Pw in growth rates, Δe/e = ΔE/E + π − πw; relative PPP sets Δe/e = 0, so ΔE/E = πw − π. It fits well over long horizons (slope ~0.88, 84% of variation explained; Türkiye) with exceptions (Japan). In the short run nominal rates move by the minute while prices are sticky, so real rates move with nominal rates (correlation 0.99).",
  "model": "The real exchange rate is e = E × P/Pw. In growth rates, Δe/e = ΔE/E + π − πw. Relative PPP says the real exchange rate is constant in the long run, though not necessarily equal to one (trade costs and nontraded goods can keep a permanent wedge). Setting Δe/e = 0 gives ΔE/E = πw − π: a country with higher inflation than its trading partners sees its currency depreciate by roughly the inflation differential; with 10% inflation at home and 2% abroad, about 8% a year. Over long horizons it works well: across 54 of the 60 largest economies from 2000 to 2024, one point more inflation than the U.S. went with about 0.88 point faster depreciation per year, and inflation differences explained 84% of the cross-country variation (Türkiye: 14.8 points more inflation, lira −16.5% a year; Switzerland: 1.9 points less, franc +2.7% a year). Exceptions reflect real appreciation or depreciation, e.g., Japan (Balassa-Samuelson in 1975–95; a falling yen despite low inflation recently). Over months or quarters relative PPP fails badly: nominal exchange rates are asset prices that move by the minute (s.d. 2.6% per quarter) while goods prices adjust slowly (inflation differential s.d. 0.4%), so the real exchange rate moves almost one for one with the nominal rate (correlation 0.99).",
  "points": [
   "Derivation: Δe/e = ΔE/E + π − πw; relative PPP sets Δe/e = 0 ⇒ ΔE/E = πw − π",
   "Real exchange rate constant but not necessarily 1",
   "Higher-inflation currency depreciates by about the inflation differential",
   "Long run: good fit (slope ~0.88, 84% explained; Türkiye, Switzerland); exceptions like Japan",
   "Short run: fails; nominal rates volatile, prices sticky; real moves with nominal (corr 0.99)"
  ]
 },
 {
  "id": "L20-es-03",
  "lec": 20,
  "type": "es",
  "topic": "uip-expectations",
  "q": "Explain uncovered interest parity and its implication that expectations about the future move the exchange rate today. Illustrate with the dollar–euro exchange rate in 2014–15, and explain why this creates a risk of self-fulfilling currency movements.",
  "explain": "UIP: 1 + i = (1 + i_FC)E_t/E^e_{t+1}, so E_t = E^e_{t+1}/(1 − (i − i_FC)). A higher expected future value or a wider expected interest differential raises the currency today. In 2014 markets expected Fed hikes and ECB QE; the dollar rose from $1.39 to $1.05 per euro before the Fed moved. Expected depreciation can cause depreciation now.",
  "model": "If investors care only about expected returns, money flows to whichever bond pays more until expected returns are equal: 1 + i = (1 + i_FC) E_t/E^e_{t+1}, approximately i = i_FC − (E^e_{t+1} − E_t)/E_t. The home interest rate equals the foreign rate minus the expected appreciation of the home currency. Solving, E_t = E^e_{t+1}/(1 − (i − i_FC)). Two things appreciate the home currency today: a higher expected future exchange rate and a wider interest differential in favor of home assets; it is the differential, not the level, that matters. Since E_t depends on expectations, any news that changes what investors expect about future exchange rates or interest rates moves the exchange rate now. In 2014, markets came to expect that the Fed would soon raise rates while the ECB would start large-scale bond purchases (announced January 2015). Expected U.S. rates rose relative to euro rates, and the dollar appreciated from $1.39 per euro in March 2014 to $1.05 in March 2015, before the Fed had raised rates at all. The same logic creates self-fulfilling risk: if markets expect a depreciation, investors sell the currency now and it depreciates now, confirming fears. A central bank can lean against this by raising rates, but that may conflict with domestic goals.",
  "points": [
   "UIP: equal expected returns; i = i_FC − expected appreciation",
   "E_t = E^e_{t+1}/(1 − (i − i_FC)); differential, not level, matters",
   "Expectations about future rates/exchange rates move E today",
   "2014–15: expected Fed hikes and ECB QE; dollar $1.39 → $1.05 per euro before any Fed hike",
   "Self-fulfilling: expected depreciation causes depreciation now; defending with higher rates conflicts with domestic goals"
  ]
 },
 {
  "id": "L20-es-04",
  "lec": 20,
  "type": "es",
  "topic": "open-economy-is",
  "q": "Explain, step by step, how a Fed interest rate increase affects net exports, and why this makes the open-economy IS curve flatter than the closed-economy IS curve. Also explain why the open-economy IS curve shifts with foreign interest rates.",
  "explain": "i ↑ ⇒ R ↑ (sticky inflation) ⇒ capital inflows, E ↑ ⇒ e ↑ (sticky prices) ⇒ EX ↓, IM ↑ ⇒ NX ↓, with a lag. NX/Ȳ = ānx − b̄nx(R − R̄w) adds b̄nx to the interest sensitivity, so b̄ = b̄c + b̄i + b̄nx is larger: flatter IS. ā contains b̄nx(R̄w − r̄), so foreign rates shift the IS curve.",
  "model": "When the Fed raises its nominal rate, the real rate R rises because inflation is sticky. By UIP, higher U.S. returns attract foreign investors, raising demand for dollars, so the dollar appreciates (E ↑). Because goods prices adjust slowly, the real exchange rate e = E × P/Pw rises as well: U.S. goods become more expensive abroad and foreign goods cheaper at home, so exports fall and imports rise, and net exports fall, with a delay as buyers switch suppliers slowly (e.g., the 40% real dollar rise of 1980–85 was followed by net exports of −3.1% of GDP in 1987). Jones writes NX/Ȳ = ānx − b̄nx(R − R̄w). Adding this to the consumption and investment equations and subtracting 1 gives Ỹ = ā − b̄(R − r̄), with b̄ = b̄c + b̄i + b̄nx. Because b̄nx adds to the interest sensitivity, output responds more to a given change in the real rate: the IS curve is flatter, and a Fed hike lowers output by more than in a closed economy. The constant ā now includes b̄nx(R̄w − r̄): when foreign real rates rise above r̄, the dollar depreciates, net exports rise and the IS curve shifts out; when they fall, it shifts in. In the long run R̄w = r̄ and this term disappears.",
  "points": [
   "Chain: i ↑ ⇒ R ↑ ⇒ capital inflow, E ↑ ⇒ e ↑ (sticky prices) ⇒ EX ↓, IM ↑ ⇒ NX ↓ (with a lag)",
   "NX/Ȳ = ānx − b̄nx(R − R̄w)",
   "b̄ = b̄c + b̄i + b̄nx larger ⇒ flatter IS; bigger output response to rate changes",
   "ā includes b̄nx(R̄w − r̄): foreign rate changes shift IS (out when foreign rates rise)",
   "Long run: R̄w = r̄, term disappears"
  ]
 },
 {
  "id": "L20-es-05",
  "lec": 20,
  "type": "es",
  "topic": "foreign-shocks-asad",
  "q": "Suppose the European Central Bank raises its interest rate for several years and then returns it to normal. Explain, using the open-economy IS-MP/AS-AD model, what happens to U.S. output and inflation over time (A → B → C → D → A). Then explain Jones's caveat about why the net effect on the U.S. could be different.",
  "explain": "Higher R̄w depreciates the dollar, raises U.S. NX: AD shifts right (B), output and inflation rise. The Fed raises rates (along flatter AD); expected inflation rises, AS shifts up, output back at potential with higher inflation (C). When ECB rates normalize, ā falls: recession (D), inflation falls, return to A. Caveat: an ECB-induced European slowdown lowers demand for U.S. exports (ānx ↓).",
  "model": "Higher euro-area rates raise R̄w above r̄. Investors move toward euro assets; the euro appreciates and the dollar depreciates, and with sticky prices the dollar depreciates in real terms. U.S. goods become cheaper, net exports rise, and ā rises through b̄nx(R̄w − r̄): a positive aggregate demand shock, the international transmission of monetary policy. The AD curve shifts right; the economy moves from A to B with a positive output gap and higher inflation. As inflation rises, the Fed raises its real rate, moving along the new AD curve; the higher rate also appreciates the dollar, which is why the open-economy AD curve is flatter. With adaptive expectations, expected inflation rises over time and the AS curve shifts up until output is back at potential with higher inflation at C. When the ECB returns its rate to normal, the demand shock unwinds: AD shifts back left, the economy goes into a recession at D, which brings inflation down, and it gradually returns to A. Jones's caveat: if the ECB raises rates to fight a European boom and causes a slowdown, Europeans buy fewer U.S. goods, lowering ānx, which works the other way; the net effect depends on which force dominates.",
  "points": [
   "Higher R̄w ⇒ euro appreciates, dollar depreciates in real terms ⇒ U.S. NX ↑: positive demand shock (ā ↑)",
   "AD shifts right: output gap and inflation rise (A → B)",
   "Fed raises rates along flatter AD; expected inflation rises, AS shifts up; output back to potential with higher inflation (C)",
   "ECB normalizes: demand shock unwinds, recession lowers inflation (D), back to A",
   "Caveat: European slowdown lowers demand for U.S. exports (ānx ↓); net effect ambiguous"
  ]
 },
 {
  "id": "L20-es-06",
  "lec": 20,
  "type": "es",
  "topic": "shock-absorber",
  "q": "Exchange rates can be \"a source of shocks and a shock absorber.\" Explain both roles, and use them to summarize the pros and cons of floating versus fixed exchange rates discussed in class.",
  "explain": "Source of shocks: foreign interest-rate changes or booms move the exchange rate and NX, causing unwanted fluctuations. Shock absorber: if a competitor becomes more productive, home NX fall, the currency depreciates and restores competitiveness. Floating: stabilizer + autonomy, but external-shock fluctuations. Fixed: stability and imported credibility, but no autonomy, no stabilizer, larger crisis risk.",
  "model": "Exchange rates transmit shocks: through their effect on the real exchange rate and net exports, foreign developments, such as a change in foreign interest rates or a foreign boom, act as aggregate demand shocks at home and can cause unwanted business-cycle fluctuations; business cycles of large trading partners spill over and comove. But exchange rates also act as an automatic stabilizer: if a trading partner or export competitor becomes more productive, home goods lose competitiveness and net exports fall; demand for the home currency falls, it depreciates, and home goods become cheaper again, restoring part of the lost competitiveness. Both effects matter most for small open economies. Floating exchange rates therefore offer the automatic stabilizer and monetary policy autonomy, at the cost of unwanted fluctuations from external shocks. Fixed exchange rates offer stable exchange rates, which make it easier to trade and plan, and imported monetary credibility from the anchor (Argentina's currency board ended high inflation). But they cost independent monetary policy (unless capital controls), remove the automatic stabilizer (Greece could not let a drachma depreciate), and carry a larger crisis risk once fundamentals diverge, as in the UK in 1992 or Argentina in 2001.",
  "points": [
   "Source of shocks: foreign rates or demand move exchange rate and NX ⇒ unwanted domestic fluctuations",
   "Shock absorber: loss of competitiveness ⇒ depreciation restores it",
   "Most important for small open economies",
   "Floating pros: automatic stabilizer, monetary autonomy; con: external-shock fluctuations",
   "Fixed pros: stability, imported credibility; cons: no autonomy, no stabilizer, crisis risk"
  ]
 },
 {
  "id": "L20-es-07",
  "lec": 20,
  "type": "es",
  "topic": "trilemma",
  "q": "Explain the Mundell-Fleming policy trilemma. Why can't a country have all three goals at once? Give an example of each of the three possible choices and explain what factors determine which choice is best for a country.",
  "explain": "At most two of monetary autonomy, stable exchange rate and free capital flows. With a peg and free flows, UIP forces i = i_FC. Floating (U.S., Japan), monetary union/currency board (euro area, Hong Kong, Argentina 1991–2001), capital controls (China 1998–2005). Choice depends on own credibility, ties to anchor, financial sector efficiency, exposure to speculative attacks.",
  "model": "International macro policy has three desirable goals: monetary policy autonomy (to stabilize inflation and the business cycle), stable exchange rates (to promote trade and planning), and free capital flows (efficient allocation and consumption smoothing). The trilemma says a country can have at most two. The reason is UIP: with free capital flows and a credible peg, E^e_{t+1} = E_t, so i = i_FC; the central bank must follow the anchor's interest rate. Defending the peg means buying or selling home currency, which changes the money supply as an open market operation would. Choices: floating (monetary autonomy and free flows, giving up a stable exchange rate): the United States, Japan, the UK, Switzerland. Monetary union or currency board (stable rate and free flows, no independent monetary policy): euro-area members, Hong Kong, Argentina 1991–2001. Capital controls (stable rate and autonomy, restricting flows): China kept the yuan at about 8.3 per dollar while setting its own policy. Which is best depends on the credibility of the country's own monetary policy (a poor inflation record favors importing credibility), how closely its economy is tied to the anchor (the Netherlands vs. Spain or Greece in the euro), the efficiency of its financial sector, and its exposure to speculative attacks.",
  "points": [
   "Three goals: monetary autonomy, stable exchange rate, free capital flows; at most two",
   "Why: with free flows and a credible peg, UIP ⇒ i = i_FC",
   "Floating example (U.S., Japan, UK, Switzerland)",
   "Union/currency board example (euro area, Hong Kong, Argentina 1991–2001)",
   "Capital controls example (China 1998–2005)",
   "Choice depends on own credibility, ties to anchor, financial-sector efficiency, exposure to attacks"
  ]
 },
 {
  "id": "L20-es-08",
  "lec": 20,
  "type": "es",
  "topic": "black-wednesday",
  "q": "In 1992 the United Kingdom was in a recession and wanted lower interest rates, yet it was in the European Exchange Rate Mechanism with the pound pegged to the German mark. Explain why the UK could not have both, how George Soros's bet played out on Black Wednesday, and whether the outcome was ultimately bad for the UK.",
  "explain": "Free capital flows plus a peg require UK rates equal to German rates plus expected depreciation; Germany kept rates high after reunification. Cutting rates would trigger pound selling until reserves ran out. Soros shorted the pound in a one-sided bet; on Sept 16 the BoE raised rates to 12% (15% announced) and then left the ERM; pound fell ~15%. Devaluation allowed rate cuts and recovery.",
  "model": "With free capital flows and the pound fixed to the mark, UIP required UK interest rates to equal German rates plus the expected depreciation of the pound. After reunification Germany was booming and the Bundesbank kept rates high, while the UK slid into recession. The pound sat at the bottom of its band, and once markets expected a devaluation the UK had to pay a premium: its base rate was 10% in a recession. Had the Bank of England cut rates, investors would have sold pounds and it would have had to buy them with reserves until they ran out. Soros's Quantum Fund saw a one-sided bet (lose about 1% if the peg held, gain 18–20% if it broke) and borrowed pounds to sell for marks, up to $15 billion with leverage; others joined after Italy devalued. On Wednesday, September 16, 1992, the Bank of England bought pounds and raised rates from 10% to 12%, announcing 15%, but that evening the UK left the ERM and the pound fell about 15% against the mark. The government lost about £3.4 billion; Soros made more than $1 billion. Yet the devaluation freed the Bank of England to cut rates, made exports cheaper, and was followed by a recovery.",
  "points": [
   "Peg + free capital flows ⇒ UK rate = German rate + expected depreciation (UIP); trilemma",
   "Germany kept rates high post-reunification; UK in recession needed lower rates",
   "Cutting rates ⇒ pound selling, reserves drain",
   "Soros: one-sided bet shorting the pound; Sept 16: rates 10% → 12% (15% announced), exit ERM, pound −15%",
   "UK lost ~£3.4bn, but devaluation allowed rate cuts, cheaper exports, recovery"
  ]
 },
 {
  "id": "L20-es-09",
  "lec": 20,
  "type": "es",
  "topic": "sudden-stop",
  "q": "Explain how a fixed exchange rate can unravel into a currency crisis \"gradually and then suddenly,\" and why such crises often come with sudden stops and deep recessions. Use examples from Mexico (1994), Asia (1997) or Argentina (2001–02).",
  "explain": "Lower productivity growth/higher inflation under a peg ⇒ real appreciation ⇒ NX fall, demand for home currency falls ⇒ central bank sells reserves. Doubts about reserves ⇒ expected devaluation lowers value today (UIP) ⇒ faster drain. Sudden stop: CA deficit must close at once; spending and output collapse; depreciation inflates dollar debts; banking crises (Mexico −5.9%, Indonesia −13.1%, Argentina −10.9%).",
  "model": "Suppose a pegged country's productivity falls behind and its inflation stays above foreign inflation. With E fixed, Δe/e = π − πw > 0: a real appreciation that makes its goods less competitive, so imports rise and exports fall. Demand for foreign currency rises relative to home currency, and the central bank must sell foreign reserves to buy home currency. This can go on gradually while markets believe the reserves suffice. Once they doubt it, UIP implies that an expected devaluation lowers the currency's value today, demand for home currency falls further, reserves drain faster and doubts grow: the unraveling can be sudden and self-fulfilling. Such crises are often sudden stops: foreign lenders abruptly pull out. A current-account deficit must be financed by foreign lending, so when lending stops the deficit must close at once, and spending and output collapse. The depreciation inflates the value of dollar debts, so firms and banks fail, and banking crises deepen and lengthen the recession. After Mexico's 1994 devaluation, its current account went from −5.4% to −0.4% of GDP and GDP fell 5.9%. In Asia, weak banks and dollar loans turned depreciations into deep recessions (Indonesia: −13.1%). Argentina's peso appreciated against the real when Brazil devalued in 1999; it defaulted in 2001 and GDP fell 10.9%.",
  "points": [
   "Under a peg, higher inflation/lower productivity ⇒ real appreciation ⇒ NX fall",
   "Central bank sells reserves to defend; works while reserves are credible (\"gradually\")",
   "Doubts ⇒ expected devaluation lowers value today (UIP), self-fulfilling run (\"suddenly\")",
   "Sudden stop: CA deficit must close at once, spending and output collapse",
   "Depreciation inflates dollar debts; banking crises deepen the recession",
   "Example with numbers (Mexico, Asia/Indonesia, Argentina)"
  ]
 },
 {
  "id": "L20-es-10",
  "lec": 20,
  "type": "es",
  "topic": "swiss-franc-floor",
  "q": "In September 2011 the Swiss National Bank announced it would not allow the franc to appreciate beyond 1.20 francs per euro, and in January 2015 it abandoned this floor without warning. Explain why the SNB introduced the floor, why defending it was different from defending a weak currency, and why it was eventually abandoned.",
  "explain": "Safe-haven inflows in the euro crisis pushed the franc nearly to parity, hurting exporters. Defending a floor against appreciation means selling francs, which the SNB can print without limit (no reserve constraint). The constraint was a ballooning balance sheet and inflation risk; with ECB QE looming, demand for francs rose, credibility fell, and the SNB quit; the franc jumped ~16% in a day.",
  "model": "During the European debt crisis investors fled into the Swiss franc as a safe haven, and it appreciated sharply against the euro, nearly to parity in August 2011. To protect Swiss exporters, the SNB announced a floor of 1.20 francs per euro and promised to sell as many francs as needed. This is the opposite of a typical currency crisis. Defending a weak currency requires selling foreign reserves, which can run out. Defending against a strong currency requires selling home currency, which the central bank can create without limit, so there is no reserve constraint. As long as the commitment was credible, markets expected 1.20 and the threat alone did most of the work. The constraint lay elsewhere: when the ECB moved toward large-scale asset purchases in 2014, demand for francs rose again and the SNB had to buy ever more euros with newly created francs. A rapidly growing balance sheet, and the inflation risk that came with it, made the commitment less credible. On January 15, 2015 the SNB abandoned the floor; within minutes the euro fell from 1.20 to about 0.85 francs, and by FRED's noon rates from 1.201 to 1.036, an appreciation of the franc of about 16% in a day.",
  "points": [
   "Safe-haven inflows during euro crisis ⇒ franc near parity; floor to protect exporters",
   "Defending against appreciation = selling (printing) francs; no reserve constraint",
   "Credibility meant the threat did most of the work",
   "ECB move to QE ⇒ more franc demand ⇒ ballooning balance sheet, inflation risk ⇒ less credible",
   "Abandoned Jan 15, 2015: franc appreciated ~16% in a day"
  ]
 },
 {
  "id": "L20-es-11",
  "lec": 20,
  "type": "es",
  "topic": "euro-convergence-divergence",
  "q": "Ten-year government bond yields of euro countries converged in the 1990s (e.g., Italy 12.4% vs. Germany 7.6% in 1995; all about 4% by late 1998) and diverged sharply in the 2010s (Greece peaked at 29.2% in 2012). Using i = r + πe + risk premia, explain both developments, and explain why weak competitiveness is especially costly inside a currency union.",
  "explain": "Convergence: similar real rates, inflation expectations converged to Germany's, and exchange-rate and default risk premia fell toward zero. Divergence: inflation expectations stayed close; default (and euro-exit) risk premia soared, driven by borrowing booms, high debt and falling competitiveness (ULCs, low TFP). Inside the union E is fixed, so higher inflation means real appreciation with no devaluation option.",
  "model": "A 10-year yield equals the real long-term rate plus expected inflation plus risk premia. In the 1990s, the real rate depended on the return on capital, similar across integrated economies. As the euro approached, markets expected the ECB to deliver German-style inflation, so expected inflation converged to Germany's low level. Risk premia (term, exchange-rate and default) fell toward zero: a fixed exchange rate became likely and no one expected a euro country to default. So yields converged. In the 2010s inflation expectations stayed close together, so the divergence reflected risk premia: markets priced in default and the possibility of exit and devaluation. Behind this: after the euro, low rates fueled borrowing booms in the south and Ireland; national saving fell and current-account deficits widened, with lending going into housing and a larger public sector rather than productive investment. Government debt rose further in the crisis. TFP fell in Italy and Spain and unit labor costs rose much faster than Germany's. Inside a union E is fixed, so higher inflation than Germany's means e = E × P/PGermany rises: a real appreciation with no devaluation to restore competitiveness; only slow, painful wage and price restraint or faster productivity growth can, and high debt plus weak growth makes crises self-fulfilling.",
  "points": [
   "i = r + πe + risk premia framework",
   "1990s: real rates similar; expected inflation converged to Germany's; exchange-rate and default premia → 0",
   "2010s: inflation expectations stayed close; default/exit risk premia soared",
   "Causes: borrowing booms, CA deficits, high debt, falling TFP, rising unit labor costs",
   "In a union E fixed: higher inflation ⇒ real appreciation, no devaluation; only internal devaluation or productivity",
   "High debt + weak growth ⇒ self-fulfilling crises"
  ]
 },
 {
  "id": "L20-es-12",
  "lec": 20,
  "type": "es",
  "topic": "france-r-g",
  "q": "France's 10-year spread over Germany rose from about 55 basis points (2022–mid-2024) to 147 basis points in October 2026. Explain why French debt has become a concern now (rather than in the 2010s), and discuss the options available if French borrowing costs keep rising. What would you do as the next ECB president?",
  "explain": "Debt rose from ~58% to ~116% of GDP with primary deficits every year since 2002, mainly social protection/pensions. In the 2010s r − g < 0 made borrowing nearly free; now the ECB stopped buying and raised rates, r − g turned ~+2, and politics stopped delivering budgets. Stabilizing requires ~2.3% primary surplus (~5% adjustment). Options: exit (catastrophic), ECB buying (TPI conditions, moral hazard), default (European banking crisis), fiscal consolidation (best, politically hard). ECB: conditional backstop.",
  "model": "French debt rose from about 58% of GDP in 1995 to about 116% in 2025, mainly because of an increasingly generous social insurance system, especially pensions; France has run a primary deficit every year since 2002 (about 3% of GDP in 2026). In the 2010s this looked harmless because r − g < 0: the debt ratio shrinks on its own. Three things changed: the ECB stopped buying bonds and raised rates in 2022, so increasingly foreign, price-sensitive investors must absorb record issuance; Lustig's r − g rose from −3.9 points in 2020 to about +2 in 2026; and politics stopped delivering budgets (two governments fell, the pension reform was suspended). Stabilizing the ratio now needs a primary surplus of about 0.02 × 1.16 ≈ 2.3% of GDP, an adjustment of about 5% of GDP. Options: leaving the euro (bank runs, sudden stop, likely end of the euro); ECB purchases (cap yields fast, but the TPI requires sound finances and unconditional buying rewards bad policy and strains credibility); default (a European banking crisis, given the size of French debt); or a credible multiyear consolidation that lowers risk premia. As ECB president I would let France \"sweat\": offer a backstop attached to fiscal conditions, insisting that France move first, without waiting too long.",
  "points": [
   "Debt 58% → 116% of GDP; primary deficits since 2002, driven by social protection/pensions",
   "2010s: r − g < 0 made deficits look free",
   "Now: ECB stopped buying and raised rates; r − g ≈ +2; political paralysis (governments fell, pension reform suspended)",
   "Stabilization requires ~2.3% primary surplus, ~5% of GDP adjustment",
   "Options: exit, ECB purchases (TPI/OMT conditions), default, fiscal consolidation, with their costs",
   "ECB president: conditional backstop; insist France move first"
  ]
 }
]);

