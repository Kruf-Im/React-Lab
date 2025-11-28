import { useState } from 'react'
import Counter from './lr6/Counter/Counter'
import './App.css'
import GithubRepository from './lr6/GitHubRepository/GithubRepository'
import ScrollPositionTest from './lr6/ScrollPositionTest/ScrollPositionTest'

function App() {
  
  return (
    <div>
      <h1>Лічильники</h1>
      <Counter></Counter>
      <Counter step={5}></Counter>
      <h1>Репозиторії GitHub</h1>
      <GithubRepository></GithubRepository>
      <h1>Хук useScrollPosition()</h1>
      <ScrollPositionTest></ScrollPositionTest>
    </div>
  )
}

export default App
