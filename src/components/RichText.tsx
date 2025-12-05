import React from 'react'

interface TextNode {
  text: string
  bold?: boolean
  italic?: boolean
  underline?: boolean
}

interface LinkNode {
  type: 'link'
  url: string
  children: ContentNode[]
}

interface ParagraphNode {
  type: 'paragraph'
  children: ContentNode[]
}

interface HeadingNode {
  type: 'heading'
  tag: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  children: ContentNode[]
}

interface ListNode {
  type: 'list'
  listType: 'bullet' | 'number'
  children: ListItemNode[]
}

interface ListItemNode {
  type: 'listitem'
  children: ContentNode[]
}

type ContentNode = TextNode | LinkNode | ParagraphNode | HeadingNode | ListNode | ListItemNode | { type: string; children?: ContentNode[]; [key: string]: unknown }

interface RichTextProps {
  content: {
    root?: {
      children?: ContentNode[]
    }
  } | null | undefined
}

function renderTextNode(node: TextNode, index: number): React.ReactNode {
  let text: React.ReactNode = node.text

  if (node.bold) {
    text = <strong key={`bold-${index}`}>{text}</strong>
  }
  if (node.italic) {
    text = <em key={`italic-${index}`}>{text}</em>
  }
  if (node.underline) {
    text = <u key={`underline-${index}`}>{text}</u>
  }

  return text
}

function renderNode(node: ContentNode, index: number): React.ReactNode {
  // Text node (has 'text' property)
  if ('text' in node) {
    return <React.Fragment key={index}>{renderTextNode(node as TextNode, index)}</React.Fragment>
  }

  const typedNode = node as { type: string; children?: ContentNode[]; [key: string]: unknown }

  // Element nodes
  switch (typedNode.type) {
    case 'paragraph':
      return (
        <p key={index}>
          {typedNode.children?.map((child, i) => renderNode(child, i))}
        </p>
      )

    case 'heading': {
      const tag = (typedNode as unknown as HeadingNode).tag || 'h2'
      return React.createElement(
        tag,
        { key: index },
        typedNode.children?.map((child, i) => renderNode(child, i))
      )
    }

    case 'list': {
      const listType = (typedNode as unknown as ListNode).listType
      const ListTag = listType === 'number' ? 'ol' : 'ul'
      return React.createElement(
        ListTag,
        { key: index },
        typedNode.children?.map((child, i) => renderNode(child, i))
      )
    }

    case 'listitem':
      return (
        <li key={index}>
          {typedNode.children?.map((child, i) => renderNode(child, i))}
        </li>
      )

    case 'link': {
      const url = (typedNode as unknown as LinkNode).url
      return (
        <a key={index} href={url} target="_blank" rel="noopener noreferrer">
          {typedNode.children?.map((child, i) => renderNode(child, i))}
        </a>
      )
    }

    default:
      // Fallback for unknown types
      if (typedNode.children) {
        return (
          <div key={index}>
            {typedNode.children.map((child, i) => renderNode(child, i))}
          </div>
        )
      }
      return null
  }
}

export function RichText({ content }: RichTextProps) {
  if (!content?.root?.children) {
    return null
  }

  return (
    <div className="rich-text">
      {content.root.children.map((node, index) => renderNode(node, index))}
    </div>
  )
}
