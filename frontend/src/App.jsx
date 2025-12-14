import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import { AppBar, Toolbar, Button, Container } from '@mui/material'

export default function App() {
  return (
    <div>
      <AppBar position="static" color="primary">
        <Toolbar sx={{ gap: 1 , backgroundColor: '#62214e', display: 'flex', justifyContent: 'center'}}>
          <Button color="inherit"sx={{":hover": { backgroundColor: '#4a193b' , borderBottom: '2px solid #d7d7d7ff' }}} component={NavLink} to="/">Home</Button>
          <Button color="inherit" sx={{":hover": { backgroundColor: '#4a193b' , borderBottom: '2px solid #d7d7d7ff' }}} component={NavLink} to="/about">About</Button>
          <Button color="inherit" sx={{":hover": { backgroundColor: '#4a193b' , borderBottom: '2px solid #d7d7d7ff' }}} component={NavLink} to="/projects">Projects</Button>
          <Button color="inherit" sx={{":hover": { backgroundColor: '#4a193b' , borderBottom: '2px solid #d7d7d7ff' }}} component={NavLink} to="/blog">Blog</Button>
          <Button color="inherit" sx={{":hover": { backgroundColor: '#4a193b' , borderBottom: '2px solid #d7d7d7ff' }}} component={NavLink} to="/contact">Contact</Button>
        </Toolbar>
      </AppBar>
      <Container className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Container>
    </div>
  )
}
