import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Layout from '../components/Layout'

const CitySearch = () => {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const [cities, setCities] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [addingCity, setAddingCity] = useState(null)

  useEffect(() => {
    fetchCities()
  }, [searchTerm])

  const fetchCities = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await axios.get(`/api/cities?search=${encodeURIComponent(searchTerm)}&limit=50`)
      
      // Deduplicate cities by ID to prevent any repeats
      const citiesArray = Array.isArray(response.data.cities) 
        ? response.data.cities 
        : []
      
      // Remove duplicates based on city ID
      const uniqueCities = citiesArray.filter((city, index, self) =>
        index === self.findIndex(c => c.id === city.id)
      )
      
      setCities(uniqueCities)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load cities')
      setCities([]) // Clear on error
      console.error('Error fetching cities:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddCity = async (city) => {
    if (!tripId) {
      alert('Trip ID is missing')
      return
    }

    setAddingCity(city.id)
    try {
      // Get trip details first to get date range
      const tripResponse = await axios.get(`/api/trips/${tripId}`)
      const trip = tripResponse.data.trip

      // For MVP, use trip start/end dates as city dates
      // In a full implementation, you'd show a date picker
      const response = await axios.post(`/api/itinerary/trips/${tripId}/cities`, {
        cityId: city.id,
        arrivalDate: trip.startDate,
        departureDate: trip.endDate,
        transportCost: 0,
        accommodationCost: 0
      })

      alert(`Added ${city.name} to your trip!`)
      navigate(`/trips/${tripId}/itinerary`)
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to add city to trip')
      console.error('Error adding city:', err)
    } finally {
      setAddingCity(null)
    }
  }

  const getCostLevel = (costIndex) => {
    if (costIndex < 50) return { text: 'Budget', color: 'text-green-600' }
    if (costIndex < 75) return { text: 'Moderate', color: 'text-yellow-600' }
    return { text: 'Expensive', color: 'text-red-600' }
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Search Cities</h1>
        <p className="text-gray-600">Find and add cities to your trip</p>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search cities by name or country..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center py-12 text-gray-600">Loading cities...</div>
      ) : cities.length === 0 ? (
        <div className="text-center py-12 text-gray-600">
          No cities found. Try a different search term.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cities
            .filter((city, index, self) => 
              // Additional deduplication check
              index === self.findIndex(c => c.id === city.id)
            )
            .map((city) => {
            const costLevel = getCostLevel(city.costIndex)
            return (
              <div
                key={`city-${city.id}-${city.name}`}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6"
              >
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">
                    {city.name}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {city.country} {city.countryCode && `(${city.countryCode})`}
                  </p>
                </div>

                {city.description && (
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {city.description}
                  </p>
                )}

                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Popularity:</span>
                    <span className="font-medium">{city.popularityScore}/100</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cost Level:</span>
                    <span className={`font-medium ${costLevel.color}`}>
                      {costLevel.text}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleAddCity(city)}
                  disabled={addingCity === city.id}
                  className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {addingCity === city.id ? 'Adding...' : '+ Add to Trip'}
                </button>
              </div>
            )
          })}
        </div>
      )}
    </Layout>
  )
}

export default CitySearch

