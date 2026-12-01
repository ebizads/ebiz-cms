import {defineCliConfig} from 'sanity/cli'

const projectId = '7l9hdg4d'
const dataset = 'production'

console.log('✅ Project ID:', projectId)
console.log('✅ Dataset:', dataset)

export default defineCliConfig({
  api: {
    projectId,
    dataset,
  },
})
