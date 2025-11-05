// src/components/ArtistManager.js
import React, { useState } from 'react';

const initialArtists = [
  {
    id: 1,
    name: "Artist A",
    discipline: "Bronze Sculpture",
    bio: "Specializes in traditional Chola-era casting techniques.",
    portfolioUrl: "/portfolios/artist-a.pdf",
  },
  {
    id: 2,
    name: "Artisan B",
    discipline: "Tanjore Painting",
    bio: "A master of the Mysore and Thanjavur schools of painting.",
    portfolioUrl: "/portfolios/artist-b.pdf",
  },
];

export default function ArtistManager() {
  const [artists, setArtists] = useState(initialArtists);
  const [showForm, setShowForm] = useState(false);
  
  const [newArtist, setNewArtist] = useState({
    name: '', discipline: '', bio: '', portfolioUrl: '',
  });
 
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewArtist(prev => ({ ...prev, [name]: value }));
  };

  const handleAddArtist = (e) => {
    e.preventDefault();
    if (newArtist.name && newArtist.discipline) {
      const id = Date.now();
      setArtists([...artists, { ...newArtist, id }]);
      setNewArtist({ name: '', discipline: '', bio: '', portfolioUrl: '' });
      setShowForm(false);
    }
  };

  const handleDeleteArtist = (id) => {
    setArtists(artists.filter(artist => artist.id !== id));
  };

  return (
    <div className="team-manager-container">
      <div className="team-control-panel">
        <button onClick={() => setShowForm(!showForm)} className="add-toggle-button">
          {showForm ? 'Hide Form' : '➕ Add New Artist'}
        </button>
        
        {showForm && (
          <form onSubmit={handleAddArtist} className="add-member-form">
            <h3>Add New Artist</h3>
            <input type="text" name="name" placeholder="Full Name" value={newArtist.name} onChange={handleInputChange} required />
            <input type="text" name="discipline" placeholder="Discipline (e.g., Painting, Sculpture)" value={newArtist.discipline} onChange={handleInputChange} required />
            <textarea name="bio" placeholder="Short Bio" value={newArtist.bio} onChange={handleInputChange} />
            <input type="text" name="portfolioUrl" placeholder="Portfolio URL" value={newArtist.portfolioUrl} onChange={handleInputChange} />
            <button type="submit" className="submit-button">Save Artist</button>
          </form>
        )}
      </div>

      <hr className="divider" />
      
      <div className="team-list">
        {artists.map(artist => (
          <div key={artist.id} className="team-member-card">
            {/* You can add an <img> tag here for artist photos if needed */}
            <div className="member-details">
              <h3>{artist.name}</h3>
              <p className="designation">{artist.discipline}</p>
              <p className="bio">{artist.bio}</p>
              {artist.portfolioUrl && (
                <a href={artist.portfolioUrl} target="_blank" rel="noopener noreferrer" className="resume-link">
                  View Portfolio
                </a>
              )}
              <button onClick={() => handleDeleteArtist(artist.id)} className="delete-button">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

