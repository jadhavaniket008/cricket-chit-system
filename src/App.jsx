import React, { useState, useEffect } from 'react'
import './App.css'

const CATEGORIES = ['Young', 'Rising', 'Elite', 'Pro', 'Rookie']
const TEAMS = [
  { value: 'royals', label: 'Royals - Tushar' },
  { value: 'super-kings', label: 'Super Kings - Jeet' },
  { value: 'knight-riders', label: 'Knight Riders - Girish' },
  { value: 'titans', label: 'Titans - Jimmy' },
  { value: 'challengers', label: 'Challengers - Pritam' }
]

function App() {
  const [activeTab, setActiveTab] = useState('auction')
  const [playerInputs, setPlayerInputs] = useState({
    Young: '',
    Rising: '',
    Elite: '',
    Pro: '',
    Rookie: ''
  })
  const [players, setPlayers] = useState({
    Young: [],
    Rising: [],
    Elite: [],
    Pro: [],
    Rookie: []
  })
  const [takenPlayers, setTakenPlayers] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('Rookie')
  const [currentPlayer, setCurrentPlayer] = useState(null)
  const [selectedTeam, setSelectedTeam] = useState('')
  const [showTeamSelection, setShowTeamSelection] = useState(false)

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedPlayerInputs = localStorage.getItem('atpl_playerInputs')
    const savedPlayers = localStorage.getItem('atpl_players')
    const savedTakenPlayers = localStorage.getItem('atpl_takenPlayers')
    const savedSelectedCategory = localStorage.getItem('atpl_selectedCategory')
    const savedActiveTab = localStorage.getItem('atpl_activeTab')

    if (savedPlayerInputs) {
      try {
        setPlayerInputs(JSON.parse(savedPlayerInputs))
      } catch (e) {
        console.error('Error loading player inputs:', e)
      }
    }

    if (savedPlayers) {
      try {
        setPlayers(JSON.parse(savedPlayers))
      } catch (e) {
        console.error('Error loading players:', e)
      }
    }

    if (savedTakenPlayers) {
      try {
        setTakenPlayers(JSON.parse(savedTakenPlayers))
      } catch (e) {
        console.error('Error loading taken players:', e)
      }
    }

    if (savedSelectedCategory) {
      setSelectedCategory(savedSelectedCategory)
    }

    if (savedActiveTab) {
      setActiveTab(savedActiveTab)
    }
  }, [])

  // Save player inputs to localStorage
  useEffect(() => {
    localStorage.setItem('atpl_playerInputs', JSON.stringify(playerInputs))
  }, [playerInputs])

  // Save players to localStorage
  useEffect(() => {
    localStorage.setItem('atpl_players', JSON.stringify(players))
  }, [players])

  // Save taken players to localStorage
  useEffect(() => {
    localStorage.setItem('atpl_takenPlayers', JSON.stringify(takenPlayers))
  }, [takenPlayers])

  // Save selected category to localStorage
  useEffect(() => {
    localStorage.setItem('atpl_selectedCategory', selectedCategory)
  }, [selectedCategory])

  // Save active tab to localStorage
  useEffect(() => {
    localStorage.setItem('atpl_activeTab', activeTab)
  }, [activeTab])

  // Load players from text areas
  const handleLoadPlayers = () => {
    const newPlayers = {}
    CATEGORIES.forEach(category => {
      const input = playerInputs[category]
      const playerList = input
        .split('\n')
        .map(name => name.trim())
        .filter(name => name.length > 0)
      newPlayers[category] = playerList
    })
    setPlayers(newPlayers)
    setCurrentPlayer(null)
    setTakenPlayers([])
  }

  // Get remaining players in a category
  const getRemainingPlayers = (category) => {
    const allPlayers = players[category] || []
    const taken = takenPlayers.map(tp => tp.name)
    return allPlayers.filter(p => !taken.includes(p))
  }

  // Draw a random player from selected category
  const handleDrawPlayer = () => {
    const remaining = getRemainingPlayers(selectedCategory)
    if (remaining.length === 0) {
      setCurrentPlayer(null)
      return
    }
    const randomIndex = Math.floor(Math.random() * remaining.length)
    setCurrentPlayer(remaining[randomIndex])
    setSelectedTeam('')
    setShowTeamSelection(false)
  }

  // Mark player as taken
  const handlePlayerTaken = () => {
    if (!currentPlayer) {
      return
    }
    
    // If team selection is not shown yet, show it
    if (!showTeamSelection) {
      setShowTeamSelection(true)
      return
    }
    
    // If team is not selected, show alert
    if (!selectedTeam) {
      alert('Please select a team for this player')
      return
    }
    
    // Confirm and mark player as taken
    const teamLabel = TEAMS.find(t => t.value === selectedTeam)?.label || selectedTeam
    const newTakenPlayer = {
      name: currentPlayer,
      category: selectedCategory,
      team: teamLabel
    }
    
    setTakenPlayers([...takenPlayers, newTakenPlayer])
    setCurrentPlayer(null)
    setSelectedTeam('')
    setShowTeamSelection(false)
  }

  // Pass/Unsold player
  const handlePassPlayer = () => {
    setCurrentPlayer(null)
    setSelectedTeam('')
    setShowTeamSelection(false)
  }

  // Reset auction
  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset the entire auction? This will clear all taken players and current state.')) {
      setTakenPlayers([])
      setCurrentPlayer(null)
      setSelectedTeam('')
      setShowTeamSelection(false)
      setPlayerInputs({
        Young: '',
        Rising: '',
        Elite: '',
        Pro: '',
        Rookie: ''
      })
      setPlayers({
        Young: [],
        Rising: [],
        Elite: [],
        Pro: [],
        Rookie: []
      })
      // Clear localStorage
      localStorage.removeItem('atpl_playerInputs')
      localStorage.removeItem('atpl_players')
      localStorage.removeItem('atpl_takenPlayers')
      localStorage.removeItem('atpl_selectedCategory')
    }
  }

  // Download CSV file
  const handleDownloadCSV = () => {
    if (takenPlayers.length === 0) {
      alert('No players have been taken yet. Nothing to download.')
      return
    }

    // Group players by team
    const playersByTeam = {}
    takenPlayers.forEach(player => {
      if (!playersByTeam[player.team]) {
        playersByTeam[player.team] = []
      }
      playersByTeam[player.team].push({
        name: player.name,
        category: player.category
      })
    })

    // Create CSV content
    const csvRows = []

    // Add data grouped by team (similar to UI structure)
    Object.keys(playersByTeam).sort().forEach(team => {
      // Add team name as section header
      csvRows.push(`"${team}"`)
      // Add column headers
      csvRows.push('"Player Name","Category"')
      // Add players for this team
      playersByTeam[team].forEach(player => {
        const row = [
          `"${player.name}"`,
          `"${player.category}"`
        ]
        csvRows.push(row.join(','))
      })
      // Add blank row between teams
      csvRows.push('')
    })

    // Create CSV string
    const csvContent = csvRows.join('\n')

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    
    link.setAttribute('href', url)
    link.setAttribute('download', `ATPL_Auction_Results_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // Remove player from taken list (make available again)
  const handleRemoveTakenPlayer = (playerName) => {
    if (window.confirm(`Are you sure you want to remove "${playerName}" from the taken list? This will make them available for drawing again.`)) {
      setTakenPlayers(takenPlayers.filter(tp => tp.name !== playerName))
    }
  }

  // Change team for a taken player
  const handleChangeTeam = (playerName, newTeam) => {
    setTakenPlayers(takenPlayers.map(tp => 
      tp.name === playerName ? { ...tp, team: newTeam } : tp
    ))
  }

  // Get statistics
  const getStats = () => {
    const stats = {}
    CATEGORIES.forEach(category => {
      const total = players[category]?.length || 0
      const remaining = getRemainingPlayers(category).length
      const taken = total - remaining
      stats[category] = { total, remaining, taken }
    })
    return stats
  }

  const stats = getStats()
  const totalTaken = takenPlayers.length

  return (
    <div className="app">
      <header className="header">
        <h1>🏏 ATPL 2025 Auction</h1>
        <p className="subtitle">Designed for ATPL – Airoli Tower Premier League</p>
      </header>

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'admin' ? 'active' : ''}`}
          onClick={() => setActiveTab('admin')}
        >
          Admin
        </button>
        <button
          className={`tab ${activeTab === 'auction' ? 'active' : ''}`}
          onClick={() => setActiveTab('auction')}
        >
          Auction
        </button>
      </div>

      {activeTab === 'admin' && (
        <div className="admin-section">
          <h2>Player Input Section</h2>
          <p className="instruction">Enter player names, one per line, for each category:</p>
          
          <div className="input-grid">
            {CATEGORIES.map(category => (
              <div key={category} className="input-group">
                <label>{category}</label>
                <textarea
                  value={playerInputs[category]}
                  onChange={(e) => setPlayerInputs({
                    ...playerInputs,
                    [category]: e.target.value
                  })}
                  placeholder={`Enter ${category} players, one per line...`}
                  rows={8}
                />
              </div>
            ))}
          </div>

          <button className="btn btn-primary load-btn" onClick={handleLoadPlayers}>
            Load Players
          </button>

          {Object.keys(players).some(cat => players[cat].length > 0) && (
            <div className="loaded-counts">
              <h3>Loaded Players:</h3>
              {CATEGORIES.map(category => (
                <div key={category} className="count-item">
                  <strong>{category}:</strong> {players[category]?.length || 0} players loaded
                </div>
              ))}
            </div>
          )}

          <div className="taken-players-edit-section">
            <h2>Edit Taken Players</h2>
            <p className="instruction">Manage players that have been marked as taken. You can change their team or remove them to make them available again.</p>
            
            {takenPlayers.length === 0 ? (
              <p className="no-taken-admin">No players have been taken yet.</p>
            ) : (
              <div className="taken-players-edit-table">
                <table className="edit-players-table">
                  <thead>
                    <tr>
                      <th>Player Name</th>
                      <th>Category</th>
                      <th>Team</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {takenPlayers.map((player, index) => (
                      <tr key={index}>
                        <td>{player.name}</td>
                        <td>{player.category}</td>
                        <td>
                          <select
                            value={player.team}
                            onChange={(e) => handleChangeTeam(player.name, e.target.value)}
                            className="team-edit-select"
                          >
                            {TEAMS.map(team => (
                              <option key={team.value} value={team.label}>
                                {team.label}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <button
                            className="btn btn-danger btn-small"
                            onClick={() => handleRemoveTakenPlayer(player.name)}
                            title="Remove from taken list (make available again)"
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'auction' && (
        <div className="auction-section">
          <div className="auction-main">
            <div className="category-selection">
              <h2>Select Category</h2>
              <div className="category-radio-group">
                {CATEGORIES.map(category => (
                  <label key={category} className="radio-label">
                    <input
                      type="radio"
                      name="category"
                      value={category}
                      checked={selectedCategory === category}
                      onChange={(e) => {
                        setSelectedCategory(e.target.value)
                        setCurrentPlayer(null)
                        setShowTeamSelection(false)
                      }}
                    />
                    <span className={selectedCategory === category ? 'selected' : ''}>
                      {category}
                    </span>
                  </label>
                ))}
              </div>
              <div className="remaining-info">
                Players remaining in this category: <strong>{getRemainingPlayers(selectedCategory).length}</strong>
              </div>
            </div>

            <div className="draw-section">
              <button className="btn btn-primary draw-btn" onClick={handleDrawPlayer}>
                Draw Next Player
              </button>

              <div className="current-player-area">
                {currentPlayer ? (
                  <>
                    <div className="current-player-name">{currentPlayer}</div>
                    <div className="current-player-category">Category: {selectedCategory}</div>
                    
                    <div className="action-buttons">
                      {showTeamSelection && (
                        <div className="team-select-group">
                          <label>Select Team:</label>
                          <select
                            value={selectedTeam}
                            onChange={(e) => setSelectedTeam(e.target.value)}
                            className="team-select"
                          >
                            <option value="">-- Select Team --</option>
                            {TEAMS.map(team => (
                              <option key={team.value} value={team.value}>
                                {team.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                      
                      <button
                        className="btn btn-success"
                        onClick={handlePlayerTaken}
                        disabled={showTeamSelection && !selectedTeam}
                      >
                        {showTeamSelection ? 'Confirm' : 'Player Taken'}
                      </button>
                      {showTeamSelection && (
                        <button
                          className="btn btn-cancel"
                          onClick={() => {
                            setShowTeamSelection(false)
                            setSelectedTeam('')
                          }}
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        className="btn btn-secondary"
                        onClick={handlePassPlayer}
                      >
                        Pass / Unsold
                      </button>
                    </div>
                  </>
                ) : getRemainingPlayers(selectedCategory).length === 0 ? (
                  <div className="no-players-message">
                    No more available players in this category.
                  </div>
                ) : (
                  <div className="draw-prompt">
                    Click "Draw Next Player" to start
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="tracking-section">
            <div className="stats-card">
              <h3>Statistics</h3>
              <div className="stats-list">
                {CATEGORIES.map(category => (
                  <div key={category} className="stat-item">
                    <div className="stat-category">{category}:</div>
                    <div className="stat-details">
                      Total: {stats[category].total} | 
                      Remaining: {stats[category].remaining} | 
                      Taken: {stats[category].taken}
                    </div>
                  </div>
                ))}
                <div className="stat-item total-stat">
                  <div className="stat-category">Total Taken (All Categories):</div>
                  <div className="stat-details">{totalTaken}</div>
                </div>
              </div>
            </div>

            <div className="taken-players-card">
              <h3>Taken Players by Team</h3>
              {totalTaken === 0 ? (
                <p className="no-taken">No players taken yet</p>
              ) : (
                <div className="teams-list">
                  {TEAMS.map(team => {
                    const teamPlayers = takenPlayers.filter(tp => tp.team === team.label)
                    if (teamPlayers.length === 0) return null
                    return (
                      <div key={team.value} className="team-group">
                        <h4 className="team-name">{team.label}</h4>
                        <table className="players-table">
                          <thead>
                            <tr>
                              <th>Player Name</th>
                              <th>Category</th>
                            </tr>
                          </thead>
                          <tbody>
                            {teamPlayers.map((tp, idx) => (
                              <tr key={idx}>
                                <td>{tp.name}</td>
                                <td>{tp.category}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            <div className="action-buttons-bottom">
              <button 
                className="btn btn-primary download-btn" 
                onClick={handleDownloadCSV}
                disabled={totalTaken === 0}
              >
                Download CSV
              </button>
              <button className="btn btn-danger reset-btn" onClick={handleReset}>
                Reset Auction
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App

