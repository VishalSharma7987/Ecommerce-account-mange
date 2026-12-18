import team from '../assets/p1.jpg'
import desk from '../assets/p12.jpg'
import laptop from '../assets/p4.jpg'
import payment from '../assets/p7.jpg'
import analytics from '../assets/p8.jpg'
import office from '../assets/p9.jpg'
import support from '../assets/p11.jpg'
import warehouse from '../assets/p6.jpg'
import pitch from '../assets/p2.jpg'

export const services = [
  {
    slug: 'finance-accounting', icon: 'book', photo: desk, title: 'Finance and Accounting',
    short: 'Bookkeeping, payables, receivables, month-end close, GST, TDS and payroll handled by one team.',
    intro: 'A dependable finance function without building one from scratch. We run your daily entries, payments, collections and monthly close, and keep statutory filings on schedule.',
    offerings: [
      ['Procure to Pay (P2P)', 'Vendor onboarding, three-way matching of purchase order, receipt and invoice, payment scheduling and vendor statement reconciliation.'],
      ['Order to Cash (O2C)', 'Customer invoicing, receipt allocation, ageing review, credit limits and structured follow-up on overdue amounts.'],
      ['Record to Report (R2R)', 'Journal entries, accruals, bank and ledger reconciliations, fixed assets, trial balance and monthly financial statements.'],
      ['GST compliance', 'GSTR-1 and GSTR-3B preparation and filing, input tax credit matching with GSTR-2B and annual return support.'],
      ['TDS compliance', 'Deduction review, monthly challans, quarterly statements and certificate issue.'],
      ['Payroll processing', 'Salary computation, payslips, PF, ESI and professional tax working, and employee queries.'],
    ],
    outcomes: ['A fixed month-end close calendar', 'Reconciled bank and ledger balances', 'Profit and loss, balance sheet and cash flow every month', 'A tracker of every statutory due date'],
  },
  {
    slug: 'back-office', icon: 'file', photo: office, title: 'Back Office Processing',
    short: 'Invoice processing, data entry, document management and vendor administration with maker-checker control.',
    intro: 'High-volume, rule-based work moved off your team, with written procedures and a second-person check on what matters.',
    offerings: [
      ['Invoice processing', 'Capture, validation and posting of purchase invoices, with exceptions returned to the right owner.'],
      ['Data entry and cleansing', 'Master data creation, de-duplication and periodic clean-up of item, vendor and customer records.'],
      ['Document management', 'Indexed digital filing so that audit requests can be answered quickly.'],
      ['Vendor administration', 'KYC collection, bank detail verification and MSME status tracking.'],
    ],
    outcomes: ['Documented process notes', 'Turnaround times agreed in advance', 'Exception log with owner and age', 'Weekly volume and accuracy report'],
  },
  {
    slug: 'data-analytics', icon: 'chart', photo: analytics, title: 'Data Analytics and MIS',
    short: 'Dashboards and management reports built from your accounting, ERP and sales data.',
    intro: 'Numbers are useful when they lead to a decision. We build reports around the questions your management actually asks.',
    offerings: [
      ['Management dashboards', 'Sales, margin, cash and receivables on one screen, refreshed on an agreed cycle.'],
      ['Profitability analysis', 'Margin by product, channel, branch or customer, including shared cost allocation.'],
      ['Budget and forecast', 'Annual budget, rolling forecast and monthly variance explanation.'],
      ['Cash flow planning', 'Thirteen-week cash view covering collections, payments, taxes and payroll.'],
    ],
    outcomes: ['One agreed definition for each metric', 'Monthly management pack', 'Variance notes in plain language', 'Action list from each review'],
  },
  {
    slug: 'ai-automation', icon: 'match', photo: laptop, title: 'AI and Automation',
    short: 'Automated data capture, matching and exception flagging, with people reviewing the judgement calls.',
    intro: 'We automate the repetitive steps first and keep an accountant in charge of anything that needs judgement.',
    offerings: [
      ['Document capture', 'Extraction of invoice and statement data into your accounting system, with confidence checks.'],
      ['Automated reconciliation', 'Rule-based matching of bank, gateway and marketplace files against your books.'],
      ['Workflow and approvals', 'Digital approval routing with a clear record of who approved what and when.'],
      ['Exception alerts', 'Duplicate invoices, unusual amounts and missing documents flagged early.'],
    ],
    outcomes: ['A map of which steps are automated', 'Human review for every exception', 'Audit trail for each change', 'Less manual re-keying'],
  },
  {
    slug: 'it-solutions', icon: 'shield', photo: team, title: 'IT Solutions',
    short: 'Cloud setup, system support and access controls for your finance and operations tools.',
    intro: 'Accounting is only as reliable as the systems behind it. We help you set them up, connect them and control access.',
    offerings: [
      ['Cloud migration', 'Moving accounting data and files to cloud platforms with a tested rollback plan.'],
      ['ERP and accounting setup', 'Chart of accounts, user roles and configuration for Tally, Zoho Books, QuickBooks or SAP.'],
      ['Integrations', 'Connecting stores, payment gateways and bank feeds to your books.'],
      ['Data protection', 'Role-based access, backups and practices designed with the DPDP Act, 2023 in mind.'],
    ],
    outcomes: ['Access review every quarter', 'Backup and restore checks', 'Named support contact', 'Written system documentation'],
  },
  {
    slug: 'customer-experience', icon: 'compass', photo: support, title: 'Digital Customer Experience',
    short: 'Phone, email and chat support in English, Hindi and regional languages.',
    intro: 'Support that protects your brand: trained agents, clear escalation and reporting on what customers ask.',
    offerings: [
      ['Email and chat support', 'Order, billing and account queries handled to agreed response times.'],
      ['Voice support', 'Inbound and outbound calling with scripts you approve.'],
      ['Collections follow-up', 'Polite, documented reminders for overdue invoices.'],
      ['Feedback analysis', 'Recurring complaints grouped and reported back to your product and operations teams.'],
    ],
    outcomes: ['Agreed response and resolution times', 'Escalation matrix', 'Call and ticket quality review', 'Monthly customer issue summary'],
  },
]

