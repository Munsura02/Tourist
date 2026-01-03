import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'

const Dashboard = () => {
  const { user } = useAuth()
  const navigate = useNavigate()

  return (
    <Layout>
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.firstName || 'Traveler'}! ✈️
          </h2>
          <p className="text-gray-600">Start planning your next adventure</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <button
            onClick={() => navigate('/trips/new')}
            className="bg-primary-600 text-white p-6 rounded-lg shadow-md hover:bg-primary-700 transition text-left"
          >
            <h3 className="text-xl font-semibold mb-2">Plan New Trip</h3>
            <p className="text-primary-100">Create a new travel itinerary</p>
          </button>

          <button
            onClick={() => navigate('/trips')}
            className="bg-white border-2 border-primary-200 text-primary-700 p-6 rounded-lg shadow-md hover:border-primary-300 transition text-left"
          >
            <h3 className="text-xl font-semibold mb-2">My Trips</h3>
            <p className="text-gray-600">View all your planned trips</p>
          </button>
        </div>

        {/* Recommended Destinations */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Recommended Destinations</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['Paris', 'Tokyo', 'New York'].map((city) => (
              <div key={city} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                <h4 className="font-semibold text-gray-900 mb-1">{city}</h4>
                <p className="text-sm text-gray-600">Popular destination</p>
              </div>
            ))}
          </div>
        </div>
    </Layout>
  )
}

export default Dashboard

