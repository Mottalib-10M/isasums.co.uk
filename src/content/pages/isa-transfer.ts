import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'isa-transfer',
  group: 'isa',
  order: 35,
  tool: { kind: 'mini:transfer' },
  related: ['cash-isa-changes', 'flexible-isa', 'isa-allowance', 'isa-over-65'],
  sources: ['gov_isa_transfer', 'leg_si_1218', 'gov_tfs24', 'leg_si_1018'],
  slug: 'isa-transfer',
  nav: 'ISA transfer',
  card: 'What moving an ISA to a better rate is worth, how long it should take, and the 2027 ban that was scrapped.',
  title: 'ISA Transfer Rules: 15 Working Days, 2027 Ban Revoked',
  description: 'ISA transfers move savings without using allowance: 15 working days between cash ISAs, 30 days for others. The 2027 ban on moves into cash was revoked.',
  h1: 'ISA transfers: moving your savings without losing the tax shelter',
  intro: 'Enter the ISA balance you want to transfer, the rate it earns now and the rate on offer elsewhere. The tool shows the extra tax-free interest a year and the time limit for the move.',
  resume: (h) => {
    const T = h.P.transfers;
    return `An ISA transfer moves money from one ISA to another, with the same or a different provider, without it leaving the tax shelter and without using the current year’s allowance. GOV.UK says the investment can have been made this year or in previous years, and that all or part of an ISA can be moved at any time. The new provider handles it: you fill in its transfer form rather than withdrawing the money yourself. If you withdraw instead, that money loses its ISA status and putting it back in counts as a new payment, unless the account is flexible and you replace it in the same tax year. Transfers between cash ISAs should take no longer than ${T.cashDays} working days, other transfers no longer than ${T.otherDays} calendar days. SI 2026/1018 would have stopped anyone under 65 moving money from a stocks and shares or innovative finance ISA into a cash ISA from 6 April 2027; SI 2026/1218 revoked that ban in November 2026, so transfers stay open in every direction at every age.`;
  },
  faqs: (h) => [
    { q: 'Does transferring an old cash ISA use this year’s ISA allowance?', a: `No. A transfer of money from earlier years keeps its original status and leaves the ${h.m(h.y(h.Y1).isa.overall)} untouched, however large the balance. A saver with ${h.m(90000)} built up over many years can move all of it to a new cash ISA and still pay in the full yearly amount on top.` },
    { q: 'What can I do if my ISA transfer takes longer than 15 working days?', a: 'GOV.UK says to contact your provider first. If you are still unhappy with the answer, the complaint can go to the Financial Ombudsman Service. The 15 working days apply between cash ISAs; for other combinations, such as cash into stocks and shares, the period is 30 calendar days.' },
    { q: 'Can I still move a stocks and shares ISA into cash after April 2027?', a: `Yes, at any age. SI 2026/1018 would have limited such transfers to savers aged 65 or over from ${h.Y2}, as a guard around a ${h.m(h.P.reform.scrappedCashUnder65)} cash ceiling. Both the ceiling and the ban were revoked by SI 2026/1218, made on ${h.date(h.P.reform.revokingRegsMade)}, so regulation 21 stays as it is today.` },
    { q: 'Can a provider charge me for transferring my ISA out?', a: 'Some do. GOV.UK notes that providers may have their own restrictions on transfers and may charge a fee for them. Any such charge, or any condition on leaving a fixed term early, is set by the terms of the account rather than by the ISA rules. Lifetime ISAs and Junior ISAs also have specific transfer restrictions. The terms of the account set out what applies.' },
  ],
  body: (h) => {
    const balances = [10000, 25000, 50000, 85000];
    const rows = balances.map((b) => {
      const one = b * 0.01, two = b * 0.02;
      const taxable = h.tax(h.Y2, 45000, b * 0.04).tax;
      return [h.m(b), h.m(one), h.m(two), h.m2(taxable)];
    });
    const T = h.P.transfers;
    return `<h2>How an ISA transfer works</h2>
<p>The ${h.src('gov_isa_transfer', 'GOV.UK page on transferring an ISA')} sets the sequence. You contact the provider you want to move to and fill in its ISA transfer form. The providers then deal with each other, which is what keeps the money inside the shelter: GOV.UK warns that withdrawing it yourself means you cannot reinvest that part of your tax-free allowance. You can move the whole ISA or only part of it, to the same type of ISA or a different one.</p>
<p>The time limits are set out by GOV.UK: ${T.cashDays} working days for transfers between cash ISAs and ${T.otherDays} calendar days for the other kinds. Innovative finance ISAs can transfer their cash, but some of their investments may not be movable. Lifetime ISAs and Junior ISAs have their own transfer limits.</p>
<h2>What a better rate is worth</h2>
${h.table(['Balance', 'Extra interest at +1 point', 'At +2 points', `Tax if left outside an ISA (${h.Y2})`], rows, `Extra tax-free interest a year from a higher rate after a transfer, and for comparison the tax on 4% interest on the same balance in a taxable account for someone with £45,000 of other income in ${h.Y2}. Worked out by the engine of this site.`, ['r', 'r', 'r', 'r'])}
<p>The last column shows why the route matters. Withdrawing the money to chase a rate means the balance leaves the ISA. At ${h.m(10000)} the interest would still be inside a basic rate taxpayer’s ${h.m(h.y(h.Y2).psa.basic)} allowance and cost nothing. At ${h.m(50000)} or ${h.m(85000)}, the same interest would cost hundreds of pounds a year at the ${h.pc(h.y(h.Y2).savingsRates.basic)} rate that applies from April 2027. And rebuilding that shelter would take years of allowances, since no one can put more than ${h.m(h.y(h.Y2).isa.overall)} of new money into ISAs each year.</p>
<h2>The 2027 restriction that will not happen</h2>
<p>${h.src('leg_si_1018', 'SI 2026/1018')}, made in September 2026, would have amended regulation 21 of the ISA Regulations from 6 April 2027 so that a transfer from a stocks and shares or innovative finance ISA to a cash ISA could only take place if the account holder was 65 or over at the end of the tax year. It was there to stop savers getting round a ${h.m(h.P.reform.scrappedCashUnder65)} cash ceiling by paying into an investment ISA and moving the money across. When the Budget of ${h.date(h.P.reform.budget2026)} kept the ${h.m(h.y(h.Y2).isa.overall)} cash limit, the ban lost its purpose: the ${h.src('gov_tfs24', 'HMRC newsletter 24')} announced the revocation and ${h.src('leg_si_1218', 'SI 2026/1218')} carries it out. The directions open in ${h.Y2} are the same as today.</p>
<ul>
<li>Cash ISA to cash ISA: open at every age.</li>
<li>Cash ISA to stocks and shares or innovative finance ISA: open at every age.</li>
<li>Stocks and shares or innovative finance ISA to cash ISA: open at every age, before and after 6 April 2027.</li>
</ul>
<p>Until 5 April 2027 and after it, the time limits above keep applying, and a provider that misses them can be taken to the Financial Ombudsman Service once its own complaints process is over. The story of the wider reform is on the ${h.a('cash-isa-changes', 'page on the April 2027 changes')}.</p>
<h2>Transfer or flexible withdrawal</h2>
<p>A ${h.a('flexible-isa', 'flexible ISA')} lets you take cash out and put it back in the same tax year, but only into that account. Moving money to another provider is always a transfer if the shelter is to be kept. The ${h.a('isa-allowance', 'allowance page')} shows what remains of the current year once transfers are set aside.</p>`;
  },
});
