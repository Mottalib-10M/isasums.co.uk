import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'savings-20000',
  group: 'amounts',
  order: 71,
  tool: { kind: 'isa', props: { balance: 20000, income: 45000, rate: 4 } },
  related: ['cash-isa-limit', 'isa-allowance', 'stocks-and-shares-isa-cash', 'savings-50000'],
  sources: ['gov_isa_how', 'leg_si_1218', 'gov_tfs24', 'gov_savings_free'],
  slug: 'savings-20000',
  nav: '£20,000 of savings',
  card: 'One full ISA allowance in cash: it fits in 2026/27 and again from 2027/28, and what the interest costs if it stays outside.',
  title: '£20,000 Savings: One ISA Allowance, Only £12,000 in Cash',
  description: '£20,000 savings fill one ISA allowance in cash in 2026/27 and still from 6 April 2027: the £12,000 cash limit for under-65s was revoked. Tax if kept outside.',
  h1: '£20,000 in savings: one year of ISA allowance, and what changes in 2027',
  intro: 'The calculator is set to £20,000 at 4% with £45,000 of other income. It compares a taxable account with a cash ISA in both tax years; change any figure to match your case.',
  resume: (h) => {
    const Y1 = h.y(h.Y1), Y2 = h.y(h.Y2), R = h.P.reform;
    const t45 = h.tax(h.Y2, 45000, 20000 * 0.04), t55 = h.tax(h.Y2, 55000, 20000 * 0.04);
    return `${h.m(20000)} is exactly one year's ISA allowance, and in ${h.Y1} the whole sum can go into cash ISAs, split between several accounts if wanted (${h.src('gov_isa_how', 'GOV.UK, how ISAs work')}). The same holds from 6 April 2027. A cap of ${h.m(R.scrappedCashUnder65)} on cash ISA payments for under-65s had been made law by SI 2026/1018, but the Budget of ${h.date(R.budget2026)} dropped it and SI 2026/1218 revoked it before it began. So in ${h.Y2} too, ${h.m(Y2.isa.overall)} of new cash fits in cash ISAs at any age. What changes is the cost of leaving it outside: at 4%, ${h.m(20000)} earns ${h.m(800)} a year. On ${h.m(45000)} of income the tax on it in ${h.Y2} is ${h.m2(t45.tax)}, because the ${h.m(Y1.psa.basic)} Personal Savings Allowance covers it. On ${h.m(55000)}, a higher rate taxpayer with a ${h.m(Y1.psa.higher)} allowance, it is ${h.m2(t55.tax)} at the ${h.pc(Y2.savingsRates.higher)} rate announced for that year.`;
  },
  faqs: (h) => [
    { q: 'Can I put £20,000 into a cash ISA before April 2027?', a: `Yes, in ${h.Y1} the cash limit equals the full ${h.m(h.y(h.Y1).isa.overall)} allowance, until 5 April 2027, and from 6 April 2027 a new ${h.m(h.y(h.Y2).isa.overall)} is available on the same terms. Money paid in stays tax free afterwards. Since April 2024 the sum can be spread across more than one cash ISA in the same tax year.` },
    { q: 'What happened to the plan to allow only £12,000 in cash?', a: `It was made law in September 2026 by SI 2026/1018 for under-65s from 6 April 2027, with a ban on moving investment ISAs into cash and a 22% charge on cash in investment ISAs. The Budget of 28 October 2026 dropped all three, and SI 2026/1218, made on ${h.date(h.P.reform.revokingRegsMade)}, revoked them before they took effect.` },
    { q: 'Does £20,000 at 4% push a £45,000 earner into the higher rate?', a: `No. The ${h.m(800)} of interest takes total income to ${h.m(45800)}, still below the ${h.m(h.y(h.Y1).personalAllowance + h.y(h.Y1).basicRateLimit)} higher rate threshold, so the Personal Savings Allowance stays at ${h.m(h.y(h.Y1).psa.basic)} and covers it all. The band would change only with a rate above about ${h.pc((h.y(h.Y1).personalAllowance + h.y(h.Y1).basicRateLimit - 45000) / 20000, 0)}, or with other income above ${h.m(h.y(h.Y1).personalAllowance + h.y(h.Y1).basicRateLimit - 800)}.` },
    { q: 'Does my age change the cash ISA limit on £20,000 in 2027/28?', a: `No. Under the revoked SI 2026/1018, anyone 64 or under on 5 April 2028 would have been capped at ${h.m(h.P.reform.scrappedCashUnder65)} in cash for ${h.Y2}. With the revocation there is no age test: every adult can pay ${h.m(h.y(h.Y2).isa.overall)} into cash ISAs in that year, whatever their birthday.` },
  ],
  body: (h) => {
    const Y1 = h.y(h.Y1), Y2 = h.y(h.Y2), R = h.P.reform;
    const r = 0.04;
    const cases: Array<[string, typeof h.Y1, number]> = [
      [`${h.Y1}, any age`, h.Y1, Y1.isa.overall],
      [`${h.Y2}, any age`, h.Y2, Y2.isa.overall],
      [`${h.Y2}, under 65, scrapped rule`, h.Y2, R.scrappedCashUnder65],
    ];
    const rows = cases.map(([label, yk, cash]) => { const left = 20000 - cash; return [label, h.m(cash), h.m(left), h.m(left * r), h.m2(h.tax(yk, 45000, left * r).tax), h.m2(h.tax(yk, 55000, left * r).tax), h.m2(h.tax(yk, 130000, left * r).tax)]; });
    const allTax = h.tax(h.Y2, 55000, 20000 * r).tax;
    return `<h2>Three ways the same £20,000 savings could be treated</h2>
<p>The table follows a single deposit of ${h.m(20000)} of new cash, with as much as possible placed in a cash ISA and the rest left in a taxable account at the same 4%. The first two rows are the rules that apply. The third shows what the scrapped ${h.m(R.scrappedCashUnder65)} limit would have done to a saver under 65, for comparison only.</p>
${h.table(['Year and rule', 'Into cash ISAs', 'Left taxable', 'Interest on it', `Tax, ${h.m(45000)}`, `Tax, ${h.m(55000)}`, `Tax, ${h.m(130000)}`], rows, `${h.m(20000)} of new cash at 4%, no other savings. ${h.Y2} at the savings rates announced at Budget 2026; tax from the engine of this site.`, ['l', 'r', 'r', 'r', 'r', 'r', 'r'])}
<p>Under the rules that apply, nothing is left taxable in either year. Under the scrapped rule the ${h.m(45000)} earner would still have paid nothing at this rate, since ${h.m(320)} of interest sits inside the allowance, but the ${h.m(55000)} earner would have paid a small sum and the additional rate taxpayer ${h.pc(Y2.savingsRates.additional)} on every pound. Without any ISA, the same higher rate taxpayer would pay ${h.m2(allTax)} on the full ${h.m(800)} in ${h.Y2}.</p>
<h2>What the law now says</h2>
<p>The cash ISA cap came from SI 2026/1018, made on ${h.date(R.isaRegsMade)} to start on ${h.date(R.plannedStart)}. The ${h.src('gov_tfs24', 'HMRC newsletter 24')} announced on 29 October 2026 that the annual cash ISA limit of ${h.m(Y2.isa.overall)} would be kept, and ${h.src('leg_si_1218', 'SI 2026/1218')}, made on ${h.date(R.revokingRegsMade)}, revokes the No. 2 Regulations in full. The overall ${h.m(Y2.isa.overall)} is unchanged and frozen until ${R.limitsFrozenUntil}, and the Lifetime ISA keeps its ${h.m(Y2.isa.lisa)} inside that total. The ${h.a('cash-isa-limit', 'cash ISA limit page')} shows how the allowance can be shared.</p>
<h2>The timing of a £20,000 deposit</h2>
<p>Because the limit is per tax year, the date of payment matters more than the amount. ${h.m(20000)} paid into cash ISAs on or before 5 April 2027 uses the ${h.Y1} allowance; a further ${h.m(20000)} can follow on or after 6 April 2027 from the ${h.Y2} allowance, so a saver with ${h.m(40000)} can shelter it all within a few days either side of the new tax year. Withdrawing and paying back in is a separate question: only a flexible ISA lets money taken out be replaced in the same tax year without using fresh allowance.</p>
<p>Interest is counted for tax in the year it is paid, so the interest of a taxable account is compared with the allowance of that year (${h.src('gov_savings_free', 'GOV.UK, tax-free interest')}). The calculator above shows both tax years side by side for your own figures. For cash held in an investment ISA, see the ${h.a('stocks-and-shares-isa-cash', 'page on cash in a stocks and shares ISA')}, and for a larger balance the ${h.a('savings-50000', '£50,000 page')}.</p>`;
  },
});
