import React from 'react'
import { readFile, writeFile } from 'node:fs/promises'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

const file = 'dist/index.html'
const html = await readFile(file, 'utf8')
const root = '<div id="root"></div>'
if (!html.includes(root)) throw new Error('Missing app root in built HTML')
await writeFile(file, html.replace(root, () => `<div id="root">${renderToString(<App />)}</div>`))
