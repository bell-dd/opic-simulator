import { useEffect, useState } from 'react'

function App() {
  const [status, setStatus] = useState('확인 중...')

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => setStatus(`백엔드 연결됨 (${data.status})`))
      .catch(() => setStatus('백엔드에 연결할 수 없습니다'))
  }, [])

  return (
    <main>
      <h1>OPIc 시뮬레이터</h1>
      <p>{status}</p>
    </main>
  )
}

export default App
