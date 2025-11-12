// components/PostSnippet.js
import React from 'react';

const PostSnippet = ({ activity }) => (
  <li>
    <strong>{activity.user}</strong> posted: "{activity.content}"
  </li>
);

export default PostSnippet;