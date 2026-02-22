import { useState, useEffect, useRef } from 'react'

const indianNames = [
  'Aarav Sharma',
  'Priya Patel',
  'Arjun Kumar',
  'Ananya Singh',
  'Rohan Gupta',
  'Divya Mishra',
  'Aditya Verma',
  'Ishita Reddy',
  'Vikram Nair',
  'Sneha Desai',
]

export default function InfiniteScroll() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const loadMoreCount = useRef(0)

  // Fetch initial users on component mount
  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      const data = await response.json()
      // Replace names with Indian names
      const usersWithIndianNames = data.map((user, index) => ({
        ...user,
        name: indianNames[index % indianNames.length],
      }))
      setUsers(prevUsers => [...prevUsers, ...usersWithIndianNames])
    } catch (error) {
      console.error('Error fetching users:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLoadMore = () => {
    loadMoreCount.current += 1
    fetchUsers()
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Infinite Scroll Users</h1>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '20px',
        marginBottom: '20px'
      }}>
        {users.map(user => (
          <div
            key={user.id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '15px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            <h3 style={{ margin: '0 0 10px 0' }}>{user.name}</h3>
            <p style={{ margin: '5px 0' }}>
              <strong>Email:</strong> {user.email}
            </p>
            <p style={{ margin: '5px 0' }}>
              <strong>Phone:</strong> {user.phone}
            </p>
            <p style={{ margin: '5px 0' }}>
              <strong>Company:</strong> {user.company.name}
            </p>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center' }}>
        <button
          onClick={handleLoadMore}
          disabled={loading}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.6 : 1
          }}
        >
          {loading ? 'Loading...' : 'Load More'}
        </button>
      </div>
    </div>
  )
}
