import {Component} from 'react'
import Cookies from 'js-cookie'
import ReactPlayer from 'react-player'
import {AiOutlineLike, AiOutlineDislike} from 'react-icons/ai'
import {MdPlaylistAdd} from 'react-icons/md'
import ThemeContext from '../ThemeContext'
import Header from '../Header'
import Sidebar from '../Sidebar'
import getTimeAgo from '../utils/timeUtils'
import './index.css'

class VideoItemDetails extends Component {
  state = {
    videoDetails: {},
    isLoading: true,
    isError: false,
    isLiked: false,
    isDisliked: false,
  }

  componentDidMount() {
    this.getVideoDetails()
  }

  getVideoDetails = async () => {
    this.setState({isLoading: true, isError: false})
    const token = Cookies.get('jwt_token')
    const {match} = this.props
    const {id} = match.params
    const options = {method: 'GET', headers: {Authorization: `Bearer ${token}`}}
    try {
      const response = await fetch(`https://apis.ccbp.in/videos/${id}`, options)
      if (response.ok) {
        const data = await response.json()
        this.setState({videoDetails: data.video_details, isLoading: false})
      } else {
        this.setState({isError: true, isLoading: false})
      }
    } catch {
      this.setState({isError: true, isLoading: false})
    }
  }

  toggleLike = () => {
    this.setState(prevState => ({
      isLiked: !prevState.isLiked,
      isDisliked: prevState.isLiked ? prevState.isDisliked : false,
    }))
  }

  toggleDislike = () => {
    this.setState(prevState => ({
      isDisliked: !prevState.isDisliked,
      isLiked: prevState.isDisliked ? prevState.isLiked : false,
    }))
  }

  render() {
    const {videoDetails, isLoading, isError, isLiked, isDisliked} = this.state
    const {channel} = videoDetails

    return (
      <ThemeContext.Consumer>
        {({isDarkTheme, savedVideos, addToSavedVideos}) => {
          const saved = savedVideos.some(v => v.id === videoDetails.id)

          const handleSave = () => {
            const videoToSave = {
              id: videoDetails.id,
              title: videoDetails.title,
              thumbnail_url: videoDetails.thumbnail_url,
              channel: {
                name: channel.name,
                profile_image_url: channel.profile_image_url,
              },
              view_count: videoDetails.view_count,
              published_at: videoDetails.published_at,
            }
            addToSavedVideos(videoToSave)
          }

          return (
            <div
              className={isDarkTheme ? 'video-dark' : 'video-light'}
              data-testid="videoItemDetails"
            >
              <Header />
              <div className="main-container">
                <Sidebar />
                <div
                  className={`content ${
                    isDarkTheme ? 'content-dark' : 'content-light'
                  }`}
                >
                  {isLoading && <div data-testid="loader">Loading...</div>}
                  {isError && (
                    <div>
                      <p>Something went wrong!</p>
                      <button type="button" onClick={this.getVideoDetails}>
                        Retry
                      </button>
                    </div>
                  )}
                  {!isLoading && !isError && (
                    <div className="video-wrapper">
                      <div className="video-player-container">
                        <ReactPlayer
                          url={videoDetails.video_url}
                          controls
                          width="100%"
                          height="100%"
                        />
                      </div>
                      <p className="video-title">{videoDetails.title}</p>
                      <div className="video-meta">
                        <p className="video-stats">
                          {videoDetails.view_count} views •{' '}
                          {getTimeAgo(videoDetails.published_at)}
                        </p>
                        <div className="actions">
                          <button
                            type="button"
                            className={`action-btn ${isLiked ? 'active' : ''}`}
                            onClick={this.toggleLike}
                          >
                            <AiOutlineLike size={18} />
                            Like
                          </button>

                          <button
                            type="button"
                            className={`action-btn ${
                              isDisliked ? 'active' : ''
                            }`}
                            onClick={this.toggleDislike}
                          >
                            <AiOutlineDislike size={18} />
                            Dislike
                          </button>

                          <button
                            type="button"
                            className="action-btn"
                            onClick={handleSave}
                            style={{color: saved ? '#2563eb' : '#64748b'}}
                          >
                            <MdPlaylistAdd size={18} />
                            <span>{saved ? 'Saved' : 'Save'}</span>
                          </button>
                        </div>
                      </div>

                      <hr className="divider" />

                      <div className="channel-info">
                        <div>
                          <img
                            src={channel.profile_image_url}
                            alt="channel logo"
                            className="channel-logo"
                          />
                        </div>
                        <div className="channel-details">
                          <div>
                            <p className="channel-name">{channel.name}</p>
                            <p className="subscribers">
                              {channel.subscriber_count} subscribers
                            </p>
                          </div>
                          <p className="description-desktop">
                            {videoDetails.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default VideoItemDetails
