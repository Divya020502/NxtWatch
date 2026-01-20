import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import ThemeContext from '../ThemeContext'
import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showError: false,
    errorMsg: '',
    showPassword: false,
  }

  onChangeUsername = e => this.setState({username: e.target.value})

  onChangePassword = e => this.setState({password: e.target.value})

  onTogglePassword = () =>
    this.setState(prev => ({showPassword: !prev.showPassword}))

  onSubmitForm = async e => {
    e.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {method: 'POST', body: JSON.stringify(userDetails)}
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      Cookies.set('jwt_token', data.jwt_token, {expires: 30})
      const {history} = this.props
      history.replace('/')
    } else {
      this.setState({showError: true, errorMsg: data.error_msg})
    }
  }

  render() {
    const {username, password, showError, errorMsg, showPassword} = this.state
    const token = Cookies.get('jwt_token')
    if (token) return <Redirect to="/" />

    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          const containerClass = isDarkTheme
            ? 'login-container login-container-dark'
            : 'login-container'
          const formClass = isDarkTheme
            ? 'login-form login-form-dark'
            : 'login-form'

          return (
            <div className={containerClass}>
              <form className={formClass} onSubmit={this.onSubmitForm}>
                <img
                  src={
                    isDarkTheme
                      ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                      : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                  }
                  alt="website logo"
                  className="login-logo"
                />

                {/* Username Field */}
                <div className="input-container">
                  <label htmlFor="username" className="input-label">
                    USERNAME
                  </label>
                  <input
                    type="text"
                    id="username"
                    value={username}
                    onChange={this.onChangeUsername}
                    placeholder="Username"
                    className="username-input"
                  />
                </div>

                {/* Password Field */}
                <div className="input-container">
                  <label htmlFor="password" className="input-label">
                    PASSWORD
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    value={password}
                    onChange={this.onChangePassword}
                    placeholder="Password"
                    className="password-input"
                  />
                </div>

                {/* Show Password Checkbox */}
                <div className="show-password-container">
                  <input
                    type="checkbox"
                    id="showPassword"
                    checked={showPassword}
                    onChange={this.onTogglePassword}
                  />
                  <label htmlFor="showPassword" className="input-label">
                    Show Password
                  </label>
                </div>

                <button type="submit" className="login-button">
                  Login
                </button>

                {showError && <p className="error-msg">{errorMsg}</p>}
              </form>
            </div>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default Login
