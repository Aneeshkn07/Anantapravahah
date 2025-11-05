// components/Tabs.js
import React, { useState } from 'react';

// This is the main Tabs component. It takes 'tabs' (an array of {label, content}) as a prop.
export default function Tabs({ tabs }) {
  // State to track which tab is currently active. We default to the first tab (index 0).
  const [activeTab, setActiveTab] = useState(tabs[0].label);

  return (
    <div className="tabs-container">
      {/* Tab Navigation (the buttons at the top) */}
      <div className="tabs-nav">
        {tabs.map((tab) => (
          <button
            key={tab.label}
            className={tab.label === activeTab ? 'tab-button active' : 'tab-button'}
            onClick={() => setActiveTab(tab.label)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content (the area below the buttons) */}
      <div className="tabs-content">
        {tabs.find(tab => tab.label === activeTab)?.content}
      </div>

      {/* NOTE: You'll need to add styling for .tabs-nav, .tab-button, and .active to styles/globals.css */}
    </div>
  );
}