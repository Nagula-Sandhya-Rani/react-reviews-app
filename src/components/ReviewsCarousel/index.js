import {Component} from 'react'
import './index.css'

class ReviewsCarousel extends Component {
  state = {
    activeIndex: 0,
  }

  clickLeftArrow = () => {
    const {activeIndex} = this.state

    if (activeIndex > 0) {
      this.setState(prevState => ({
        activeIndex: prevState.activeIndex - 1,
      }))
    }
  }

  clickRightArrow = () => {
    const {activeIndex} = this.state
    const {reviewsList} = this.props

    if (activeIndex < reviewsList.length - 1) {
      this.setState(prevState => ({
        activeIndex: prevState.activeIndex + 1,
      }))
    }
  }

  render() {
    const {reviewsList} = this.props
    const {activeIndex} = this.state

    const currentReview = reviewsList[activeIndex]

    return (
      <div className="reviews-container">
        <h1 className="reviews-heading">Reviews</h1>

        <img
          className="profile-image"
          src={currentReview.imgUrl}
          alt={currentReview.username}
        />

        <div className="reviews">
          <button
            type="button"
            data-testid="leftArrow"
            onClick={this.clickLeftArrow}
            className="arrow-button"
          >
            <img
              src="https://assets.ccbp.in/frontend/react-js/left-arrow-img.png"
              alt="left arrow"
              className="arrow"
            />
          </button>

          <p className="user-name">{currentReview.username}</p>

          <button
            type="button"
            data-testid="rightArrow"
            onClick={this.clickRightArrow}
            className="arrow-button"
          >
            <img
              src="https://assets.ccbp.in/frontend/react-js/right-arrow-img.png"
              alt="right arrow"
              className="arrow"
            />
          </button>
        </div>

        <p className="company-name">{currentReview.companyName}</p>

        <p className="description">{currentReview.description}</p>
      </div>
    )
  }
}

export default ReviewsCarousel
