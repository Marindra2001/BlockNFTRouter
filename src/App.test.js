// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders BlockNFTRouter title', () => {
    render(<App />);
    const titleElement = screen.getByText(/BlockNFTRouter/i);
    expect(titleElement).toBeInTheDocument();
});
