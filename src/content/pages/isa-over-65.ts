import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'isa-over-65',
  group: 'isa',
  order: 33,
  tool: { kind: 'mini:over65' },
  related: ['cash-isa-limit', 'cash-isa-changes', 'savings-tax-pensioners', 'isa-transfer'],
  sources: ['leg_si_1218', 'gov_tfs24', 'leg_si_1018', 'gov_stats'],
  slug: 'isa-over-65',
  nav: 'ISAs over 65',
  card: 'The cash ISA limit at 65 and over in 2027/28, what the scrapped age test would have done, and the tax an ISA saves in retirement.',
  title: 'ISA Rules Over 65 From 2027: Keep the £20,000 Cash Limit',
  description: 'ISA rules over 65 from April 2027: £20,000 in cash as for everyone, since the age test of SI 2026/1018 was revoked. See what a cash ISA saves on your pension.',
  h1: 'ISAs over 65: keeping the full £20,000 cash limit from April 2027',
  intro: 'Enter your pension income, the savings you could hold in a cash ISA and the rate. The tool shows the tax that interest would cost outside an ISA in 2027/28, and confirms the cash limit that applies at your age.',
  resume: (h) => {
    const B = h.y(h.Y2).isa, R = h.P.reform, R2 = h.y(h.Y2).savingsRates;
    return `Savers aged 65 or over keep the full ${h.m(B.overall)} cash ISA limit from 6 April 2027, and so does everyone else. SI 2026/1018 would have cut the cash limit to ${h.m(R.scrappedCashUnder65)} for anyone 64 or under on 5 April and barred under-65s from moving investment ISAs into cash, so the age of 65 would have mattered. Those rules were revoked by SI 2026/1218, made on ${h.date(R.revokingRegsMade)}, before they started. In ${h.Y2} a saver of 66 and a saver of 40 have the same ${h.m(B.overall)}, the same freedom to transfer between cash and investments, and no ${h.pc(R.scrappedCashCharge)} charge on cash inside a stocks and shares ISA. What does change for older savers is the tax on interest kept outside ISAs: the savings rates announced for ${h.Y2} are ${h.pc(R2.basic)}, ${h.pc(R2.higher)} and ${h.pc(R2.additional)}. For a pensioner whose interest goes beyond the starting rate and the Personal Savings Allowance, a cash ISA keeps that interest out of tax.`;
  },
  faqs: (h) => [
    { q: 'If I turn 65 in February 2028, can I put £20,000 in a cash ISA in May 2027?', a: `Yes, as can anyone of any adult age. Under the scrapped SI 2026/1018 your age on 5 April 2028 would have decided it, but that test was revoked. The whole ${h.m(h.y(h.Y2).isa.overall)} of ${h.Y2} can go into cash ISAs whatever your birthday, and your provider no longer needs your date of birth for this.` },
    { q: 'Can a 66-year-old move a stocks and shares ISA into a cash ISA after April 2027?', a: 'Yes, and so can a younger saver. The ban on transfers from stocks and shares or innovative finance ISAs into cash ISAs for under-65s was part of SI 2026/1018 and has been revoked. The usual transfer process through the new provider applies, taking up to 30 calendar days, and it uses none of the year’s allowance.' },
    { q: 'Is there a charge on cash in a stocks and shares ISA after 65?', a: 'No. The flat 22% charge on interest paid on cash held inside a stocks and shares or innovative finance ISA was planned for every age from April 2027, and it was revoked with the rest of the No. 2 Regulations. A saver aged 70 who keeps part of an investment ISA in cash earns that interest free of income tax.' },
  ],
  body: (h) => {
    const B = h.y(h.Y2).isa, R = h.P.reform, Y = h.y(h.Y2);
    const pensions = [12570, 18000, 24000, 35000, 60000];
    const bal = 60000, rate = 0.04;
    const rows = pensions.map((inc) => { const t1 = h.tax(h.Y1, inc, bal * rate), t2 = h.tax(h.Y2, inc, bal * rate); return [h.m(inc), h.m(h.S.taxFreeInterest(h.Y2, inc)), h.m2(t1.tax), h.m2(t2.tax)]; });
    const st = h.P.stats;
    return `<h2>The ISA rules over 65 that were planned, and why they no longer matter</h2>
<p>The wording in ${h.src('leg_si_1018', 'SI 2026/1018')} was that the ${h.m(R.scrappedCashUnder65)} ceiling applied to an individual who was 64 or under at the end of the tax year. Because a tax year ends on 5 April, someone born early in the calendar year would have been treated as 65 for months before reaching it, and a birthday on 5 or 6 April 1963 would have made the difference between ${h.m(B.overall)} and ${h.m(R.scrappedCashUnder65)} in ${h.Y2}. The same test was to decide who could still move investment ISAs into cash. The ${h.src('gov_tfs24', 'HMRC newsletter 24')} announced on 29 October 2026 that the cash limit of ${h.m(B.overall)} would be kept, and ${h.src('leg_si_1218', 'SI 2026/1218')} revokes the whole set of rules from the date they would have started. No birthday matters for cash ISAs any more.</p>
<h2>Tax on savings outside an ISA in retirement</h2>
<p>For older savers the question that remains is what interest outside an ISA costs. Retirement often brings back allowances: a pension close to the Personal Allowance leaves room for the ${h.m(Y.startingRateLimit)} starting rate for savings, on top of the ${h.m(Y.psa.basic)} Personal Savings Allowance. The table takes ${h.m(bal)} of savings at ${h.pc(rate)} outside an ISA.</p>
${h.table(['Pension income', 'Interest tax free in 2027/28', `Tax ${h.Y1}`, `Tax ${h.Y2}`], rows, `Tax on ${h.m(bal * rate)} of interest a year by pension income before tax. ${h.Y2} uses the savings rates announced at Budget 2026. Worked out by the engine of this site.`, ['l', 'r', 'r', 'r'])}
<p>A retired saver with only the State Pension pays nothing on this interest, because the starting rate and the allowance cover it. Higher pensions use up the starting rate, and from there each pound of interest above the allowance costs ${h.pc(Y.savingsRates.basic)} in ${h.Y2} instead of ${h.pc(h.y(h.Y1).savingsRates.basic)} now. That is where moving the money into a cash ISA, up to ${h.m(B.overall)} a year, removes a real bill. The ${h.a('savings-tax-pensioners', 'page on pensioners and savings tax')} goes through the allowances one by one.</p>
<h2>Couples with different ages</h2>
<p>ISAs are individual. In a couple where one partner is 66 and the other 62, each can put ${h.m(B.overall)} into cash ISAs in ${h.Y2}, giving the household ${h.m(2 * B.overall)} of fresh room, the same as for a couple of any age. Neither can use the other's allowance while both are alive. When one partner dies, the survivor gains an extra allowance equal to the value of the deceased's ISAs, described on the ${h.a('isa-inheritance-spouse', 'page on inherited ISAs')}.</p>
<h2>How many ISA holders are older</h2>
<p>The ${h.src('gov_stats', 'annual savings statistics of September 2026')} count about ${h.num(st.holders2324 / 1e6)} million people holding ISAs and ${(st.adultAccounts2425 / 1e6).toFixed(1)} million adult accounts subscribed in 2024/25, of which ${h.pc(st.cashShareAccounts2425)} were cash ISAs. The ${h.a('cash-isa-limit', 'cash ISA limit page')} shows how the ${h.m(B.overall)} can be shared between cash and other ISAs, and the ${h.a('isa-transfer', 'transfer page')} how to move savings between providers.</p>`;
  },
});
