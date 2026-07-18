import { Context } from '../../context'
import { getConnInfo } from './conninfo'

describe('getConnInfo', () => {
  it('gets the client address from CF-Connecting-IP', () => {
    const address = '203.0.113.1'
    const request = new Request('https://example.com/', {
      headers: { 'cf-connecting-ip': address },
    })

    const info = getConnInfo(new Context(request))

    expect(info.remote.address).toBe(address)
    expect(info.remote.addressType).toBeUndefined()
  })
})
