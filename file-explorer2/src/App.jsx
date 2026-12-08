import './App.css'
import React from 'react'
import FileExplorer from './Component/FileExplorer'
import data from './data.json'

function App() {
  return (
    <FileExplorer folderData={data} />
  )
}

export default App
