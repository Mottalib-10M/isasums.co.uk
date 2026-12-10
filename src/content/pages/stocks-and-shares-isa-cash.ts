import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'stocks-and-shares-isa-cash',
  group: 'isa',
  order: 36,
  tool: { kind: 'mini:investment-cash' },
  related: ['cash-isa-changes', 'cash-isa-limit', 'isa-transfer', 'isa-over-65'],
  sources: ['leg_si_1218', 'gov_tfs24', 'leg_si_1018', 'leg_isa_regs'],
  slug: 'stocks-and-shares-isa-cash',
  nav: 'Cash in a stocks and shares ISA',
  card: 'Interest on cash inside an investment ISA, and the 22% charge planned for April 2027 that was revoked.',
  title: 'Stocks and Shares ISA Cash: the 22% Charge From April 2027',
  description: 'Stocks and shares ISA cash keeps tax-free interest after 6 April 2027: the flat 22% charge of SI 2026/1018 was revoked in November 2026. The sums it meant.',
  h1: 'Cash inside a stocks and shares ISA: no 22% charge from 2027 after all',
  intro: 'Enter the cash waiting in your stocks and shares ISA, the interest rate paid on it and your other income. The tool shows the tax on that interest in 2027/28, what the scrapped charge would have taken and what the same cash would cost in a taxable account.',
  resume: (h) => {
    const R = h.P.reform, c = R.scrappedCashCharge;
    const i = 6000 * 0.035;
    return `Interest earned on uninvested cash inside a stocks and shares ISA is free of income tax, and it stays that way after 6 April 2027. SI 2026/1018 would have inserted a regulation 22A making the ISA manager pay HMRC a flat ${h.pc(c)} of any interest paid or credited on cash deposits held in a stocks and shares or innovative finance ISA, at every age, from ${h.Y2}. On ${h.m(6000)} of cash earning 3.5% that would have been ${h.m2(i * c)} out of ${h.m2(i)}. The charge was there to stop savers parking cash in an investment ISA to get round a ${h.m(R.scrappedCashUnder65)} cash ISA limit. When the Budget of ${h.date(R.budget2026)} kept the ${h.m(h.y(h.Y2).isa.overall)} cash limit, SI 2026/1218, made on ${h.date(R.revokingRegsMade)}, revoked the whole No. 2 Regulations, charge included. The planned rule on money market funds falls with them. Cash in any ISA, at any age, keeps earning tax-free interest.`;
  },
  faqs: (h) => [
    { q: 'Will I pay a 22% charge on stocks and shares ISA cash through my tax return?', a: 'No. There is no charge at all now. The planned regulation 22A would have put the obligation on the ISA manager rather than on you, but it was revoked with SI 2026/1018 before it started. Interest on cash inside the ISA is not income tax charged on you and there is nothing to declare about it.' },
    { q: 'Was the 22% charge ever meant to apply to dividends or fund growth?', a: 'No. It only concerned interest, or the equivalent alternative finance return, paid or credited on cash deposits held in a stocks and shares or innovative finance ISA. Dividends from shares and funds and capital growth were always outside it, and with the revocation the cash part of the account is sheltered as well.' },
    { q: 'Can a stocks and shares ISA hold only money market funds after April 2027?', a: 'Nothing in the revocation adds such a rule. SI 2026/1018 would have named money market funds as qualifying investments but barred them from making up all of the non-cash investments in an account. That test went with the rest of the No. 2 Regulations, so the current ISA rules on qualifying investments continue to apply.' },
  ],
  body: (h) => {
    const rate = 0.035, R = h.P.reform, c2 = R.scrappedCashCharge;
    const cash = [2000, 6000, 15000, 40000];
    const rows = cash.map((x) => {
      const i = x * rate;
      return [h.m(x), h.m2(i), h.m2(h.S.accountTax(h.Y2, 'investment-isa-cash', 0, i)), h.m2(i * c2), h.m2(h.tax(h.Y2, 30000, i).tax), h.m2(h.tax(h.Y2, 60000, i).tax)];
    });
    return `<h2>Why a charge on stocks and shares ISA cash was planned</h2>
<p>${h.src('leg_si_1018', 'SI 2026/1018')} would have cut the cash ISA limit to ${h.m(R.scrappedCashUnder65)} a year for under-65s from ${h.Y2}. Without another rule, the remaining ${h.m(h.y(h.Y2).isa.overall - R.scrappedCashUnder65)} could have been paid into a stocks and shares ISA and simply left in cash. The explanatory memorandum named large cash balances in non-cash ISAs as one way round the lower limit, and the flat charge was the answer, announced alongside the ban on transfers from investment ISAs into cash.</p>
<h2>Why it is gone</h2>
<p>The ${h.src('gov_tfs24', 'HMRC newsletter 24')} of 29 October 2026 announced that the annual cash ISA limit of ${h.m(h.y(h.Y2).isa.overall)} would be retained from 6 April 2027, and that the reduction and its associated anti-circumvention rules would not go ahead. ${h.src('leg_si_1218', 'SI 2026/1218')} revokes the No. 2 Regulations in its regulation 12, with effect from 6 April 2027, so regulation 22A is never inserted into the ${h.src('leg_isa_regs', 'ISA Regulations 1998')}. With no cash ceiling to protect, there is no reason to tax cash inside an investment ISA.</p>
<h2>What the charge would have cost, against ordinary tax</h2>
${h.table(['Cash held', 'Interest at 3.5%', `Charge ${h.Y2}`, 'Planned 22% charge', `Tax in a taxable account, £30,000 income`, 'Same, £60,000 income'], rows, `Interest on cash held in a stocks and shares ISA: the charge that applies in ${h.Y2}, the charge SI 2026/1018 would have taken, and the income tax the same interest would cost in an ordinary account at the rates announced for ${h.Y2} (no other taxable interest assumed). Worked out by the engine of this site.`, ['r', 'r', 'r', 'r', 'r', 'r'])}
<p>The comparison shows how odd the planned charge would have been for small balances. On ${h.m(2000)} or ${h.m(6000)} of cash, a basic rate taxpayer pays nothing if the same interest arrives in an ordinary savings account, because it sits inside the ${h.m(h.y(h.Y2).psa.basic)} Personal Savings Allowance; inside the ISA, the flat ${h.pc(c2)} would have applied from the first penny. Now the ISA comes out ahead at every balance: no charge inside it, and outside it interest above the allowance faces ${h.pc(h.y(h.Y2).savingsRates.basic)} or ${h.pc(h.y(h.Y2).savingsRates.higher)} in ${h.Y2}.</p>
<h2>Who it would have reached</h2>
<p>The charge was to apply to stocks and shares ISAs and innovative finance ISAs at every age, with Junior ISAs left out. A saver aged 70 would have paid it on cash left inside an investment ISA even though they could have put ${h.m(h.y(h.Y2).isa.overall)} into a cash ISA with no charge. Cash ISAs themselves were never affected.</p>
<h2>Money market funds</h2>
<p>Money market funds are the investment closest to cash. The No. 2 Regulations would have named them as qualifying investments for stocks and shares ISAs while barring them from making up 100% of the non-cash investments in an account, with managers reporting the value held in them. That rule was revoked too.</p>
<h2>Related rules</h2>
<p>The full story of the reform is on the ${h.a('cash-isa-changes', 'page on the April 2027 changes')}. How the ${h.m(h.y(h.Y2).isa.overall)} can be shared between cash and other ISAs is on the ${h.a('cash-isa-limit', 'cash ISA limit page')}, and moving money between ISA types on the ${h.a('isa-transfer', 'transfer page')}.</p>`;
  },
});
