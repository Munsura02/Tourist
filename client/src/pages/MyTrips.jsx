import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import Layout from '../components/Layout'

const MyTrips = () => {
  const [trips, setTrips] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    fetchTrips()
  }, [])

  const fetchTrips = async () => {
    try {
      setLoading(true)
      const response = await axios.get('/api/trips')
      setTrips(response.data.trips)
      setError('')
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load trips')
      console.error('Error fetching trips:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (tripId, tripName) => {
    if (!window.confirm(`Are you sure you want to delete "${tripName}"? This action cannot be undone.`)) {
      return
    }

    try {
      await axios.delete(`/api/trips/${tripId}`)
      // Remove trip from list
      setTrips(trips.filter(trip => trip.id !== tripId))
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete trip')
      console.error('Error deleting trip:', err)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    })
  }

  const getDaysBetween = (startDate, endDate) => {
    const start = new Date(startDate)
    const end = new Date(endDate)
    const diffTime = Math.abs(end - start)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-lg text-gray-600">Loading your trips...</div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Trips</h1>
          <p className="text-gray-600">Manage all your travel plans</p>
        </div>
        <button
          onClick={() => navigate('/trips/new')}
          className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition"
        >
          + New Trip
        </button>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {trips.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <div className="text-6xl mb-4">✈️</div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">No trips yet</h2>
          <p className="text-gray-600 mb-6">Start planning your first adventure!</p>
          <button
            onClick={() => navigate('/trips/new')}
            className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition"
          >
            Create Your First Trip
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trips.map((trip) => (
            <div
              key={trip.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-gray-900 flex-1">
                  {trip.name}
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/trips/${trip.id}`)}
                    className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleDelete(trip.id, trip.name)}
                    className="text-red-600 hover:text-red-700 text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>

              {trip.description && (
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {trip.description}
                </p>
              )}

              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-2">
                  <span className="font-medium">📅 Dates:</span>
                  <span>
                    {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium">⏱️ Duration:</span>
                  <span>{getDaysBetween(trip.startDate, trip.endDate)} days</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium">🏙️ Cities:</span>
                  <span>{trip.cityCount} {trip.cityCount === 1 ? 'city' : 'cities'}</span>
                </div>
              </div>

              <button
                onClick={() => navigate(`/trips/${trip.id}`)}
                className="w-full bg-primary-50 text-primary-700 py-2 px-4 rounded-lg hover:bg-primary-100 transition font-medium"
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      )}
    </Layout>
  )
}

export default MyTrips

