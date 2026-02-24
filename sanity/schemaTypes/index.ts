import { type SchemaTypeDefinition } from 'sanity'
import event from './event'
import newsletter from './newsletter'
import gallery from './gallery'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [event, newsletter, gallery],
}
