import {Component} from 'react'
import Cookies from 'js-cookie'
import {FaFire} from 'react-icons/fa'
import ThemeContext from '../ThemeContext'
import Header from '../Header'
import Sidebar from '../Sidebar'
import getTimeAgo from '../utils/timeUtils'

import './index.css'

const trendingVideosApiUrl = 'https://apis.ccbp.in/videos/trending'

class Trending extends Component {
  state = {videosList: [], isLoading: true, isError: false}

  componentDidMount() {
    this.getTrendingVideos()
  }

  getTrendingVideos = async () => {
    this.setState({isLoading: true, isError: false})
    const token = Cookies.get('jwt_token')
    const options = {method: 'GET', headers: {Authorization: `Bearer ${token}`}}
    try {
      const response = await fetch(trendingVideosApiUrl, options)
      if (response.ok) {
        const data = await response.json()
        this.setState({videosList: data.videos, isLoading: false})
      } else {
        this.setState({isError: true, isLoading: false})
      }
    } catch {
      this.setState({isError: true, isLoading: false})
    }
  }

  renderVideos = () => {
    const {videosList} = this.state
    const {history} = this.props

    return (
      <ul className="trending-videos-list">
        {videosList.map(video => (
          <li
            key={video.id}
            className="trending-video-card"
            onClick={() => history.push(`/videos/${video.id}`)}
          >
            <img
              src={video.thumbnail_url}
              alt="video thumbnail"
              className="trending-video-thumbnail"
            />
            <div className="trending-video-info">
              <p className="trending-video-title">{video.title}</p>
              <p className="trending-video-channel">{video.channel.name}</p>
              <p className="trending-video-meta">
                {video.view_count} views • {getTimeAgo(video.published_at)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    )
  }

  render() {
    const {isLoading, isError} = this.state

    return (
      <ThemeContext.Consumer>
        {({isDarkTheme}) => (
          <div
            className={isDarkTheme ? 'trending-dark' : 'trending-light'}
            data-testid="trending"
          >
            <Header />
            <div className="main-container">
              <Sidebar />
              <div className="trending-content">
                {isLoading && <div data-testid="loader">Loading...</div>}
                {isError && (
                  <div>
                    <p>Something went wrong!</p>
                    <button type="button" onClick={this.getTrendingVideos}>
                      Retry
                    </button>
                  </div>
                )}
                {!isLoading && !isError && (
                  <>
                    <div
                      className={`trending-banner ${
                        isDarkTheme ? 'trending-banner-dark' : ''
                      }`}
                    >
                      <FaFire size={60} className="trending-banner-icon" />
                      <h1 className="trending-banner-text">Trending</h1>
                    </div>
                    {this.renderVideos(isDarkTheme)}
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default Trending
