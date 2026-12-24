import { Component, type ReactNode } from 'react'

/** If anything in the intro crashes, drop the intro and leave the finished site. */
export default class ExperienceBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}
