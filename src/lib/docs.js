// Pure helpers shared by the tools.

const ONES = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen']
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety']

const below100 = (n) => (n < 20 ? ONES[n] : `${TENS[Math.floor(n / 10)]} ${ONES[n % 10]}`.trim())
const below1000 = (n) => `${n >= 100 ? `${ONES[Math.floor(n / 100)]} Hundred ` : ''}${below100(n % 100)}`.trim()

function words(n) {
  const parts = []
  if (n >= 10000000) parts.push(`${words(Math.floor(n / 10000000))} Crore`)
  const lakh = Math.floor((n % 10000000) / 100000)
  const thousand = Math.floor((n % 100000) / 1000)
  if (lakh) parts.push(`${below100(lakh)} Lakh`)
  if (thousand) parts.push(`${below100(thousand)} Thousand`)
  if (n % 1000) parts.push(below1000(n % 1000))
  return parts.join(' ')
}

export function rupeesInWords(amount) {
  const paise = Math.round(amount * 100)
  const rupees = Math.floor(paise / 100)
  const rest = paise % 100
  return `Rupees ${words(rupees) || 'Zero'}${rest ? ` and ${below100(rest)} Paise` : ''} Only`
}

export const money = (n) => '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

// Last day of a term of `months` months that begins on `start` (yyyy-mm-dd).
export function endDate(start, months) {
  if (!start || !(months > 0)) return ''
  const [y, m, d] = start.split('-').map(Number)
  const lastDayOfTarget = new Date(Date.UTC(y, m - 1 + months + 1, 0)).getUTCDate()
  const sameDay = new Date(Date.UTC(y, m - 1 + months, Math.min(d, lastDayOfTarget)))
  if (d <= lastDayOfTarget) sameDay.setUTCDate(sameDay.getUTCDate() - 1)
  return sameDay.toISOString().slice(0, 10)
}

export const niceDate = (iso) =>
  iso ? new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : ''

export const today = () => {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

export function emi(principal, annualRate, months) {
  const r = annualRate / 1200
  if (!(months > 0)) return 0
  return r ? (principal * r * (1 + r) ** months) / ((1 + r) ** months - 1) : principal / months
}

const page = (title, body) => `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title}</title><style>
body{font-family:'Times New Roman',serif;font-size:12pt;line-height:1.55;color:#000;margin:0}
h2{text-align:center;font-size:15pt;margin:0 0 14pt}h3{font-size:12pt;margin:14pt 0 4pt}
p,li{margin:0 0 7pt}mark{background:none;color:#000}
table{width:100%;border-collapse:collapse;margin:8pt 0}th,td{border:1px solid #555;padding:5pt;text-align:left;vertical-align:top}
.num{text-align:right}.stamp-space{height:110mm}
@page{size:A4;margin:18mm}</style></head><body>${body}</body></html>`

// "Save as PDF" from the browser print dialog, printing only the document.
export function printDoc(title, body) {
  const frame = document.createElement('iframe')
  frame.style.cssText = 'position:fixed;width:0;height:0;border:0'
  frame.onload = () => {
    frame.contentWindow.focus()
    frame.contentWindow.print()
    setTimeout(() => frame.remove(), 60000)
  }
  frame.srcdoc = page(title, body)
  document.body.appendChild(frame)
}

export function downloadWord(filename, body) {
  const url = URL.createObjectURL(new Blob(['\ufeff', page(filename, body)], { type: 'application/msword' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `${filename}.doc`
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
