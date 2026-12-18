import desk from '../assets/p12.jpg'
import warehouse from '../assets/p6.jpg'
import signing from '../assets/p12.jpg'
import dashboard from '../assets/p4.jpg'

export const brand = {
  name: 'PayoutProof',
  tagline: 'Finance, accounting and business process partner for growing Indian businesses.',
  email: 'hello@example.com',
  phone: '+91 00000 00000',
  city: 'India',
  // Country code and number, digits only (e.g. 919800000000). Empty = demo button.
  whatsapp: '',
}

export const industries = [
  ['Retail and E-commerce', 'Marketplace settlements, returns, inventory and multi-state GST.'],
  ['Manufacturing and Logistics', 'Costing, stock valuation, job work, freight and vendor payments.'],
  ['Healthcare and Medical Practices', 'Billing, collections, consultant payouts and department-wise reporting.'],
  ['Real Estate and Property', 'Project-wise books, customer advances, rent roll and contractor bills.'],
  ['Technology and SaaS', 'Recurring revenue, deferred income, export invoicing and runway.'],
  ['Professional Services', 'Time and retainer billing, work in progress and partner reporting.'],
]

export const benefits = [
  ['chart', 'Control overheads', 'Pay for the capacity you need instead of hiring for every peak.'],
  ['compass', 'Access expertise', 'Accountants and process specialists without a long recruitment cycle.'],
  ['match', 'Work smarter', 'Automation on Tally, Zoho Books, QuickBooks and SAP where it helps.'],
  ['shield', 'Focus on your business', 'Your team spends its time on customers, product and growth.'],
]

export const why = [
  ['Named team', 'You know who does your work and who reviews it.'],
  ['Maker-checker review', 'Filings and payments are checked by a second person.'],
  ['Controlled access', 'Least-privilege logins, and payment release stays with you.'],
  ['Flexible capacity', 'Add or reduce scope as volumes change.'],
]

export const process = [
  ['Share your business details', 'Tell us your volumes, systems, locations and where the work is stuck.'],
  ['Get a custom plan', 'We propose scope, team, timelines, reporting and a fixed quote.'],
  ['Onboard and go live', 'Access, process notes and a parallel run before we take over.'],
]

export const tools = ['Tally', 'Zoho Books', 'QuickBooks', 'SAP', 'Excel', 'Shopify', 'Amazon', 'Flipkart', 'Razorpay']

export const faqs = [
  ['What are the benefits of outsourcing finance and accounting?', 'You get a team with defined processes and backup cover, without recruiting and training each role yourself. It works best when scope, due dates and approvals are written down.'],
  ['Can you work with our existing software?', 'Yes. We work inside your Tally, Zoho Books, QuickBooks or SAP setup, so your data stays in your system.'],
  ['Do you help with GST and TDS compliance?', 'Yes. We prepare and file GST returns, work out TDS, file quarterly statements and keep records ready for assessment queries.'],
  ['How do you protect our data?', 'Access is limited to the people on your account and reviewed regularly. Confidentiality terms are part of the engagement, and payment authority stays with you.'],
  ['How long does onboarding take?', 'It depends on volume and the state of the books. We give you a dated plan after reviewing your data, and clean-up work is scoped separately.'],
]

export const articles = [
  {
    slug: 'read-settlement-report', photo: warehouse, tag: 'E-commerce', title: 'How to read a marketplace settlement report',
    summary: 'Why the amount in your bank is different from your sales, line by line.',
    sections: [
      ['Start from the order, not the bank', 'A single bank credit usually covers many orders. List the order IDs inside each settlement and compare them with your dispatch data. Orders that were delivered but appear in no settlement need follow-up.'],
      ['Separate every deduction', 'Record commission, shipping, collection fee, advertising and penalties in separate ledgers. If they are netted against sales, turnover is understated and you cannot see which cost is rising.'],
      ['Treat returns carefully', 'Check that a refunded order has a matching returned item. If the item never arrived or arrived damaged, raise a claim within the platform window.'],
      ['Do not expense tax deductions', 'TCS under GST and income-tax TDS are credits you can generally claim. Keep them as receivables and match them with the portal statements each month.'],
    ],
  },
  {
    slug: 'month-end-close', photo: desk, tag: 'Accounting', title: 'A month-end close checklist for small businesses',
    summary: 'Eight checks that make your monthly numbers trustworthy.',
    sections: [
      ['Cash and bank', 'Reconcile every bank account, payment gateway and cash box. Investigate unidentified receipts instead of parking them.'],
      ['Sales and purchases', 'Confirm all invoices for the month are booked. Record accruals for expenses incurred but not yet billed.'],
      ['Receivables and payables', 'Review ageing. Follow up overdue customers and check dues to micro and small suppliers, where payment time limits apply under the MSMED Act.'],
      ['Stock, assets and taxes', 'Update inventory and depreciation, then tie GST and TDS ledgers to the returns and challans.'],
    ],
  },
  {
    slug: 'gst-tcs-sellers', photo: signing, tag: 'GST', title: 'GST TCS for online sellers, explained simply',
    summary: 'What is collected, where it appears and how to use it.',
    sections: [
      ['What it is', 'E-commerce operators collect tax at source under section 52 of the CGST Act on the net value of taxable supplies made through them. The current total rate is 0.5%.'],
      ['Where you see it', 'The operator reports it in GSTR-8. The amount then becomes available to you on the GST portal for acceptance.'],
      ['How you use it', 'Once accepted, it is credited to your electronic cash ledger and can be used to pay GST.'],
      ['Monthly habit', 'Compare the portal figure with the marketplace tax report. Differences often come from returns, timing or a wrong GSTIN.'],
    ],
  },
  {
    slug: 'payables-controls', photo: dashboard, tag: 'Controls', title: 'Five payables controls that prevent costly mistakes',
    summary: 'Simple checks before money leaves your account.',
    sections: [
      ['Verify bank changes by phone', 'Never change a vendor account on the strength of an email alone. Call a number you already hold.'],
      ['Match three documents', 'Pay only when purchase order, goods receipt and invoice agree.'],
      ['Split duties', 'The person who creates a vendor should not be the one who releases payment.'],
      ['Block duplicates', 'Check invoice number, date and amount against earlier entries, and review advances before paying the full bill.'],
    ],
  },
]

// Illustrative figures for the sample report. Not client data.
export const report = [
  { channel: 'Amazon', sales: 1240000, fees: 297600, contribution: 272800 },
  { channel: 'Flipkart', sales: 860000, fees: 223600, contribution: 146200, claims: 14 },
  { channel: 'Meesho', sales: 410000, fees: 90200, contribution: 45100 },
  { channel: 'Own website', sales: 590000, fees: 82600, contribution: 182900 },
]
