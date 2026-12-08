window.FINAL = {
 "lectures": [
  {
   "id": "L11",
   "title": "Business Cycles and the Great Recession",
   "questions": [
    {
     "n": 1,
     "stem": "A news report says the U.S. economy is in a recession because real GDP has fallen for two quarters in a row.",
     "parts": [
      {
       "id": "a",
       "q": "Is this how the NBER dates recessions? How does it decide, and why does it announce its dates only months later?",
       "answer": "No. The NBER's dating committee defines a recession as a significant decline in economic activity that is spread across the economy and lasts more than a few months. It asks whether the decline is deep enough, widespread enough and long enough; an extreme reading on one can make up for a weaker one (the 2020 recession lasted only two months). It looks mainly at monthly indicators: payroll and household employment, real personal income less transfers, real consumer spending, real manufacturing and trade sales, industrial production. Most recessions include two quarters of falling GDP, but not all: the 2001 recession did not. It waits until there is no doubt. It announced the December 2007 peak on December 1, 2008, twelve months later.",
       "points": [
        "No: recession = significant decline, spread across economy, lasting more than a few months",
        "Depth, breadth and duration; an extreme reading on one can offset another (2020)",
        "Uses monthly indicators: employment, real income less transfers, spending, sales, industrial production",
        "Two falling GDP quarters is not required: 2001 recession did not have them",
        "Waits until no doubt: Dec 2007 peak announced Dec 1, 2008"
       ],
       "sheet": [
        "F01"
       ],
       "trap": "Equating recession with two consecutive quarters of falling GDP."
      },
      {
       "id": "b",
       "q": "Besides GDP, which series would you look at, and how do they move over a typical business cycle?",
       "answer": "Consumption, investment and employment slow down or fall together with GDP (comovement). Investment swings far more than GDP (it often falls 10 to 20% in a recession) while consumption barely falls. Unemployment jumps at the start of a recession and comes down only slowly in the recovery.",
       "points": [
        "Consumption, investment and employment move together with GDP (comovement)",
        "Investment swings far more than GDP, often falling 10 to 20%",
        "Consumption barely falls in a recession",
        "Unemployment jumps at the start and falls only slowly in the recovery"
       ],
       "sheet": [
        "F01"
       ]
      }
     ]
    },
    {
     "n": 2,
     "stem": "Potential output is $25,000 billion in year 0 and grows 2% a year. Actual output equals potential in year 0, falls 2% in year 1, and then grows 3% a year in years 2 and 3. The population is 340 million.",
     "parts": [
      {
       "id": "a",
       "q": "Compute the output gap Ỹ = (Y − Ȳ)/Ȳ in years 1, 2 and 3.",
       "answer": "Potential: $25,500, $26,010 and $26,530 billion. Actual: $24,500, $25,235 and $25,992 billion. Gaps: −1,000/25,500 ≈ −3.9%; −775/26,010 ≈ −3.0%; −538/26,530 ≈ −2.0%. Output grows 1 point a year faster than potential, so the gap closes by about 1 point a year.",
       "points": [
        "Potential: $25,500, $26,010, $26,530 billion",
        "Actual: $24,500, $25,235, $25,992 billion",
        "Gaps ≈ −3.9%, −3.0%, −2.0%, each using that year's potential",
        "Output grows 1 point faster than potential: gap closes about 1 point a year"
       ],
       "nums": [
        {
         "label": "Output gap, year 1 (%)",
         "value": -3.9,
         "tol": 0.15
        },
        {
         "label": "Output gap, year 2 (%)",
         "value": -3.0,
         "tol": 0.15
        },
        {
         "label": "Output gap, year 3 (%)",
         "value": -2.0,
         "tol": 0.15
        }
       ],
       "sheet": [
        "F01"
       ],
       "trap": "Dividing by year-0 potential instead of each year's potential output."
      },
      {
       "id": "b",
       "q": "What is the cost of the recession over years 1 to 3 (the shortfall of output below potential), in total and per person?",
       "answer": "$1,000 + $775 + $538 ≈ $2,313 billion; divided by 340 million people, about $6,800 per person.",
       "points": [
        "Cost = sum of yearly shortfalls of output below potential",
        "$1,000 + $775 + $538 ≈ $2,313 billion",
        "Divide by 340 million people: about $6,800 per person"
       ],
       "nums": [
        {
         "label": "Total cost, years 1–3 ($ billion)",
         "value": 2313,
         "tol": 35
        },
        {
         "label": "Cost per person ($)",
         "value": 6800,
         "tol": 100
        }
       ],
       "sheet": [
        "F01"
       ],
       "trap": "Unit slip: $ billion divided by million people must be multiplied by 1,000."
      },
      {
       "id": "c",
       "q": "Some years later, CBO revises potential output growth from year 1 on down to 1.5% a year. Recompute the output gaps and the cost. What does this tell you about measuring the cost of the Great Recession?",
       "answer": "Potential: $25,375, $25,756 and $26,142 billion; gaps −3.4%, −2.0% and −0.6%; cost $875 + $521 + $150 ≈ $1,546 billion, about $4,500 per person. Same actual output, a third less cost: the cost of a recession is only as reliable as the estimate of potential. With today's CBO estimate, output below potential from 2008 Q3 to 2017 Q4 adds up to about $3.8 trillion (2017 dollars), about $12,000 per person. Against the path CBO projected in January 2008 the cost is much larger: by 2017 real GDP was about 7.5% below that path. Whether the old path was too optimistic or the crisis itself lowered potential (less capital, eroded skills) is debated.",
       "points": [
        "New potential: $25,375, $25,756, $26,142 billion; gaps −3.4%, −2.0%, −0.6%",
        "Cost ≈ $1,546 billion, about $4,500 per person: a third less",
        "Cost of a recession is only as reliable as the potential estimate",
        "Today's CBO: about $3.8 trillion, $12,000 per person (2008 Q3–2017 Q4)",
        "Versus January 2008 CBO path: GDP about 7.5% below by 2017",
        "Debated: old path too optimistic, or crisis lowered potential"
       ],
       "nums": [
        {
         "label": "Revised output gap, year 1 (%)",
         "value": -3.4,
         "tol": 0.15
        },
        {
         "label": "Revised output gap, year 2 (%)",
         "value": -2.0,
         "tol": 0.15
        },
        {
         "label": "Revised output gap, year 3 (%)",
         "value": -0.6,
         "tol": 0.15
        },
        {
         "label": "Revised total cost ($ billion)",
         "value": 1546,
         "tol": 25
        },
        {
         "label": "Revised cost per person ($)",
         "value": 4500,
         "tol": 100
        }
       ],
       "sheet": [
        "F01"
       ]
      }
     ]
    },
    {
     "n": 3,
     "stem": "From 1998 to 2006 U.S. house prices doubled. In 2006 a pension fund is offered the AAA tranche of a CDO built from the BBB tranches of many subprime mortgage-backed securities. It pays more than other AAA-rated assets.",
     "parts": [
      {
       "id": "a",
       "q": "Why did house prices double?",
       "answer": "A global saving glut: China and oil exporters saved large amounts and wanted safe U.S. assets, which pushed down U.S. interest rates, including mortgage rates. The Fed kept its rate at 1% until mid-2004. Lenders loosened their standards (subprime loans with low credit scores, no income verification, adjustable rates that started low). And securitization created a huge demand for mortgages, because MBS and CDOs rated mostly AAA looked safe and paid a high return. While prices rose, a borrower who could not pay could refinance or sell at a gain.",
       "points": [
        "Global saving glut (China, oil exporters) pushed down U.S. and mortgage rates",
        "Fed kept its rate at 1% until mid-2004",
        "Looser lending standards: subprime, no income verification, low teaser adjustable rates",
        "Securitization: MBS/CDOs rated mostly AAA created huge demand for mortgages",
        "Rising prices let struggling borrowers refinance or sell at a gain"
       ],
       "sheet": [
        "F02"
       ]
      },
      {
       "id": "b",
       "q": "Why did the pension fund, and the rating agencies, consider the tranche safe? What was wrong with this reasoning?",
       "answer": "The AAA tranche is paid first and loses money only after every slice below it is wiped out, and the pool looked diversified: houses in many places would not all default at once. Insurance through credit default swaps was cheap. But a nationwide fall in house prices makes defaults correlated, so diversification fails, and BBB slices are wiped out once a few percent of a pool is lost, so a CDO built from them fails as a whole. The securities were opaque, and the rating agencies were paid by the issuers. Expected write-downs on subprime CDOs came to about two-thirds of their original value; even the AAA tranches lost 55% on average.",
       "points": [
        "AAA tranche paid first; loses only after all lower slices are wiped out",
        "Pool looked diversified; CDS insurance was cheap",
        "Nationwide price fall makes defaults correlated: diversification fails",
        "BBB slices wiped out after a few percent loss, so CDO of them fails whole",
        "Opaque securities; rating agencies paid by issuers",
        "Write-downs about two-thirds; even AAA tranches lost 55% on average"
       ],
       "sheet": [
        "F02"
       ],
       "trap": "Assuming defaults in different regions are independent; a national price fall correlates them."
      }
     ]
    },
    {
     "n": 4,
     "stem": "An investment bank holds $360 billion of assets, of which $50 billion are mortgage-backed securities and CDOs. It has $10 billion of equity and $350 billion of debt, of which $200 billion is short-term repo borrowing that it must roll over every day.",
     "parts": [
      {
       "id": "a",
       "q": "What is its leverage ratio?",
       "answer": "Liabilities/equity = 350/10 = 35, the leverage of Bear Stearns when it collapsed in 2008 (Jones's hypothetical bank: 9).",
       "points": [
        "Leverage = liabilities/equity",
        "350/10 = 35",
        "Same as Bear Stearns when it collapsed in 2008"
       ],
       "nums": [
        {
         "label": "Leverage ratio (liabilities/equity)",
         "value": 35,
         "tol": 0.5
        }
       ],
       "sheet": [
        "F03"
       ],
       "trap": "Using assets/equity (36) instead of the course definition liabilities/equity (35)."
      },
      {
       "id": "b",
       "q": "What return do its shareholders earn if the value of its assets rises by 1%? If it falls by 1%?",
       "answer": "A 1% rise is $3.6 billion: 3.6/10 = +36% for shareholders. A 1% fall: −36%. Leverage magnifies gains and losses alike.",
       "points": [
        "1% of assets = $3.6 billion",
        "Return on equity 3.6/10 = +36%; a 1% fall gives −36%",
        "Leverage magnifies gains and losses alike"
       ],
       "nums": [
        {
         "label": "Shareholder return if assets rise 1% (%)",
         "value": 36,
         "tol": 0.6
        },
        {
         "label": "Shareholder return if assets fall 1% (%)",
         "value": -36,
         "tol": 0.6
        }
       ],
       "sheet": [
        "F03"
       ]
      },
      {
       "id": "c",
       "q": "By how much, in percent, can its total assets fall before it is insolvent? What loss on its mortgage securities alone would make it insolvent?",
       "answer": "Equity is 10/360 ≈ 2.8% of assets, so any larger fall makes the bank insolvent. On the mortgage securities alone, a loss of 10/50 = 20% does it; subprime CDOs lost about two-thirds of their value on average.",
       "points": [
        "Equity/assets = 10/360 ≈ 2.8%: any larger fall means insolvency",
        "Mortgage securities alone: loss of 10/50 = 20% wipes out equity",
        "Subprime CDOs actually lost about two-thirds on average"
       ],
       "nums": [
        {
         "label": "Max fall in total assets before insolvency (%)",
         "value": 2.8,
         "tol": 0.1
        },
        {
         "label": "Loss on mortgage securities that causes insolvency (%)",
         "value": 20,
         "tol": 0.3
        }
       ],
       "sheet": [
        "F03"
       ]
      },
      {
       "id": "d",
       "q": "Lenders refuse to roll over the repo loans, and the bank must raise $200 billion in a hurry by selling assets at 5% below their value. What happens? Why can this bring down a bank that was solvent?",
       "answer": "To raise $200 billion it must sell 200/0.95 ≈ $210.5 billion of assets, a loss of about $10.5 billion, more than its $10 billion of equity: a liquidity crisis has made it insolvent. In 2008 no one knew how much the mortgage securities were worth or who held them, so lenders refused to roll over short-term funding (repo, commercial paper) to every institution that might hold them. This was a run on short-term funding, not on deposits.",
       "points": [
        "Must sell 200/0.95 ≈ $210.5 billion of assets",
        "Fire-sale loss ≈ $10.5 billion exceeds $10 billion equity",
        "A liquidity crisis turns a solvent bank insolvent",
        "2008: unknown values and holders, so lenders refused repo/commercial paper to all",
        "A run on short-term funding, not on deposits"
       ],
       "nums": [
        {
         "label": "Assets that must be sold ($ billion)",
         "value": 210.5,
         "tol": 1
        },
        {
         "label": "Fire-sale loss ($ billion)",
         "value": 10.5,
         "tol": 0.2
        }
       ],
       "sheet": [
        "F03"
       ],
       "trap": "Computing the loss as 5% of $200 billion ($10 billion) instead of 200/0.95 − 200."
      }
     ]
    },
    {
     "n": 5,
     "stem": "When the dot-com bubble burst, stock prices fell by almost half, yet the 2001 recession was mild and short. When house prices fell after 2006, the United States had its deepest recession since the Great Depression.",
     "parts": [
      {
       "id": "a",
       "q": "Why did the fall in house prices do so much more damage?",
       "answer": "A fall in asset prices does not by itself cause a deep recession; what mattered was where the losses sat. Losses on subprime CDOs (about $420 billion, less than 3% of GDP) fell on highly leveraged institutions funded with short-term debt. Small losses wiped out their equity, no one knew who held the bad assets, lenders ran, lending froze and the risk premium jumped (the spread of Baa corporate bonds over 10-year Treasuries went from about 1.7 points in 2006 to 6.0 in December 2008). Households cut spending and firms cut investment: investment fell 30%, payrolls by 8.7 million jobs, unemployment rose to 10.0% and the output gap reached −5.0%.",
       "points": [
        "What mattered was where the losses sat, not the asset price fall itself",
        "Subprime CDO losses (~$420 billion, <3% of GDP) hit leveraged, short-term-funded institutions",
        "Equity wiped out, unknown holders, runs, lending froze",
        "Risk premium jumped: Baa spread from ~1.7 points (2006) to 6.0 (Dec 2008)",
        "Investment −30%, payrolls −8.7 million, unemployment 10.0%, gap −5.0%"
       ],
       "sheet": [
        "F02",
        "F03",
        "F04"
       ]
      },
      {
       "id": "b",
       "q": "Why do recessions that come with a financial crisis tend to last longer than other recessions?",
       "answer": "Recoveries are slow because households and banks pay down debt instead of spending and lending, investment stays low for years (less capital, lower potential output), long spells of unemployment erode skills, and interest rates hit zero, which limits what monetary policy can do. Across countries, recessions that come with a financial crisis are deeper and last longer; in the United States, output never returned to its pre-crisis path.",
       "points": [
        "Households and banks pay down debt instead of spending and lending",
        "Investment stays low for years: less capital, lower potential output",
        "Long unemployment spells erode skills",
        "Interest rates hit zero, limiting monetary policy",
        "Across countries such recessions are deeper and longer; U.S. never regained pre-crisis path"
       ],
       "sheet": [
        "F02",
        "F08"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "L12",
   "title": "Analyzing Business Cycles",
   "questions": [
    {
     "n": 1,
     "stem": "Output fell below potential in the recessions of 1973–75, 1981–82 and 2007–09, but inflation did not move the same way in all three.",
     "parts": [
      {
       "id": "a",
       "q": "What caused each recession, and how does the AS–AD model explain the movement of inflation in each?",
       "answer": "1973–75: oil prices quadrupled, a cost-push shock ō that shifts AS up; inflation rose to about 12% while the gap fell to about −4.7%. 1981–82: the Fed under Volcker held the real rate near +7 to +8% to fight inflation, a demand shock through monetary policy; the gap fell to −7.3% and inflation from 13% to 2.5%. 2007–09: a housing bust and financial crisis, demand shocks through lower wealth (ā falls) and a higher risk premium (f̄ rises; the credit spread jumped from 1.6 to 5.6 points); inflation fell. Supply shocks move output and inflation in opposite directions, demand shocks in the same direction.",
       "points": [
        "1973–75: oil quadrupled, cost-push ō shifts AS up; inflation ~12%, gap ~−4.7%",
        "1981–82: Volcker real rate +7 to +8%, monetary demand shock; gap −7.3%, inflation 13%→2.5%",
        "2007–09: housing bust/crisis, ā falls and f̄ rises (spread 1.6→5.6); inflation fell",
        "Supply shocks: output and inflation move opposite; demand shocks: same direction"
       ],
       "sheet": [
        "F04",
        "F06"
       ]
      },
      {
       "id": "b",
       "q": "Why does the Fed face a trade-off between output and inflation after some shocks but not after others?",
       "answer": "After a demand shock, a lower real rate brings output and inflation back toward target together: no trade-off. After a cost-push shock, inflation is up and output down. Raising the rate brings inflation down faster but deepens the recession; a more aggressive Fed (higher m̄) means a deeper recession and a smaller rise in inflation. The Fed cannot stabilize both at once.",
       "points": [
        "Demand shock: lower real rate restores output and inflation together, no trade-off",
        "Cost-push shock: inflation up, output down",
        "Raising rates cuts inflation faster but deepens recession",
        "Higher m̄: deeper recession, smaller inflation rise; cannot stabilize both"
       ],
       "sheet": [
        "F06",
        "F05"
       ]
      }
     ]
    },
    {
     "n": 2,
     "stem": "The Fed sets a nominal interest rate, but in the model spending depends on a real interest rate.",
     "parts": [
      {
       "id": "a",
       "q": "Why does a change in the federal funds rate change the real rate at which households and firms borrow? When does this link break down?",
       "answer": "By the Fisher equation the real rate is the nominal rate minus inflation, R_ff = i_ff − π. Prices are sticky (not counting sales, the median consumer price stays unchanged for about 11 months), so inflation does not jump when the Fed moves its rate: for a given inflation rate, the nominal rate sets the real rate. Households and firms borrow at R = R_ff + f̄; in normal times the risk premium is small and stable, so the Fed controls R. The link breaks down when the premium jumps (in 2008 borrowing rates rose although the Fed cut) and when the Fed's rate is at zero.",
       "points": [
        "Fisher equation: R_ff = i_ff − π",
        "Sticky prices (median price unchanged ~11 months): nominal rate sets real rate",
        "Borrowers pay R = R_ff + f̄; premium normally small and stable",
        "Breaks down when premium jumps (2008) or Fed's rate is at zero"
       ],
       "sheet": [
        "F05",
        "F33"
       ]
      },
      {
       "id": "b",
       "q": "Why does the AD curve slope down? Why is the reason different from the reason the demand curve for a single good slopes down?",
       "answer": "When inflation rises above target, the Fed raises its nominal rate by more than one for one (θ > 1, the Taylor principle), so the real rate rises (m̄ = θ − 1 > 0) and spending falls. The slope depends on m̄ and b̄. The reasons from microeconomics do not apply: when all prices rise there are no cheaper goods to switch to, and a general rise in prices also raises the incomes of those who sell the goods.",
       "points": [
        "Higher inflation: Fed raises nominal rate more than one for one (θ > 1)",
        "Real rate rises (m̄ = θ − 1 > 0), spending falls",
        "Slope depends on m̄ and b̄",
        "Micro reasons fail: no cheaper goods to switch to; sellers' incomes rise too"
       ],
       "sheet": [
        "F05",
        "F33"
       ],
       "trap": "Explaining the AD slope with substitution to cheaper goods, as for a single good."
      }
     ]
    },
    {
     "n": 3,
     "stem": "The economy starts at potential, with inflation at the Fed's 2% target. The Fed follows its usual rule: it raises its real rate when inflation rises above the target and lowers it when inflation falls below. For each shock, say which curve shifts and in which direction, and what happens in the short run to the output gap, inflation, the Fed's real interest rate and the real rate at which households and firms borrow. Where the answer is ambiguous, say what it depends on.",
     "parts": [
      {
       "id": "a",
       "q": "Oil prices jump for one year. What happens in the years after the jump?",
       "answer": "A cost-push shock (ō > 0) shifts the AS curve up. Inflation rises, so the Fed raises its real rate; the borrowing rate rises with it, demand falls and the output gap turns negative (a move along the AD curve). After the jump, inflation stays above the target for some years because firms expect last year's inflation: the AS curve shifts back down only gradually, as the slump pulls inflation down. A more aggressive Fed means a smaller rise in inflation but a deeper recession: after a supply shock the Fed cannot stabilize both (the 1973–75 recession).",
       "points": [
        "Cost-push ō > 0 shifts AS up",
        "Inflation up; Fed real rate and borrowing rate up; gap negative (move along AD)",
        "Inflation stays above target for years: firms expect last year's inflation",
        "AS shifts back down only gradually as slump lowers inflation",
        "More aggressive Fed: smaller inflation rise, deeper recession (1973–75)"
       ],
       "sheet": [
        "F06",
        "F09"
       ],
       "trap": "Saying AD shifts after an oil shock; the economy moves along AD."
      },
      {
       "id": "b",
       "q": "A fall in house prices lowers household wealth.",
       "answer": "A negative demand shock (ā falls) shifts the IS curve, and so the AD curve, left. The output gap turns negative and inflation falls. The Fed lowers its real rate and the borrowing rate falls with it, which softens the fall in output; by cutting further, the Fed could offset the shock, unless its rate hits zero.",
       "points": [
        "ā falls: IS and AD shift left",
        "Output gap negative, inflation falls",
        "Fed lowers real rate; borrowing rate falls with it, softening the fall",
        "Fed could offset fully by cutting further, unless it hits zero"
       ],
       "sheet": [
        "F06"
       ]
      },
      {
       "id": "c",
       "q": "A financial panic raises the risk premium.",
       "answer": "The AD curve shifts left, as in (b): the output gap turns negative, inflation falls and the Fed lowers its real rate. But the borrowing rate, the Fed's rate plus the risk premium, rises: the two interest rates move in opposite directions, as in the financial crisis of 2008.",
       "points": [
        "AD shifts left: gap negative, inflation falls",
        "Fed lowers its real rate",
        "Borrowing rate (Fed rate + premium) rises: rates move in opposite directions, as in 2008"
       ],
       "sheet": [
        "F06",
        "F05"
       ],
       "trap": "Assuming the borrowing rate falls when the Fed cuts; the premium rise dominates."
      },
      {
       "id": "d",
       "q": "A pandemic raises production costs and, at the same time, households cut their spending.",
       "answer": "The AS curve shifts up and the AD curve shifts left. Both lower output, so the output gap falls for sure, by more than with either shock alone. Inflation is ambiguous: the cost shock raises it and the fall in demand lowers it, so it depends on which shock is larger. The Fed's real rate follows inflation, so it is ambiguous too, and so is the borrowing rate. In 2020 inflation stayed flat at first and rose two years later, once demand had recovered.",
       "points": [
        "AS shifts up and AD shifts left",
        "Output gap falls for sure, more than either shock alone",
        "Inflation ambiguous: depends on which shock is larger",
        "Fed real rate and borrowing rate ambiguous too",
        "2020: inflation flat at first, rose two years later as demand recovered"
       ],
       "sheet": [
        "F06",
        "F19"
       ]
      }
     ]
    },
    {
     "n": 4,
     "stem": "A financial crisis lowers household wealth (ā = −2) and raises the risk premium (f̄ = 3). Use the IS curve Ỹ = ā − b̄(R − r̄) and R = R_ff + f̄, with b̄ = 1 and r̄ = 2%. Inflation is 1.5% this year and, because prices are sticky, does not react within the year.",
     "parts": [
      {
       "id": "a",
       "q": "If the Fed kept its real rate at r̄, what would be the real borrowing rate and the output gap? What real fed funds rate would close the gap, and what nominal rate would that take?",
       "answer": "R = 2 + 3 = 5%, so Ỹ = −2 − 1 × (5 − 2) = −5%. Closing the gap takes R − r̄ = ā/b̄ = −2, so R = 0% and R_ff = 0 − 3 = −3%, which takes a nominal rate of −3 + 1.5 = −1.5%. The Fed cannot go there: this is the zero lower bound.",
       "points": [
        "R = 2 + 3 = 5%; Ỹ = −2 − (5 − 2) = −5%",
        "Closing gap needs R − r̄ = ā/b̄ = −2, so R = 0%",
        "R_ff = 0 − 3 = −3%; nominal rate −3 + 1.5 = −1.5%",
        "Impossible: zero lower bound"
       ],
       "nums": [
        {
         "label": "Real borrowing rate R (%)",
         "value": 5,
         "tol": 0.1
        },
        {
         "label": "Output gap (%)",
         "value": -5,
         "tol": 0.1
        },
        {
         "label": "Real fed funds rate that closes gap (%)",
         "value": -3,
         "tol": 0.1
        },
        {
         "label": "Nominal rate needed (%)",
         "value": -1.5,
         "tol": 0.1
        }
       ],
       "sheet": [
        "F08",
        "F05"
       ]
      },
      {
       "id": "b",
       "q": "The Fed cuts its nominal rate to zero. What are the real fed funds rate, the real borrowing rate and the output gap?",
       "answer": "R_ff = 0 − 1.5 = −1.5%; R = −π + f̄ = −1.5 + 3 = 1.5%; Ỹ = −2 − 1 × (1.5 − 2) = −1.5%.",
       "points": [
        "R_ff = 0 − 1.5 = −1.5%",
        "R = −π + f̄ = −1.5 + 3 = 1.5%",
        "Ỹ = −2 − 1 × (1.5 − 2) = −1.5%"
       ],
       "nums": [
        {
         "label": "Real fed funds rate (%)",
         "value": -1.5,
         "tol": 0.1
        },
        {
         "label": "Real borrowing rate (%)",
         "value": 1.5,
         "tol": 0.1
        },
        {
         "label": "Output gap (%)",
         "value": -1.5,
         "tol": 0.1
        }
       ],
       "sheet": [
        "F08"
       ]
      },
      {
       "id": "c",
       "q": "Next year the shocks are the same, but inflation has fallen to 0.5% and the Fed is still at zero. What happens to the borrowing rate and the output gap? Why is this dangerous?",
       "answer": "R = −0.5 + 3 = 2.5% and Ỹ = −2 − 1 × (2.5 − 2) = −2.5%. At the zero lower bound each point less inflation raises the real borrowing rate by a point and lowers the gap by b̄ = 1 point (here the AD curve is Ỹ = −3 + π, which slopes up). The deeper slump lowers inflation further: the risk of a deflationary spiral.",
       "points": [
        "R = −0.5 + 3 = 2.5%; Ỹ = −2.5%",
        "At ZLB each point less inflation raises R one point, lowers gap b̄ points",
        "AD becomes Ỹ = −3 + π, sloping up",
        "Deeper slump lowers inflation further: deflationary spiral"
       ],
       "nums": [
        {
         "label": "Real borrowing rate (%)",
         "value": 2.5,
         "tol": 0.1
        },
        {
         "label": "Output gap (%)",
         "value": -2.5,
         "tol": 0.1
        }
       ],
       "sheet": [
        "F08",
        "F09"
       ]
      },
      {
       "id": "d",
       "q": "With inflation at 1.5% and the Fed's rate still at zero, by how much would credit easing have to lower the risk premium to close the gap? Alternatively, by how much would fiscal stimulus have to raise ā?",
       "answer": "The gap closes when R = 0, so f̄ must fall from 3 to 1.5, by 1.5 points (credit easing, TARP). Or ā must rise by 1.5 points, from −2 to −0.5 (fiscal stimulus such as ARRA). Both work with the Fed's rate at zero.",
       "points": [
        "Gap closes when R = 0",
        "f̄ must fall from 3 to 1.5: by 1.5 points (credit easing, TARP)",
        "Or ā must rise 1.5 points, from −2 to −0.5 (ARRA)",
        "Both work with the Fed at zero"
       ],
       "nums": [
        {
         "label": "Required fall in risk premium (points)",
         "value": 1.5,
         "tol": 0.1
        },
        {
         "label": "Required rise in ā (points)",
         "value": 1.5,
         "tol": 0.1
        }
       ],
       "sheet": [
        "F08"
       ]
      }
     ]
    },
    {
     "n": 5,
     "stem": "In 2009 the output gap was about −5% and the Fed's rate was at zero.",
     "parts": [
      {
       "id": "a",
       "q": "Suppose inflation starts at 2%, firms expect last year's inflation, and the gap stays at −5% for three years. Using the Phillips curve π_t = π_{t−1} + v̄·Ỹ_t with v̄ = 0.4, what is inflation in each year? With the Fed at zero and a constant risk premium, what happens to the real borrowing rate?",
       "answer": "Inflation falls by 0.4 × 5 = 2 points a year: 0%, −2% and −4%. At the zero lower bound R = −π + f̄, so the borrowing rate rises 2 points a year, 6 points in all. Demand falls further and the gap widens: a deflationary spiral.",
       "points": [
        "Inflation falls 0.4 × 5 = 2 points a year: 0%, −2%, −4%",
        "At ZLB R = −π + f̄: R rises 2 points a year, 6 total",
        "Demand falls further, gap widens: deflationary spiral"
       ],
       "nums": [
        {
         "label": "Inflation, year 1 (%)",
         "value": 0,
         "tol": 0.1
        },
        {
         "label": "Inflation, year 2 (%)",
         "value": -2,
         "tol": 0.1
        },
        {
         "label": "Inflation, year 3 (%)",
         "value": -4,
         "tol": 0.1
        },
        {
         "label": "Total rise in real borrowing rate (points)",
         "value": 6,
         "tol": 0.1
        }
       ],
       "sheet": [
        "F09",
        "F08"
       ]
      },
      {
       "id": "b",
       "q": "In fact headline CPI inflation fell to −2.0% in July 2009, but core inflation never turned negative. Use the forward-looking Phillips curve to explain why, and say which policies helped.",
       "answer": "Headline inflation fell because energy and food prices fell (oil prices collapsed); core inflation's low was 0.6%, in October 2010. With forward-looking firms, π_t = π̄ + v̄·Ỹ_t + v̄·Σ_{k=1}^{∞} E_t Ỹ_{t+k} + ō_t: inflation today depends on all the future gaps firms expect, and on their trust that the Fed will bring inflation back to its target. If firms expect the slump to end, inflation today falls much less than the backward-looking curve predicts. Forward guidance (a promise to keep the rate low for a long time) and asset purchases lowered longer-term rates and kept expected inflation up; fiscal stimulus (ARRA) and credit easing supported demand. AD shifted right and AS shifted down less.",
       "points": [
        "Headline fell with energy and food prices; core low was 0.6% (Oct 2010)",
        "Forward-looking curve: inflation depends on all expected future gaps and trust in the Fed",
        "Expected end of slump means inflation falls much less than backward-looking curve",
        "Forward guidance and asset purchases lowered long rates, kept expected inflation up",
        "ARRA and credit easing supported demand: AD right, AS shifted down less"
       ],
       "sheet": [
        "F09",
        "F08"
       ]
      }
     ]
    },
    {
     "n": 6,
     "stem": "With the federal funds rate at zero, the Fed and Congress used other tools.",
     "parts": [
      {
       "id": "a",
       "q": "Explain how each of the following worked in the model: credit easing, large-scale asset purchases and forward guidance, TARP, and ARRA.",
       "answer": "Credit easing (the Fed as lender of last resort: loans to financial institutions, purchases of commercial paper) raised the prices of risky assets and lowered their yields, so it lowered f̄ and shifted AD right; the Fed's balance sheet grew from about $0.87 trillion in mid-2007 to about $2.2 trillion in December 2008. Purchases of long-term Treasuries and MBS (the balance sheet reached about $4.5 trillion by the end of 2014) and forward guidance lowered longer-term rates, which were still above zero, and raised expected inflation, which kept AS from shifting down. TARP put capital into banks and bought troubled assets, lowering f̄. ARRA (tax cuts, transfers, government purchases) raised ā and shifted AD right even at the zero lower bound.",
       "points": [
        "Credit easing (lender of last resort) lowered f̄, shifted AD right; balance sheet $0.87→$2.2 trillion",
        "Asset purchases (to ~$4.5 trillion by 2014) and guidance lowered longer-term rates",
        "They also raised expected inflation, keeping AS from shifting down",
        "TARP: capital into banks, bought troubled assets, lowered f̄",
        "ARRA: tax cuts, transfers, purchases raised ā, AD right even at ZLB"
       ],
       "sheet": [
        "F08"
       ]
      },
      {
       "id": "b",
       "q": "A critic calls TARP a \"$700 billion bailout.\" What did it cost taxpayers in the end, and what is the main concern about rescues of this kind?",
       "answer": "TARP authorized $700 billion (later cut to $475 billion), and the Treasury disbursed $443.5 billion. The investments in banks, AIG and the automakers were largely repaid with interest and dividends; the housing programs were not, so the lifetime cost was about $31 billion (GAO). The concern is moral hazard: lenders that expect to be rescued take more risk. The Dodd-Frank Act of 2010 responded with higher capital requirements for banks, stress tests, the Volcker rule and the Consumer Financial Protection Bureau.",
       "points": [
        "Authorized $700 billion (cut to $475 billion); $443.5 billion disbursed",
        "Banks, AIG, automakers largely repaid; housing programs not",
        "Lifetime cost about $31 billion (GAO)",
        "Main concern: moral hazard, rescued lenders take more risk",
        "Dodd-Frank 2010: capital requirements, stress tests, Volcker rule, CFPB"
       ],
       "sheet": [
        "F08",
        "F03"
       ],
       "trap": "Treating the $700 billion authorization as the cost to taxpayers."
      }
     ]
    }
   ]
  },
  {
   "id": "L13",
   "title": "That 70s Show – The Great Inflation and the Birth of Modern Monetary Policy",
   "questions": [
    {
     "n": 1,
     "stem": "U.S. consumer price inflation rose from less than 2% a year in the early 1960s to 13.5% in 1980. What caused the Great Inflation? Why did unanchored inflation expectations make it so persistent?",
     "parts": [
      {
       "id": "",
       "q": "",
       "answer": "Supply shocks: OPEC raised oil prices sharply in 1973–74 and again in 1979. In the model this is a cost-push shock ō > 0 that shifts the AS curve up: inflation rises and output falls (stagflation in 1973–74 and 1979–80). Policy mistakes: productivity growth slowed in the early 1970s, but the Fed assumed that potential output was still growing at the old pace. It read the slower growth as a recession and cut rates, which pushed output above its true potential, like a positive demand shock. It also believed it could buy lower unemployment with a little more inflation (the original Phillips curve), and before the 1972 election Nixon pressed Fed chair Burns to keep rates low. Nominal rates rose by less than inflation, so real rates were negative for much of 1974–80. Expectations: as inflation rose, expected inflation followed. Higher expected inflation shifts the AS curve up, so inflation is higher at any output gap and does not come down when the original shock fades. Each round of stimulus built more inflation into wages and prices.",
       "points": [
        "Supply shocks: OPEC oil 1973–74 and 1979, ō > 0 shifts AS up (stagflation)",
        "Fed misread slower productivity growth as recession, cut rates: output above true potential",
        "Belief in exploitable original Phillips curve; Nixon pressed Burns before 1972",
        "Nominal rates rose less than inflation: negative real rates much of 1974–80",
        "Rising expected inflation shifts AS up; inflation persists after shock fades",
        "Each stimulus round built more inflation into wages and prices"
       ],
       "sheet": [
        "F12",
        "F09",
        "F11"
       ]
      }
     ]
    },
    {
     "n": 2,
     "stem": "A presidential candidate argues that the Fed should accept 4% inflation permanently, because lower unemployment is worth a little more inflation.",
     "parts": [
      {
       "id": "a",
       "q": "What did the U.S. data of the 1960s seem to show? What does this original Phillips curve leave out?",
       "answer": "In 1961–68 inflation and unemployment moved along a stable downward-sloping line, π_t = μ − φ·u_t, which economists presented to policymakers as a menu of choices. It is our Phillips curve with expected inflation held constant at μ: it leaves out expectations and holds only as long as they do not change.",
       "points": [
        "1961–68: stable downward-sloping line π_t = μ − φ·u_t",
        "Presented to policymakers as a menu of choices",
        "It is our Phillips curve with expected inflation fixed at μ",
        "Leaves out expectations; holds only while they do not change"
       ],
       "sheet": [
        "F09",
        "F12"
       ]
      },
      {
       "id": "b",
       "q": "Why would the policy not keep unemployment low for long? What happened when the Fed tried something like it in the 1970s?",
       "answer": "Once firms and workers come to expect 4%, expected inflation rises and the curve shifts up, so the same low unemployment now comes with higher inflation. Keeping unemployment low would take ever-rising inflation: with π_t = π_{t−1} + v̄·Ỹ_t, every year with a positive output gap adds v̄·Ỹ_t to inflation. In the 1970s the Fed tried to trade a little more inflation for lower unemployment and did not respond enough to rising inflation; expectations rose, the curve shifted up, and inflation and unemployment rose together.",
       "points": [
        "Once 4% is expected, the curve shifts up: same unemployment, higher inflation",
        "Low unemployment needs ever-rising inflation: each positive-gap year adds v̄·Ỹ_t",
        "1970s Fed traded inflation for unemployment, responded too little",
        "Expectations rose, curve shifted up; inflation and unemployment rose together"
       ],
       "sheet": [
        "F09",
        "F12"
       ],
       "trap": "Treating the 1960s Phillips curve as a permanent menu."
      }
     ]
    },
    {
     "n": 3,
     "stem": "Inflation has been high for years, and firms expect last year's inflation. To bring it down, the Fed lowers its inflation target to 2%.",
     "parts": [
      {
       "id": "a",
       "q": "Which curves shift, and in which direction? What happens to the output gap, inflation and the Fed's real interest rate in the first year, and over the following years?",
       "answer": "A lower target shifts the MP curve up: at today's inflation the Fed sets a much higher real rate, so the AD curve shifts left. Firms still expect high inflation, so at first the AS curve does not move and the economy moves along it: output falls below potential (a recession) and inflation falls, but stays well above 2%. Over the following years, as inflation falls, firms lower their expectations and the AS curve shifts down; the Fed lowers its real rate step by step, and the economy returns to potential with inflation at 2%. The cost of the disinflation is the output lost over those years.",
       "points": [
        "Lower target shifts MP up: higher real rate, AD shifts left",
        "AS unchanged at first: move along it, recession, inflation falls but stays above 2%",
        "Later expectations fall, AS shifts down; Fed lowers real rate step by step",
        "Economy returns to potential at 2%; cost = output lost meanwhile"
       ],
       "sheet": [
        "F07",
        "F09"
       ]
      },
      {
       "id": "b",
       "q": "How would the outcome change if firms partly believed the new target, and if they fully believed it?",
       "answer": "The more firms trust the new target, the further the AS curve shifts down at once: inflation falls faster and the recession is milder and shorter. If they fully believe it, expected inflation drops to 2% right away, the AS curve shifts down immediately, and inflation falls to 2% with no recession at all.",
       "points": [
        "More trust: AS shifts down further at once",
        "Partial belief: faster disinflation, milder and shorter recession",
        "Full belief: expectations drop to 2%, AS shifts down immediately, no recession"
       ],
       "sheet": [
        "F07",
        "F10"
       ]
      },
      {
       "id": "c",
       "q": "Why was the actual Volcker disinflation so costly, and how did the Fed rebuild its credibility?",
       "answer": "After the 1970s the Fed had lost its credibility, so expected inflation fell only slowly (Volcker recalled a businessman who had just agreed to 13% raises in each of the next three years). The AS curve shifted down only gradually: the fed funds rate reached 19.1% in June 1981 and unemployment 10.8% in late 1982. The Fed kept policy tight until expected inflation came down; since then it has responded aggressively to inflation, and since 2012 an explicit 2% target helps anchor expectations.",
       "points": [
        "Fed had lost credibility: expectations fell slowly (13% raises anecdote)",
        "AS shifted down gradually: fed funds 19.1% (June 1981), unemployment 10.8% (late 1982)",
        "Kept policy tight until expected inflation came down",
        "Since then aggressive responses to inflation; explicit 2% target since 2012"
       ],
       "sheet": [
        "F12",
        "F10"
       ]
      }
     ]
    },
    {
     "n": 4,
     "stem": "A central bank minimizes the loss L = (π_t − π̄)² + λ(Ỹ_t − Ỹ*_t)² with a 2% inflation target, and would like output 1% above potential, Ỹ*_t = 1. The Phillips curve is π_t = π^e_t + v̄·Ỹ_t, with v̄ = 0.4.",
     "parts": [
      {
       "id": "a",
       "q": "Why is the central bank tempted to create surprise inflation once firms have set their expectations? Why does it end up with no extra output?",
       "answer": "Once expectations are set, each point of surprise inflation raises the output gap by 1/v̄ = 2.5 points, which the central bank values because it wants output above potential. Firms understand this and build the expected stimulus into their prices, so in equilibrium π^e_t = π_t: output stays at potential and inflation is above target, the inflation bias of discretion.",
       "points": [
        "With expectations set, each surprise point raises gap by 1/v̄ = 2.5 points",
        "Bank values this because it wants output above potential",
        "Firms anticipate it and build it into prices: π^e = π",
        "Output stays at potential, inflation above target: inflation bias of discretion"
       ],
       "nums": [
        {
         "label": "Output gain per point of surprise inflation (points)",
         "value": 2.5,
         "tol": 0.05
        }
       ],
       "sheet": [
        "F10"
       ]
      },
      {
       "id": "b",
       "q": "Under discretion, inflation is π_t = π̄ + (λ/v̄)·Ỹ*_t. Compute it for λ = 0.8, and for a new chair who puts less weight on output, λ = 0.2.",
       "answer": "λ = 0.8: 2 + (0.8/0.4) × 1 = 4%. λ = 0.2: 2 + (0.2/0.4) × 1 = 2.5%. In both cases the output gap is zero: less weight on output means lower inflation at no cost in output.",
       "points": [
        "λ = 0.8: 2 + (0.8/0.4) × 1 = 4%",
        "λ = 0.2: 2 + (0.2/0.4) × 1 = 2.5%",
        "Output gap zero in both cases",
        "Less weight on output: lower inflation at no output cost"
       ],
       "nums": [
        {
         "label": "Inflation with λ = 0.8 (%)",
         "value": 4,
         "tol": 0.06
        },
        {
         "label": "Inflation with λ = 0.2 (%)",
         "value": 2.5,
         "tol": 0.05
        }
       ],
       "sheet": [
        "F10"
       ],
       "trap": "Thinking the desired gap Ỹ* = 1 is achieved; the equilibrium gap is zero."
      },
      {
       "id": "c",
       "q": "How can a central bank make a promise of low inflation credible?",
       "answer": "Make the public case for low and stable inflation; announce an explicit target, with consequences if it is missed repeatedly; appoint central bankers who will not deviate systematically; make the central bank independent of political pressure by law; keep fiscal policy responsible.",
       "points": [
        "Make the public case for low, stable inflation",
        "Explicit target with consequences for repeated misses",
        "Appoint central bankers who will not deviate systematically",
        "Legal independence from political pressure",
        "Responsible fiscal policy"
       ],
       "sheet": [
        "F10"
       ]
      }
     ]
    },
    {
     "n": 5,
     "stem": "Taylor's 1993 rule for the federal funds rate is i_t = 2 + π_t + 0.5(π_t − 2) + 0.5(y_t − y*_t), where y_t − y*_t is the output gap in percent. Inflation is 6%. The Fed believes that potential output is still growing at its old pace and estimates the output gap at −4%. In fact potential growth has slowed, and the true output gap is +1%.",
     "parts": [
      {
       "id": "a",
       "q": "What fed funds rate does the rule give with the Fed's estimate of the gap, and with the true gap?",
       "answer": "With the estimate: 2 + 6 + 0.5 × 4 + 0.5 × (−4) = 8%. With the true gap: 2 + 6 + 2 + 0.5 = 10.5%.",
       "points": [
        "Inflation term: 0.5 × (6 − 2) = 2 in both cases",
        "Estimated gap: 2 + 6 + 2 + 0.5 × (−4) = 8%",
        "True gap: 2 + 6 + 2 + 0.5 = 10.5%"
       ],
       "nums": [
        {
         "label": "Fed funds rate with Fed's gap estimate (%)",
         "value": 8,
         "tol": 0.12
        },
        {
         "label": "Fed funds rate with true gap (%)",
         "value": 10.5,
         "tol": 0.15
        }
       ],
       "sheet": [
        "F11"
       ]
      },
      {
       "id": "b",
       "q": "What real rate (the nominal rate minus inflation) does each imply? Compare it with the natural real rate of 2% built into the rule.",
       "answer": "8 − 6 = 2% and 10.5 − 6 = 4.5%. With its estimate, the Fed keeps the real rate at its natural level, a neutral stance, although inflation is 4 points above target and output is above potential. The true gap calls for a real rate 2.5 points higher.",
       "points": [
        "Real rates: 8 − 6 = 2% and 10.5 − 6 = 4.5%",
        "With the estimate, real rate equals natural 2%: neutral stance",
        "Neutral despite inflation 4 points above target and output above potential",
        "True gap calls for real rate 2.5 points higher"
       ],
       "nums": [
        {
         "label": "Real rate with Fed's estimate (%)",
         "value": 2,
         "tol": 0.05
        },
        {
         "label": "Real rate with true gap (%)",
         "value": 4.5,
         "tol": 0.07
        }
       ],
       "sheet": [
        "F11"
       ]
      },
      {
       "id": "c",
       "q": "If the Fed follows the rule with its estimate, what happens to output and inflation? What does this say about the 1970s?",
       "answer": "Policy is too loose: output stays above its true potential, inflation keeps rising and expected inflation follows, until the Fed recognizes its mistake. Measured with the data available at the time, the fed funds rate was close to Taylor's rule through the 1970s: what went wrong were the inputs, above all estimates of potential output that were far too optimistic. This is one reason the Fed today puts more weight on inflation than on estimates of the output gap.",
       "points": [
        "Policy too loose: output above true potential",
        "Inflation keeps rising and expectations follow until mistake is recognized",
        "With real-time data, 1970s fed funds rate was close to Taylor rule",
        "Problem was inputs: far too optimistic potential output estimates",
        "Why the Fed now weights inflation more than gap estimates"
       ],
       "sheet": [
        "F11",
        "F12"
       ],
       "trap": "Blaming the 1970s on ignoring the rule; real-time inputs were the problem."
      },
      {
       "id": "d",
       "q": "Inflation then rises to 7%, with the same estimate of the gap. By how much does the rule raise the fed funds rate, and the real rate? Why does it matter that the nominal rate rises by more than inflation?",
       "answer": "To 2 + 7 + 2.5 − 2 = 9.5%: up 1.5 points, so the real rate rises by 0.5 point, to 2.5%. A real rate that rises with inflation holds demand back (the Taylor principle of Lecture 12). If the nominal rate rises by less than inflation, the real rate falls and the Fed stimulates demand when it should hold it back.",
       "points": [
        "New rate 2 + 7 + 2.5 − 2 = 9.5%: up 1.5 points",
        "Real rate up 0.5 point, to 2.5%",
        "Real rate rising with inflation holds demand back (Taylor principle)",
        "If nominal rises less than inflation, real rate falls and stimulates demand"
       ],
       "nums": [
        {
         "label": "New fed funds rate (%)",
         "value": 9.5,
         "tol": 0.14
        },
        {
         "label": "Rise in fed funds rate (points)",
         "value": 1.5,
         "tol": 0.05
        },
        {
         "label": "New real rate (%)",
         "value": 2.5,
         "tol": 0.05
        }
       ],
       "sheet": [
        "F11",
        "F05"
       ]
      }
     ]
    },
    {
     "n": 6,
     "stem": "Taylor's 1993 rule sets the federal funds rate at i_t = 2 + π_t + 0.5(π_t − 2) + 0.5(y_t − y*_t), where y_t − y*_t is the output gap in percent: the real rate is 2%, plus half the gap between inflation and the 2% target, plus half the output gap. The rule describes the fed funds rate well over 1987–92, but the Fed has often departed from it before and since.",
     "parts": [
      {
       "id": "a",
       "q": "What are the arguments for committing to a rule, and for keeping discretion?",
       "answer": "For a rule: it builds credibility, which matters most when credibility is low; it ties the central bank's hands against the inflation bias of discretion; and as Taylor argued, it is a guide that helps avoid the pitfalls of discretion. For discretion: no central bank follows a simple rule mechanically; it uses many pieces of information and must react to extraordinary events such as a pandemic or a financial panic. The Fed's rate was far above the rule in 1982–87, while it brought inflation down, below it in the 2010s, and far below it in 2021–22.",
       "points": [
        "Rule builds credibility, most valuable when credibility is low",
        "Rule ties hands against inflation bias of discretion; a guide (Taylor)",
        "Discretion: uses many pieces of information, reacts to pandemics, panics",
        "Fed far above rule 1982–87, below in 2010s, far below 2021–22"
       ],
       "sheet": [
        "F11"
       ]
      },
      {
       "id": "b",
       "q": "Suppose a jump in oil prices raises inflation for a year. When can the Fed \"look through\" the jump rather than raise rates, and what is the risk?",
       "answer": "An oil price jump is a cost-push shock: inflation rises and output falls, and raising rates would deepen the fall in output. A Fed with strong credibility can look through it, especially during a recovery, because anchored expectations let inflation return to target once the shock passes. The risk is that departures become systematic: then expectations come unanchored, as in the 1970s, and the AS curve shifts up.",
       "points": [
        "Oil jump is cost-push: inflation up, output down; hiking deepens fall",
        "Credible Fed can look through, especially in a recovery",
        "Anchored expectations let inflation return once shock passes",
        "Risk: systematic departures unanchor expectations, AS shifts up (1970s)"
       ],
       "sheet": [
        "F12",
        "F11"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "L14",
   "title": "Inside the Fed – Monetary Policy in Practice, News, and Bond Markets",
   "questions": [
    {
     "n": 1,
     "stem": "A newly elected U.S. president wants the Fed to cut interest rates before the next election.",
     "parts": [
      {
       "id": "a",
       "q": "How does the way the members of the FOMC are chosen limit the president's influence over interest rates?",
       "answer": "Governors serve long, staggered terms (fourteen years), so in one term a president can normally appoint only a few of them, each confirmed by the Senate. The president names the chair, but the chair has one vote on a committee. The other voting members are Reserve Bank presidents, chosen by their banks' boards with the approval of the Board of Governors, without the president or the Senate. So a president cannot quickly take control of the FOMC: the governors and presidents already in place outvote any new appointees.",
       "points": [
        "Governors: 14-year staggered terms; few appointments per presidential term, Senate-confirmed",
        "President names the chair, but the chair has one vote",
        "Reserve Bank presidents chosen by their boards with Board approval, not president/Senate",
        "Incumbents outvote new appointees: no quick control of FOMC"
       ],
       "sheet": [
        "F13"
       ]
      },
      {
       "id": "b",
       "q": "Why was the Fed designed this way? Use an episode from Lecture 13.",
       "answer": "To protect monetary policy from political pressure. Before the 1972 election Nixon pressed Fed chair Burns to keep rates low, and Burns went along; loose policy helped cause the Great Inflation. A central bank exposed to such pressure has an inflation bias: firms expect the stimulus, so inflation rises without more output. Independence is one way to make a promise of low inflation credible.",
       "points": [
        "To protect monetary policy from political pressure",
        "Nixon pressed Burns before 1972; loose policy helped cause Great Inflation",
        "Political pressure creates inflation bias: inflation without more output",
        "Independence makes low-inflation promises credible"
       ],
       "sheet": [
        "F13",
        "F10",
        "F12"
       ]
      }
     ]
    },
    {
     "n": 2,
     "stem": "Before 2008 the Fed hit its target for the federal funds rate by changing the quantity of reserves. From December 2015 to December 2018 it raised its target from near zero to 2¼–2½% without making reserves scarce.",
     "parts": [
      {
       "id": "a",
       "q": "How did open market operations move the fed funds rate before 2008, and why were small operations enough?",
       "answer": "The fed funds rate is the rate at which banks lend reserves to each other overnight. Reserves were scarce (in 2007, about $41 billion of required and $1.9 billion of excess reserves), so demand crossed supply on its downward-sloping part. A purchase of Treasuries added reserves, shifted supply to the right and lowered the rate; a sale did the opposite. The New York Fed's trading desk adjusted reserves every day.",
       "points": [
        "Fed funds rate: overnight interbank rate on reserves",
        "Reserves scarce (2007: ~$41 billion required, $1.9 billion excess)",
        "Supply crossed demand on its downward-sloping part",
        "Buying Treasuries adds reserves, lowers rate; selling does the opposite",
        "New York Fed desk adjusted reserves daily"
       ],
       "sheet": [
        "F13"
       ]
      },
      {
       "id": "b",
       "q": "Why could the Fed not raise rates the old way in 2015, and what did it do instead?",
       "answer": "After the asset purchases that followed 2008, banks held about $2.3 trillion of excess reserves (2015), so demand crossed supply on its flat part, at the interest rate on reserves. Making reserves scarce again would have meant selling trillions of dollars of long-term assets, which could have destabilized markets. Instead the Fed raised the interest it pays on reserves: no bank lends reserves for less than it earns at the Fed, so the fed funds rate rose one for one (in practice a little below the interest on reserves, because some lenders, such as the GSEs, cannot earn it).",
       "points": [
        "~$2.3 trillion excess reserves (2015): demand crosses supply on flat part",
        "Restoring scarcity meant selling trillions of long-term assets, destabilizing markets",
        "Fed raised interest on reserves instead",
        "No bank lends below IOR, so fed funds rose one for one",
        "Slightly below IOR because GSEs cannot earn it"
       ],
       "sheet": [
        "F13"
       ],
       "trap": "Thinking changes in the quantity of reserves still move the rate when reserves are ample."
      },
      {
       "id": "c",
       "q": "What role do overnight reverse repos play?",
       "answer": "In a reverse repo the Fed sells a security and buys it back the next day at a fixed price, which pays an interest rate. Reverse repos are open to money market funds and the GSEs, which cannot earn interest on reserves; none of them will lend in the market for less than the Fed pays, so the reverse repo rate puts a floor under short-term rates across the financial system.",
       "points": [
        "Fed sells a security, buys it back next day at fixed price: pays interest",
        "Open to money market funds and GSEs, which cannot earn IOR",
        "They won't lend below the Fed's rate",
        "Reverse repo rate is a floor under short-term rates"
       ],
       "sheet": [
        "F13"
       ]
      }
     ]
    },
    {
     "n": 3,
     "stem": "Zero-coupon Treasury bonds pay $100 at maturity and nothing before. Today a one-year bond costs $96 and a two-year bond $91.",
     "parts": [
      {
       "id": "a",
       "q": "Compute the yield of each bond (for the two-year bond, per year).",
       "answer": "1 + i_{1,t} = 100/96 = 1.0417: 4.17%. 1 + i_{2,t} = (100/91)^{1/2} = 1.0483: 4.83% a year.",
       "points": [
        "One-year: 100/96 = 1.0417, yield 4.17%",
        "Two-year: take the square root of 100/91",
        "(100/91)^(1/2) = 1.0483: 4.83% a year"
       ],
       "nums": [
        {
         "label": "One-year yield (%)",
         "value": 4.17,
         "tol": 0.06
        },
        {
         "label": "Two-year yield, per year (%)",
         "value": 4.83,
         "tol": 0.07
        }
       ],
       "sheet": [
        "F15"
       ],
       "trap": "Forgetting the square root for the two-year yield (giving 9.9%)."
      },
      {
       "id": "b",
       "q": "Under the expectations theory without a term premium, what one-year rate do markets expect for next year?",
       "answer": "1 + i^e_{1,t+1} = 1.0483²/1.0417 = 1.0549: 5.49% (with the approximation, 2 × 4.83 − 4.17 = 5.49%). Markets expect the one-year rate to rise by about 1.3 points.",
       "points": [
        "1 + i^e = 1.0483²/1.0417 = 1.0549: 5.49%",
        "Approximation: 2 × 4.83 − 4.17 = 5.49%",
        "Markets expect a rise of about 1.3 points"
       ],
       "nums": [
        {
         "label": "Expected one-year rate next year (%)",
         "value": 5.49,
         "tol": 0.08
        }
       ],
       "sheet": [
        "F15"
       ]
      },
      {
       "id": "c",
       "q": "Suppose instead that the two-year yield contains a term premium of 0.5 percentage point. What one-year rate do markets now expect for next year? What does this say about reading the slope of the yield curve?",
       "answer": "i^e_{1,t+1} ≈ 2 × (4.83 − 0.5) − 4.17 = 4.49%: markets expect a rise of only about 0.3 point. Part of the upward slope is the term premium, so a steep curve does not by itself mean that markets expect higher rates.",
       "points": [
        "i^e ≈ 2 × (4.83 − 0.5) − 4.17 = 4.49%",
        "Expected rise only about 0.3 point",
        "Part of upward slope is term premium: steep curve ≠ expected higher rates"
       ],
       "nums": [
        {
         "label": "Expected one-year rate next year (%)",
         "value": 4.49,
         "tol": 0.07
        }
       ],
       "sheet": [
        "F15",
        "F16"
       ]
      },
      {
       "id": "d",
       "q": "The Fed then signals that it will keep short rates at today's level next year, and it buys two-year bonds, which lowers the term premium to 0.3 point. Using i_{2,t} ≈ (i_{1,t} + i^e_{1,t+1})/2 + tp_t, what is the new two-year yield? How much of the fall comes from each tool, and what is the new price of the two-year bond?",
       "answer": "New yield ≈ (4.17 + 4.17)/2 + 0.3 = 4.47%, down 0.36 point from 4.83%. Forward guidance lowers the expected rate from 4.49% to 4.17%, which lowers the two-year yield by half the difference, 0.16 point; the asset purchases lower the term premium by 0.2 point. The price rises to 100/1.0447² ≈ $91.63.",
       "points": [
        "New yield ≈ (4.17 + 4.17)/2 + 0.3 = 4.47%, down 0.36 point",
        "Guidance: expected rate 4.49%→4.17%, lowers yield by half: 0.16 point",
        "Asset purchases: term premium down 0.2 point",
        "New price = 100/1.0447² ≈ $91.63"
       ],
       "nums": [
        {
         "label": "New two-year yield (%)",
         "value": 4.47,
         "tol": 0.07
        },
        {
         "label": "Total fall in two-year yield (points)",
         "value": 0.36,
         "tol": 0.02
        },
        {
         "label": "Fall from forward guidance (points)",
         "value": 0.16,
         "tol": 0.02
        },
        {
         "label": "Fall from asset purchases (points)",
         "value": 0.2,
         "tol": 0.02
        },
        {
         "label": "New two-year bond price ($)",
         "value": 91.63,
         "tol": 0.1
        }
       ],
       "sheet": [
        "F15",
        "F16"
       ],
       "trap": "Attributing the full 0.32-point fall in the expected rate to the two-year yield; it enters with weight ½."
      }
     ]
    },
    {
     "n": 4,
     "stem": "The public holds $500 of currency and $2,000 of deposits; banks hold $200 of reserves.",
     "parts": [
      {
       "id": "a",
       "q": "Compute the monetary base, the money supply and the money multiplier.",
       "answer": "BASE = CU + RES = $700; M = CU + DEP = $2,500. With cu = 500/2,000 = 0.25 and res = 200/2,000 = 0.1, mm = (0.25 + 1)/(0.25 + 0.1) ≈ 3.57 (= 2,500/700).",
       "points": [
        "BASE = CU + RES = $700",
        "M = CU + DEP = $2,500",
        "cu = 0.25, res = 0.1",
        "mm = 1.25/0.35 ≈ 3.57 = 2,500/700"
       ],
       "nums": [
        {
         "label": "Monetary base ($)",
         "value": 700,
         "tol": 1
        },
        {
         "label": "Money supply ($)",
         "value": 2500,
         "tol": 1
        },
        {
         "label": "Money multiplier",
         "value": 3.57,
         "tol": 0.05
        }
       ],
       "sheet": [
        "F14"
       ],
       "trap": "Putting bank reserves into the money supply; reserves are in the base, not M."
      },
      {
       "id": "b",
       "q": "The Fed buys $70 of securities from banks. If the public and the banks keep the same currency–deposit and reserve–deposit ratios, by how much does the money supply rise?",
       "answer": "ΔM = 3.57 × $70 = $250: deposits rise by $200 and currency by $50, and banks keep $20 of the new reserves.",
       "points": [
        "ΔM = 3.57 × $70 = $250",
        "Deposits +$200, currency +$50",
        "Banks keep $20 of new reserves"
       ],
       "nums": [
        {
         "label": "Rise in money supply ($)",
         "value": 250,
         "tol": 4
        }
       ],
       "sheet": [
        "F14"
       ]
      },
      {
       "id": "c",
       "q": "Suppose instead that banks keep the new $70 as reserves and do not lend it out, as after 2008. What are the new multiplier and money supply? Why did the Fed's asset purchases after 2008 not cause high inflation?",
       "answer": "Deposits and currency do not change, so M stays at $2,500 while the base rises to $770: res = 270/2,000 = 0.135 and mm = 1.25/0.385 ≈ 3.25. Reserves are not money. From August 2008 to August 2014 the base rose from about $0.85 trillion to $4.1 trillion, but banks held the new reserves, the multiplier fell, the money supply grew only moderately, and inflation stayed around, and mostly below, 2%.",
       "points": [
        "M unchanged at $2,500; base rises to $770",
        "res = 270/2,000 = 0.135; mm = 1.25/0.385 ≈ 3.25",
        "Reserves are not money",
        "Base $0.85→$4.1 trillion (2008–14), but banks held reserves, multiplier fell",
        "Money grew moderately; inflation around, mostly below, 2%"
       ],
       "nums": [
        {
         "label": "New money multiplier",
         "value": 3.25,
         "tol": 0.05
        },
        {
         "label": "New money supply ($)",
         "value": 2500,
         "tol": 1
        }
       ],
       "sheet": [
        "F14"
       ]
      },
      {
       "id": "d",
       "q": "Start again from (a). In a wave of bank runs, as in 1930–33, the currency–deposit ratio rises to 0.4 and the reserve–deposit ratio to 0.2. What is the new multiplier? With the base unchanged at $700, by how much does the money supply fall? How much would the Fed have to raise the base to keep the money supply unchanged?",
       "answer": "mm = 1.4/0.6 ≈ 2.33, so M ≈ 2.33 × $700 ≈ $1,633: a fall of about 35%. To keep M at $2,500 the base would have to rise to 2,500/2.33 ≈ $1,071, about 53% more. In 1930–33 the base rose, but not by nearly enough, and the money supply fell by about 35%. Because the Fed does not control the two ratios, it targets the interest rate rather than the money supply.",
       "points": [
        "mm = 1.4/0.6 ≈ 2.33",
        "M ≈ 2.33 × $700 ≈ $1,633: fall of about 35%",
        "Base must rise to 2,500/2.33 ≈ $1,071, about 53% more",
        "1930–33: base rose too little; money supply fell ~35%",
        "Fed doesn't control ratios, so it targets the interest rate"
       ],
       "nums": [
        {
         "label": "New money multiplier",
         "value": 2.33,
         "tol": 0.04
        },
        {
         "label": "New money supply ($)",
         "value": 1633,
         "tol": 20
        },
        {
         "label": "Fall in money supply (%)",
         "value": 35,
         "tol": 0.6
        },
        {
         "label": "Base needed to keep M at $2,500 ($)",
         "value": 1071,
         "tol": 16
        },
        {
         "label": "Required rise in base (%)",
         "value": 53,
         "tol": 1
        }
       ],
       "sheet": [
        "F14"
       ]
      }
     ]
    },
    {
     "n": 5,
     "stem": "The term spread, the 10-year Treasury yield minus the 3-month bill yield, turned negative in November 2022 and fell to −1.7 points in May 2023, yet no recession has followed so far.",
     "parts": [
      {
       "id": "a",
       "q": "Use the expectations theory to explain why the term spread should predict growth.",
       "answer": "The spread is a weighted sum of the increases in short rates that markets expect, plus the term premium: i_{10,t} − i_{1,t} = (9/10)·Δi^e_{1,t+1} + … + (1/10)·Δi^e_{1,t+9} + tp_t. A steep curve means that markets expect the Fed to raise rates, as it does when demand is strong; a flat or inverted curve means that they expect cuts, as in a slowdown. In the data, the spread predicts real GDP growth four to six quarters ahead, and a flat or inverted curve preceded every U.S. recession since 1950 (one false signal, in 1967).",
       "points": [
        "Spread = weighted sum of expected short-rate increases + term premium",
        "Steep curve: markets expect hikes, as when demand is strong",
        "Flat/inverted: expected cuts, as in a slowdown",
        "Predicts real GDP growth four to six quarters ahead",
        "Flat/inverted curve preceded every U.S. recession since 1950 (false signal 1967)"
       ],
       "sheet": [
        "F16"
       ]
      },
      {
       "id": "b",
       "q": "What are the arguments against relying on it? How can changes in the term premium blur the signal?",
       "answer": "The forecast is imprecise (the 95% band is about seven points wide: a forecast of 3.5% means anything from 0% to 7%), a few outliers drive it, and low spreads were sometimes followed by strong growth. In December 2008 the spread pointed to growth of about 3% in 2009; real GDP fell 2.6%. If the term premium falls, long rates and the spread fall, but lower long rates stimulate demand, so a low spread then comes with higher growth. Term premia fell from the 1990s (pension funds, foreign governments and the Fed's purchases bought long bonds; inflation risk fell) and have risen recently.",
       "points": [
        "Imprecise: 95% band about seven points wide",
        "A few outliers drive it; low spreads sometimes followed by strong growth",
        "Dec 2008 spread predicted ~3% growth in 2009; GDP fell 2.6%",
        "Falling term premium lowers spread but stimulates demand: low spread, higher growth",
        "Term premia fell from 1990s (long-bond buyers, lower inflation risk), rose recently"
       ],
       "sheet": [
        "F16"
       ]
      },
      {
       "id": "c",
       "q": "In October 2026 the spread averaged about +0.9 point; in early November term premia were about 0.7 point; and the real fed funds rate was +0.6% (September). What did these indicators say about growth?",
       "answer": "Net of term premia the spread was close to zero, which at face value predicts slow growth; but long rates were high partly because the Fed was still fighting inflation. The real fed funds rate, another gauge of how tight policy is, was low, which does not point to a slowdown either. Neither indicator signaled a recession; most other indicators in November 2026 pointed to continued growth, with housing and consumer sentiment as the weak spots.",
       "points": [
        "Net of term premia, spread close to zero: at face value slow growth",
        "Long rates high partly because Fed still fighting inflation",
        "Real fed funds rate low: no slowdown signal",
        "Neither signaled recession; housing and sentiment the weak spots"
       ],
       "sheet": [
        "F16"
       ]
      }
     ]
    },
    {
     "n": 6,
     "stem": "On November 10, 2026, the October consumer price index came in hotter than expected. The two-year and ten-year Treasury yields jumped right after the 8:30 a.m. release and were still about 0.1 point higher at 4 p.m.",
     "parts": [
      {
       "id": "a",
       "q": "Why did the yields rise? Why do markets react only to the part of a release that was not expected?",
       "answer": "A long yield is the average of expected short rates plus a term premium. Hot inflation news made markets expect a tighter Fed (the Wall Street Journal reported revived fears of a rate hike), so expected future short rates, and with them two- and ten-year yields, rose at once, and the prices of existing bonds fell. Markets had already priced in what they expected, so only the surprise changes their forecasts (Siegel). The reaction shows that markets were focused on the Fed fighting today's inflation, not on a slowdown to come.",
       "points": [
        "Long yield = average expected short rates + term premium",
        "Hot inflation: markets expect tighter Fed, expected short rates rise",
        "Two- and ten-year yields rise at once; existing bond prices fall",
        "Expected news already priced in: only surprises matter (Siegel)",
        "Markets focused on Fed fighting inflation, not a coming slowdown"
       ],
       "sheet": [
        "F16",
        "F15"
       ]
      },
      {
       "id": "b",
       "q": "On August 9, 2011, the FOMC said that conditions were likely to warrant exceptionally low rates \"at least through mid-2013,\" and Treasury yields fell. Which part of the long rate did the statement change?",
       "answer": "The expected path of short rates (forward guidance), not the term premium. Within the afternoon the two-year yield fell by about 0.1 point and the ten-year yield by about 0.2 point, about what a cut of ¾ to 1 point in the fed funds rate would typically bring.",
       "points": [
        "Changed expected path of short rates (forward guidance), not term premium",
        "Two-year yield fell ~0.1 point, ten-year ~0.2 point that afternoon",
        "Comparable to a ¾ to 1 point fed funds cut"
       ],
       "sheet": [
        "F16",
        "F15"
       ]
      },
      {
       "id": "c",
       "q": "Why can stronger-than-expected economic data push stock prices down?",
       "answer": "Strong data raise the interest rates that markets expect the Fed to set, and higher interest rates can push stock prices down even when the news about the economy is good (Siegel, Chapter 17).",
       "points": [
        "Strong data raise the rates markets expect the Fed to set",
        "Higher interest rates can push stock prices down",
        "Happens even when the economic news is good (Siegel, Ch. 17)"
       ],
       "sheet": [
        "F16"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "L15",
   "title": "Too Much of a Good Thing? Stabilization Policy During COVID",
   "questions": [
    {
     "n": 1,
     "stem": "In 2026 the U.S. economy is close to potential: the output gap against CBO's potential output is about +1.5%. Some politicians call for a new fiscal stimulus.",
     "parts": [
      {
       "id": "a",
       "q": "Explain the multiplier effect and the crowding out effect of a fiscal stimulus.",
       "answer": "Multiplier effect: consumption reacts to transitory income (borrowing constraints, precautionary saving, myopia), so higher spending raises income, which raises consumption and income again; the total effect is 1/(1 − x̄) times the initial shock. Crowding out: higher demand raises inflation, the Fed raises the real interest rate, and consumption and investment fall.",
       "points": [
        "Consumption reacts to transitory income (borrowing constraints, precautionary saving, myopia)",
        "Spending raises income, which raises consumption and income again",
        "Total effect = 1/(1 − x̄) times initial shock",
        "Crowding out: demand raises inflation, Fed raises real rate, C and I fall"
       ],
       "sheet": [
        "F17"
       ]
      },
      {
       "id": "b",
       "q": "Use the AS–AD model to describe what happens to the output gap, inflation and the real interest rate while the stimulus lasts and after it ends.",
       "answer": "AD shifts out: the output gap and inflation rise and the Fed raises the real rate (A to B). As inflation expectations rise, the AS curve shifts up and the Fed keeps raising rates until the gap is back to zero, with higher inflation and a higher real rate (C). When the stimulus ends, AD shifts back, but inflation and expectations are still high, so the Fed keeps the rate above its natural level: a recession (D), then a gradual return to A. Boom and bust offset each other: no net gain in output.",
       "points": [
        "AD shifts out: gap, inflation, real rate rise (A to B)",
        "Expectations rise, AS shifts up; Fed hikes until gap is zero (C)",
        "Stimulus ends: AD back, inflation still high, rate above natural: recession (D)",
        "Gradual return to A; boom and bust offset, no net output gain"
       ],
       "sheet": [
        "F18",
        "F06"
       ]
      },
      {
       "id": "c",
       "q": "Under what circumstances would the same stimulus have a larger and more lasting effect on output?",
       "answer": "In a recession: more households are borrowing constrained, so the multiplier is larger, and the Fed is less eager to raise rates, above all at the zero lower bound, so there is little crowding out and no bust afterward. And when the stimulus raises potential output (infrastructure, education, research, tax cuts that raise investment and work): if potential rises as much as output, the output gap, inflation and the real rate do not change at all.",
       "points": [
        "Recession: more borrowing-constrained households, larger multiplier",
        "Fed less eager to hike, especially at ZLB: little crowding out, no bust",
        "Stimulus that raises potential: infrastructure, education, research, pro-investment tax cuts",
        "If potential rises as much as output, gap, inflation, real rate unchanged"
       ],
       "sheet": [
        "F18",
        "F17"
       ]
      }
     ]
    },
    {
     "n": 2,
     "stem": "Use the IS curve with the multiplier, Ỹ_t = [1/(1 − x̄)] × (ā − b̄(R_t − r̄)), with x̄ = 1/3 and b̄ = 1. The economy starts at potential, with R_t = r̄.",
     "parts": [
      {
       "id": "a",
       "q": "Government purchases rise by 1% of potential output, so ā rises by 1 percentage point. What is the multiplier, and how much does the output gap rise if the real interest rate does not change?",
       "answer": "1/(1 − 1/3) = 1.5. The output gap rises by 1.5 × 1% = 1.5%: $1.50 of output per $1 of purchases, inside the range of $1 to $2 estimated for the zero lower bound.",
       "points": [
        "Multiplier 1/(1 − 1/3) = 1.5",
        "Gap rises 1.5 × 1% = 1.5%",
        "$1.50 per $1, within $1–$2 range estimated at ZLB"
       ],
       "nums": [
        {
         "label": "Multiplier",
         "value": 1.5,
         "tol": 0.03
        },
        {
         "label": "Rise in output gap (%)",
         "value": 1.5,
         "tol": 0.03
        }
       ],
       "sheet": [
        "F17"
       ]
      },
      {
       "id": "b",
       "q": "As inflation rises, the Fed raises the real interest rate by 0.5 percentage point. What is the output gap now? How much of the effect of the stimulus is crowded out?",
       "answer": "Ỹ_t = 1.5 × (1 − 1 × 0.5) = 0.75%. Half of the effect is crowded out: $0.75 per $1, inside the average range of $0.6 to $1.",
       "points": [
        "Ỹ = 1.5 × (1 − 1 × 0.5) = 0.75%",
        "Half of the effect crowded out",
        "$0.75 per $1, within average $0.6–$1 range"
       ],
       "nums": [
        {
         "label": "Output gap (%)",
         "value": 0.75,
         "tol": 0.02
        },
        {
         "label": "Share of effect crowded out (%)",
         "value": 50,
         "tol": 1
        }
       ],
       "sheet": [
        "F17"
       ]
      },
      {
       "id": "c",
       "q": "Suppose instead the economy is in a deep recession and the Fed is at the zero lower bound, so the real interest rate does not change. The government sends checks worth 1% of potential output, and households spend 60% of the money right away. What happens to the output gap? What does this say about whom the checks should go to?",
       "answer": "ā rises by only 0.6 point, so the output gap rises by 1.5 × 0.6 = 0.9%: $0.90 per $1 of checks. The effect is larger the more of the checks is spent: checks to low-income, borrowing-constrained households raise output a lot; checks to richer households, who mostly save them, do little.",
       "points": [
        "ā rises only 0.6 point",
        "Gap rises 1.5 × 0.6 = 0.9%: $0.90 per $1",
        "Effect larger the more is spent",
        "Target low-income, borrowing-constrained households; richer ones mostly save"
       ],
       "nums": [
        {
         "label": "Rise in output gap (%)",
         "value": 0.9,
         "tol": 0.02
        }
       ],
       "sheet": [
        "F17",
        "F18"
       ],
       "trap": "Treating checks like purchases (ā +1); only the spent 60% raises ā."
      }
     ]
    },
    {
     "n": 3,
     "stem": "From the fourth quarter of 2019 to the second quarter of 2020, real GDP fell 9.1%, and the unemployment rate rose from 3.5% in February 2020 to 14.8% in April. Yet PCE inflation only fell from 1.8% in January 2020 to 0.5% in April, and real disposable personal income rose.",
     "parts": [
      {
       "id": "a",
       "q": "Use the AS–AD model to explain why the recession was so deep while inflation fell so little.",
       "answer": "Two shocks at once. Lower spending on services and lower investment reduced ā (AD shifts left); the costs of distancing, reorganizing production and the health risk of working raised ō (AS shifts up). The output gap fell for sure (to −8.8%), but the effect on inflation was ambiguous; inflation fell a little and stayed positive, so the demand shock was larger. If potential output also fell, the output gap fell by less than GDP, which put less downward pressure on inflation.",
       "points": [
        "Two shocks: lower services spending and investment cut ā (AD left)",
        "Distancing, reorganization, health risk raised ō (AS up)",
        "Gap fell for sure (to −8.8%); inflation effect ambiguous",
        "Inflation fell a little, stayed positive: demand shock larger",
        "If potential fell too, gap fell less than GDP"
       ],
       "sheet": [
        "F19",
        "F06"
       ]
      },
      {
       "id": "b",
       "q": "Why did disposable income rise, and how did this shape the recovery?",
       "answer": "About $5.5 trillion of federal programs: checks of $1,200, $600 and $1,400 per person, an extra $600 a week of unemployment benefits from April to July 2020, and forgivable loans to firms that kept workers. Real disposable income was 13.3% above its February 2020 level in April 2020 and 29.0% above in March 2021. Households saved much of it and spent it once vaccines arrived, and the Fed cut its rate to zero and bought assets: real GDP was back to its pre-pandemic level in the first quarter of 2021.",
       "points": [
        "About $5.5 trillion of federal programs",
        "Checks $1,200, $600, $1,400; extra $600/week UI; forgivable loans to firms",
        "Real disposable income +13.3% (Apr 2020), +29.0% (Mar 2021) vs Feb 2020",
        "Households saved, then spent once vaccines arrived; Fed at zero, bought assets",
        "Real GDP back to pre-pandemic level in 2021 Q1"
       ],
       "sheet": [
        "F19"
       ]
      }
     ]
    },
    {
     "n": 4,
     "stem": "By February 2022, PCE inflation had reached 6.5%, while the federal funds rate was still at zero.",
     "parts": [
      {
       "id": "a",
       "q": "Roughly what was the real federal funds rate? Using the rule R_t − r̄ = m_π(π_t − π̄) + m_y·Ỹ_t, give three ways to read the Fed's policy in 2021.",
       "answer": "About 0 − 6.5% ≈ −6.5%. Three readings: a temporarily higher inflation target π̄ (the 2020 framework of flexible average inflation targeting aimed for inflation moderately above 2% for some time); a misread output gap (the Fed believed Ỹ was still negative and kept stimulating); or a response of less than one for one, m_π < 0: with the nominal rate stuck at zero, the real rate fell as inflation rose, and the AD curve pivots. All three raise inflation and the output gap.",
       "points": [
        "Real fed funds rate ≈ 0 − 6.5 = −6.5%",
        "Reading 1: temporarily higher target π̄ (flexible average inflation targeting, 2020)",
        "Reading 2: misread gap, Fed thought Ỹ still negative",
        "Reading 3: m_π < 0, real rate fell as inflation rose; AD pivots",
        "All three raise inflation and the output gap"
       ],
       "nums": [
        {
         "label": "Real federal funds rate (%)",
         "value": -6.5,
         "tol": 0.1
        }
       ],
       "sheet": [
        "F19"
       ]
      },
      {
       "id": "b",
       "q": "What does the Fed staff's forecast of the output gap from December 2020 tell us about one of these readings? Name two other reasons why the Fed waited.",
       "answer": "The staff put the gap at about −4% in spring 2020 and expected slack until late 2021. By today's estimate the gap was −8.8% in spring 2020 but turned positive in spring 2021 and reached 2.1% by the end of 2021. The Fed believed there was slack when the gap had already closed, the mistake of the 1970s. Other reasons: inflation looked \"transitory\" (Powell at Jackson Hole in August 2021; he retired the word on November 30, 2021); the promise of rates near zero through 2023, with asset purchases running until early March 2022; and political pressure.",
       "points": [
        "Staff: gap ~−4% in spring 2020, slack expected until late 2021",
        "Today's estimate: −8.8%, positive by spring 2021, 2.1% by end-2021",
        "Fed saw slack after the gap closed: the 1970s mistake",
        "\"Transitory\" view (Jackson Hole Aug 2021; retired Nov 30, 2021)",
        "Promise of near-zero rates through 2023, purchases to March 2022; political pressure"
       ],
       "sheet": [
        "F19",
        "F12"
       ]
      }
     ]
    },
    {
     "n": 5,
     "stem": "Use the Phillips curve with expectations, π_t = π^e_t + v̄·Ỹ_t + ō, with v̄ = 0.5. After a series of supply shocks, inflation is 6% and the output gap is +1%, while long-term inflation expectations stay anchored at the Fed's 2% target.",
     "parts": [
      {
       "id": "a",
       "q": "How large is the supply shock ō?",
       "answer": "6% = 2% + 0.5 × 1% + ō, so ō = 3.5 points: most of the excess inflation comes from the supply shock.",
       "points": [
        "Use anchored expectations π^e = 2%",
        "6 = 2 + 0.5 × 1 + ō, so ō = 3.5 points",
        "Most excess inflation comes from the supply shock"
       ],
       "nums": [
        {
         "label": "Supply shock ō (points)",
         "value": 3.5,
         "tol": 0.06
        }
       ],
       "sheet": [
        "F19",
        "F09"
       ]
      },
      {
       "id": "b",
       "q": "Over the next year the supply shock fades (ō = 0) and the Fed's rate increases close the output gap. What is inflation? Why is this called a soft landing?",
       "answer": "π = 2% + 0.5 × 0 + 0 = 2%. Inflation is back at target while the output gap only falls from +1% to zero, never below: no recession. In the data, PCE inflation fell from its peak of 7.2% (June 2022) to below 3% in November 2023 without a recession.",
       "points": [
        "π = 2 + 0.5 × 0 + 0 = 2%",
        "Gap falls only from +1% to zero, never below: no recession",
        "Data: PCE 7.2% (June 2022) to below 3% (Nov 2023), no recession"
       ],
       "nums": [
        {
         "label": "Inflation (%)",
         "value": 2,
         "tol": 0.05
        }
       ],
       "sheet": [
        "F19"
       ]
      },
      {
       "id": "c",
       "q": "Suppose instead that expectations had followed inflation up to 4%, as in the 1970s. With ō = 0, what output gap would bring inflation down to 2%?",
       "answer": "2% = 4% + 0.5 × Ỹ, so Ỹ = −4%: a recession. This is the Volcker way of bringing inflation down.",
       "points": [
        "Set π^e = 4%, ō = 0, target π = 2%",
        "2 = 4 + 0.5 × Ỹ, so Ỹ = −4%",
        "A recession: the Volcker way"
       ],
       "nums": [
        {
         "label": "Required output gap (%)",
         "value": -4,
         "tol": 0.06
        }
       ],
       "sheet": [
        "F19",
        "F09"
       ]
      },
      {
       "id": "d",
       "q": "Why did long-term inflation expectations stay anchored in 2021–24, and what did this mean for how far the Fed had to raise rates?",
       "answer": "Credibility built over decades: the Volcker disinflation, preemptive tightening under Greenspan in the 1990s, and the 2% target adopted in 2012. Market measures of long-term expectations (the 5-year, 5-year forward rate) stayed between 2.05% and 2.46% in 2021–24. So the real federal funds rate needed peaked below 3% in 2024, against more than 9% in 1981.",
       "points": [
        "Credibility built over decades: Volcker, Greenspan's preemptive 1990s tightening, 2% target (2012)",
        "5-year, 5-year forward expectations stayed 2.05%–2.46% in 2021–24",
        "Real fed funds rate peaked below 3% in 2024 vs more than 9% in 1981"
       ],
       "sheet": [
        "F19",
        "F10"
       ]
      }
     ]
    },
    {
     "n": 6,
     "stem": "Consumer price inflation rose again in 2026: it was 4.2% in May and 3.7% in September. Suppose the rise comes from a supply shock, such as higher oil and gas prices.",
     "parts": [
      {
       "id": "a",
       "q": "What does it mean for a central bank to \"look through\" a supply shock, and why can only a credible central bank afford to?",
       "answer": "Not responding with interest rates to the direct effect of a supply shock on inflation, expecting it to fade; this spares the economy a recession. It works only if expectations stay anchored, so that inflation comes down by itself once the shock fades. Without credibility, expectations rise and inflation becomes entrenched, so the central bank must respond.",
       "points": [
        "Not raising rates against a supply shock's direct inflation effect, expecting it to fade",
        "Spares the economy a recession",
        "Works only with anchored expectations: inflation falls by itself",
        "Without credibility, expectations rise and inflation entrenches; must respond"
       ],
       "sheet": [
        "F12",
        "F19"
       ]
      },
      {
       "id": "b",
       "q": "In 2021–22, central banks in countries with a history of high inflation raised their rates earlier and by more than the Fed, yet inflation rose more in those countries. How does credibility explain both facts?",
       "answer": "Without a record of low inflation, a supply shock raises expected inflation, so these central banks had to fight the rise in expectations as well as the shock: they raised rates early and by a lot, and inflation still rose more. The Fed, with its strong record, could wait, because long-term expectations barely moved.",
       "points": [
        "Without a low-inflation record, supply shocks raise expected inflation",
        "Those banks fought expectations plus the shock: early, large hikes",
        "Inflation still rose more there",
        "Fed's strong record let it wait: long-term expectations barely moved"
       ],
       "sheet": [
        "F10",
        "F12"
       ]
      },
      {
       "id": "c",
       "q": "Why might looking through this new shock be riskier than looking through the shocks of 2021–22?",
       "answer": "Looking through a second time, while the memory of the post-COVID inflation is fresh, may erode credibility and raise expectations, as in the 1970s, when a second, larger wave of inflation followed. Professor Kurmann's view: the Fed should bring inflation back to 2% now, while the economy is doing well and political pressures are lower; the dire fiscal outlook will only make it harder.",
       "points": [
        "A second look-through with post-COVID memory fresh may erode credibility",
        "Expectations could rise, as in the 1970s second, larger wave",
        "Kurmann: bring inflation to 2% now while economy is strong, pressures lower",
        "Dire fiscal outlook will make it harder later"
       ],
       "sheet": [
        "F12",
        "F20"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "L16",
   "title": "Government Spending, Taxes, and the Coming Debt Crisis",
   "questions": [
    {
     "n": 1,
     "stem": "A commentator says: \"U.S. governments spend more than 30% of GDP, so the government buys almost a third of everything the economy produces.\"",
     "parts": [
      {
       "id": "a",
       "q": "What is wrong with this claim? Which part of government outlays explains their rise since the 1960s?",
       "answer": "Outlays = G + TR + INT. Only purchases G are part of GDP, about 17–18% of GDP; transfers (Social Security, Medicare, Medicaid, unemployment benefits) and interest are not, because the government buys nothing in return. Outlays rose because of transfers, which grew from the start of Medicare and Medicaid in 1966 to about 12% of GDP in the 2000s and about 15% after the financial crisis; purchases drifted down from about 23% of GDP in the late 1960s as military spending fell. Jones Table 18.1, using estimates for 2023, puts federal spending at 23.9% of GDP: health 6.4%, Social Security 5.1%, defense 3.1%, income security 3.0%, net interest 2.5% (Jones Table 18.1). The federal government is essentially a giant insurance company with a military.",
       "points": [
        "Outlays = G + TR + INT; only G (~17–18% of GDP) counts in GDP",
        "Transfers and interest buy nothing in return, so not in GDP",
        "Rise driven by transfers: from 1966 to ~12% (2000s), ~15% after crisis",
        "Purchases fell from ~23% (late 1960s) as military spending fell",
        "Federal 2023: 23.9% of GDP; health 6.4, Social Security 5.1, defense 3.1",
        "Federal government: a giant insurance company with a military"
       ],
       "sheet": [
        "F21"
       ],
       "trap": "Counting transfers and interest as purchases of GDP."
      },
      {
       "id": "b",
       "q": "Is U.S. government spending high by the standards of other rich countries? Where does the difference come from?",
       "answer": "No. In 2019 general government spending was 38% of GDP in the United States, against 39% in Japan, 41% in the United Kingdom, 49% in Sweden and 55% in France (OECD). The difference is mostly social spending: European governments provide more health care, pensions and other benefits directly.",
       "points": [
        "No: U.S. 38% of GDP (2019)",
        "Japan 39%, UK 41%, Sweden 49%, France 55% (OECD)",
        "Difference mostly social spending: Europe provides more health, pensions, benefits"
       ],
       "sheet": [
        "F21"
       ]
      }
     ]
    },
    {
     "n": 2,
     "stem": "A candidate proposes cutting the income tax rate from 25% to 20% and says the cut will pay for itself.",
     "parts": [
      {
       "id": "a",
       "q": "Using T = τ × Y, by how much would the tax base have to rise for tax revenue to stay unchanged?",
       "answer": "25/20 = 1.25: the tax base, roughly income, would have to rise by 25% because of the tax cut alone.",
       "points": [
        "Revenue unchanged requires τ × Y constant",
        "25/20 = 1.25",
        "Tax base (roughly income) must rise 25% from the cut alone"
       ],
       "nums": [
        {
         "label": "Required rise in tax base (%)",
         "value": 25,
         "tol": 0.4
        }
       ],
       "sheet": [
        "F21"
       ],
       "trap": "Answering 20% or 5%; the base must rise by 25/20 − 1 = 25%."
      },
      {
       "id": "b",
       "q": "Use the Laffer curve to explain when a tax cut raises revenue. What does U.S. experience after 1981 and in the 1990s suggest?",
       "answer": "Revenue is zero at a tax rate of 0% and of 100% and peaks in between; a cut raises revenue only if the rate is above the peak. After the 1981 cuts, federal revenue fell from 18.7% of GDP (1981) to 16.5% (1983–84); after the increases of 1990 and 1993 it rose from 16.7% (1992) to 19.8% (2000), helped by the boom. Lower taxes raise GDP, but not by enough to raise revenue: the United States is on the left side of the curve.",
       "points": [
        "Revenue zero at 0% and 100%, peaks between",
        "Cut raises revenue only above the peak",
        "After 1981 cuts: revenue 18.7% → 16.5% of GDP",
        "After 1990/1993 increases: 16.7% → 19.8% (with the boom)",
        "Lower taxes raise GDP but not revenue: U.S. on left side"
       ],
       "sheet": [
        "F21"
       ]
      },
      {
       "id": "c",
       "q": "Why might a tax cut do little to raise spending in a recession, when a transfer of the same size would do more?",
       "answer": "Its effect depends on who receives it. Unemployed, borrowing-constrained workers pay little tax, so a tax cut gives them little; a transfer such as unemployment benefits reaches them (in 2020 the extra $600 a week replaced more than 100% of lost wages for low-income workers), and they spend it. A tax cut or transfer that is saved does nothing for demand.",
       "points": [
        "Effect depends on who receives it",
        "Unemployed, constrained workers pay little tax: tax cut gives them little",
        "Transfers like UI reach them and get spent (2020: extra $600 > 100% of wages)",
        "Any cut or transfer that is saved does nothing for demand"
       ],
       "sheet": [
        "F21",
        "F17"
       ]
      }
     ]
    },
    {
     "n": 3,
     "stem": "CBO projects that the federal deficit will rise from 5.8% of GDP in 2026 to 6.7% in 2036, while the primary deficit falls from 2.6% to 2.1%.",
     "parts": [
      {
       "id": "a",
       "q": "How can both be true?",
       "answer": "The total deficit is the primary deficit plus net interest (CBO's rounded numbers do not add exactly). Net interest rises from $1.0 trillion (3.3% of GDP) to $2.1 trillion (4.6%), because debt held by the public rises from $32.1 trillion (101% of GDP) to $56.2 trillion (120%) and maturing debt is refinanced at higher rates (the average rate rises from 3.3% to 3.8% by 2032).",
       "points": [
        "Total deficit = primary deficit + net interest",
        "Net interest rises $1.0 trillion (3.3%) → $2.1 trillion (4.6% of GDP)",
        "Debt rises $32.1 trillion (101%) → $56.2 trillion (120%)",
        "Maturing debt refinanced at higher rates (3.3% → 3.8% by 2032)"
       ],
       "sheet": [
        "F21"
       ]
      },
      {
       "id": "b",
       "q": "Some argue the government could simply stop paying interest on its debt. What would a default do to the deficit?",
       "answer": "It wipes out the interest, not the primary deficit. For fiscal 2026 CBO projected a primary deficit of about $0.8 trillion and net interest of about $1.0 trillion: the $0.8 trillion would still have to be borrowed, from lenders who have just been defaulted on. A default would also hit banks, pension funds and money market funds that hold Treasuries, and raise borrowing costs for years.",
       "points": [
        "Default removes interest, not the primary deficit",
        "FY2026: primary ~$0.8 trillion, interest ~$1.0 trillion",
        "$0.8 trillion still borrowed from lenders just defaulted on",
        "Hits banks, pension and money market funds; raises borrowing costs for years"
       ],
       "sheet": [
        "F24",
        "F21"
       ]
      },
      {
       "id": "c",
       "q": "Why are today's deficits called structural, and why does that make the outlook worse?",
       "answer": "Structural deficits persist at full employment. From 1965 to 2017 the primary deficit was close to zero with unemployment around 5%; in 2018–19 and in CBO's projections for 2025–35, it is about 2% to 3% of GDP with unemployment around 4%. From a surplus of 1.2% of GDP in 2001 to a deficit of 6.3% in 2023, higher spending (mainly health care and Social Security) accounts for 5.0 points and lower revenue for 2.5. Such deficits do not disappear as the economy grows, and aging and health costs push them up: CBO projects debt of 175% of GDP by 2056.",
       "points": [
        "Structural deficits persist at full employment",
        "1965–2017: primary deficit ~0 at ~5% unemployment; now 2–3% at ~4%",
        "2001 surplus 1.2% to 2023 deficit 6.3%: spending 5.0 points, revenue 2.5",
        "Don't disappear with growth; aging and health costs push up",
        "CBO: debt 175% of GDP by 2056"
       ],
       "sheet": [
        "F21",
        "F23"
       ]
      }
     ]
    },
    {
     "n": 4,
     "stem": "Federal debt held by the public is 100% of GDP. Use Δ(B/Y) ≈ (i − g) × B/Y + (G − T)/Y, where i is the average interest rate on the debt and g the growth rate of nominal GDP.",
     "parts": [
      {
       "id": "a",
       "q": "For fiscal 2026, CBO projected i = 3.3%, g = 5.2% and a primary deficit of 2.6% of GDP. By how much does the debt ratio change over the year?",
       "answer": "(0.033 − 0.052) × 100% + 2.6% = −1.9 + 2.6 = +0.7 point. Fast nominal growth offsets most of the primary deficit.",
       "points": [
        "(0.033 − 0.052) × 100% + 2.6% = −1.9 + 2.6",
        "Debt ratio rises +0.7 point",
        "Fast nominal growth offsets most of the primary deficit"
       ],
       "nums": [
        {
         "label": "Change in debt ratio (percentage points)",
         "value": 0.7,
         "tol": 0.05
        }
       ],
       "sheet": [
        "F22"
       ]
      },
      {
       "id": "b",
       "q": "Now take CBO's projections for 2056, i = 4.1% and g = 3.5%, with a primary deficit of 2% of GDP. By how much does the debt ratio rise in the first year, and roughly where is it after three years?",
       "answer": "(0.041 − 0.035) × 100% + 2% = 0.6 + 2 = +2.6 points in the first year. Then (0.006 × 102.6) + 2 ≈ 2.6 again, and so on: about 102.6%, 105.2% and 107.8% after three years. Each year the interest term grows with the debt.",
       "points": [
        "First year: 0.006 × 100 + 2 = +2.6 points",
        "Then 0.006 × 102.6 + 2 ≈ 2.6 again",
        "About 102.6%, 105.2%, 107.8% after three years",
        "Interest term grows with the debt each year"
       ],
       "nums": [
        {
         "label": "Rise in debt ratio, first year (points)",
         "value": 2.6,
         "tol": 0.05
        },
        {
         "label": "Debt ratio after year 1 (% of GDP)",
         "value": 102.6,
         "tol": 0.1
        },
        {
         "label": "Debt ratio after year 2 (% of GDP)",
         "value": 105.2,
         "tol": 0.15
        },
        {
         "label": "Debt ratio after year 3 (% of GDP)",
         "value": 107.8,
         "tol": 0.2
        }
       ],
       "sheet": [
        "F23",
        "F22"
       ],
       "trap": "Holding the debt ratio fixed at 100% in the interest term in later years."
      },
      {
       "id": "c",
       "q": "Under (b), what primary balance would keep the debt ratio at 100%?",
       "answer": "The primary deficit must offset the interest term: (G − T)/Y = −0.6%, a primary surplus of 0.6% of GDP, a swing of 2.6 points of GDP from the assumed deficit.",
       "points": [
        "Primary balance must offset interest term (i − g) × B/Y = 0.6",
        "(G − T)/Y = −0.6%: primary surplus of 0.6% of GDP",
        "A swing of 2.6 points of GDP from the assumed deficit"
       ],
       "nums": [
        {
         "label": "Primary surplus that stabilizes debt (% of GDP)",
         "value": 0.6,
         "tol": 0.02
        },
        {
         "label": "Required fiscal swing (% of GDP)",
         "value": 2.6,
         "tol": 0.05
        }
       ],
       "sheet": [
        "F23"
       ],
       "trap": "Answering a smaller deficit; with i > g a primary SURPLUS is needed."
      },
      {
       "id": "d",
       "q": "If i = 3.3% and g = 5.2% lasted forever, with a primary deficit of 2% of GDP, at what level would the debt ratio settle? Why is this calculation likely too optimistic?",
       "answer": "(B/Y)* = 2%/(5.2% − 3.3%) = 2/1.9 ≈ 105% of GDP. Too optimistic because larger deficits and higher debt tend to raise i until i > g (France is a current example), and CBO already projects i > g from fiscal 2032, when there is no steady state.",
       "points": [
        "(B/Y)* = 2%/(5.2% − 3.3%) = 2/1.9 ≈ 105% of GDP",
        "Larger deficits and debt tend to raise i until i > g (France)",
        "CBO projects i > g from fiscal 2032: then no steady state"
       ],
       "nums": [
        {
         "label": "Steady-state debt ratio (% of GDP)",
         "value": 105,
         "tol": 1.6
        }
       ],
       "sheet": [
        "F23"
       ]
      }
     ]
    },
    {
     "n": 5,
     "stem": "Federal debt held by the public is about 100% of GDP.",
     "parts": [
      {
       "id": "a",
       "q": "Suppose all of the debt is fixed in dollars, and prices unexpectedly jump 5% once, with inflation expected to return to its old rate afterward. What happens to the debt ratio? Does the maturity of the debt matter?",
       "answer": "Nominal GDP is 5% higher, the debt is not: the ratio falls once, to 100/1.05 ≈ 95.2%, and stays lower, because new bonds pay the old rate. Maturity does not matter: bills and long bonds lose the same 5% in real terms.",
       "points": [
        "Nominal GDP 5% higher, debt not",
        "Ratio falls once to 100/1.05 ≈ 95.2% and stays lower",
        "New bonds pay the old rate",
        "Maturity irrelevant: bills and long bonds lose same 5% real"
       ],
       "nums": [
        {
         "label": "New debt ratio (% of GDP)",
         "value": 95.2,
         "tol": 0.1
        }
       ],
       "sheet": [
        "F24"
       ]
      },
      {
       "id": "b",
       "q": "Suppose instead that inflation runs 4 points above what was expected for three years. Of the debt, 22% is Treasury bills, refinanced within months at rates that include the higher inflation (ignore their loss), 7% is inflation-protected bonds, and the rest is fixed-rate bonds that mature in more than three years. Roughly how much debt, in percent of GDP, does the inflation erase? Who bears the loss?",
       "answer": "The debt not yet refinanced is 100% − 22% − 7% = 71% of GDP. Each year inflation erases about 4% × 71% ≈ 2.8% of GDP, so about 8–9% of GDP over three years. Holders of long-term fixed-rate bonds bear the loss; bills reprice and inflation-protected bonds are indexed. In reality, with an average maturity of about six years, some bonds would mature within the three years, so the loss would be smaller. For comparison, in 2021–23 prices ended about 11% above what bondholders expected, a real loss of roughly $2 trillion.",
       "points": [
        "Exposed debt = 100 − 22 − 7 = 71% of GDP",
        "Erased each year ≈ 4% × 71% ≈ 2.8% of GDP",
        "About 8–9% of GDP over three years",
        "Long-term fixed-rate bondholders bear it; bills reprice, TIPS indexed",
        "~6-year average maturity makes real loss smaller; 2021–23 loss ~$2 trillion"
       ],
       "nums": [
        {
         "label": "Debt exposed to the inflation (% of GDP)",
         "value": 71,
         "tol": 1
        },
        {
         "label": "Debt erased per year (% of GDP)",
         "value": 2.8,
         "tol": 0.1
        },
        {
         "label": "Debt erased over three years (% of GDP)",
         "value": 8.5,
         "tol": 0.5
        }
       ],
       "sheet": [
        "F24"
       ]
      },
      {
       "id": "c",
       "q": "The government could also print money. U.S. currency is about $2.4 trillion, 7% of GDP. How much revenue does each extra point of inflation raise? How many extra points would it take to pay for a primary deficit of 2.1% of GDP?",
       "answer": "0.07% of GDP a year per point (7% × 1%). Paying for 2.1% of GDP takes 2.1/0.07 = 30 extra points of inflation, and more in practice, because people hold less cash when inflation is high.",
       "points": [
        "7% × 1% = 0.07% of GDP per year per point",
        "2.1/0.07 = 30 extra points of inflation",
        "More in practice: people hold less cash at high inflation"
       ],
       "nums": [
        {
         "label": "Seigniorage per extra point of inflation (% of GDP)",
         "value": 0.07,
         "tol": 0.002
        },
        {
         "label": "Extra inflation needed (points)",
         "value": 30,
         "tol": 0.5
        }
       ],
       "sheet": [
        "F24"
       ]
      },
      {
       "id": "d",
       "q": "Why can't inflation fix the U.S. debt problem?",
       "answer": "It erases today's debt once (here about 8.5% of GDP, three to four years of the primary deficits of 2% to 2.6% of GDP that CBO projects), but not future deficits, which are indexed to prices. It works only as a surprise: afterward new debt carries higher expected inflation and an inflation risk premium, so i rises and i > g becomes more likely. And it imposes the costs of a default, spread out and less visible.",
       "points": [
        "Erases today's debt once (~8.5% of GDP, 3–4 years of primary deficits)",
        "Future deficits are indexed to prices",
        "Works only as a surprise; new debt carries expected inflation and risk premium",
        "i rises, making i > g more likely",
        "Imposes default-like costs, spread out and less visible"
       ],
       "sheet": [
        "F24",
        "F23"
       ]
      }
     ]
    },
    {
     "n": 6,
     "stem": "Two statements about inflation: \"Inflation is always and everywhere a monetary phenomenon\" and \"Persistent high inflation is always and everywhere a fiscal phenomenon.\"",
     "parts": [
      {
       "id": "a",
       "q": "Use the quantity equation in growth rates to explain the first statement, and why it fits Zimbabwe in 2007–08 better than U.S. inflation over the business cycle.",
       "answer": "MV = PY, so π = g_M + g_V − g_Y: when money grows much faster than output and velocity, money growth sets inflation. Zimbabwe printed money to pay for its deficits, and money growth and inflation rose together; in July 2008 prices rose 2,600% in one month. In the United States money growth is modest and output and velocity move too (in a recession both money growth and output growth may fall), so money growth and inflation are not closely related over the business cycle; the pandemic, when M2 grew 26.8% in the year to February 2021 and inflation followed, was an exception.",
       "points": [
        "MV = PY, so π = g_M + g_V − g_Y",
        "When money grows far faster than output and velocity, money sets inflation",
        "Zimbabwe printed money for deficits; July 2008 prices +2,600% in a month",
        "U.S.: modest money growth, output and velocity move; weak cyclical link",
        "Exception: pandemic, M2 +26.8% to Feb 2021, inflation followed"
       ],
       "sheet": [
        "F24"
       ]
      },
      {
       "id": "b",
       "q": "Why is the second statement right too, and how did the hyperinflations after World War I end?",
       "answer": "Money grows that fast only when a government has large deficits that it cannot finance with taxes or borrowing, and prints money instead (seigniorage, an inflation tax paid by holders of money). The hyperinflations in Austria, Hungary, Poland and Germany ended abruptly once governments credibly fixed their budgets and made their central banks independent.",
       "points": [
        "Very fast money growth arises from deficits not financed by taxes or borrowing",
        "Printing money = seigniorage, inflation tax on money holders",
        "Austria, Hungary, Poland, Germany hyperinflations ended abruptly",
        "Ended by credible budget fixes and independent central banks"
       ],
       "sheet": [
        "F24"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "L17",
   "title": "Current Monetary Policy Challenges (guest lecture by Loretta Mester)",
   "questions": [
    {
     "n": 1,
     "stem": "Loretta Mester showed that during the 2021–22 inflation surge most measures of medium- and long-term inflation expectations remained reasonably well anchored (market-based measures and professional forecasters stayed between about 2% and 2.5%), while expectations for the next year rose with inflation. She concluded that anchored expectations are necessary but not sufficient to keep inflation at the target. Use the Phillips curve from class, π_t = π^e_t + v̄·Ỹ_t + ō, to explain both halves of this statement.",
     "parts": [
      {
       "id": "",
       "q": "",
       "answer": "Necessary: if expected inflation rises with actual inflation, high inflation feeds on itself, and bringing it down takes a deep recession, as under Volcker (Lecture 13). Because long-term expectations stayed anchored in 2022–23, the Fed brought inflation down with a real federal funds rate that peaked below 3%, against more than 9% in 1981 (Lecture 15). Not sufficient: even with π^e at 2%, cost shocks (ō > 0: supply chains, energy) and an economy running above potential (Ỹ > 0 after the fiscal and monetary stimulus) push inflation above the target. The Fed still has to close a positive output gap; it can look through a cost shock only if the shock is temporary and expectations stay anchored, and looking through a second time risks its credibility (Lecture 15). In December 2020 the FOMC expected PCE inflation of 1.8% for 2021; it was 5.7%.",
       "points": [
        "Necessary: unanchored π^e makes inflation feed on itself; needs deep recession (Volcker)",
        "Anchored 2022–23: real fed funds peaked below 3% vs more than 9% in 1981",
        "Not sufficient: with π^e = 2%, ō > 0 and Ỹ > 0 still raise inflation",
        "Fed must still close a positive gap",
        "Look through only temporary shocks with anchored expectations; twice risks credibility",
        "Dec 2020 FOMC expected 1.8% PCE for 2021; actual 5.7%"
       ],
       "sheet": [
        "F20",
        "F09",
        "F19"
       ]
      }
     ]
    },
    {
     "n": 2,
     "stem": "Mester distinguished two kinds of forward guidance. What are they? Instead of giving forward guidance in normal times, she wants the Fed to explain its reaction function. What is a reaction function, and why would explaining it make monetary policy more effective?",
     "parts": [
      {
       "id": "",
       "q": "",
       "answer": "At the lower bound, forward guidance is a commitment to keep the policy rate low for longer, which lowers expected future short rates and so long-term rates when the policy rate can fall no further (Lecture 14, the August 2011 statement). In normal times it is a signal of what the Fed might do at its next meeting. A reaction function describes how the Fed sets its rate depending on how the economy evolves, as the Taylor rule does with inflation and the output gap (Lecture 13). Mester's reasons: when households, firms and markets understand how the Fed will react, they make better decisions; and asset prices then tell the Fed more about how markets read the data, because they no longer also reflect uncertainty about the Fed's reaction. Long-term rates also move as soon as new data come in, and the Fed avoids promises that tie its hands. The pandemic guidance, to keep the rate near zero until the labor market reached maximum employment and inflation was on track to exceed 2% for some time, was one reason the Fed reacted late to the inflation surge (Lecture 15); Mester wants such guidance to include escape clauses.",
       "points": [
        "At lower bound: commitment to keep rates low longer, lowering long rates (Aug 2011)",
        "In normal times: a signal about the next meeting",
        "Reaction function: how the Fed sets its rate as the economy evolves (like Taylor rule)",
        "Public understanding improves decisions; asset prices become more informative to Fed",
        "Long rates move with new data; Fed avoids hand-tying promises",
        "Pandemic guidance delayed reaction; she wants escape clauses"
       ],
       "sheet": [
        "F20",
        "F16",
        "F11"
       ]
      }
     ]
    },
    {
     "n": 3,
     "stem": "How does the Fed control the federal funds rate when reserves are ample? Why did it not return to the pre-2008 system when it started raising rates? What costs of a large balance sheet did Mester point to?",
     "parts": [
      {
       "id": "",
       "q": "",
       "answer": "With ample reserves, the supply of reserves crosses demand where the demand curve is flat, so the quantity of reserves does not move the rate. The Fed sets the rate through the interest it pays on reserves, with the overnight reverse repo rate as a floor for lenders that cannot earn interest on reserves (Lecture 14). Returning to scarce reserves would have required selling trillions of dollars of long-term assets. Costs: banks rely more on the Fed for liquidity and less on their own; with banks less active in overnight markets, reserves may not circulate in a crisis; and a large balance sheet creates political risks. When the interest paid on reserves exceeds what the Fed earns on its assets, the Fed makes losses and stops sending profits to the Treasury.",
       "points": [
        "Ample reserves: supply crosses flat part of demand; quantity doesn't move rate",
        "Rate set by interest on reserves; ON RRP rate is floor for non-banks",
        "Returning to scarcity required selling trillions of long-term assets",
        "Costs: banks rely on Fed for liquidity; reserves may not circulate in a crisis",
        "Political risks; losses when IOR exceeds asset earnings, no remittances to Treasury"
       ],
       "sheet": [
        "F20",
        "F13"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "L19",
   "title": "International Trade",
   "questions": [
    {
     "n": 1,
     "stem": "Two countries, East and West, produce apples and computers using only labor. East has 200 workers, each of whom can produce 120 apples or 12 computers a year. West has 600 workers, each of whom can produce 80 apples or 2 computers. In both countries people spend half of their income on each good. Measure all prices and wages in apples.",
     "parts": [
      {
       "id": "a",
       "q": "Which country has an absolute advantage in each good? Which has a comparative advantage in computers, and why?",
       "answer": "East has an absolute advantage in both goods (120 against 80 apples, 12 against 2 computers). A computer costs East 120/12 = 10 apples but West 80/2 = 40 apples, so East has the comparative advantage in computers and West in apples.",
       "points": [
        "East has absolute advantage in both (120 vs 80 apples; 12 vs 2 computers)",
        "Computer costs East 120/12 = 10 apples, West 80/2 = 40",
        "East comparative advantage in computers; West in apples"
       ],
       "nums": [
        {
         "label": "Opportunity cost of a computer in East (apples)",
         "value": 10,
         "tol": 0.15
        },
        {
         "label": "Opportunity cost of a computer in West (apples)",
         "value": 40,
         "tol": 0.6
        }
       ],
       "sheet": [
        "F25"
       ],
       "trap": "Confusing absolute advantage (more output per worker) with comparative advantage (lower opportunity cost)."
      },
      {
       "id": "b",
       "q": "Without trade, what are the price of a computer, the wage, and consumption of each good per worker in each country?",
       "answer": "The wage is the number of apples a worker can produce, and the price of a computer is what a worker gives up to make one. East: wage 120, price 10, consumption 60 apples and 60/10 = 6 computers. West: wage 80, price 40, consumption 40 apples and 40/40 = 1 computer.",
       "points": [
        "Wage = apples a worker can produce; price = apples given up per computer",
        "East: wage 120, price 10, consumes 60 apples and 6 computers",
        "West: wage 80, price 40, consumes 40 apples and 1 computer"
       ],
       "nums": [
        {
         "label": "East autarky price of a computer (apples)",
         "value": 10,
         "tol": 0.15
        },
        {
         "label": "East autarky wage (apples)",
         "value": 120,
         "tol": 1.8
        },
        {
         "label": "East consumption: apples per worker",
         "value": 60,
         "tol": 0.9
        },
        {
         "label": "East consumption: computers per worker",
         "value": 6,
         "tol": 0.1
        },
        {
         "label": "West autarky price of a computer (apples)",
         "value": 40,
         "tol": 0.6
        },
        {
         "label": "West autarky wage (apples)",
         "value": 80,
         "tol": 1.2
        },
        {
         "label": "West consumption: apples per worker",
         "value": 40,
         "tol": 0.6
        },
        {
         "label": "West consumption: computers per worker",
         "value": 1,
         "tol": 0.02
        }
       ],
       "sheet": [
        "F25"
       ]
      },
      {
       "id": "c",
       "q": "With free trade, each country specializes completely in the good in which it has a comparative advantage. What is the world price of a computer? What does a worker in each country earn and consume? Who gains?",
       "answer": "East makes 200 × 12 = 2,400 computers and West 600 × 80 = 48,000 apples, so p = 48,000/2,400 = 20 apples. Wages: East 12 × 20 = 240, West 80. East workers consume 120 apples and 6 computers, West workers 40 apples and 2 computers (check: 200 × 6 + 600 × 2 = 2,400 computers; 200 × 120 + 600 × 40 = 48,000 apples). Both gain although East is better at everything: East doubles its apples, West its computers, and the world produces a third more of both goods (48,000 apples and 2,400 computers instead of 36,000 and 1,800).",
       "points": [
        "East makes 2,400 computers, West 48,000 apples",
        "World price p = 48,000/2,400 = 20 apples",
        "Wages: East 12 × 20 = 240, West 80",
        "East consumes 120 apples + 6 computers; West 40 apples + 2 computers",
        "Both gain though East better at everything",
        "World output up a third: 48,000/2,400 vs 36,000/1,800"
       ],
       "nums": [
        {
         "label": "World price of a computer (apples)",
         "value": 20,
         "tol": 0.3
        },
        {
         "label": "East wage (apples)",
         "value": 240,
         "tol": 3.6
        },
        {
         "label": "West wage (apples)",
         "value": 80,
         "tol": 1.2
        },
        {
         "label": "East consumption: apples per worker",
         "value": 120,
         "tol": 1.8
        },
        {
         "label": "East consumption: computers per worker",
         "value": 6,
         "tol": 0.1
        },
        {
         "label": "West consumption: apples per worker",
         "value": 40,
         "tol": 0.6
        },
        {
         "label": "West consumption: computers per worker",
         "value": 2,
         "tol": 0.03
        }
       ],
       "sheet": [
        "F25"
       ]
      },
      {
       "id": "d",
       "q": "Suppose instead that goods cannot be traded but workers can move freely, and all of them move to East. What does each worker consume? Compared with free trade, who gains, who loses, and what happens to world output?",
       "answer": "With all 800 workers in East and half making each good, the world produces 48,000 apples and 4,800 computers; every worker earns 120 apples and consumes 60 apples and 6 computers. Workers born in West gain a lot (60 apples and 6 computers instead of 40 and 2); workers born in East are back at their autarky level and lose relative to free trade (60 apples instead of 120). World output of computers doubles, with the same apples. Trade follows comparative advantage; migration follows absolute advantage, moving workers to where they are most productive.",
       "points": [
        "800 workers in East, half per good: 48,000 apples, 4,800 computers",
        "Each worker earns 120, consumes 60 apples + 6 computers",
        "West-born gain (vs 40 + 2); East-born lose vs trade (60 vs 120 apples)",
        "World computers double, same apples",
        "Trade follows comparative advantage; migration follows absolute advantage"
       ],
       "nums": [
        {
         "label": "World computer output (computers)",
         "value": 4800,
         "tol": 70
        },
        {
         "label": "Consumption per worker: apples",
         "value": 60,
         "tol": 0.9
        },
        {
         "label": "Consumption per worker: computers",
         "value": 6,
         "tol": 0.1
        }
       ],
       "sheet": [
        "F25"
       ]
      }
     ]
    },
    {
     "n": 2,
     "stem": "Ricardo's argument implies that free trade raises GDP in every country.",
     "parts": [
      {
       "id": "a",
       "q": "Why does trade nevertheless create losers, and who are they?",
       "answer": "Trade moves labor demand like a new technology. It rises in industries with a comparative advantage, historically jobs with more cognitive, non-routine tasks (productivity effect), and falls in import-competing industries, historically jobs with more routine, manual tasks (displacement effect). Consumers gain from lower prices. The North–South example assumes that workers switch industries overnight. In reality moving and retraining are costly, so the losses fall on less-educated workers in particular places (rising imports from China may explain about a quarter of the fall in U.S. manufacturing employment from 1990 to 2007), while the gains are spread thinly over millions of consumers.",
       "points": [
        "Trade shifts labor demand like new technology",
        "Up in comparative-advantage, cognitive non-routine jobs (productivity effect)",
        "Down in import-competing, routine manual jobs (displacement effect)",
        "Model assumes overnight switching; moving and retraining are costly",
        "Losses concentrate on less-educated workers in particular places (China shock ~¼)",
        "Gains spread thinly over millions of consumers"
       ],
       "sheet": [
        "F28"
       ]
      },
      {
       "id": "b",
       "q": "Studies find that the winners' gains are usually larger than the losers' losses. Why, then, is trade so contested politically, and what does this imply for policy?",
       "answer": "The winners could compensate the losers and still come out ahead, but they rarely do. Sharing the gains, through a strong safety net and retraining, matters both for fairness and for keeping political support for trade, although economists do not yet know well how to design these programs.",
       "points": [
        "Winners could compensate losers and still gain, but rarely do",
        "Share gains via strong safety net and retraining",
        "Matters for fairness and political support for trade",
        "Economists don't yet know well how to design these programs"
       ],
       "sheet": [
        "F28"
       ]
      }
     ]
    },
    {
     "n": 3,
     "stem": "A 25% tariff on imported bicycles raises their U.S. price from $400 to $500. U.S. bicycle makers produce more, consumers buy fewer bicycles, and the government collects the tariff on the bicycles still imported. Assume that foreign sellers do not cut their price.",
     "parts": [
      {
       "id": "a",
       "q": "Which parts of the consumers' loss are transfers, and which part is a loss for the country as a whole?",
       "answer": "Consumers pay $100 more on each bicycle they still buy. On the bicycles U.S. firms already made, and as profit on the extra ones, that money goes to U.S. producers; on imported bicycles it goes to the government: transfers. The net loss, the deadweight loss, is two triangles: a production loss (U.S. firms now make bicycles at a cost between $400 and $500 that could be imported for $400) and a consumption loss (buyers who value a bicycle between $400 and $500 no longer buy one). In the doll example from class the net loss was 125, about 40% of the 320 gain from free trade; with straight-line curves it grows with the square of the tariff.",
       "points": [
        "Consumers pay $100 more per bicycle still bought",
        "Transfers: to U.S. producers (existing output, profit on extra) and government (imports)",
        "Deadweight loss = two triangles",
        "Production loss: U.S. making at $400–$500 what imports cost $400",
        "Consumption loss: buyers valuing $400–$500 stop buying",
        "Doll example: loss 125, ~40% of 320 gain; grows with tariff squared"
       ],
       "sheet": [
        "F26"
       ]
      },
      {
       "id": "b",
       "q": "Under what condition would foreigners pay part of a tariff? What did studies of the 2018 and 2025–26 U.S. tariffs find?",
       "answer": "Foreigners pay only if the price that foreign sellers receive falls. In 2018 it did not: foreign export prices did not fall, so the tariffs were paid in the United States. For the 2025–26 tariffs, U.S. importers paid about 90% of the tariff at the border; so far about a quarter of the tariff has reached consumer prices, and one study puts consumers' share of the burden at about 45%, with U.S. firms bearing the rest.",
       "points": [
        "Foreigners pay only if the price foreign sellers receive falls",
        "2018: foreign export prices did not fall; paid in the U.S.",
        "2025–26: U.S. importers paid ~90% at the border",
        "~¼ reached consumer prices so far; one study: consumers ~45%, U.S. firms rest"
       ],
       "sheet": [
        "F26"
       ],
       "trap": "Assuming the importer paying the government means foreigners bear the tariff."
      },
      {
       "id": "c",
       "q": "Why did the 2018 trade war cost the United States little, and what is the larger danger of trade wars?",
       "answer": "The 2018 losses were 0.04% to 0.1% of U.S. GDP, because the United States is relatively closed (imports are about 15% of GDP); even the total gains from trade are estimated at only 2% to 8% of GDP. The larger danger is political: the trade war of the 1930s eroded international cooperation and may have contributed, indirectly, to the onset of World War II.",
       "points": [
        "2018 losses 0.04%–0.1% of U.S. GDP",
        "U.S. relatively closed: imports ~15% of GDP",
        "Total gains from trade only 2%–8% of GDP",
        "Larger danger political: 1930s trade war eroded cooperation, maybe contributed to WWII"
       ],
       "sheet": [
        "F28",
        "F26"
       ]
      }
     ]
    },
    {
     "n": 4,
     "stem": "A country's GDP is $20 trillion. Consumption is $13.6 trillion, investment $3.6 trillion and government purchases $3.4 trillion; taxes net of transfers are $2.2 trillion. Income and transfers from abroad are zero, so the current account equals the trade balance.",
     "parts": [
      {
       "id": "a",
       "q": "Compute net exports and private, government and foreign saving, and show that they add up to investment. What share of the budget deficit does foreign saving finance?",
       "answer": "NX = 20 − 13.6 − 3.6 − 3.4 = −0.6: a trade deficit of $0.6 trillion, 3% of GDP. Private saving Y − T − C = 20 − 2.2 − 13.6 = 4.2; government saving T − G = 2.2 − 3.4 = −1.2 (a deficit of 6% of GDP); foreign saving IM − EX = 0.6. Check: 4.2 − 1.2 + 0.6 = 3.6 = I. Foreign saving finances half of the budget deficit; private saving in excess of investment (4.2 − 3.6 = 0.6) finances the other half. These shares are close to the U.S. in 2025: investment 18.0%, federal deficit 6.3% and trade deficit 3.0% of GDP.",
       "points": [
        "NX = 20 − 13.6 − 3.6 − 3.4 = −0.6: deficit, 3% of GDP",
        "Private saving Y − T − C = 4.2",
        "Government saving T − G = −1.2 (6% of GDP deficit)",
        "Foreign saving IM − EX = 0.6; sum 3.6 = I",
        "Foreign saving finances half the deficit; private S − I = 0.6 the other half"
       ],
       "nums": [
        {
         "label": "Net exports ($ trillion)",
         "value": -0.6,
         "tol": 0.01
        },
        {
         "label": "Private saving ($ trillion)",
         "value": 4.2,
         "tol": 0.06
        },
        {
         "label": "Government saving ($ trillion)",
         "value": -1.2,
         "tol": 0.02
        },
        {
         "label": "Foreign saving ($ trillion)",
         "value": 0.6,
         "tol": 0.01
        },
        {
         "label": "Share of budget deficit financed by foreign saving (%)",
         "value": 50,
         "tol": 1
        }
       ],
       "sheet": [
        "F27"
       ]
      },
      {
       "id": "b",
       "q": "How large is the net financial inflow this year (foreigners' net purchases of the country's assets)? A politician wants the country to run a trade surplus and attract more net foreign investment at the same time. Is that possible?",
       "answer": "$0.6 trillion: the current-account deficit is matched by a net financial inflow of the same size, as foreigners buy Treasury bonds, stocks, real estate and factories. Not possible: EX − IM = S − I, so a trade surplus means the country saves more than it invests and lends to the rest of the world on net. Individual flows can still go both ways.",
       "points": [
        "Net financial inflow $0.6 trillion, matching the current-account deficit",
        "Foreigners buy Treasuries, stocks, real estate, factories",
        "Not possible: EX − IM = S − I; surplus means net lending abroad",
        "Gross flows can still go both ways"
       ],
       "nums": [
        {
         "label": "Net financial inflow ($ trillion)",
         "value": 0.6,
         "tol": 0.01
        }
       ],
       "sheet": [
        "F27"
       ],
       "trap": "Thinking a country can run a trade surplus and a net financial inflow at once."
      },
      {
       "id": "c",
       "q": "A new tariff lowers imports but leaves national saving and investment unchanged. What happens to the trade deficit?",
       "answer": "Nothing: NX = S − I does not change, so exports must fall as much as imports (for example through retaliation or a stronger currency). The IMF finds that tariffs do little to the current account.",
       "points": [
        "Nothing: NX = S − I unchanged",
        "Exports fall as much as imports (retaliation, stronger currency)",
        "IMF: tariffs do little to the current account"
       ],
       "sheet": [
        "F27"
       ]
      },
      {
       "id": "d",
       "q": "The IMF estimates that a budget deficit of 2% of GDP raises the current-account deficit by about 0.5% of GDP. Suppose the government cuts its deficit from 6% to 4% of GDP. By this estimate, what is the new trade deficit, and what must happen to private saving minus investment?",
       "answer": "The trade deficit falls by about 0.5% of GDP, from 3% to about 2.5% (from $0.6 trillion to $0.5 trillion). Government saving rises by 2% of GDP ($0.4 trillion) but S − I rises by only 0.5%, so private saving minus investment must fall by about 1.5% of GDP ($0.3 trillion), for example because households save less when they pay higher taxes.",
       "points": [
        "Trade deficit falls ~0.5 point: 3% → ~2.5% of GDP ($0.6 → $0.5 trillion)",
        "Government saving rises 2% of GDP ($0.4 trillion)",
        "S − I rises only 0.5%, so private S − I falls ~1.5% ($0.3 trillion)",
        "E.g., households save less when paying higher taxes"
       ],
       "nums": [
        {
         "label": "New trade deficit (% of GDP)",
         "value": 2.5,
         "tol": 0.04
        },
        {
         "label": "New trade deficit ($ trillion)",
         "value": 0.5,
         "tol": 0.01
        },
        {
         "label": "Fall in private saving minus investment (% of GDP)",
         "value": 1.5,
         "tol": 0.03
        },
        {
         "label": "Fall in private saving minus investment ($ trillion)",
         "value": 0.3,
         "tol": 0.01
        }
       ],
       "sheet": [
        "F27"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "L20",
   "title": "Exchange Rates and International Finance",
   "questions": [
    {
     "n": 1,
     "stem": "A Big Mac costs $6.00 in the United States and 90 FC in country F, whose currency we call FC. The exchange rate is 25 FC per dollar. Take the United States as the home country.",
     "parts": [
      {
       "id": "a",
       "q": "Compute the real exchange rate in Big Macs and the dollar price of a Big Mac in F. By how much is the FC undervalued or overvalued, and what exchange rate would equalize the two prices?",
       "answer": "e = E × P/P^w = 25 × 6.00/90 ≈ 1.67 F Big Macs per U.S. Big Mac. The dollar price in F is 90/25 = $3.60, so the FC is undervalued by (6.00 − 3.60)/6.00 = 40%. The price-equalizing rate is 90/6.00 = 15 FC per dollar.",
       "points": [
        "e = E × P/P^w = 25 × 6/90 ≈ 1.67 F Big Macs",
        "Dollar price in F = 90/25 = $3.60",
        "FC undervalued by (6.00 − 3.60)/6.00 = 40%",
        "PPP rate = 90/6 = 15 FC per dollar"
       ],
       "nums": [
        {
         "label": "Real exchange rate e (F Big Macs per U.S. Big Mac)",
         "value": 1.67,
         "tol": 0.03
        },
        {
         "label": "Dollar price of a Big Mac in F ($)",
         "value": 3.6,
         "tol": 0.05
        },
        {
         "label": "FC undervaluation (%)",
         "value": 40,
         "tol": 0.6
        },
        {
         "label": "Price-equalizing exchange rate (FC per $)",
         "value": 15,
         "tol": 0.2
        }
       ],
       "sheet": [
        "F29"
       ]
      },
      {
       "id": "b",
       "q": "F is much poorer than the United States. Why can its currency look undervalued for decades?",
       "answer": "A Big Mac uses inputs that are not traded, such as labor and rent, and these are cheap where productivity and wages are low. In the class comparison, onions cost only about 20% more in Switzerland than in Taiwan, but Swiss labor more than twice as much and rent more than three times as much. Trade costs, taxes and firms' pricing power add to the gap. Adjusting for income shrinks it: in July 2025 the yuan was 40.9% undervalued on the raw index and 23.4% on the GDP-adjusted index.",
       "points": [
        "Big Mac uses nontraded inputs (labor, rent), cheap where productivity and wages are low",
        "Switzerland vs Taiwan: onions ~20% more, labor >2x, rent >3x",
        "Trade costs, taxes, pricing power add to the gap",
        "Income adjustment shrinks it: yuan 40.9% raw vs 23.4% GDP-adjusted (July 2025)"
       ],
       "sheet": [
        "F29"
       ]
      },
      {
       "id": "c",
       "q": "Over the next ten years, inflation is 8% a year in F and 3% in the United States. If relative PPP holds, what is the exchange rate after ten years? What happens to the real exchange rate and to the undervaluation?",
       "answer": "ΔE/E = π^w − π = 8% − 3% = 5% a year, so E ≈ 25 × 1.05^10 ≈ 40.7 FC per dollar. A Big Mac then costs about 90 × 1.08^10 ≈ 194 FC in F and 6.00 × 1.03^10 ≈ $8.06 in the United States, so e ≈ 40.7 × 8.06/194 ≈ 1.7, about unchanged. Relative PPP keeps the real exchange rate constant, not equal to one, so the FC stays about 40% undervalued.",
       "points": [
        "ΔE/E = π^w − π = 8% − 3% = 5% a year",
        "E ≈ 25 × 1.05^10 ≈ 40.7 FC per dollar",
        "Big Mac ≈ 194 FC in F, ≈ $8.06 in U.S.",
        "e ≈ 40.7 × 8.06/194 ≈ 1.7, about unchanged",
        "Relative PPP keeps e constant, not one: FC stays ~40% undervalued"
       ],
       "nums": [
        {
         "label": "Exchange rate after ten years (FC per $)",
         "value": 40.7,
         "tol": 0.6
        },
        {
         "label": "Big Mac price in F after ten years (FC)",
         "value": 194,
         "tol": 3
        },
        {
         "label": "U.S. Big Mac price after ten years ($)",
         "value": 8.06,
         "tol": 0.12
        },
        {
         "label": "Real exchange rate after ten years",
         "value": 1.7,
         "tol": 0.05
        },
        {
         "label": "FC undervaluation after ten years (%)",
         "value": 40,
         "tol": 1
        }
       ],
       "sheet": [
        "F29"
       ],
       "trap": "Thinking relative PPP pushes the real exchange rate to 1; it only keeps it constant."
      },
      {
       "id": "d",
       "q": "Suppose instead that F grows fast and after ten years the exchange rate is only 35 FC per dollar, with the same inflation rates. What happened to the real exchange rate, and which explanation from class fits? Which country is the classic example?",
       "answer": "e = 35 × 8.06/194 ≈ 1.45: the dollar's real exchange rate fell by about 13%, a real appreciation of the FC. The FC lost only about 3.4% a year against the dollar although F's inflation was 5 points higher, and its undervaluation shrinks to about 31%. In a fast-growing country wages and the prices of nontraded goods catch up, so its real exchange rate appreciates. Japan, 1975–1995: relative PPP predicted a dollar depreciation of about 2 points a year against the yen, but the dollar fell about 5.7% a year, from about 297 to 94 yen.",
       "points": [
        "e = 35 × 8.06/194 ≈ 1.45: dollar's real rate fell ~13%",
        "Real appreciation of the FC; FC lost only ~3.4% a year",
        "Undervaluation shrinks to ~31%",
        "Fast growth: wages and nontraded prices catch up (Balassa–Samuelson)",
        "Japan 1975–95: dollar fell ~5.7%/yr, 297 to 94 yen, vs ~2 predicted"
       ],
       "nums": [
        {
         "label": "Real exchange rate after ten years",
         "value": 1.45,
         "tol": 0.03
        },
        {
         "label": "Fall in dollar's real exchange rate (%)",
         "value": 13,
         "tol": 0.5
        },
        {
         "label": "Annual FC depreciation against $ (%)",
         "value": 3.4,
         "tol": 0.1
        },
        {
         "label": "FC undervaluation after ten years (%)",
         "value": 31,
         "tol": 0.5
        }
       ],
       "sheet": [
        "F29"
       ]
      }
     ]
    },
    {
     "n": 2,
     "stem": "Take the United States as the home country, so E is yen per dollar. By uncovered interest parity, E_t = E^e_{t+1}/[1 − (i − i_FC)].",
     "parts": [
      {
       "id": "a",
       "q": "U.S. and Japanese one-year interest rates are both 1%, and markets expect the dollar to be worth ¥120 next year. The Fed unexpectedly raises the U.S. rate to 4% for one year; the rate expected for next year stays at ¥120. What happens to the dollar today, and what do investors now expect over the coming year?",
       "answer": "Before the news, E = ¥120 (no interest gap). After it, E_t = 120/(1 − 0.03) ≈ ¥123.7: the dollar jumps by about 3% today, with no change in the expected future rate. From this higher level it is expected to fall about 3% back to ¥120 over the year, which makes up for the 3-point lower interest rate on yen bonds.",
       "points": [
        "Before: E = ¥120 (no interest gap)",
        "After: E = 120/(1 − 0.03) ≈ ¥123.7, dollar jumps ~3% today",
        "Expected future rate unchanged",
        "Dollar expected to fall ~3% back to ¥120, offsetting yen bonds' lower rate"
       ],
       "nums": [
        {
         "label": "Dollar today after the rate hike (¥ per $)",
         "value": 123.7,
         "tol": 0.3
        },
        {
         "label": "Jump in the dollar today (%)",
         "value": 3,
         "tol": 0.1
        }
       ],
       "sheet": [
        "F30"
       ],
       "trap": "Saying the dollar is expected to appreciate over the year; it jumps now, then is expected to depreciate."
      },
      {
       "id": "b",
       "q": "From January 2021 to mid-2024 the gap between U.S. and Japanese 10-year yields widened and the dollar rose from ¥104 to ¥158. Yet UIP says that when the U.S. rate is higher, the dollar is expected to depreciate. How can both be true?",
       "answer": "UIP pins down the expected change from today's rate, not the path of the rate. News that widens the gap makes the dollar jump at once; between the jumps it is expected to drift down. From 2021 to 2024 markets kept learning that U.S. rates would go higher or stay high longer than they had thought (in December 2021 Fed policymakers expected 0.9% at the end of 2022; the rate ended 2022 at 4.25–4.50%), while the Bank of Japan kept its rate below zero until March 2024. A gap expected to last many years gives a large jump: a 3-point gap expected for ten years raises the dollar by about 36%.",
       "points": [
        "UIP pins expected change from today's rate, not the path",
        "Gap-widening news makes the dollar jump; between jumps it drifts down",
        "Repeated news of higher-for-longer U.S. rates (expected 0.9%, got 4.25–4.50%)",
        "BoJ kept rate below zero until March 2024",
        "3-point gap expected for ten years raises dollar ~36%"
       ],
       "sheet": [
        "F30"
       ]
      },
      {
       "id": "c",
       "q": "Applied over ten years with 10-year yields, UIP implies that markets expect the exchange rate E^e_{t+10} = E_t × [(1 + i_FC)/(1 + i)]^10. In October 2026 the U.S. 10-year yield was 5.1%, Japan's 2.8%, and the dollar was at ¥158. What rate must markets expect in ten years? In July 2024 the same calculation gave ¥115. How do you interpret the change?",
       "answer": "158 × (1.028/1.051)^10 ≈ ¥127, up from ¥115 in July 2024 and ¥94 in January 2021. The gap has narrowed but the dollar has not fallen, so simple UIP needs a much weaker yen in the long run. The more plausible reading is a higher risk premium ρ on yen assets: with E_t = E^e_{t+1}/[1 − (i − i_FC + ρ)], if Japanese yields rise because investors demand more compensation for risk (the Bank of Japan is buying fewer bonds, and the government has expanded spending with debt above 200% of GDP), i_FC and ρ rise together and the yen does not gain.",
       "points": [
        "158 × (1.028/1.051)^10 ≈ ¥127",
        "Up from ¥115 (July 2024) and ¥94 (Jan 2021)",
        "Gap narrowed but dollar didn't fall: simple UIP needs weaker long-run yen",
        "More plausible: higher risk premium ρ on yen assets",
        "BoJ buying fewer bonds, debt >200% of GDP: i_FC and ρ rise together"
       ],
       "nums": [
        {
         "label": "Expected exchange rate in ten years (¥ per $)",
         "value": 127,
         "tol": 1.9
        }
       ],
       "sheet": [
        "F30"
       ]
      }
     ]
    },
    {
     "n": 3,
     "stem": "The Fed raises interest rates to fight inflation while other central banks keep theirs unchanged.",
     "parts": [
      {
       "id": "a",
       "q": "Besides consumption and investment, through which channel does this lower U.S. output? What does that imply for the slope of the IS curve?",
       "answer": "A higher nominal rate raises the real rate (inflation is sticky), attracts foreign investors and appreciates the dollar. With sticky prices the real exchange rate e = E × P/P^w rises too: U.S. goods become more expensive abroad and foreign goods cheaper at home, so net exports fall. Output falls more for a given rate increase, because the interest sensitivity b̄ now includes the response of net exports as well as that of consumption and investment: the open-economy IS curve is flatter.",
       "points": [
        "Higher rate attracts foreign investors, appreciates the dollar",
        "Sticky prices: real exchange rate e rises too",
        "U.S. goods dearer abroad, imports cheaper: net exports fall",
        "b̄ includes net exports response: open-economy IS curve flatter"
       ],
       "sheet": [
        "F31",
        "F30"
       ]
      },
      {
       "id": "b",
       "q": "Why did U.S. net exports respond to the dollar's rise of the early 1980s only with a delay?",
       "answer": "Buyers switch suppliers slowly. The real value of the dollar rose about 40% from 1980 Q3 to 1985 Q1, but net exports, about −0.5% of GDP in 1980, fell to −3.1% only by 1987 Q2, two years after the dollar's peak, and recovered to −0.5% in 1991 as the dollar fell.",
       "points": [
        "Buyers switch suppliers slowly",
        "Real dollar rose ~40% from 1980 Q3 to 1985 Q1",
        "Net exports −0.5% (1980) to −3.1% only by 1987 Q2, two years after peak",
        "Recovered to −0.5% in 1991 as the dollar fell"
       ],
       "sheet": [
        "F31"
       ]
      },
      {
       "id": "c",
       "q": "Why is a floating exchange rate both a source of unwanted fluctuations and an automatic stabilizer?",
       "answer": "Source of shocks: if the ECB raises its rate, the dollar depreciates and U.S. net exports rise, a positive demand shock for the United States (the international transmission of monetary policy). Stabilizer: if a competitor becomes more productive, U.S. net exports fall, demand for dollars falls and the dollar depreciates, which restores part of the lost competitiveness. Both matter most for small open economies.",
       "points": [
        "Shock source: ECB hike depreciates dollar, U.S. net exports rise",
        "International transmission of monetary policy",
        "Stabilizer: more productive competitor lowers NX and dollar demand, dollar depreciates",
        "Depreciation restores part of lost competitiveness",
        "Both matter most for small open economies"
       ],
       "sheet": [
        "F31"
       ]
      }
     ]
    },
    {
     "n": 4,
     "stem": "A small European country pegs its currency to the euro and allows free capital flows. Its economy slides into recession while the euro area booms and the ECB raises interest rates.",
     "parts": [
      {
       "id": "a",
       "q": "What does uncovered interest parity imply for the country's interest rate? What changes once markets start to expect a devaluation?",
       "answer": "With a credible peg, E^e_{t+1} = E_t, so UIP gives i = i_FC: the country must follow the ECB up although its recession calls for lower rates. Once markets expect a devaluation, it must pay a premium on top of the anchor's rate: in 1992 the UK's base rate stood at 10%, above German rates, in a recession, and on September 16 the Bank of England raised it to 12% and announced 15%.",
       "points": [
        "Credible peg: E^e = E, so UIP gives i = i_FC",
        "Must follow ECB up despite recession",
        "Expected devaluation: must pay a premium over anchor rate",
        "UK 1992: base rate 10% in recession; Sept 16 raised to 12%, announced 15%"
       ],
       "sheet": [
        "F31",
        "F30"
       ]
      },
      {
       "id": "b",
       "q": "What are its options under the policy trilemma?",
       "answer": "It can have at most two of monetary autonomy, a stable exchange rate and free capital flows. It can keep the peg and free capital flows and accept high rates; impose capital controls (Spain, Ireland and Portugal briefly did in 1992); or float and regain its monetary policy. The UK was forced out of the ERM; the devaluation let the Bank of England cut rates, made exports cheaper and was followed by a recovery.",
       "points": [
        "At most two of: monetary autonomy, stable exchange rate, free capital flows",
        "Keep peg and free flows, accept high rates",
        "Impose capital controls (Spain, Ireland, Portugal in 1992)",
        "Float and regain monetary policy",
        "UK forced out of ERM: cut rates, cheaper exports, recovery"
       ],
       "sheet": [
        "F31"
       ]
      },
      {
       "id": "c",
       "q": "Why is betting against the peg attractive to speculators, and how can their bet make the devaluation self-fulfilling? Use the United Kingdom in 1992 as an example.",
       "answer": "The bet is one-sided: if the peg held, Soros's fund would lose about 1%; if it broke, the pound would fall 18–20%. Shorting the pound (borrowing pounds and selling them for marks) adds to the selling pressure and drains reserves, and by UIP an expected devaluation lowers the currency's value today, so doubts feed on themselves. The pound fell about 15% against the mark; the UK lost about £3.4 billion defending it, and the fund reportedly made more than $1 billion.",
       "points": [
        "One-sided bet: lose ~1% if peg holds, gain 18–20% if it breaks",
        "Shorting pound adds selling pressure, drains reserves",
        "By UIP expected devaluation lowers value today: doubts feed on themselves",
        "Pound fell ~15% vs mark; UK lost ~£3.4 billion; fund made >$1 billion"
       ],
       "sheet": [
        "F31",
        "F32"
       ]
      }
     ]
    },
    {
     "n": 5,
     "stem": "Fixed exchange rates can come under pressure in both directions.",
     "parts": [
      {
       "id": "a",
       "q": "Why does a country that pegs its currency while its inflation stays above its anchor's eventually face a currency crisis?",
       "answer": "With E fixed, Δe/e = π − π^w > 0: a real appreciation, so imports rise and exports fall. Demand for the home currency falls and the central bank sells reserves to defend the peg. Once markets doubt that the reserves suffice, an expected devaluation lowers the currency's value today (UIP), reserves drain faster and the peg breaks: gradually, then suddenly.",
       "points": [
        "With E fixed, Δe/e = π − π^w > 0: real appreciation",
        "Imports rise, exports fall; demand for home currency falls",
        "Central bank sells reserves to defend",
        "Doubts about reserves: expected devaluation lowers value today (UIP)",
        "Reserves drain faster, peg breaks: gradually, then suddenly"
       ],
       "sheet": [
        "F32",
        "F31"
       ]
      },
      {
       "id": "b",
       "q": "Why do currency crises that come with a sudden stop usually cause deep recessions?",
       "answer": "In a sudden stop foreign lenders pull out, so the current-account deficit must close at once and spending and output collapse; the depreciation raises the value of debts in dollars, and a banking crisis often follows. Indonesia's current account swung from −3.4% of GDP in 1996 to +4.3% in 1998, when real GDP fell 13.1%; Argentina's from −3.2% (2000) to +9.0% (2002), when GDP fell 10.9%.",
       "points": [
        "Foreign lenders pull out: current-account deficit must close at once",
        "Spending and output collapse",
        "Depreciation raises value of dollar debts; banking crisis often follows",
        "Indonesia CA −3.4% (1996) to +4.3% (1998), GDP −13.1%",
        "Argentina −3.2% (2000) to +9.0% (2002), GDP −10.9%"
       ],
       "sheet": [
        "F32"
       ]
      },
      {
       "id": "c",
       "q": "From 2011 to 2015 Switzerland defended a floor against the euro under the opposite pressure. Why could the Swiss National Bank defend the floor without running out of reserves, and why did it still give it up?",
       "answer": "To keep the franc from rising, the SNB sells francs for euros, and it can create francs without limit. But when the ECB moved toward bond purchases in 2014, demand for francs rose, the SNB had to buy ever more euros, and its fast-growing balance sheet and the inflation risk made the commitment less credible. It dropped the floor without warning on January 15, 2015, and the franc gained about 16% against the euro in a day.",
       "points": [
        "To stop franc rising, SNB sells francs for euros",
        "It can create francs without limit",
        "ECB moving to bond purchases (2014) raised franc demand; SNB bought ever more euros",
        "Fast-growing balance sheet and inflation risk reduced credibility",
        "Dropped floor Jan 15, 2015; franc +16% vs euro in a day"
       ],
       "sheet": [
        "F32"
       ],
       "trap": "Saying the SNB ran out of reserves; resisting appreciation needs francs, which it can print."
      }
     ]
    },
    {
     "n": 6,
     "stem": "In June 2007 Greece paid 4.80% on 10-year bonds, barely more than Germany's 4.56%; in February 2012 it paid 29.2%. In October 2026 France paid 4.89%, against 3.42% for Germany.",
     "parts": [
      {
       "id": "a",
       "q": "Why did risk premia on Greek and other southern European debt rise so much in 2010–12, and why could these countries not restore competitiveness by devaluing, as the UK did in 1992?",
       "answer": "With the euro, interest rates in the south fell to German levels and borrowing boomed, largely for housing and a larger public sector rather than productive investment: Greece's current-account deficit averaged about 9% of GDP in 2003–07, and its unit labor costs nearly doubled by 2011. Inside the euro E is fixed, so inflation above Germany's is a real appreciation that cannot be undone by devaluing; competitiveness returns only through slower wage and price growth or faster productivity growth. With high debt and weak growth, markets priced in default and exit, and the higher rates made default more likely: expectations of default can cause default.",
       "points": [
        "Euro brought German-level rates; borrowing boomed for housing and public sector",
        "Greece CA deficit ~9% of GDP (2003–07); unit labor costs nearly doubled by 2011",
        "Fixed E in euro: higher inflation is real appreciation, no devaluation",
        "Competitiveness only via slower wages/prices or faster productivity",
        "High debt, weak growth: default/exit priced in; expectations of default cause default"
       ],
       "sheet": [
        "F32",
        "F31"
       ]
      },
      {
       "id": "b",
       "q": "Why did Greece stay in the euro in 2015?",
       "answer": "Leaving would have restored monetary policy and a depreciation. But Greece could not have borrowed abroad for some time while its primary budget was barely balanced (+0.2% of GDP in 2014, −2.3% in 2015, a figure that includes support for banks), and deposits, already down from about €238 billion at the end of 2009 to €148 billion in January 2015, would have fled at the prospect of conversion into drachmas. Most Greeks wanted an end to austerity, not to the euro.",
       "points": [
        "Leaving would restore monetary policy and depreciation",
        "But no foreign borrowing for a while; primary budget barely balanced (+0.2%, −2.3%)",
        "Deposits (€238 billion → €148 billion) would flee drachma conversion",
        "Most Greeks wanted an end to austerity, not the euro"
       ],
       "sheet": [
        "F32"
       ]
      },
      {
       "id": "c",
       "q": "Why would it be harder for the ECB to come to France's rescue today than it was to end the crisis in 2012?",
       "answer": "In 2012 Draghi's \"whatever it takes,\" backed by unlimited bond purchases for countries in a European program (OMT), made the ECB a lender of last resort for governments, and yields fell without the program ever being used. France's spread over Germany (147 basis points in October 2026, against about 55 from 2022 to May 2024) reflects its own budget: a primary deficit every year since 2002 (about 3% of GDP in 2026), debt of about 116% of GDP, and r − g that rose from −3.9 points in 2020 to about +2. Once the debt is refinanced at today's rates, keeping the debt ratio constant takes a primary surplus of about (r − g) × B/Y ≈ 0.02 × 1.16 ≈ 2.3% of GDP, an adjustment of about 5% of GDP. The ECB's backstop is for unwarranted spreads in countries with sustainable finances, and buying without conditions would reward the policies that caused the problem, so the ECB is expected to demand a fiscal program first.",
       "points": [
        "2012: Draghi's 'whatever it takes' + OMT made ECB lender of last resort; never used",
        "France spread 147 bp (Oct 2026) vs ~55 (2022–May 2024) reflects own budget",
        "Primary deficit every year since 2002 (~3%), debt ~116%, r − g ≈ +2",
        "Stabilizing needs surplus ≈ 0.02 × 1.16 ≈ 2.3% of GDP: ~5% adjustment",
        "Backstop only for unwarranted spreads with sustainable finances; ECB wants fiscal program"
       ],
       "nums": [
        {
         "label": "Primary surplus needed to stabilize France's debt (% of GDP)",
         "value": 2.3,
         "tol": 0.05
        },
        {
         "label": "Required fiscal adjustment (% of GDP)",
         "value": 5,
         "tol": 0.3
        }
       ],
       "sheet": [
        "F32",
        "F23"
       ]
      }
     ]
    }
   ]
  }
 ]
};
