import { render, screen, fireEvent } from '@testing-library/react'
import RatingSelector from './RatingSelector'

describe('RatingSelector', () => {
  it('renders all 5 rating buttons', () => {
    render(<RatingSelector selected={null} onSelect={() => {}} />)
    ;[1, 2, 3, 4, 5].forEach(n => {
      expect(screen.getByText(n.toString())).toBeInTheDocument()
    })
  })

  it('calls onSelect with the correct value when clicked', () => {
    const onSelect = vi.fn()
    render(<RatingSelector selected={null} onSelect={onSelect} />)
    fireEvent.click(screen.getByText('4'))
    expect(onSelect).toHaveBeenCalledWith(4)
  })

  it('applies selected styles to the active rating', () => {
    render(<RatingSelector selected={3} onSelect={() => {}} />)
    const btn = screen.getByText('3')
    expect(btn.className).toMatch(/bg-gray-400/)
  })
})
