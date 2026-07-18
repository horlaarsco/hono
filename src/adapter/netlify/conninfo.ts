import type { Context } from '../../context'
import type { GetConnInfo } from '../../helper/conninfo'

type Env = {
  Bindings: {
    context: {
      ip?: string
    }
  }
}

export const getConnInfo: GetConnInfo = (c: Context<Env>) => ({
  remote: {
    address: c.env.context.ip,
  },
})
