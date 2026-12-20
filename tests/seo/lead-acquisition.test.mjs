import { test } from 'node:test'
import assert from 'node:assert/strict'
import { acquisitionChannel } from '../../lib/lead-acquisition.ts'
const origin = 'https://monforfait.ma'
test('attribution only records a fixed channel, never query strings or raw referrers', () => {
    assert.equal(acquisitionChannel('https://www.google.ma/?q=secret', '', origin), 'google_organic')
    assert.equal(acquisitionChannel('https://not-google.com/?q=personal', '?utm_source=customer-email', origin), 'referral')
    assert.equal(acquisitionChannel(origin + '/blog/?email=private', '', origin), 'internal')
    assert.equal(acquisitionChannel('', '?utm_campaign=private&utm_medium=cpc', origin), 'paid_search')
    assert.equal(acquisitionChannel('not a URL', '', origin), 'direct_or_unknown')
})
