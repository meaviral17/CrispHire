import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../store';
import QuestionTimer from '../components/IntervieweeChat/QuestionTimer';

describe('QuestionTimer', () => {
  test('shows time left text', () => {
    render(
      <Provider store={store}>
        <QuestionTimer onTimeUp={() => {}} />
      </Provider>
    );
    expect(screen.getByText(/Time left/i)).toBeInTheDocument();
  });
});
