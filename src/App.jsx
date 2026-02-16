import { useState } from 'react';
import axios from 'axios';
import './App.css';

// Simple Icons Components (No extra install needed)
const TruckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="logo-icon"><path d="M10 17h4V5H2v12h3"/><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5"/><path d="M14 17h1"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>
);
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
);
const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
);

function App() {
  const [trackingInput, setTrackingInput] = useState('');
  const [parcelData, setParcelData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!trackingInput.trim()) return;

    setLoading(true);
    setError('');
    setParcelData(null);

    try {
      // NOTE: Ensure this matches your API Port (usually 8000 for Artisan Serve)
      const response = await axios.get(`https://my-laravel-app-z1c7.onrender.com/api/track/${trackingInput}`);
      setParcelData(response.data.data);
    } catch (err) {
      console.error(err);
      setError('Tracking number not found. Please check and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      {/* Header Area */}
      <header className="app-header">
        <TruckIcon />
        <h1>Track Your Parcel</h1>
        <p style={{ color: '#6b7280', marginTop: '0.5rem' }}>Enter your tracking ID to see real-time updates.</p>
      </header>

      {/* Search Section */}
      <div className="search-card">
        <form onSubmit={handleTrack} className="input-group">
          <input
            type="text"
            className="search-input"
            placeholder="e.g. AST-888999"
            value={trackingInput}
            onChange={(e) => setTrackingInput(e.target.value)}
          />
          <button type="submit" className="search-btn" disabled={loading}>
            {loading ? '...' : <SearchIcon />} 
            {loading ? 'Searching' : 'Track'}
          </button>
        </form>
      </div>

      {/* Error Display */}
      {error && <div className="error-msg">{error}</div>}

      {/* Results Card */}
      {parcelData && (
        <div className="result-card">
          <div className="card-header">
            <div>
              <div style={{fontSize: '0.85rem', color: '#6b7280', marginBottom: '4px'}}>Tracking ID</div>
              <h2 className="tracking-code">{parcelData.tracking_code}</h2>
            </div>
            <span className={`status-badge ${parcelData.status}`}>
              {parcelData.status.replace('_', ' ')}
            </span>
          </div>

          <div className="card-body">
            <div className="info-row">
              <div className="info-item">
                <strong>Courier</strong>
                {parcelData.courier}
              </div>
              <div className="info-item" style={{textAlign: 'right'}}>
                <strong>Last Update</strong>
                {parcelData.last_updated}
              </div>
            </div>

            <h3 style={{fontSize: '1rem', marginBottom: '1.5rem'}}>Shipment Journey</h3>
            
            <ul className="timeline">
              {parcelData.history.map((event, index) => (
                <li key={index} className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-date">{event.date}</div>
                  <div className="timeline-status">{event.status.replace(/_/g, ' ').toUpperCase()}</div>
                  <div className="timeline-desc">{event.description}</div>
                  {event.location && (
                    <div className="timeline-location">
                      <MapPinIcon /> {event.location}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;