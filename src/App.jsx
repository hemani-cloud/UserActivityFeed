// App.js
import React, { useState } from 'react';
import ActivityFeed from './components/ActivityFeed';

const now = Date.now();
const oneHour = 1000 * 60 * 60;

const activities = [
  { id: 1, type: 'post', user: 'Alice', content: 'Just launched my new blog!', timestamp: now - oneHour },
  { id: 2, type: 'comment', user: 'Bob', comment: 'Great job!', timestamp: now - 2 * oneHour },
  { id: 3, type: 'like', user: 'Charlie', postName: 'React Tips', timestamp: now - 25 * oneHour },
  { id: 4, type: 'follow', user: 'Dana', followedUser: 'Eve', timestamp: now - 3 * oneHour },
  { id: 5, type: 'unknown', timestamp: now - oneHour },
];

const App = () => {
  const [showRecentOnly, setShowRecentOnly] = useState(false);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>📢 Activity Feed</h1>
      <label>
        <input
          type="checkbox"
          checked={showRecentOnly}
          onChange={() => setShowRecentOnly((prev) => !prev)}
        />
        Show recent (last 24h) only
      </label>
      <ActivityFeed activities={activities} showRecentOnly={showRecentOnly} />
    </div>
  );
};

export default App;