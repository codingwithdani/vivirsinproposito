import { CROWD, CROWD_BALLOON_FILL } from '../../drawings'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer dark">
      <div className="footer-content">
        <p>Sigamos la conversación</p>
        <a className="footer-handle" href="https://www.instagram.com/malaveautor" target="_blank" rel="noopener noreferrer">@malaveautor</a>
        <div className="footer-row">
          <a href="https://www.linkedin.com/in/aguileracarlos/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://malavelico.substack.com/" target="_blank" rel="noopener noreferrer">Blog</a>
          <span>México, presencial y remoto</span>
          <span>© Carlos A. Aguilera (Malavé)</span>
        </div>
      </div>
      <svg className="footer-crowd drawing" viewBox="0 0 1440 302" strokeWidth="3" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path className="drawing-red" d={CROWD_BALLOON_FILL} />
        <path d={CROWD} />
      </svg>
    </footer>
  )
}

export default Footer
