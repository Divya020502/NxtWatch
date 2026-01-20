import {Component} from 'react'
import {FaSave} from 'react-icons/fa'
import ThemeContext from '../ThemeContext'
import Header from '../Header'
import Sidebar from '../Sidebar'
import getTimeAgo from '../utils/timeUtils'

import './index.css'

class SavedVideos extends Component {
  renderSavedVideos = savedVideos => {
    const {history} = this.props

    if (savedVideos.length === 0) {
      return (
        <div className="no-saved-videos-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
            alt="no saved videos"
          />
          <h2>No saved videos found</h2>
          <p>You can save your videos while watching them</p>
        </div>
      )
    }

    return (
      <>
        <ThemeContext.Consumer>
          {({isDarkTheme}) => (
            <div
              className={`saved-banner ${
                isDarkTheme ? 'saved-banner-dark' : ''
              }`}
            >
              <FaSave className="saved-banner-icon" />
              <h1 className="saved-banner-text">Saved Videos</h1>
            </div>
          )}
        </ThemeContext.Consumer>

        <ul className="saved-videos-list">
          {savedVideos.map(video => (
            <li
              key={video.id}
              className="saved-video-card"
              onClick={() => history.push(`/videos/${video.id}`)}
            >
              <img
                src={video.thumbnail_url}
                alt="video thumbnail"
                className="saved-video-thumbnail"
              />
              <div className="saved-video-info">
                <p className="saved-video-title">{video.title}</p>
                <p className="saved-video-channel">{video.channel.name}</p>
                <p className="saved-video-meta">
                  {video.view_count} views • {getTimeAgo(video.published_at)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </>
    )
  }

  render() {
    return (
      <ThemeContext.Consumer>
        {({isDarkTheme, savedVideos}) => (
          <div
            className={isDarkTheme ? 'saved-dark' : 'saved-light'}
            data-testid="savedVideos"
          >
            <Header />
            <div className="main-container">
              <Sidebar />
              <div className="saved-content">
                {this.renderSavedVideos(savedVideos)}
              </div>
            </div>
          </div>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default SavedVideos
