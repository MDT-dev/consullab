import { createApolloClient as getClient } from '@/lib/appolo-client'
import { GET_SERVICES, SPECIALIZATION_QUERY } from '@/lib/queries'


type locale = 'pt' | 'en'
export async function getServices(locale: locale) {
  const client = getClient()
  const { data } = await client.query({
    query: GET_SERVICES,
    variables: { locale },
  })
  return data.services
}