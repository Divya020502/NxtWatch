import {Component} from 'react'
import Cookies from 'js-cookie'
import {Link} from 'react-router-dom'
import {FaSearch} from 'react-icons/fa'
import {IoMdClose} from 'react-icons/io'
import ThemeContext from '../ThemeContext'
import Header from '../Header'
import Sidebar from '../Sidebar'
import getTimeAgo from '../utils/timeUtils'
import './index.css'

const homeVideosApiUrl = 'https://apis.ccbp.in/videos/all?search='

class Home extends Component {
  state = {
    videosList: [],
    isLoading: true,
    isError: false,
    searchInput: '',
    showAd: true,
    sidebarVisible: window.innerWidth >= 576, // show only on desktop initially
  }

  componentDidMount() {
    this.getVideos()
    window.addEventListener('resize', this.handleResize)
  }

  componentWillUnmount() {
    window.removeEventListener('resize', this.handleResize)
  }

  handleResize = () => {
    if (window.innerWidth < 576) {
      this.setState({sidebarVisible: false})
    } else {
      this.setState({sidebarVisible: true})
    }
  }

  toggleSidebar = () => {
    this.setState(prev => ({sidebarVisible: !prev.sidebarVisible}))
  }

  getVideos = async (searchValue = '') => {
    this.setState({isLoading: true, isError: false})
    const token = Cookies.get('jwt_token')
    const url = `${homeVideosApiUrl}${searchValue}`
    const options = {method: 'GET', headers: {Authorization: `Bearer ${token}`}}
    try {
      const response = await fetch(url, options)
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

  onChangeSearch = e => this.setState({searchInput: e.target.value})

  onSearch = () => {
    const {searchInput} = this.state
    this.getVideos(searchInput)
  }

  onRetry = () => this.getVideos()

  closeBanner = () => {
    this.setState({showAd: false})
  }

  renderVideos = () => {
    const {videosList} = this.state
    if (videosList.length === 0) {
      return (
        <div className="no-videos-container" data-testid="no-videos">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
            alt="no videos"
            className="no-videos-image"
          />
          <h1 className="no-videos-heading">No Search results found</h1>
          <p className="no-videos-description">
            Try different key words or remove search filter
          </p>
          <button type="button" className="retry-button" onClick={this.onRetry}>
            Retry
          </button>
        </div>
      )
    }

    return (
      <ul className="videos-list">
        {videosList.map(video => (
          <li key={video.id}>
            <Link to={`/videos/${video.id}`} className="video-link">
              <img
                src={video.thumbnail_url}
                alt="video thumbnail"
                className="thumbnail-img"
              />
              <div className="home-channel-info">
                <img
                  src={video.channel.profile_image_url}
                  alt="channel logo"
                  className="home-channel-logo"
                />
                <div className="home-channel-details">
                  <p className="home-video-title">{video.title}</p>
                  <p className="home-video-channel-name">
                    {video.channel.name}
                  </p>
                  <div className="home-video-meta">
                    <p>{video.view_count} Views</p>
                    <p>• {getTimeAgo(video.published_at)}</p>
                  </div>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    )
  }

  render() {
    const {isLoading, isError, searchInput, showAd, sidebarVisible} = this.state
    return (
      <ThemeContext.Consumer>
        {({isDarkTheme}) => (
          <div
            data-testid="home"
            className={isDarkTheme ? 'home-dark' : 'home-light'}
            style={{backgroundColor: isDarkTheme ? '#181818' : '#f9f9f9'}}
          >
            <Header toggleSidebar={this.toggleSidebar} />
            <div className="main-container">
              {sidebarVisible && <Sidebar />}
              <div className="content-container">
                {showAd && (
                  <div
                    data-testid="banner"
                    className="home-banner"
                    style={{
                      backgroundImage: `url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png')`,
                    }}
                  >
                    <div className="banner-head">
                      <img
                        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                        alt="nxt watch logo"
                        className="website-logo"
                      />
                      <button
                        type="button"
                        className="close-ad"
                        data-testid="close"
                        onClick={this.closeBanner}
                      >
                        <IoMdClose size={24} className="close-btn" />
                      </button>
                    </div>
                    <p>Buy NXT Watch Premium Prepaid Plans with UPI</p>
                    <button type="button" className="getNow">
                      GET IT NOW
                    </button>
                  </div>
                )}
                <div className="home-videos">
                  <div className="search-bar">
                    <input
                      type="search"
                      value={searchInput}
                      onChange={this.onChangeSearch}
                      placeholder="Search"
                    />
                    <button
                      data-testid="searchButton"
                      onClick={this.onSearch}
                      type="button"
                    >
                      <FaSearch size={16} color="#000000" />
                    </button>
                  </div>

                  {isLoading && <div data-testid="loader">Loading...</div>}
                  {isError && (
                    <div className="error-container">
                      <img
                        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png" // Use dark theme variant if needed
                        alt="failure view"
                        className="failure-img"
                      />
                      <h1 className="error-heading">
                        Oops! Something Went Wrong
                      </h1>
                      <p className="error-description">
                        We are having some trouble to complete your request.
                        Please try again.
                      </p>
                      <button
                        type="button"
                        className="retry-button"
                        onClick={this.onRetry}
                      >
                        Retry
                      </button>
                    </div>
                  )}
                  {!isLoading && !isError && this.renderVideos()}
                </div>
              </div>
            </div>
          </div>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default Home
