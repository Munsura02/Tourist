import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Layout from '../components/Layout'
import { formatInRupees } from '../utils/currency'

const ItineraryBuilder = () => {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const [trip, setTrip] = useState(null)
  const [cities, setCities] = useState([])
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchTrip()
    fetchItinerary()
  }, [tripId])

  const fetchTrip = async () => {
    try {
      const response = await axios.get(`/api/trips/${tripId}`)
      setTrip(response.data.trip)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load trip')
      console.error('Error fetching trip:', err)
    }
  }

  const fetchItinerary = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`/api/itinerary/trips/${tripId}`)
      setCities(response.data.cities)
      setActivities(response.data.activities)
      setError('')
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load itinerary')
      console.error('Error fetching itinerary:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleRemoveCity = async (tripCityId) => {
    if (!window.confirm('Remove this city from your trip?')) {
      return
    }

    try {
      await axios.delete(`/api/itinerary/trips/${tripId}/cities/${tripCityId}`)
      fetchItinerary() // Refresh itinerary
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to remove city')
      console.error('Error removing city:', err)
    }
  }

  const handleRemoveActivity = async (tripActivityId) => {
    if (!window.confirm('Remove this activity from your trip?')) {
      return
    }

    try {
      await axios.delete(`/api/itinerary/trips/${tripId}/activities/${tripActivityId}`)
      fetchItinerary() // Refresh itinerary
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to remove activity')
      console.error('Error removing activity:', err)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    })
  }

  // Group activities by date
  const activitiesByDate = activities.reduce((acc, activity) => {
    const date = activity.activityDate
    if (!acc[date]) {
      acc[date] = []
    }
    acc[date].push(activity)
    return acc
  }, {})

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-lg text-gray-600">Loading itinerary...</div>
        </div>
      </Layout>
    )
  }

  if (error && !trip) {
    return (
      <Layout>
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
          {error}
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
          onClick={() => navigate(`/trips/${tripId}`)}
          className="text-primary-600 hover:text-primary-700 mb-4 inline-flex items-center gap-2"
        >
          ← Back to Trip Details
        </button>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Itinerary: {trip?.name}
            </h1>
            <p className="text-gray-600">Build your travel plan</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => navigate(`/trips/${tripId}/cities`)}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
            >
              + Add City
            </button>
            <button
              onClick={() => {
                if (cities.length > 0) {
                  // Navigate to activities with first city selected
                  navigate(`/trips/${tripId}/activities/${cities[0].cityId}`)
                } else {
                  alert('Please add cities to your trip first before adding activities.')
                }
              }}
              className="px-4 py-2 border border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition"
            >
              + Add Activity
            </button>
          </div>
        </div>
      </div>

      {/* Cities Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Cities</h2>
        {cities.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p className="mb-4">No cities added yet</p>
            <button
              onClick={() => navigate(`/trips/${tripId}/cities`)}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Add your first city →
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {cities.map((city, index) => (
              <div
                key={city.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl font-bold text-primary-600">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {city.cityName}
                        </h3>
                        <p className="text-sm text-gray-600">{city.country}</p>
                      </div>
                    </div>
                      <div className="ml-12 space-y-1 text-sm text-gray-600">
                        <div>
                          <span className="font-medium">Arrival:</span> {formatDate(city.arrivalDate)}
                        </div>
                        <div>
                          <span className="font-medium">Departure:</span> {formatDate(city.departureDate)}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate(`/trips/${tripId}/activities/${city.cityId}`)}
                        className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                      >
                        View Activities
                      </button>
                      <button
                        onClick={() => handleRemoveCity(city.id)}
                        className="text-red-600 hover:text-red-700 text-sm font-medium"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Activities Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Activities</h2>
        {activities.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p className="mb-4">No activities added yet</p>
            {cities.length > 0 ? (
              <button
                onClick={() => navigate(`/trips/${tripId}/activities/${cities[0].cityId}`)}
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Add your first activity →
              </button>
            ) : (
              <p className="text-sm">Add cities first to view activities</p>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {Object.keys(activitiesByDate).sort().map((date) => (
              <div key={date}>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {formatDate(date)}
                </h3>
                <div className="space-y-3">
                  {activitiesByDate[date].map((activity) => (
                    <div
                      key={activity.id}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-1">
                            {activity.activityName}
                          </h4>
                          <div className="flex items-center gap-3 text-sm text-gray-600 mb-2">
                            <span className="px-2 py-1 bg-gray-100 rounded">
                              {activity.category}
                            </span>
                            <span>{formatInRupees(activity.cost)}</span>
                            {activity.durationHours > 0 && (
                              <span>{activity.durationHours} {activity.durationHours === 1 ? 'hour' : 'hours'}</span>
                            )}
                          </div>
                          {activity.description && (
                            <p className="text-sm text-gray-600">{activity.description}</p>
                          )}
                        </div>
                        <button
                          onClick={() => handleRemoveActivity(activity.id)}
                          className="text-red-600 hover:text-red-700 text-sm font-medium ml-4"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  )
}

export default ItineraryBuilder

