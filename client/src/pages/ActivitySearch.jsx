import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Layout from '../components/Layout'
import { formatInRupees } from '../utils/currency'

const ActivitySearch = () => {
  const { tripId, cityId } = useParams()
  const navigate = useNavigate()
  const [activities, setActivities] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [addingActivity, setAddingActivity] = useState(null)
  const [selectedCity, setSelectedCity] = useState(null)
  const [tripCities, setTripCities] = useState([])

  useEffect(() => {
    if (tripId) {
      fetchTripCities()
    }
  }, [tripId])

  useEffect(() => {
    if (tripCities.length > 0 && !cityId) {
      // If no cityId in URL but cities available, select first city
      const firstCity = tripCities[0]
      navigate(`/trips/${tripId}/activities/${firstCity.cityId}`, { replace: true })
    }
  }, [tripCities, cityId, tripId, navigate])

  // Reset activities when city changes
  useEffect(() => {
    if (cityId) {
      setActivities([]) // Clear activities when city changes
      fetchCityDetails()
      fetchCategories()
    }
  }, [cityId])

  // Fetch activities when city or filters change
  useEffect(() => {
    if (cityId) {
      fetchActivities()
    }
  }, [cityId, selectedCategory, searchTerm])

  const fetchTripCities = async () => {
    try {
      const response = await axios.get(`/api/itinerary/trips/${tripId}`)
      setTripCities(response.data.cities)
    } catch (err) {
      console.error('Error fetching trip cities:', err)
    }
  }

  const fetchCityDetails = async () => {
    try {
      const response = await axios.get(`/api/cities/${cityId}`)
      setSelectedCity(response.data.city)
    } catch (err) {
      console.error('Error fetching city details:', err)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await axios.get('/api/activities/categories')
      setCategories(response.data.categories)
    } catch (err) {
      console.error('Error fetching categories:', err)
    }
  }

  const fetchActivities = async () => {
    if (!cityId) {
      setActivities([]) // Clear activities if no city
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError('')
      const params = new URLSearchParams()
      params.append('cityId', cityId) // Required parameter
      if (selectedCategory) params.append('category', selectedCategory)
      if (searchTerm) params.append('search', searchTerm)

      const response = await axios.get(`/api/activities?${params.toString()}`)
      
      // Deduplicate activities by ID to prevent repeats
      const activitiesArray = Array.isArray(response.data.activities) 
        ? response.data.activities 
        : []
      
      // Remove duplicates based on activity ID
      const uniqueActivities = activitiesArray.filter((activity, index, self) =>
        index === self.findIndex(a => a.id === activity.id)
      )
      
      setActivities(uniqueActivities)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load activities')
      setActivities([]) // Clear on error
      console.error('Error fetching activities:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleCityChange = (newCityId) => {
    navigate(`/trips/${tripId}/activities/${newCityId}`)
  }

  const handleAddActivity = async (activity) => {
    if (!tripId || !cityId) {
      alert('Trip ID or City ID is missing')
      return
    }

    setAddingActivity(activity.id)
    try {
      // Get trip details for date validation
      const tripResponse = await axios.get(`/api/trips/${tripId}`)
      const trip = tripResponse.data.trip

      // Find the trip_city_id for this city
      const tripCity = tripCities.find(tc => tc.cityId === parseInt(cityId))
      const tripCityId = tripCity ? tripCity.id : null

      // Use city arrival date or trip start date
      const activityDate = tripCity ? tripCity.arrivalDate : trip.startDate

      const response = await axios.post(`/api/itinerary/trips/${tripId}/activities`, {
        activityId: activity.id,
        tripCityId: tripCityId, // Link activity to the city in the trip
        activityDate: activityDate,
        startTime: null,
        notes: ''
      })

      alert(`Added ${activity.name} to your trip!`)
      navigate(`/trips/${tripId}/itinerary`)
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to add activity to trip')
      console.error('Error adding activity:', err)
    } finally {
      setAddingActivity(null)
    }
  }

  const getCategoryIcon = (category) => {
    const icons = {
      sightseeing: '🏛️',
      food: '🍽️',
      adventure: '🎢',
      culture: '🎭',
      nature: '🌲',
      nightlife: '🌃'
    }
    return icons[category.toLowerCase()] || '📍'
  }

  return (
    <Layout>
      <div className="mb-6">
        <button
          onClick={() => navigate(`/trips/${tripId}/itinerary`)}
          className="text-primary-600 hover:text-primary-700 mb-4 inline-flex items-center gap-2"
        >
          ← Back to Itinerary
        </button>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Search Activities</h1>
        <p className="text-gray-600">
          {selectedCity ? `Activities in ${selectedCity.name}, ${selectedCity.country}` : 'Select a city to view activities'}
        </p>
      </div>

      {/* City Selector */}
      {tripCities.length > 0 && (
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select City:
          </label>
          <select
            value={cityId || ''}
            onChange={(e) => handleCityChange(e.target.value)}
            className="w-full md:w-auto px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">-- Select a city --</option>
            {tripCities.map((city) => (
              <option key={city.cityId} value={city.cityId}>
                {city.cityName}, {city.country}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Filters - Only show if city is selected */}
      {cityId && (
        <div className="mb-6 space-y-4">
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Search activities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {!cityId ? (
        <div className="text-center py-12 text-gray-600">
          {tripCities.length === 0 
            ? 'Please add cities to your trip first to view activities.'
            : 'Please select a city to view activities.'}
        </div>
      ) : loading ? (
        <div className="text-center py-12 text-gray-600">Loading activities...</div>
      ) : activities.length === 0 ? (
        <div className="text-center py-12 text-gray-600">
          No activities found for this city. Try different filters or search terms.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities
            .filter((activity, index, self) => 
              // Additional deduplication check
              index === self.findIndex(a => a.id === activity.id)
            )
            .map((activity) => (
            <div
              key={`activity-${activity.id}-${activity.cityId}`}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6"
            >
              <div className="mb-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 flex-1">
                    {getCategoryIcon(activity.category)} {activity.name}
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                  <span className="px-2 py-1 bg-gray-100 rounded">
                    {activity.category}
                  </span>
                  {activity.cityName && (
                    <span>📍 {activity.cityName}</span>
                  )}
                </div>
                {activity.description && (
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {activity.description}
                  </p>
                )}
              </div>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Cost:</span>
                  <span className="font-medium">
                    {formatInRupees(activity.cost)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">
                    {activity.durationHours > 0 
                      ? `${activity.durationHours} ${activity.durationHours === 1 ? 'hour' : 'hours'}`
                      : 'Flexible'}
                  </span>
                </div>
              </div>

              <button
                onClick={() => handleAddActivity(activity)}
                disabled={addingActivity === activity.id}
                className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {addingActivity === activity.id ? 'Adding...' : '+ Add to Trip'}
              </button>
            </div>
          ))}
        </div>
      )}
    </Layout>
  )
}

export default ActivitySearch

