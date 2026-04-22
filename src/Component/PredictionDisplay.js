import React, { useState } from 'react';

function PredictionDisplay({ data, loading }) {
  const [activeDay, setActiveDay] = useState('monday');

  if (loading) {
    return (
      <div className="prediction-display loading">
        <div className="spinner"></div>
        <p>Analyzing health metrics...</p>
      </div>
    );
  }

  if (!data) return null;

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const dayPlan = data.weekly_plan ? data.weekly_plan[activeDay] : null;

  // Determine risk banner color
  const riskLevel = data.metrics?.risk_level || 'Low';
  let bannerBg = 'rgba(34, 197, 94, 0.1)'; // green
  let bannerBorder = '#22c55e';
  
  if (riskLevel === 'Moderate') {
    bannerBg = 'rgba(234, 179, 8, 0.1)'; // yellow
    bannerBorder = '#eab308';
  } else if (riskLevel === 'High') {
    bannerBg = 'rgba(239, 68, 68, 0.1)'; // red
    bannerBorder = '#ef4444';
  }

  return (
    <div className="prediction-display result">
      <h3>Analysis Result for {data.username || 'User'}</h3>
      
      <div className="user-profile-summary" style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', marginBottom: '24px', padding: '16px', background: 'rgba(255,255,255,0.7)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.9)', color: '#334155' }}>
        <span><strong>Gender:</strong> {data.gender}</span>
        <span><strong>Height:</strong> {data.height} cm</span>
        <span><strong>Weight:</strong> {data.weight} kg</span>
        <span><strong>Health Issue:</strong> {data.health_issue}</span>
        <span><strong>Diet:</strong> {data.diet_preference}</span>
        <span><strong>Active:</strong> {data.activity_level}</span>
      </div>

      {data.metrics && (
        <div className="risk-banner" style={{ background: bannerBg, borderLeft: `5px solid ${bannerBorder}`, padding: '16px', borderRadius: '8px', marginBottom: '24px' }}>
            <h4 style={{ color: bannerBorder, marginBottom: '6px', fontSize: '1.05rem', textTransform: 'uppercase' }}>⚠️ Health Risk: {riskLevel}</h4>
            <p style={{ color: '#334155', fontSize: '0.95rem' }}>{data.metrics.risk_message}</p>
        </div>
      )}
      
      <div className="metrics-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
        <div className="metric-card">
          <h4>Predicted Age</h4>
          <div className="value">{data.age} <span>yrs</span></div>
          <div className="sub-value">Group: {data.age_group}</div>
        </div>
        <div className="metric-card">
          <h4>Your BMI</h4>
          <div className="value">{data.bmi}</div>
          <div className="sub-value">{data.bmi_category}</div>
        </div>
        {data.metrics && (
          <>
            <div className="metric-card">
              <h4>BMR</h4>
              <div className="value">{data.metrics.bmr} <span>kcal</span></div>
              <div className="sub-value">Basal Rate</div>
            </div>
            <div className="metric-card">
              <h4>Daily Needs (TDEE)</h4>
              <div className="value">{data.metrics.tdee} <span>kcal</span></div>
              <div className="sub-value">Target: {data.metrics.target_calories}</div>
            </div>
            <div className="metric-card">
              <h4>Body Fat</h4>
              <div className="value">{data.metrics.body_fat}</div>
              <div className="sub-value">Estimate</div>
            </div>
            <div className="metric-card">
              <h4>Ideal Weight</h4>
              <div className="value" style={{ fontSize: '1.5rem', marginTop: '10px' }}>{data.metrics.ideal_weight_range}</div>
              <div className="sub-value">Healthy BMI Range</div>
            </div>
          </>
        )}
      </div>
      
      <div className="advisory-section">
        <div className="advisory-card" style={{ marginBottom: '16px' }}>
          <h4>General Health Advisory</h4>
          <p>{data.advisory}</p>
        </div>
        
        {data.weekly_plan && (
            <>
                <h4 style={{ color: '#475569', marginTop: '16px', marginBottom: '12px', fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Weekly Diet Plan</h4>
                
                <div className="advisory-card" style={{ marginBottom: '16px', background: 'rgba(255,255,255,0.9)' }}>
                    <h4>Protein Goal</h4>
                    <p>{data.weekly_plan.protein_focus}</p>
                </div>

                <div className="days-tab-container" style={{ display: 'flex', overflowX: 'auto', gap: '8px', paddingBottom: '12px', marginBottom: '16px' }}>
                    {days.map(day => (
                        <button 
                            key={day} 
                            onClick={() => setActiveDay(day)}
                            style={{ 
                                padding: '8px 16px', 
                                border: 'none',
                                borderRadius: '20px', 
                                background: activeDay === day ? '#a855f7' : 'rgba(255,255,255,0.6)', 
                                color: activeDay === day ? 'white' : '#475569',
                                fontWeight: activeDay === day ? '600' : '500',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                textTransform: 'capitalize'
                            }}
                        >
                            {day}
                        </button>
                    ))}
                </div>

                {dayPlan && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                        {['breakfast', 'lunch', 'dinner'].map(meal => (
                            <div className="advisory-card" key={meal} style={{ display: 'flex', flexDirection: 'column', background: 'rgba(255,255,255,0.85)' }}>
                                <h4 style={{ textTransform: 'capitalize' }}>{meal}</h4>
                                <p style={{ marginBottom: '16px', flexGrow: 1 }}>{dayPlan[meal].text}</p>
                                
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: 'auto' }}>
                                    <span style={{ fontSize: '0.75rem', padding: '4px 8px', borderRadius: '12px', background: 'rgba(168, 85, 247, 0.1)', color: '#9333ea', fontWeight: '600' }}>
                                        {dayPlan[meal].calories} kcal
                                    </span>
                                    <span style={{ fontSize: '0.75rem', padding: '4px 8px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', color: '#2563eb', fontWeight: '600' }}>
                                        {dayPlan[meal].protein}g Protein
                                    </span>
                                    <span style={{ fontSize: '0.75rem', padding: '4px 8px', borderRadius: '12px', background: 'rgba(234, 179, 8, 0.1)', color: '#ca8a04', fontWeight: '600' }}>
                                        {dayPlan[meal].carbs}g Carbs
                                    </span>
                                    <span style={{ fontSize: '0.75rem', padding: '4px 8px', borderRadius: '12px', background: 'rgba(239, 68, 68, 0.1)', color: '#dc2626', fontWeight: '600' }}>
                                        {dayPlan[meal].fats}g Fats
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </>
        )}
      </div>
    </div>
  );
}

export default PredictionDisplay;
