import { Context } from '../../context'
import { getConnInfo } from './conninfo'
import type { LambdaEvent } from './handler'

const createContext = (event: LambdaEvent) =>
  new Context(new Request('https://example.com/'), { env: { event } })

describe('getConnInfo', () => {
  it.each([
    [
      'API Gateway v1',
      {
        requestContext: { identity: { sourceIp: '203.0.113.3' } },
      },
      '203.0.113.3',
    ],
    [
      'API Gateway v2',
      {
        rawPath: '/',
        requestContext: { http: { sourceIp: '203.0.113.4' } },
      },
      '203.0.113.4',
    ],
    [
      'Application Load Balancer',
      {
        headers: { 'X-Forwarded-For': '203.0.113.5, 198.51.100.1' },
        requestContext: { elb: {} },
      },
      '203.0.113.5',
    ],
    [
      'VPC Lattice',
      {
        headers: { 'x-forwarded-for': ['203.0.113.6'] },
        requestContext: { serviceArn: 'arn:aws:vpc-lattice:example' },
      },
      '203.0.113.6',
    ],
  ])('gets the client address for %s events', (_, partialEvent, address) => {
    const event = partialEvent as unknown as LambdaEvent

    const info = getConnInfo(createContext(event))

    expect(info.remote.address).toBe(address)
    expect(info.remote.addressType).toBeUndefined()
  })
})
