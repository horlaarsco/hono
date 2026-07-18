import { Context } from '../../context'
import { getConnInfo } from './conninfo'

describe('getConnInfo', () => {
  it('gets the client address from the Netlify context', () => {
    const address = '203.0.113.2'
    const context = { ip: address }
    const c = new Context(new Request('https://example.com/'), {
      env: { context },
    })

    const info = getConnInfo(c)

    expect(info.remote.address).toBe(address)
    expect(info.remote.addressType).toBeUndefined()
  })
})
