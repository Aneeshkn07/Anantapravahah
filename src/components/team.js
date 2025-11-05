import React, { useState } from 'react';
// The 'next/image' import has been removed.

// Initial dummy data for demonstration
const initialTeam = [
  {
    id: 1,
    name: "Dr. X",
    designation: "Lead Historian & Research Director",
    bio: "Dr. X oversees all scholarly inquiries...",
    photoUrl: "/team/X.jpg",
    resumeUrl: "/resumes/x-resume.pdf",
  },
  {
    id: 2,
    name: "y",
    designation: "Linguistics & Fieldwork Expert",
    bio: "Y specializes in endangered Dravidian dialects...",
    photoUrl: "/team/y.jpg",
    resumeUrl: "/resumes/y-resume.pdf",
  },
];

export default function TeamManager() {
  const [teamMembers, setTeamMembers] = useState(initialTeam);
  const [showForm, setShowForm] = useState(false);
  
  const [newMember, setNewMember] = useState({
    name: '', designation: '', bio: '', photoUrl: '', resumeUrl: '',
  });
 
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewMember(prev => ({ ...prev, [name]: value }));
  };

  const handleAddMember = (e) => {
    e.preventDefault();
    if (newMember.name && newMember.designation) {
      const id = Date.now();
      setTeamMembers([...teamMembers, { ...newMember, id }]);
      setNewMember({ name: '', designation: '', bio: '', photoUrl: '', resumeUrl: '' });
      setShowForm(false);
    }
  };

  const handleDeleteMember = (id) => {
    setTeamMembers(teamMembers.filter(member => member.id !== id));
  };

  return (
    <div className="team-manager-container">
      <div className="team-control-panel">
        <button 
          onClick={() => setShowForm(!showForm)}
          className="add-toggle-button"
        >
          {showForm ? 'Hide Add Form' : '➕ Add New Employee'}
        </button>
        
        {showForm && (
          <form onSubmit={handleAddMember} className="add-member-form">
            {/* Form inputs remain the same */}
            <h3>Add New Team Member</h3>
            <input type="text" name="name" placeholder="Full Name" value={newMember.name} onChange={handleInputChange} required />
            <input type="text" name="designation" placeholder="Designation" value={newMember.designation} onChange={handleInputChange} required />
            <textarea name="bio" placeholder="Short Bio/Brief Detail" value={newMember.bio} onChange={handleInputChange} />
            <input type="text" name="photoUrl" placeholder="Photo URL" value={newMember.photoUrl} onChange={handleInputChange} />
            <input type="text" name="resumeUrl" placeholder="Resume URL" value={newMember.resumeUrl} onChange={handleInputChange} />
            <button type="submit" className="submit-button">Save Employee</button>
          </form>
        )}
      </div>

      <hr className="divider" />
      
      <div className="team-list">
        {teamMembers.map(member => (
          <div key={member.id} className="team-member-card">
            <div className="member-photo-container">
              {member.photoUrl ? (
                // CORRECTED to use the standard <img> tag
                <img 
                  src={member.photoUrl} 
                  alt={member.name} 
                  style={{ 
                    width: '150px', 
                    height: '150px', 
                    objectFit: 'cover' 
                  }} 
                />
              ) : (
                <div className="photo-placeholder">No Photo</div>
              )}
            </div>

            <div className="member-details">
              <h3>{member.name}</h3>
              <p className="designation">{member.designation}</p>
              <p className="bio">{member.bio}</p>
              
              {member.resumeUrl && (
                <a href={member.resumeUrl} target="_blank" rel="noopener noreferrer" className="resume-link">
                  Download Resume (PDF)
                </a>
              )}
              
              <button onClick={() => handleDeleteMember(member.id)} className="delete-button">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}