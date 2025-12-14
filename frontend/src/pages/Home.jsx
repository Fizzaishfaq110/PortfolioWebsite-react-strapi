import { useEffect, useState } from 'react'
import { getPageBySlug } from '../api/client'
import { Typography, CircularProgress, Box, Button } from '@mui/material'
import { renderBlocks } from '../utils/renderBlocks.jsx'

export default function Home() {
  const [page, setPage] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getPageBySlug('home')
      .then((p) => {
        if (p) setPage(p)
        else setError('No home page found. Please create it in Strapi.')
        setLoading(false)
      })
      .catch((err) => {
        setError('Failed to load page. Is Strapi running at http://localhost:1337?')
        setLoading(false)
      })
  }, [])

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>
  if (error) return <Typography color="error">{error}</Typography>
  if (!page) return <Typography>No content</Typography>

  const extractFirstText = (blocks) => {
    if (!Array.isArray(blocks)) return null
    for (const block of blocks) {
      if (Array.isArray(block?.children)) {
        for (const child of block.children) {
          if (child?.text) return child.text
        }
      }
    }
    return null
  }

  const heroImageUrl = (() => {
    const src = page?.heroImage?.url
      || page?.heroImage?.formats?.large?.url
      || page?.heroImage?.formats?.medium?.url
      || page?.heroImage?.data?.attributes?.url
      || page?.heroImage?.data?.attributes?.formats?.large?.url
      || page?.heroImage?.data?.attributes?.formats?.medium?.url
    if (!src) return null
    return src.startsWith('http') ? src : `http://localhost:1337${src}`
  })()

  const heroSubtitle = page?.intro || extractFirstText(page?.body)
  const bodyContent = page?.intro ? page?.body : page?.body?.slice(1)

  return (
    <Box sx={{ mt: '-24px' }}>
      {heroImageUrl && (
        <Box
          sx={{
            position: 'relative',
            height: '100vh',
            width: '100vw',
            left: '50%',
            right: '50%',
            ml: '-50vw',
            mr: '-50vw',
            overflow: 'hidden',
            borderRadius: 0,
          }}
        >
          <Box
            component="img"
            src={heroImageUrl}
            alt={page?.title || 'Home hero'}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.75)',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              px: { xs: 3, md: 6 },
              textAlign: 'center',
              color: '#fff',
              background: 'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.55) 60%, rgba(0,0,0,0.6) 100%)'
            }}
          >
            <Box sx={{ maxWidth: 900 }}>
              <Typography variant="h2" sx={{ fontWeight: 800, mb: 2 }}>
                {page?.title || 'Home'}
              </Typography>
              {heroSubtitle && (
                <Typography variant="h6" sx={{ mb: 3, opacity: 0.95 }}>
                  {heroSubtitle}
                </Typography>
              )}
              {page?.url && (
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    backgroundColor: '#fff',
                    color: '#000',
                    px: 3,
                    py: 1.2,
                    fontWeight: 700,
                    textTransform: 'none',
                    '&:hover': { backgroundColor: '#f2f2f2' }
                  }}
                  href={page.url}
                >
                  View more
                </Button>
              )}
            </Box>
          </Box>
        </Box>
      )}

      <Box sx={{ mt: 4, px: { xs: 0, md: 0 } }}>
        {bodyContent ? renderBlocks(bodyContent) : null}
      </Box>
    </Box>
  )
}
