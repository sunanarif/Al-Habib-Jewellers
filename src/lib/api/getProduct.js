'use server'
const baseUrl=process.env.SERVER_URL

export const getAllProducts=async()=>{
  const data = await fetch(`${baseUrl}/products`, {
        cache: 'force-cache'
    })
    return data.json()
}
export const getFeaureProducts=async()=>{
  const data = await fetch(`${baseUrl}/featureProudts`, {
        cache: 'no-store'
    })
    return data.json()
}