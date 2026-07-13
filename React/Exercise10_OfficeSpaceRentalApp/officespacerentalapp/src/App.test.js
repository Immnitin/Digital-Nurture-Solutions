import { render, screen } from '@testing-library/react';
import App from './App';

test('renders premium office space rentals heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/Premium Office Space Rentals/i);
  expect(headingElement).toBeInTheDocument();
});
