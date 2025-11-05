import React, { useState } from 'react';

// Initial dummy data structured by category
const initialProjects = {
  previous: [
    { id: 101, title: "The Revival Project", description: "Digitization of 15th-century palm-leaf manuscripts.", date: "Completed 2022" },
    { id: 102, title: "Riverine Civilizations", description: "Archaeological survey of three forgotten river settlements.", date: "Completed 2021" },
  ],
  ongoing: [
    { id: 201, title: "Linguistic Atlas", description: "Mapping the endangered dialects of Southern India.", date: "Started Jan 2023" },
    { id: 202, title: "Ethnobotany of the Western Ghats", description: "Documenting traditional medicinal plant usage.", date: "Started Sep 2023" },
  ],
  upcoming: [
    { id: 301, title: "Ancient Artistry", description: "Research on the pigments and techniques used in cave paintings.", date: "Planned Q4 2024" },
    { id: 302, title: "Digital Heritage Archive", description: "Creating an interactive 3D model archive of heritage sites.", date: "Planned Q1 2025" },
  ],
};

export default function ProjectManager() {
  const [allProjects, setAllProjects] = useState(initialProjects);
  const [showForm, setShowForm] = useState(false);
  
  // State for the new project form
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    date: '',
    category: 'ongoing', // Default category selection
  });

  // --- HANDLERS ---
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProject(prev => ({ ...prev, [name]: value }));
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    if (newProject.title && newProject.category) {
      const id = Date.now();
      const categoryKey = newProject.category;

      // Update the state: add the new project to the correct array inside allProjects
      setAllProjects(prevProjects => ({
        ...prevProjects,
        [categoryKey]: [...prevProjects[categoryKey], { ...newProject, id }]
      }));
      
      // Reset form and hide it
      setNewProject({ title: '', description: '', date: '', category: 'ongoing' });
      setShowForm(false);
    }
  };

  const handleDeleteProject = (id, categoryKey) => {
    // Filter out the project with the given ID from the specific category array
    setAllProjects(prevProjects => ({
      ...prevProjects,
      [categoryKey]: prevProjects[categoryKey].filter(project => project.id !== id)
    }));
  };

  // --- RENDER FUNCTIONS for Tabs ---
  
  const renderProjectList = (categoryKey, title) => (
    <div className="project-category-list">
      <h3>{title}</h3>
      {allProjects[categoryKey].length === 0 ? (
        <p>No {title.toLowerCase()} projects currently listed.</p>
      ) : (
        allProjects[categoryKey].map(project => (
          <div key={project.id} className="project-card">
            <h4>{project.title}</h4>
            <p className="project-date">Status: {project.date}</p>
            <p className="project-description">{project.description}</p>
            <button 
              onClick={() => handleDeleteProject(project.id, categoryKey)} 
              className="delete-project-button"
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );

  // Define the tabs for the Projects section
  const projectTabs = [
    { label: 'Ongoing Projects', content: renderProjectList('ongoing', 'Ongoing Projects') },
    { label: 'Upcoming Projects', content: renderProjectList('upcoming', 'Upcoming Projects') },
    { label: 'Previous Projects', content: renderProjectList('previous', 'Previous Projects') },
  ];

  // Note: We are using the 'Tabs' component here, so it needs to be imported or defined.
  // For simplicity, we'll nest the logic here, but ideally you'd import it.
  const Tabs = ({ tabs }) => {
      const [activeTab, setActiveTab] = useState(tabs[0].label);
      return (
          <div className="tabs-container">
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
              <div className="tabs-content">
                  {tabs.find(tab => tab.label === activeTab)?.content}
              </div>
          </div>
      );
  };
    
  // --- MAIN RENDER ---

  return (
    <div className="project-manager-container">
      
      {/* 1. Add Project Button and Form */}
      <div className="project-control-panel">
        <button 
          onClick={() => setShowForm(!showForm)}
          className="add-toggle-button"
        >
          {showForm ? 'Hide Add Form' : '➕ Add New Project'}
        </button>
        
        {showForm && (
          <form onSubmit={handleAddProject} className="add-project-form">
            <h3>Add New Project</h3>
            <select name="category" value={newProject.category} onChange={handleInputChange}>
              <option value="ongoing">Ongoing Project</option>
              <option value="upcoming">Upcoming Project</option>
              <option value="previous">Previous Project</option>
            </select>
            <input 
              type="text" 
              name="title" 
              placeholder="Project Title" 
              value={newProject.title} 
              onChange={handleInputChange} 
              required 
            />
            <input 
              type="text" 
              name="date" 
              placeholder="Date/Status (e.g., Started Jan 2024, Completed 2023)" 
              value={newProject.date} 
              onChange={handleInputChange} 
              required 
            />
            <textarea 
              name="description" 
              placeholder="Short Description" 
              value={newProject.description} 
              onChange={handleInputChange} 
              required
            />
            <button type="submit" className="submit-button">Save Project</button>
          </form>
        )}
      </div>

      <hr className="divider" />
      
      {/* 2. Project Tabs (displaying the projects) */}
      <Tabs tabs={projectTabs} />
      
    </div>
  );
}