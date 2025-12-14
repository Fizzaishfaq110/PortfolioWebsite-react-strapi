import { useEffect, useState } from 'react'
import { getPageBySlug } from '../api/client'
import { Typography, CircularProgress, Box } from '@mui/material'
import { renderBlocks } from '../utils/renderBlocks.jsx'

export default function About() {
  const [page, setPage] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getPageBySlug('about')
      .then((p) => {
        if (p) setPage(p)
        else setError('No about page found. Please create it in Strapi.')
        setLoading(false)
      })
      .catch((err) => {
        setError('Failed to load page. Is Strapi running?')
        setLoading(false)
      })
  }, [])

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>
  if (error) return <Typography color="error">{error}</Typography>
  if (!page) return <Typography>No content</Typography>

  const heroImageUrl = (() => {
    const src = page?.heroImage?.url
      || page?.heroImage?.formats?.medium?.url
      || page?.heroImage?.data?.attributes?.url
      || page?.heroImage?.data?.attributes?.formats?.medium?.url
    if (!src) return null
    return src.startsWith('http') ? src : `http://localhost:1337${src}`
  })()

  return (
    <Box>
      {heroImageUrl && (
        <Box sx={{ mb: 3, overflow: 'hidden', boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}>
          <Box
            component="img"
            src={heroImageUrl}
            alt={page?.title || 'About hero'}
            sx={{ width: '100%', height: '60vh', objectFit: 'cover' }}
          />
        </Box>
      )}

      <Typography variant="h4" gutterBottom>{page?.title || 'About'}</Typography>
      <Box sx={{ mt: 2 }}>
        {page?.body ? renderBlocks(page.body) : <Typography>About me placeholder.</Typography>}
      </Box>
    </Box>
  )
}
