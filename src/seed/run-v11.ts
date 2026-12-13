import { getPayload } from 'payload'
import config from '@payload-config'
import { applyV11Content } from './v11-content'
const payload = await getPayload({ config })
await applyV11Content(payload)
console.log('v11 content applied')
process.exit(0)
