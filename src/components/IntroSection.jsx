import GetStartedBtn from "./GetStartedBtn"
import introImg from '../assets/illustration-intro.svg'

function IntroSection() {

  return(
    <section className="intro-section">
      <div className="section-content">
        <div className="left">
          <h1>Bring everyone together to build better products.</h1>
          <p>Manage makes it simple for software teams to plan day-to-day tasks while keeping the larger team goals in view.</p>
          <GetStartedBtn />
        </div>
        <div className="right">
          <img src={introImg} alt="intro image" />
        </div>
      </div>
    </section>
  )
}

export default IntroSection