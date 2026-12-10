import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'cash-isa-changes',
  group: 'isa',
  order: 32,
  mini: { kind: 'mini:cash-overflow' },
  related: ['cash-isa-limit', 'isa-over-65', 'stocks-and-shares-isa-cash', 'isa-transfer'],
  sources: ['leg_si_1218', 'gov_tfs24', 'gov_budget26', 'leg_si_1018', 'gov_tfs19', 'gov_tfs22', 'leg_isa_regs', 'leg_fa26_s5'],
  slug: 'cash-isa-changes',
  nav: 'Cash ISA changes 2027',
  card: 'The April 2027 reform from announcement to revocation: dates, what was planned, what stays and what still changes.',
  title: 'Cash ISA Changes April 2027: Rules, Dates and Tax Effect',
  description: 'Cash ISA changes for April 2027: the £12,000 limit, transfer ban and 22% charge of SI 2026/1018 were revoked by SI 2026/1218. What stays and what changes.',
  h1: 'Cash ISA changes from April 2027: made law, then revoked',
  intro: 'The cash ISA changes due in April 2027 were announced in the November 2025 Budget, became law in September 2026 and were scrapped at the October 2026 Budget. This guide goes through what was planned, how it was undone, and what still changes for savers on 6 April 2027.',
  resume: (h) => {
    const B = h.y(h.Y2).isa, R = h.P.reform, R2 = h.y(h.Y2).savingsRates;
    return `The cash ISA changes planned for 6 April 2027 will not happen. SI 2026/1018, made on ${h.date(R.isaRegsMade)}, would have capped cash ISA payments at ${h.m(R.scrappedCashUnder65)} a year for anyone 64 or under, stopped under-65s from moving money out of stocks and shares ISAs into cash, and put a ${h.pc(R.scrappedCashCharge)} charge on interest from cash held in investment ISAs. The Budget of ${h.date(R.budget2026)} dropped the plan and SI 2026/1218, made on ${h.date(R.revokingRegsMade)}, revokes those regulations before they start. In ${h.Y2} the cash ISA limit is still ${h.m(B.overall)} at any age, transfers into cash stay open and cash in an investment ISA earns interest free of any charge. What does change on 6 April 2027 is the tax on interest outside ISAs: the Budget announced savings rates of ${h.pc(R2.basic)}, ${h.pc(R2.higher)} and ${h.pc(R2.additional)}, to be legislated in the Finance Bill 2026-27.`;
  },
  faqs: (h) => [
    { q: 'Do the April 2027 ISA rules affect cash I already hold in a cash ISA?', a: 'No, and they never would have. The planned rules only limited new payments in, and they have now been revoked anyway. Money in cash ISAs stays where it is, its interest remains free of income tax, and it can still be moved between cash ISAs by transfer without using any allowance.' },
    { q: 'Was the cash ISA reform passed by Parliament or only announced?', a: `Both, in turn. SI 2026/1018 was made on ${h.date(h.P.reform.isaRegsMade)} and laid before Parliament under the negative procedure, so it was law waiting to start. SI 2026/1218, made on ${h.date(h.P.reform.revokingRegsMade)} and laid the next day, revokes it with effect from 6 April 2027, the date it would have started. Nothing from it ever applied.` },
    { q: 'Why did the government drop the cash ISA cut?', a: 'The Budget of 28 October 2026 and HMRC newsletter 24 announce the decision to keep the £20,000 cash ISA limit and to revoke the No. 2 Regulations, without the long argument of the original plan. The government said it would instead look at a new incentive for people who invest in a stocks and shares ISA for the first time.' },
    { q: 'Do the 2027 changes apply to Junior ISAs and Lifetime ISAs?', a: `The Junior ISA keeps its ${h.m(h.y(h.Y2).isa.junior)} limit and the Lifetime ISA its ${h.m(h.y(h.Y2).isa.lisa)} limit and 25% bonus. One Lifetime ISA rule did change: since ${h.date(h.P.lisa.overCapFrom)} a first-home withdrawal above the ${h.m(h.P.lisa.priceCap)} price cap bears a ${h.pc(h.P.lisa.overCapCharge)} charge instead of 25%. A First Time Buyer ISA is planned for April 2029.` },
  ],
  body: (h) => {
    const B = h.y(h.Y2).isa, A = h.y(h.Y1).isa, R = h.P.reform, Y = h.y(h.Y2);
    const timeline: Array<[string, string]> = [
      [h.date(R.budget), 'Budget: cash ISA limit of £12,000 under 65 from April 2027 announced; allowances frozen until April 2031'],
      [h.date(R.financeActAssent), 'Finance Act 2026 receives Royal Assent, writing savings rates of 22, 42 and 47% for 2027/28 into law'],
      [h.date('2026-06-23'), 'Government announces the anti-avoidance rules: transfer ban, 22% charge, money market fund test'],
      [h.date(R.isaRegsMade), 'SI 2026/1018 made, to take effect on 6 April 2027'],
      [h.date(R.isaRegsLaid), 'SI 2026/1018 laid before Parliament'],
      [h.date(R.budget2026), 'Budget 2026: £20,000 cash limit kept, SI 2026/1018 to be revoked, savings rates for 2027/28 set at 24, 44 and 49%'],
      [h.date(R.revokingRegsMade), 'SI 2026/1218 made: regulation 12 revokes SI 2026/1018'],
      [h.date(R.plannedStart), 'Start of 2027/28: no new cash ISA rules; the higher savings rates apply once legislated'],
    ];
    const incomes = [18000, 30000, 45000, 60000, 130000];
    const extra = B.overall - R.scrappedCashUnder65, rate = 0.04;
    const rows = incomes.map((inc) => [h.m(inc), ...[1, 3, 5].map((n) => h.m2(h.tax(h.Y2, inc, extra * n * rate).tax))]);
    return `<h2>Cash ISA changes that were planned for April 2027</h2>
<h3>A cash ceiling inside the £20,000</h3>
<p>Until 5 April 2027, the ${h.m(A.overall)} ISA allowance can be split in any proportion, including all in cash. ${h.src('leg_si_1018', 'SI 2026/1018')} would have amended regulation 4ZA of the ${h.src('leg_isa_regs', 'ISA Regulations 1998')} to add a second ceiling of ${h.m(R.scrappedCashUnder65)} on cash ISA payments for anyone 64 or under on 5 April, the last day of the tax year. Savers aged 65 or over would have kept ${h.m(B.overall)} in cash. Providers were to treat cash paid above the ceiling as an invalid subscription to be repaired, in the same way as money paid above the overall limit.</p>
<h3>No transfers from investment ISAs into cash under 65</h3>
<p>Without a second rule, a saver could have paid ${h.m(B.overall)} into a stocks and shares ISA, left it in cash and moved it to a cash ISA days later. Regulation 21 was to be amended so that such a transfer was only possible for someone 65 or over at the end of the tax year. The revocation keeps transfers in both directions open at any age, so a saver nearing a big purchase can still move investments back into cash inside the shelter, within the usual 30 days, without using any of the year's allowance.</p>
<h3>A flat charge on cash held in investment ISAs</h3>
<p>A new regulation 22A would have made the ISA manager pay HMRC a flat ${h.pc(R.scrappedCashCharge)} of any interest on cash deposits in a stocks and shares or innovative finance ISA, at every age. The rate was described as representative of the basic savings rate for ${h.Y2}. It falls with the rest of the No. 2 Regulations, as the ${h.a('stocks-and-shares-isa-cash', 'page on cash inside a stocks and shares ISA')} shows.</p>
<h3>Money market funds and flexible ISAs</h3>
<p>Two smaller rules went with them. Money market funds were to become a named qualifying investment for stocks and shares ISAs, but could not make up all of the non-cash investments in the account. And money put back into a flexible cash ISA after a withdrawal could not have taken an under-65 saver above the cash ceiling. Neither applies now; the ${h.a('flexible-isa', 'flexible ISA page')} has the rules that do.</p>
<h2>How the reform was reversed</h2>
${h.table(['Date', 'Step'], timeline, 'From announcement to revocation. Dates from the Budget documents, the Finance Act 2026, SI 2026/1018, HMRC newsletter 24 and SI 2026/1218.')}
<p>The draft regulations went through a ${h.src('gov_isa_regs_consult', 'technical consultation')} in the summer of 2026, after the ${h.src('gov_tfs22', 'HMRC newsletter of June 2026')} had set out the transfer ban, the charge and the money market fund test, and the ${h.src('gov_tfs19', 'newsletter of November 2025')} had confirmed the freeze of the overall, Lifetime and Junior limits until April 2031. The made regulations were laid in September. On ${h.date(R.budget2026)}, the ${h.src('gov_budget26', 'Budget')} announced that the annual cash ISA limit of ${h.m(B.overall)} would be kept, and ${h.src('gov_tfs24', 'HMRC newsletter 24')} told ISA managers the No. 2 Regulations would be revoked.</p>
<p>${h.src('leg_si_1218', 'The Individual Savings Account (Amendment and Revocation) Regulations 2026, SI 2026/1218')}, do this in regulation 12. They were made on ${h.date(R.revokingRegsMade)}, laid on ${h.date(R.revokingRegsLaid)} and come into force on 6 April 2027. The rest of that instrument is about how ISA managers report to HMRC: new reporting periods, annual returns and a report for each subscription, which apply from the 2028/29 tax year. It also pushes back to 6 April 2028 the start of one change made in 2025 to how ISA managers report. None of that alters what a saver may pay in.</p>
<h2>What the scrapped cut would have cost, and the tax that remains</h2>
<p>The cut would not have taxed anyone directly. Its effect would have come through savings an under-65 saver could no longer put into a cash ISA: ${h.m(extra)} a year for someone who fills the whole allowance with cash. The table shows the tax that money would have drawn in an ordinary account at ${h.pc(rate)}, at the ${h.Y2} rates. With the U-turn it can stay in a cash ISA, so this is the tax avoided.</p>
${h.table(['Other income', 'Tax after 1 year', 'After 3 years', 'After 5 years'], rows, `Yearly tax on the interest of ${h.m(extra)} a year that would have been pushed out of cash ISAs, earning ${h.pc(rate)} without compounding, at the ${h.Y2} rates announced at Budget 2026 and allowances held constant. No other taxable interest assumed. Worked out by the engine of this site.`, ['l', 'r', 'r', 'r'])}
<p>For a basic rate taxpayer on ${h.m(30000)}, ${h.m(extra)} produces ${h.m(extra * rate)} of interest after one year, well inside the ${h.m(Y.psa.basic)} allowance. Tax only starts once the pile outside the ISA is large enough for its interest to pass the allowance. A higher rate taxpayer has only ${h.m(Y.psa.higher)} of allowance, so tax would have appeared sooner and at ${h.pc(Y.savingsRates.higher)}. At ${h.m(130000)} there is no allowance at all and every pound of interest outside an ISA is taxed at ${h.pc(Y.savingsRates.additional)}.</p>
<p>Those rates are the part of the 2027 story that still goes ahead. The ${h.src('leg_fa26_s5', 'Finance Act 2026, section 5')} already sets ${h.pc(Y.savingsRatesInLaw.basic)}, ${h.pc(Y.savingsRatesInLaw.higher)} and ${h.pc(Y.savingsRatesInLaw.additional)} for ${h.Y2}; the October 2026 Budget announced a further two points, to ${h.pc(Y.savingsRates.basic)}, ${h.pc(Y.savingsRates.higher)} and ${h.pc(Y.savingsRates.additional)}, to be legislated in the Finance Bill 2026-27. The Personal Savings Allowance and the ${h.m(Y.startingRateLimit)} starting rate for savings stay the same. The ${h.a('savings-tax-rates-2027', 'page on the 2027/28 savings rates')} has the detail.</p>
<h2>What stays the same on 6 April 2027</h2>
<p>The overall allowance stays at ${h.m(B.overall)} for every adult and, under the freeze announced in November 2025, until April 2031. Any part of it can go into cash. The Lifetime ISA keeps its ${h.m(B.lisa)} yearly limit inside that total, and the Junior ISA keeps its own ${h.m(B.junior)}. Interest earned inside any ISA remains outside income tax whatever the balance. Cash ISA balances can be moved between providers, and money can move from a stocks and shares ISA into cash, at any age.</p>
<h2>Other ISA news from the October 2026 Budget</h2>
<p>Two other announcements matter to savers. Since ${h.date(h.P.lisa.overCapFrom)}, a first-time buyer who uses a Lifetime ISA for a home above ${h.m(h.P.lisa.priceCap)} pays a ${h.pc(h.P.lisa.overCapCharge)} withdrawal charge rather than 25%, which takes back the bonus but no longer part of their own savings; the ${h.a('lifetime-isa-house-price-limit', 'page on the Lifetime ISA price cap')} works it out. And a First Time Buyer ISA is planned for ${h.date(h.P.ftbIsa.launch)}: up to ${h.m(h.P.ftbIsa.annual)} a year, a ${h.pc(h.P.ftbIsa.bonusRate)} bonus capped at ${h.m(h.P.ftbIsa.bonusCap)} in all, the same ${h.m(h.P.ftbIsa.priceCap)} price cap, and no transfers from Lifetime ISAs. Its regulations have not been published yet, so it is an announcement rather than a rule. None of this says what any individual ought to do: the right mix of cash and investments depends on circumstances this site does not assess.</p>
<p>The main income tax rates for ${h.Y2} and the Scottish rates for that year are still to be set. To compare a cash ISA and a taxable account for your own balance, income and rate in both years, use the ${h.a('home', 'main calculator')}.</p>`;
  },
});
