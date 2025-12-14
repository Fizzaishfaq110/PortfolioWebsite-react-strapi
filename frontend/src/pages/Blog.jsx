import { useEffect, useState } from 'react'
import { getBlogPosts } from '../api/client'
import { Typography, CircularProgress, Box, Divider } from '@mui/material'
import ReactMarkdown from 'react-markdown'

export default function Blog() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getBlogPosts()
      .then((arr) => { setItems(arr); setLoading(false) })
      .catch((err) => {
        setError('Failed to load blog posts.')
        setLoading(false)
      })
  }, [])

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>
  if (error) return <Typography color="error">{error}</Typography>
  if (!items.length) return <Typography>No blog posts yet</Typography>

  return (
    <Box>
      <Typography variant="h3" sx={{ mb: 4, fontWeight: 'bold' }}>Blogs</Typography>
      {items.map((post, idx) => (
        <Box key={post.id} sx={{ mb: 6 }}>
          <article>
            <Typography variant="h4" sx={{ mb: 1, fontWeight: 'bold', color: '#333' }}>
              {post?.title || 'Untitled'}
            </Typography>
            <Typography variant="caption" sx={{ color: '#999', mb: 2, display: 'block',mb: 1, fontWeight: 'bold' }}>
              {new Date(post?.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </Typography>
            
            {post?.excerpt && (
              <Typography variant="body1" sx={{ mb: 5, color: '#2c2c2cff' }}>
                {post.excerpt}
              </Typography>
            )}
            
            {post?.body && (
              <Box 
                sx={{ 
                  mb: 3,
                  '& img': { maxWidth: '100%', height: '80vh', borderRadius: 2, my: 2 },
                  '& p': { mb: 4, lineHeight: 1.8 },
                  '& h1, & h2, & h3, & h4, & h5, & h6': { mt: 3, mb: 1, fontWeight: 'bold' },
                  '& ul, & ol': { mb: 2, pl: 3 },
                  '& li': { mb: 1 },
                  '& blockquote': { borderLeft: '4px solid #ccc', pl: 2, my: 2, fontStyle: 'italic', color: '#666' }
                }}
              >
                <ReactMarkdown>{post.body}</ReactMarkdown>
              </Box>
            )}
          </article>
          {idx < items.length - 1 && <Divider sx={{ my: 6 }} />}
        </Box>
      ))}
    </Box>
  )
}
