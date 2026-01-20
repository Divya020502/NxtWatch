import {NavLink} from 'react-router-dom'
import {FaHome, FaFire, FaGamepad, FaSave} from 'react-icons/fa'
import ThemeContext from '../ThemeContext'
import './index.css'

const Sidebar = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme} = value
      const sidebarClassName = isDarkTheme
        ? 'sidebar sidebar-dark'
        : 'sidebar sidebar-light'

      const textColor = isDarkTheme ? '#ffffff' : '#212121'
      const iconClassName = isDarkTheme
        ? 'sidebar-icon dark'
        : 'sidebar-icon light'

      return (
        <div className={sidebarClassName}>
          <ul className="sidebar-list">
            <NavLink
              exact
              to="/"
              className="nav-link"
              activeClassName="active-link"
            >
              <li className="sidebar-item">
                <FaHome size={20} className={iconClassName} />
                <span style={{color: textColor}}>Home</span>
              </li>
            </NavLink>

            <NavLink
              to="/trending"
              className="nav-link"
              activeClassName="active-link"
            >
              <li className="sidebar-item">
                <FaFire size={20} className={iconClassName} />
                <span style={{color: textColor}}>Trending</span>
              </li>
            </NavLink>

            <NavLink
              to="/gaming"
              className="nav-link"
              activeClassName="active-link"
            >
              <li className="sidebar-item">
                <FaGamepad size={20} className={iconClassName} />
                <span style={{color: textColor}}>Gaming</span>
              </li>
            </NavLink>

            <NavLink
              to="/saved-videos"
              className="nav-link"
              activeClassName="active-link"
            >
              <li className="sidebar-item">
                <FaSave size={20} className={iconClassName} />
                <span style={{color: textColor}}>Saved Videos</span>
              </li>
            </NavLink>
          </ul>

          <div className="sidebar-footer">
            <p className="footer-heading" style={{color: textColor}}>
              CONTACT US
            </p>
            <div className="social-icons">
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                alt="facebook logo"
                className="social-icon"
              />
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                alt="twitter logo"
                className="social-icon"
              />
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                alt="linked in logo"
                className="social-icon"
              />
            </div>
            <p className="footer-note" style={{color: textColor}}>
              Enjoy! Now to see your channels and recommendations!
            </p>
          </div>
        </div>
      )
    }}
  </ThemeContext.Consumer>
)

export default Sidebar
