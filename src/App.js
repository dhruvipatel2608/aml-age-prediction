import React, { useState } from 'react';
import axios from 'axios';
import './App.css';
import ImageUpload from './Component/ImageUpload';
import PredictionDisplay from './Component/PredictionDisplay';

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [predictionData, setPredictionData] = useState(null);
  const [username, setUsername] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [gender, setGender] = useState('Male');
  const [healthIssue, setHealthIssue] = useState('None');
  const [dietPreference, setDietPreference] = useState('General');
  const [activityLevel, setActivityLevel] = useState('Lightly Active');
  const [currentView, setCurrentView] = useState('input'); // 'input' or 'result'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleImageSelect = (file) => {
    setSelectedImage(file);
    setPreviewUrl(URL.createObjectURL(file));
    setPredictionData(null);
    setError(null);
  };

  const handlePredict = async () => {
    if (!selectedImage || !height || !weight || !gender) {
      setError("Please provide an image, height, weight, and gender.");
      return;
    }
    setLoading(true);
    setError(null);
    
    const formData = new FormData();
    formData.append('username', username);
    formData.append('image', selectedImage);
    formData.append('height', height);
    formData.append('weight', weight);
    formData.append('gender', gender);
    formData.append('health_issue', healthIssue);
    formData.append('diet_preference', dietPreference);
    formData.append('activity_level', activityLevel);

    setCurrentView('result'); // Switch to result view to show loader

    try {
      const response = await axios.post('http://127.0.0.1:5001/predict', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setPredictionData(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to get prediction from the server. Ensure the backend is running.");
      setCurrentView('input'); // Revert view if error
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    setCurrentView('input');
    setPredictionData(null);
    setSelectedImage(null);
    setPreviewUrl(null);
    // Explicitly resetting fields to default
    setUsername('');
    setHeight('');
    setWeight('');
    setGender('Male');
    setHealthIssue('None');
    setDietPreference('General');
    setActivityLevel('Lightly Active');
    setError(null);
  };

  return (
    <div className="App">
      <div className="glass-container">
        <h1 className="title">Age Predictor AI</h1>
        <p className="subtitle">Discover your age with BMI & dietary plans</p>
        
        {error && <div className="error-message">{error}</div>}

        {currentView === 'input' ? (
          <>
            <ImageUpload onImageSelect={handleImageSelect} previewUrl={previewUrl} />
            
            <div className="input-row">
              <input 
                type="text" 
                placeholder="Username" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)}
                className="modern-input"
              />
              <input 
                type="number" 
                placeholder="Height (cm)" 
                value={height} 
                onChange={(e) => setHeight(e.target.value)}
                className="modern-input"
              />
              <input 
                type="number" 
                placeholder="Weight (kg)" 
                value={weight} 
                onChange={(e) => setWeight(e.target.value)}
                className="modern-input"
              />
              <select 
                value={gender} 
                onChange={(e) => setGender(e.target.value)}
                className="modern-input select-input"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              <select 
                value={healthIssue} 
                onChange={(e) => setHealthIssue(e.target.value)}
                className="modern-input select-input"
              >
                <option value="None">No Issues</option>
                <option value="Diabetes">Diabetes</option>
                <option value="Blood Pressure">Blood Pressure</option>
                <option value="Thyroid">Thyroid</option>
                <option value="High Cholesterol">High Cholesterol</option>
              </select>
              <select 
                value={dietPreference} 
                onChange={(e) => setDietPreference(e.target.value)}
                className="modern-input select-input"
              >
                <option value="General">General Diet</option>
                <option value="Vegetarian">Vegetarian</option>
              </select>
              <select 
                value={activityLevel} 
                onChange={(e) => setActivityLevel(e.target.value)}
                className="modern-input select-input"
              >
                <option value="Sedentary">Sedentary</option>
                <option value="Lightly Active">Lightly Active</option>
                <option value="Moderately Active">Moderately Active</option>
                <option value="Very Active">Very Active</option>
              </select>
            </div>

            <button 
              className="predict-button" 
              onClick={handlePredict} 
              disabled={!selectedImage || loading}
            >
              {loading ? 'Analyzing...' : 'Predict & Analyze'}
            </button>
          </>
        ) : (
          <>
            <PredictionDisplay data={predictionData} loading={loading} />
            <button 
              className="predict-button" 
              style={{ marginTop: '20px', backgroundColor: '#6c757d', transition: 'background-color 0.3s' }} 
              onClick={handleRefresh}
              disabled={loading}
            >
              Start New Analysis
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
