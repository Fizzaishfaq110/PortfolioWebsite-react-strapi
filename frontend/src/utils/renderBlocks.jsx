export const renderBlocks = (blocks) => {
  if (!blocks || !Array.isArray(blocks)) return ''
  
  return blocks.map((block, idx) => {
    if (block.type === 'paragraph') {
      return (
        <p key={idx}>
          {block.children?.map((child, childIdx) => (
            <span key={childIdx}>{child.text || ''}</span>
          )) || ''}
        </p>
      )
    }
    if (block.type === 'heading') {
      const level = block.level || 2
      const HeadingTag = `h${level}`
      return (
        <HeadingTag key={idx}>
          {block.children?.map((child, childIdx) => (
            <span key={childIdx}>{child.text || ''}</span>
          )) || ''}
        </HeadingTag>
      )
    }
    if (block.type === 'list') {
      const ListTag = block.format === 'ordered' ? 'ol' : 'ul'
      return (
        <ListTag key={idx}>
          {block.children?.map((item, itemIdx) => (
            <li key={itemIdx}>
              {item.children?.map((child, childIdx) => (
                <span key={childIdx}>{child.text || ''}</span>
              )) || ''}
            </li>
          )) || []}
        </ListTag>
      )
    }
    if (block.type === 'quote') {
      return (
        <blockquote key={idx} style={{ borderLeft: '4px solid #ccc', paddingLeft: '16px', fontStyle: 'italic' }}>
          {block.children?.map((child, childIdx) => (
            <span key={childIdx}>{child.text || ''}</span>
          )) || ''}
        </blockquote>
      )
    }
    // Fallback for unknown block types
    return null
  })
}
