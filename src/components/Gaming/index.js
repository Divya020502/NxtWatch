import {Component} from 'react'
import Cookies from 'js-cookie'
import {FaGamepad} from 'react-icons/fa'
import ThemeContext from '../ThemeContext'
import Header from '../Header'
import Sidebar from '../Sidebar'
import './index.css'

const gamingVideosApiUrl = 'https://apis.ccbp.in/videos/gaming'

class Gaming extends Component {
  state = {videosList: [], isLoading: true, isError: false}

  componentDidMount() {
    this.getGamingVideos()
  }

  getGamingVideos = async () => {
    this.setState({isLoading: true, isError: false})
    const token = Cookies.get('jwt_token')
    const options = {method: 'GET', headers: {Authorization: `Bearer ${token}`}}

    try {
      const response = await fetch(gamingVideosApiUrl, options)
      if (response.ok) {
        const data = await response.json()
        const updatedData = data.videos.map(video => ({
          id: video.id,
          thumbnailUrl: video.thumbnail_url,
          title: video.title,
          viewCount: video.view_count,
        }))
        this.setState({videosList: updatedData, isLoading: false})
      } else {
        this.setState({isError: true, isLoading: false})
      }
    } catch {
      this.setState({isError: true, isLoading: false})
    }
  }

  renderVideos = isDarkTheme => {
    const {videosList} = this.state
    const {history} = this.props

    return (
      <ul className="gaming-videos-list">
        {videosList.map(video => (
          <li
            key={video.id}
            className={`gaming-video-card ${
              isDarkTheme ? 'gaming-video-card-dark' : ''
            }`}
            onClick={() => history.push(`/videos/${video.id}`)}
          >
            <img
              src={video.thumbnailUrl}
              alt="video thumbnail"
              className="gaming-video-thumbnail"
            />
            <p className="gaming-video-title">{video.title}</p>
            <p className="gaming-video-details">
              {video.viewCount} Watching Worldwide
            </p>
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
            className={isDarkTheme ? 'gaming-dark' : 'gaming'}
            data-testid="gaming"
          >
            <Header />
            <div className="main-container">
              <Sidebar />
              <div className="gaming-content">
                {isLoading && <div data-testid="loader">Loading...</div>}
                {isError && (
                  <div className="error-container">
                    <p>Something went wrong!</p>
                    <button onClick={this.getGamingVideos} type="button">
                      Retry
                    </button>
                  </div>
                )}
                {!isLoading && !isError && (
                  <>
                    <div
                      className={`gaming-banner ${
                        isDarkTheme ? 'gaming-banner-dark' : ''
                      }`}
                    >
                      <FaGamepad className="gaming-banner-icon" />
                      <h1 className="gaming-banner-text">Gaming</h1>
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

export default Gaming
