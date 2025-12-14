import axios from 'axios'

const baseURL = import.meta.env.VITE_STRAPI_URL || 'http://localhost:1337'

export const api = axios.create({
  baseURL,
})

// Helper to normalize Strapi v4+ response structure
const normalizeData = (item) => {
  // If item has attributes, it's v4+ format - flatten it
  if (item?.attributes) {
    return { id: item.id, documentId: item.documentId, ...item.attributes }
  }
  // Otherwise return as-is
  return item
}

export const getPageBySlug = async (slug) => {
  const { data } = await api.get(`/api/pages`, {
    params: { filters: { slug: { $eq: slug } }, populate: '*' },
  })
  return normalizeData(data?.data?.[0]) || null
}

export const getProjects = async () => {
  const { data } = await api.get(`/api/projects`, { params: { populate: '*' } })
  return (data?.data || []).map(normalizeData)
}

export const getBlogPosts = async () => {
  const { data } = await api.get(`/api/blog-posts`, { params: { populate: '*' } })
  return (data?.data || []).map(normalizeData)
}

export const submitContact = async (payload) => {
  try {
    const { data } = await api.post('/api/contact-messages', {
      data: payload,
    })
    return { ok: true, id: data?.data?.id }
  } catch (err) {
    console.error('submitContact error', err?.response?.data || err)
    return { ok: false, error: err?.response?.data?.error || 'Failed to submit' }
  }
}
