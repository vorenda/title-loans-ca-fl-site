import { getPayloadHMR } from '@payloadcms/next/utilities'
import config from '../src/payload.config.js'

async function writeStatePages() {
  const payload = await getPayloadHMR({ config })

  const californiaData = {
    state: 'California',
    stateCode: 'CA',
    slug: 'california',
    title: 'Title Loans in California - State Regulations & Consumer Protection',
    metaTitle: 'California Title Loans: Regulations, Rate Caps & Consumer Rights',
    metaDescription: 'Learn about California title loan regulations, 30% APR cap, minimum loan amounts, DFPI licensing requirements, and consumer protections under state law.',
    complianceInfo: {
      root: {
        type: 'root',
        children: [
          {
            type: 'heading',
            tag: 'h2',
            children: [{ type: 'text', text: 'Understanding Title Loan Laws in California' }]
          },
          {
            type: 'paragraph',
            children: [{
              type: 'text',
              text: 'California has some of the strictest consumer protection laws in the nation for title loans. All lenders must be licensed by the Department of Financial Protection and Innovation (DFPI) and comply with the California Financing Law.'
            }]
          },
          {
            type: 'heading',
            tag: 'h3',
            children: [{ type: 'text', text: 'Key Regulations' }]
          },
          {
            type: 'list',
            listType: 'bullet',
            children: [
              { type: 'listitem', children: [{ type: 'text', text: 'Maximum APR: 30% per annum (California Finance Code)' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Minimum loan amount: $2,500 for title loans' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Loan terms: Typically 24-44 months' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Rollovers: Not permitted under state law' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Prepayment penalties: Prohibited by Section 22307.5' }] }
            ]
          },
          {
            type: 'heading',
            tag: 'h3',
            children: [{ type: 'text', text: 'Consumer Protections' }]
          },
          {
            type: 'list',
            listType: 'bullet',
            children: [
              { type: 'listitem', children: [{ type: 'text', text: 'Written notice required before repossession' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Repossession fees capped at $500 to licensed agencies' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Lenders must provide clear disclosure of all costs, APR, and payment schedule' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'DFPI license number must be displayed on all loan documents' }] }
            ]
          },
          {
            type: 'heading',
            tag: 'h3',
            children: [{ type: 'text', text: 'Legal Disclaimer' }]
          },
          {
            type: 'paragraph',
            children: [{
              type: 'text',
              text: 'This information is for general educational purposes only and may not reflect the most current legal developments. Laws and regulations change frequently. Always consult with a licensed attorney or contact the California DFPI at (866) 275-2677 or visit dfpi.ca.gov for the most accurate and up-to-date information before making any financial decisions.',
              italic: true
            }]
          }
        ]
      }
    },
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
    complianceInfo: {
      root: {
        type: 'root',
        children: [
          {
            type: 'heading',
            tag: 'h2',
            children: [{ type: 'text', text: 'Understanding Title Loan Laws in Florida' }]
          },
          {
            type: 'paragraph',
            children: [{
              type: 'text',
              text: 'Florida regulates title loans under two frameworks: Chapter 537 (Title Loan Act) provides stronger consumer protections, while Chapter 516 (Consumer Finance) applies to larger loans. All lenders must be licensed by the Florida Office of Financial Regulation (OFR).'
            }]
          },
          {
            type: 'heading',
            tag: 'h3',
            children: [{ type: 'text', text: 'Key Regulations' }]
          },
          {
            type: 'list',
            listType: 'bullet',
            children: [
              { type: 'listitem', children: [{ type: 'text', text: 'Maximum APR: 30% on first $2,000; 24% on $2,000-$3,000; 18% over $3,000' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Maximum loan term: 30 days (extendable by mutual consent)' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Maximum loan amount: Up to $25,000 under Ch. 516' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Rollovers: Allowed but interest cannot exceed original rate' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Simple interest only (no capitalized interest)' }] }
            ]
          },
          {
            type: 'heading',
            tag: 'h3',
            children: [{ type: 'text', text: 'Consumer Protections' }]
          },
          {
            type: 'list',
            listType: 'bullet',
            children: [
              { type: 'listitem', children: [{ type: 'text', text: 'Written notice required before repossession' }] },
              { type: 'listitem', children: [{ type: 'text', text: '10 days advance notice before vehicle sale' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Surplus returned within 30 days after sale' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Right to reclaim vehicle before sale by paying balance plus costs' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'No prepayment penalties allowed' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Maximum late fee: $15 monthly/$7.50 semimonthly after 10 days' }] }
            ]
          },
          {
            type: 'heading',
            tag: 'h3',
            children: [{ type: 'text', text: 'Legal Disclaimer' }]
          },
          {
            type: 'paragraph',
            children: [{
              type: 'text',
              text: 'This information is for educational purposes only. Laws and regulations change frequently. Always consult with a licensed attorney or contact the Florida Office of Financial Regulation at (850) 487-9687 or visit www.flofr.gov for the most accurate and up-to-date information before making any financial decisions.',
              italic: true
            }]
          }
        ]
      }
    },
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
  } catch (error) {
    console.error('❌ Error writing state pages:', error)
    process.exit(1)
  }

  process.exit(0)
}

writeStatePages()
