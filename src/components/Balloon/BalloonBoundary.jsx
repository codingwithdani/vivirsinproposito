import { Component } from 'react'

/* Si el 3D falla, desaparece el globo y no la página. */
class BalloonBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default BalloonBoundary