export const expertise = [
  {
    slug: 'ecommerce', photo: warehouse, title: 'E-commerce Accountant',
    short: 'Marketplace reconciliation, TCS and TDS tracking and channel-wise profit.',
    intro: 'For marketplace sellers and D2C brands: every payout matched to orders, fees, returns and tax deductions.',
    offerings: [
      ['E-commerce bookkeeping', 'Sales, returns, fees and inventory recorded by channel and GSTIN.'],
      ['GST filing', 'Multi-state GST returns, TCS credit from GSTR-8 data and input tax credit tracking.'],
      ['Reconciliation and reporting', 'Settlement matching, claim list and channel-wise monthly profit and loss.'],
    ],
    platforms: ['Amazon', 'Flipkart', 'Meesho', 'Myntra', 'Shopify', 'WooCommerce', 'JioMart', 'Blinkit'],
  },
  {
    slug: 'restaurant', photo: payment, title: 'Restaurant Accountant',
    short: 'Daily sales, food cost, aggregator payouts and staff payroll.',
    intro: 'For restaurants, cafes and cloud kitchens, where margins are decided by food cost, wastage and aggregator charges.',
    offerings: [
      ['Daily sales reconciliation', 'POS totals matched with cash, card, UPI and aggregator settlements.'],
      ['Food cost control', 'Purchase, stock and recipe-based consumption reviewed every month.'],
      ['Payroll and compliance', 'Staff salaries, statutory deductions and GST filings.'],
    ],
    platforms: ['Swiggy', 'Zomato', 'POS systems', 'UPI and card machines'],
  },
  {
    slug: 'startup', photo: pitch, title: 'Startup Accountant',
    short: 'Clean books, runway reporting and investor-ready numbers.',
    intro: 'For founders who need reliable numbers for decisions, investors and due diligence without hiring a full finance team.',
    offerings: [
      ['Books and compliance', 'Accounting, GST, TDS and payroll from the first month.'],
      ['Runway and unit economics', 'Burn, cash runway and contribution margin reported monthly.'],
      ['Investor readiness', 'Data room preparation, historical clean-up and diligence support.'],
    ],
    platforms: ['Zoho Books', 'Tally', 'QuickBooks', 'Payment gateways'],
  },
]
