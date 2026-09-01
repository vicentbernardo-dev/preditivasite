import { createClient } from '@sanity/client'

export const client = createClient({
  projectId: 'ioanix6u',
  dataset: 'production',
  useCdn: false, 
  apiVersion: '2026-09-01', 
})
