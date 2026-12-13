import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { App, pageFor } from './App'

export * as business from './data/business'
export { menu } from './data/menu'
export { pageFor }

export function render(url) {
  return renderToString(<StaticRouter location={url}><App /></StaticRouter>)
}
