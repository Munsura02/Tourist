import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Layout from '../components/Layout'

const TripDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [trip, setTrip] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchTrip()
  }, [id])

  const fetchTrip = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`/api/trips/${id}`)
      setTrip(response.data.trip)
      setError('')
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load trip')
      console.error('Error fetching trip:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm(`Are you sure you want to delete "${trip.name}"? This action cannot be undone.`)) {
      return
    }

    try {
      await axios.delete(`/api/trips/${id}`)
      navigate('/trips')
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete trip')
      console.error('Error deleting trip:', err)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-lg text-gray-600">Loading trip details...</div>
        </div>
      </Layout>
    )
  }

  if (error || !trip) {
    return (
      <Layout>
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
          {error || 'Trip not found'}
        </div>
        <button
          onClick={() => navigate('/trips')}
          className="mt-4 text-primary-600 hover:text-primary-700"
        >
          ← Back to My Trips
        </button>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="mb-6">
        <button
          onClick={() => navigate('/trips')}
          className="text-primary-600 hover:text-primary-700 mb-4 inline-flex items-center gap-2"
        >
          ← Back to My Trips
        </button>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{trip.name}</h1>
            {trip.description && (
              <p className="text-gray-600 mb-4">{trip.description}</p>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => navigate(`/trips/${trip.id}/edit`)}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Trip Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <span className="text-sm text-gray-600">Start Date</span>
            <p className="text-lg font-medium text-gray-900">{formatDate(trip.startDate)}</p>
          </div>
          <div>
            <span className="text-sm text-gray-600">End Date</span>
            <p className="text-lg font-medium text-gray-900">{formatDate(trip.endDate)}</p>
          </div>
          <div>
            <span className="text-sm text-gray-600">Created</span>
            <p className="text-lg font-medium text-gray-900">
              {new Date(trip.createdAt).toLocaleDateString()}
            </p>
          </div>
          <div>
            <span className="text-sm text-gray-600">Status</span>
            <p className="text-lg font-medium text-gray-900">
              {new Date(trip.endDate) < new Date() ? 'Completed' : 'Upcoming'}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Itinerary</h2>
          <button
            onClick={() => navigate(`/trips/${trip.id}/itinerary`)}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
          >
            Build Itinerary
          </button>
        </div>
        <div className="text-center py-8 text-gray-500">
          <p>Start building your itinerary by adding cities and activities!</p>
        </div>
      </div>
    </Layout>
  )
}

export default TripDetail

