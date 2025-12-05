import { getPayload } from 'payload'
import configPromise from '../dist/payload.config.js'

async function writeStatePages() {
  const payload = await getPayload({ config: await configPromise })

  const californiaData = {
    state: 'California',
    stateCode: 'CA',
    slug: 'california',
    title: 'Title Loans in California - State Regulations & Consumer Protection',
    metaTitle: 'California Title Loans: Regulations, Rate Caps & Consumer Rights',
    metaDescription: 'Learn about California title loan regulations, 30% APR cap, minimum loan amounts, DFPI licensing requirements, and consumer protections under state law.',
    complianceInfo: `<h2>Understanding Title Loan Laws in California</h2>
<p>California has some of the strictest consumer protection laws in the nation for title loans. All lenders must be licensed by the Department of Financial Protection and Innovation (DFPI) and comply with the California Financing Law.</p>

<h3>Key Regulations</h3>
<ul>
<li>Maximum APR: 30% per annum (California Finance Code)</li>
<li>Minimum loan amount: $2,500 for title loans</li>
<li>Loan terms: Typically 24-44 months</li>
<li>Rollovers: Not permitted under state law</li>
<li>Prepayment penalties: Prohibited by Section 22307.5</li>
</ul>

<h3>Consumer Protections</h3>
<ul>
<li>Written notice required before repossession</li>
<li>Repossession fees capped at $500 to licensed agencies</li>
<li>Lenders must provide clear disclosure of all costs, APR, and payment schedule</li>
<li>DFPI license number must be displayed on all loan documents</li>
</ul>

<h3>Licensing Requirements</h3>
<p>All title loan lenders in California must hold a California Financing Law (CFL) License issued by the Department of Financial Protection and Innovation (DFPI). You can verify a lender's license at <a href="https://dfpi.ca.gov/verify-a-license/">dfpi.ca.gov/verify-a-license</a> or contact DFPI at (866) 275-2677.</p>

<h3>Legal Disclaimer</h3>
<p><em>This information is for general educational purposes only and may not reflect the most current legal developments. Laws and regulations change frequently. Always consult with a licensed attorney or contact the California DFPI at (866) 275-2677 or visit dfpi.ca.gov for the most accurate and up-to-date information before making any financial decisions.</em></p>`,
    maxLoanAmount: 0,
    interestRateInfo: '30% APR maximum (California Finance Code)',
    status: 'published'
  }

  const floridaData = {
    state: 'Florida',
    stateCode: 'FL',
    slug: 'florida',
    title: 'Title Loans in Florida - State Regulations & Consumer Protection',
    metaTitle: 'Florida Title Loans: Regulations, Rate Caps & Consumer Rights',
    metaDescription: 'Learn about Florida title loan regulations under Chapter 537, 30% APR cap on first $2,000, licensing requirements, and consumer protections.',
    complianceInfo: `<h2>Understanding Title Loan Laws in Florida</h2>
<p>Florida regulates title loans under two frameworks: Chapter 537 (Title Loan Act) provides stronger consumer protections, while Chapter 516 (Consumer Finance) applies to larger loans. All lenders must be licensed by the Florida Office of Financial Regulation (OFR).</p>

<h3>Key Regulations</h3>
<ul>
<li>Maximum APR: 30% on first $2,000; 24% on $2,000-$3,000; 18% over $3,000</li>
<li>Maximum loan term: 30 days (extendable by mutual consent)</li>
<li>Maximum loan amount: Up to $25,000 under Ch. 516</li>
<li>Rollovers: Allowed but interest cannot exceed original rate</li>
<li>Simple interest only (no capitalized interest)</li>
</ul>

<h3>Consumer Protections</h3>
<ul>
<li>Written notice required before repossession</li>
<li>10 days advance notice before vehicle sale</li>
<li>Surplus returned within 30 days after sale</li>
<li>Right to reclaim vehicle before sale by paying balance plus costs</li>
<li>No prepayment penalties allowed</li>
<li>Maximum late fee: $15 monthly/$7.50 semimonthly after 10 days</li>
</ul>

<h3>Licensing Requirements</h3>
<p>All title loan lenders in Florida must hold either a Title Loan Lender License (Ch. 537) or Consumer Finance License (Ch. 516) issued by the Florida Office of Financial Regulation (OFR). You can verify a lender's license at <a href="https://www.flofr.gov">www.flofr.gov</a> or contact OFR at (850) 487-9687.</p>

<h3>Legal Disclaimer</h3>
<p><em>This information is for educational purposes only. Laws and regulations change frequently. Always consult with a licensed attorney or contact the Florida Office of Financial Regulation at (850) 487-9687 or visit www.flofr.gov for the most accurate and up-to-date information before making any financial decisions.</em></p>`,
    maxLoanAmount: 25000,
    interestRateInfo: '30% APR on first $2,000; 24% on $2,000-$3,000; 18% over $3,000',
    status: 'published'
  }

  try {
    console.log('Writing California state page...')
    const caResult = await payload.create({
      collection: 'state-pages',
      data: californiaData,
    })
    console.log('✅ California state page created:', caResult.id)

    console.log('\nWriting Florida state page...')
    const flResult = await payload.create({
      collection: 'state-pages',
      data: floridaData,
    })
    console.log('✅ Florida state page created:', flResult.id)

    console.log('\n✅ Both state pages successfully written to CMS!')
    process.exit(0)
  } catch (error) {
    console.error('❌ Error writing state pages:', error.message)
    if (error.data) console.error('Error details:', error.data)
    process.exit(1)
  }
}

writeStatePages().catch(err => {
  console.error('Fatal error:', err)
  process.exit(1)
})
