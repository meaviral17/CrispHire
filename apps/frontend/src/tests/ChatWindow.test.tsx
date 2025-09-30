import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../store'; // adjust if your store export differs (default vs named)
import ChatWindow from '../components/IntervieweeChat/ChatWindow';

describe('ChatWindow', () => {
  test('renders Start Interview button when not started', () => {
    render(
      <Provider store={store}>
        <ChatWindow />
      </Provider>
    );
    expect(screen.getByText(/Start Interview/i)).toBeInTheDocument();
  });
});
