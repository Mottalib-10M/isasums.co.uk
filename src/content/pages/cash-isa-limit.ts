import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'cash-isa-limit',
  group: 'isa',
  order: 31,
  tool: { kind: 'mini:cash-limit' },
  related: ['cash-isa-changes', 'isa-over-65', 'isa-allowance', 'savings-20000'],
  sources: ['leg_si_1218', 'gov_tfs24', 'leg_si_1018', 'gov_isa'],
  slug: 'cash-isa-limit',
  nav: 'Cash ISA limit',
  card: 'Your cash ISA ceiling in 2026/27 and 2027/28, what happened to the £12,000 plan, and the cash that will not fit.',
  title: 'Cash ISA Limit 2027/28: Still £20,000, £12,000 Cut Scrapped',
  description: 'The cash ISA limit stays £20,000 in 2026/27 and from 6 April 2027 at any age: the £12,000 cut for under-65s was revoked in November 2026. Check what fits.',
  h1: 'Cash ISA limit: £20,000 this year and from April 2027, the £12,000 cut scrapped',
  intro: 'Enter the cash you would like to put away this year and what you have paid into other ISAs. The tool returns your cash ISA limit for both tax years and the part that would not fit.',
  resume: (h) => {
    const A = h.y(h.Y1).isa, B = h.y(h.Y2).isa, R = h.P.reform;
    return `The cash ISA limit is ${h.m(A.overall)} in the ${h.Y1} tax year, ending on 5 April 2027, and it stays ${h.m(B.overall)} in ${h.Y2}, at every age. A lower ceiling of ${h.m(R.scrappedCashUnder65)} a year for anyone 64 or under had been written into law by the Individual Savings Account (Amendment) (No. 2) Regulations 2026, SI 2026/1018, made on ${h.date(R.isaRegsMade)} to start on 6 April 2027. The Budget of ${h.date(R.budget2026)} dropped that plan, and SI 2026/1218, made on ${h.date(R.revokingRegsMade)}, revokes the No. 2 Regulations before they take effect. So the whole ${h.m(B.overall)} allowance may still go into cash ISAs, in one account or several, whatever your age. The only limits are the overall one and the ${h.m(B.lisa)} that a Lifetime ISA can take within it. Cash already held in ISAs was never affected.`;
  },
  faqs: (h) => [
    { q: 'Is the cash ISA limit per account or per person?', a: `Per person and per tax year. It covers everything you pay into all your ISAs together, cash or not, even with different banks or building societies. Paying ${h.m(10000)} into each of two cash ISAs uses the whole ${h.m(h.y(h.Y2).isa.overall)} in ${h.Y2}. Interest added inside the accounts does not count as a payment in, and nor does a transfer between providers.` },
    { q: 'Was the £12,000 cash ISA limit ever in force?', a: `No. SI 2026/1018 was made in September 2026 with a start date of 6 April 2027, but SI 2026/1218, made on ${h.date(h.P.reform.revokingRegsMade)}, revokes it before that date. No tax year has had a ${h.m(h.P.reform.scrappedCashUnder65)} ceiling, and no saver needs to take money out of a cash ISA or change their plans because of it.` },
    { q: 'Can I still pay £20,000 into a cash ISA before April 2027?', a: `Yes, and after it too. Until 5 April 2027 the full ${h.m(h.y(h.Y1).isa.overall)} can go into cash ISAs at any age, and from 6 April 2027 a fresh ${h.m(h.y(h.Y2).isa.overall)} is available on the same terms. Whatever is paid in stays tax free in later years, and the limits are frozen until ${h.P.reform.limitsFrozenUntil}.` },
    { q: 'Does the cash limit apply to a Junior ISA held by a teenager?', a: `No. A Junior ISA has its own allowance of ${h.m(h.y(h.Y2).isa.junior)} a year, which can be held in cash in full. The adult limit starts once the young person holds adult ISAs, which is possible for a cash ISA only from 18, and an 18-year-old in ${h.Y2} has the same ${h.m(h.y(h.Y2).isa.overall)} as everyone else.` },
  ],
  body: (h) => {
    const B = h.y(h.Y2).isa, R = h.P.reform;
    const plans: Array<[string, number]> = [['Cash only', 0], ['Cash plus £4,000 Lifetime ISA', 4000], ['Cash plus £8,000 in shares', 8000], ['Cash plus £15,000 in shares', 15000]];
    const rows = plans.map(([label, other]) => [label, h.m(B.overall - other), h.m(Math.max(0, R.scrappedCashUnder65 - other)) + ' if under 65']);
    return `<h2>Cash ISA limit: what happened to the £12,000 plan</h2>
<p>The lower ceiling was announced at the Budget of ${h.date(R.budget)}. ${h.src('leg_si_1018', 'SI 2026/1018')} put it into regulation 4ZA of the ISA Regulations 1998 on ${h.date(R.isaRegsMade)}, with two companion rules: no transfers from stocks and shares ISAs into cash for under-65s, and a ${h.pc(R.scrappedCashCharge)} charge on interest from cash held in investment ISAs. Seven weeks later the Budget of ${h.date(R.budget2026)} reversed course. The ${h.src('gov_tfs24', 'HMRC tax-free savings newsletter 24')} states that the annual cash ISA limit of ${h.m(B.overall)} will be retained from 6 April 2027 and that the No. 2 Regulations will be revoked. ${h.src('leg_si_1218', 'SI 2026/1218')} does so in its regulation 12; it was made on ${h.date(R.revokingRegsMade)} and laid before Parliament the next day.</p>
<h2>How the £20,000 can be shared in 2027/28</h2>
${h.table(['Plan for the year', 'Cash that can go into cash ISAs', 'Under the scrapped rule'], rows, `Cash ISA room in ${h.Y2} once other ISA payments are made. The last column shows the ceiling SI 2026/1018 would have set for an under-65 saver; it no longer applies.`, ['l', 'r', 'r'])}
<p>The table shows the practical effect of the U-turn. A saver who only uses cash keeps the full ${h.m(B.overall)} instead of ${h.m(R.scrappedCashUnder65)}. Paying into a Lifetime ISA or a stocks and shares ISA still reduces the room left for cash, because every type of ISA draws on the same overall allowance. The ${h.a('isa-allowance', 'allowance page')} works through the split with your own figures.</p>
<h2>What the limit does not touch</h2>
<p>The limit is about new money paid in each year. A cash ISA that already holds ${h.m(80000)} built up over many years keeps all of it, and the interest on it stays outside income tax. Interest added inside the account does not count as a subscription, and nor does a transfer from one provider to another. With the revocation, transfers from a stocks and shares ISA into a cash ISA also stay open at any age, as the ${h.a('isa-transfer', 'transfer page')} explains.</p>
<p>The reform story, with each date and what it would have cost savers, is on the ${h.a('cash-isa-changes', 'page on the cash ISA changes')}. The ${h.a('isa-over-65', 'page for savers aged 65 and over')} covers what the scrapped age test meant for people near 65. Residence and the minimum age of 18 for adult cash ISAs stay as described on ${h.src('gov_isa', 'GOV.UK')}.</p>
<p>What changes in ${h.Y2} is the tax on cash kept outside ISAs: the Budget announced savings rates of ${h.pc(h.y(h.Y2).savingsRates.basic)}, ${h.pc(h.y(h.Y2).savingsRates.higher)} and ${h.pc(h.y(h.Y2).savingsRates.additional)} from 6 April 2027, still to be legislated. To see what that means for the cash that does not fit, run the ${h.a('home', 'full ISA against taxable account calculator')}.</p>`;
  },
});
