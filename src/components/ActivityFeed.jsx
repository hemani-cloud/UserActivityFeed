// components/ActivityFeed.js
import React from 'react';
import ActivityItem from './ActivityItem';

const ActivityFeed = ({ activities, showRecentOnly }) => {
  const filtered = showRecentOnly
    ? activities.filter((a) => Date.now() - a.timestamp < 1000 * 60 * 60 * 24)
    : activities;

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {filtered.map((activity) => (
        <ActivityItem key={activity.id} activity={activity} />
      ))}
    </ul>
  );
};

export default ActivityFeed;