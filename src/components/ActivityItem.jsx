// components/ActivityItem.js
import React from 'react';
import PostSnippet from './PostSnippet';
import CommentSnippet from './CommentSnippet';

const ActivityItem = ({ activity }) => {
  if (!activity) return null;

  const { type, user, postName, followedUser } = activity;

  if (type === 'post') {
   return <PostSnippet activity={activity} />;
  } else if (type === 'comment') {
    return <CommentSnippet activity={activity} />;
  } else if (type === 'like') {
    return <li>{user} liked "{postName}"</li>;
  } else if (type === 'follow') {
    return <li>{user} followed {followedUser}</li>;
  } else {
    return <li>Unknown activity type.</li>;
  }
};

export default ActivityItem;