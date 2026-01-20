import {Component} from 'react'
import {withRouter, NavLink} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FaHome, FaFire, FaGamepad, FaSave, FaMoon, FaSun} from 'react-icons/fa'
import {GiHamburgerMenu} from 'react-icons/gi'
import {FiLogOut} from 'react-icons/fi'
import {IoMdClose} from 'react-icons/io'
import Popup from 'reactjs-popup'
import ThemeContext from '../ThemeContext'
import './index.css'
import 'reactjs-popup/dist/index.css'

class Header extends Component {
  state = {
    showSidebarPopup: false,
  }

  toggleSidebarPopup = () => {
    this.setState(prev => ({showSidebarPopup: !prev.showSidebarPopup}))
  }

  onLogoutConfirm = () => {
    const {history} = this.props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  render() {
    const {showSidebarPopup} = this.state

    return (
      <ThemeContext.Consumer>
        {({isDarkTheme, toggleTheme}) => {
          const logoUrl = isDarkTheme
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

          const iconColor = isDarkTheme ? '#ffffff' : '#000000'
          const textColor = isDarkTheme ? '#ffffff' : '#212121'
          const headerClass = isDarkTheme
            ? 'header header-dark'
            : 'header header-light'

          return (
            <nav className={headerClass}>
              {/* Desktop Header */}
              <div className="header-desktop">
                <NavLink to="/">
                  <img
                    src={logoUrl}
                    alt="website logo"
                    className="website-logo"
                  />
                </NavLink>

                <div className="header-right">
                  <button
                    type="button"
                    className="theme-btn"
                    onClick={toggleTheme}
                    data-testid="theme"
                  >
                    {isDarkTheme ? (
                      <FaSun size={20} color="#ffffff" />
                    ) : (
                      <FaMoon size={20} color="#000000" />
                    )}
                  </button>

                  <img
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                    alt="profile"
                    className="profile-img"
                  />

                  <Popup
                    modal
                    trigger={
                      <button type="button" className="logout-btn">
                        Logout
                      </button>
                    }
                    className="logout-popup"
                  >
                    {close => (
                      <div>
                        <p className="logout-text">
                          Are you sure, you want to logout
                        </p>
                        <div className="logout-buttons">
                          <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => close()}
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            className="confirm-btn"
                            onClick={this.onLogoutConfirm}
                          >
                            Confirm
                          </button>
                        </div>
                      </div>
                    )}
                  </Popup>
                </div>
              </div>

              {/* Mobile Header */}
              <div className="header-mobile">
                <img src={logoUrl} alt="website logo" className="mobile-logo" />
                <div className="header-icons">
                  <button
                    type="button"
                    className="theme-btn"
                    onClick={toggleTheme}
                  >
                    {isDarkTheme ? (
                      <FaSun size={20} color="#ffffff" />
                    ) : (
                      <FaMoon size={20} color="#000000" />
                    )}
                  </button>

                  <button
                    type="button"
                    className="hamburger-btn"
                    onClick={this.toggleSidebarPopup}
                  >
                    <GiHamburgerMenu size={22} color={iconColor} />
                  </button>

                  <Popup
                    modal
                    trigger={
                      <button type="button" className="logout-mobile-btn">
                        <FiLogOut size={20} color={iconColor} />
                      </button>
                    }
                    className="logout-popup"
                  >
                    {close => (
                      <div>
                        <p className="logout-text">
                          Are you sure, you want to logout
                        </p>
                        <div className="logout-buttons">
                          <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => close()}
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            className="confirm-btn"
                            onClick={this.onLogoutConfirm}
                          >
                            Confirm
                          </button>
                        </div>
                      </div>
                    )}
                  </Popup>
                </div>
              </div>

              {/* Sidebar Popup for Mobile */}
              {showSidebarPopup && (
                <div
                  className={
                    isDarkTheme
                      ? 'sidebar-popup sidebar-dark'
                      : 'sidebar-popup sidebar-light'
                  }
                >
                  <div className="sidebar-popup-header">
                    <button
                      type="button"
                      className="close-popup-icon"
                      onClick={this.toggleSidebarPopup}
                    >
                      <IoMdClose size={24} color={iconColor} />
                    </button>
                  </div>

                  <ul className="sidebar-popup-list">
                    <NavLink
                      exact
                      to="/"
                      className="nav-link"
                      activeClassName="active-link"
                      onClick={this.toggleSidebarPopup}
                    >
                      <li className="sidebar-item">
                        <FaHome size={20} className="sidebar-icon" />
                        <span style={{color: textColor}}>Home</span>
                      </li>
                    </NavLink>

                    <NavLink
                      to="/trending"
                      className="nav-link"
                      activeClassName="active-link"
                      onClick={this.toggleSidebarPopup}
                    >
                      <li className="sidebar-item">
                        <FaFire size={20} className="sidebar-icon" />
                        <span style={{color: textColor}}>Trending</span>
                      </li>
                    </NavLink>

                    <NavLink
                      to="/gaming"
                      className="nav-link"
                      activeClassName="active-link"
                      onClick={this.toggleSidebarPopup}
                    >
                      <li className="sidebar-item">
                        <FaGamepad size={20} className="sidebar-icon" />
                        <span style={{color: textColor}}>Gaming</span>
                      </li>
                    </NavLink>

                    <NavLink
                      to="/saved-videos"
                      className="nav-link"
                      activeClassName="active-link"
                      onClick={this.toggleSidebarPopup}
                    >
                      <li className="sidebar-item">
                        <FaSave size={20} className="sidebar-icon" />
                        <span style={{color: textColor}}>Saved Videos</span>
                      </li>
                    </NavLink>
                  </ul>
                </div>
              )}
            </nav>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default withRouter(Header)
