import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import PrivateRoute from './components/PrivateRoute'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import CreateTrip from './pages/CreateTrip'
import MyTrips from './pages/MyTrips'
import TripDetail from './pages/TripDetail'
import ItineraryBuilder from './pages/ItineraryBuilder'
import CitySearch from './pages/CitySearch'
import ActivitySearch from './pages/ActivitySearch'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/trips"
            element={
              <PrivateRoute>
                <MyTrips />
              </PrivateRoute>
            }
          />
          <Route
            path="/trips/new"
            element={
              <PrivateRoute>
                <CreateTrip />
              </PrivateRoute>
            }
          />
          <Route
            path="/trips/:id"
            element={
              <PrivateRoute>
                <TripDetail />
              </PrivateRoute>
            }
          />
          <Route
            path="/trips/:tripId/itinerary"
            element={
              <PrivateRoute>
                <ItineraryBuilder />
              </PrivateRoute>
            }
          />
          <Route
            path="/trips/:tripId/cities"
            element={
              <PrivateRoute>
                <CitySearch />
              </PrivateRoute>
            }
          />
          <Route
            path="/trips/:tripId/activities/:cityId?"
            element={
              <PrivateRoute>
                <ActivitySearch />
              </PrivateRoute>
            }
          />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App

