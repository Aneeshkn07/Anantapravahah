// src/components/CollectionManager.js
import React, { useState } from 'react';
import Tabs from './tab'; // Import the main Tabs component

const initialCollection = {
  "Ongoing Projects": [
    { id: 401, title: "Art of the Chola Dynasty", description: "Bronze sculptures and architectural models.", date: "Ongoing" },
  ],
  "Previous Projects": [
    { id: 501, title: "Tanjore Painting of Rama", description: "A 19th-century masterpiece with gold leaf.", date: "Acquired 2023" },
  ],
  "Upcoming Projects": [
    { id: 601, title: "Mughal Miniatures", description: "A collection of 17th-century Mughal miniatures.", date: "Expected 2025" },
  ],
};

export default function CollectionManager() {
  const [allItems, setAllItems] = useState(initialCollection);
  const [showForm, setShowForm] = useState(false);
  const [newItem, setNewItem] = useState({ title: '', description: '', date: '', category: 'artworks' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewItem(prev => ({ ...prev, [name]: value }));
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (newItem.title) {
      const id = Date.now();
      const { category } = newItem;
      setAllItems(prev => ({
        ...prev,
        [category]: [...prev[category], { ...newItem, id }]
      }));
      setNewItem({ title: '', description: '', date: '', category: 'artworks' });
      setShowForm(false);
    }
  };

  const handleDeleteItem = (id, category) => {
    setAllItems(prev => ({
      ...prev,
      [category]: prev[category].filter(item => item.id !== id)
    }));
  };

  const renderItemList = (category, title) => (
    <div className="project-category-list">
      <h3>{title}</h3>
      {allItems[category].map(item => (
        <div key={item.id} className="project-card">
          <h4>{item.title}</h4>
          <p className="project-date">Status: {item.date}</p>
          <p className="project-description">{item.description}</p>
          <button onClick={() => handleDeleteItem(item.id, category)} className="delete-project-button">Delete</button>
        </div>
      ))}
    </div>
  );

  const collectionTabs = [
    { label: 'Ongoing Projects', content: renderItemList('Ongoing Projects', 'Ongoing Projects') },
    { label: 'Previous Projects', content: renderItemList('Previous Projects', 'Previous Projects') },
    { label: 'Upcoming Projects', content: renderItemList('Upcoming Projects', 'Upcoming Projects') },
  ];
    
  return (
    <div className="project-manager-container">
      <div className="project-control-panel">
        <button onClick={() => setShowForm(!showForm)} className="add-toggle-button">
          {showForm ? 'Hide Form' : '➕ Add New Project'}
        </button>
        {showForm && (
          <form onSubmit={handleAddItem} className="add-project-form">
            <h3>Add New Item</h3>
            <select name="category" value={newItem.category} onChange={handleInputChange}>
              <option value="artworks">Artwork</option>
              <option value="exhibitions">Exhibition</option>
            </select>
            <input type="text" name="title" placeholder="Item Title" value={newItem.title} onChange={handleInputChange} required />
            <input type="text" name="date" placeholder="Date/Status" value={newItem.date} onChange={handleInputChange} required />
            <textarea name="description" placeholder="Short Description" value={newItem.description} onChange={handleInputChange} required />
            <button type="submit" className="submit-button">Save Item</button>
          </form>
        )}
      </div>
      <hr className="divider" />
      <Tabs tabs={collectionTabs} />
    </div>
  );
}