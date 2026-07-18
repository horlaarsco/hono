import type { Context } from '../../context'
import type { GetConnInfo } from '../../helper/conninfo'
import type { LambdaEvent } from './handler'

type Env = {
  Bindings: {
    event: LambdaEvent
  }
}

const getSourceIp = (event: LambdaEvent): string | undefined => {
  const requestContext = event.requestContext

  if ('http' in requestContext) {
    return requestContext.http.sourceIp
  }

  if ('identity' in requestContext && 'sourceIp' in requestContext.identity) {
    return requestContext.identity.sourceIp
  }

  const headers =
    'multiValueHeaders' in event && event.multiValueHeaders
      ? event.multiValueHeaders
      : event.headers
  const forwardedFor = Object.entries(headers ?? {}).find(
    ([name]) => name.toLowerCase() === 'x-forwarded-for'
  )?.[1]
  const value = Array.isArray(forwardedFor) ? forwardedFor[0] : forwardedFor

  return value?.split(',', 1)[0].trim()
}

export const getConnInfo: GetConnInfo = (c: Context<Env>) => ({
  remote: {
    address: getSourceIp(c.env.event),
  },
})
