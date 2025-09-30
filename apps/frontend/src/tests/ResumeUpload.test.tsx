import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../store';
import ResumeUpload from '../components/IntervieweeChat/ResumeUpload';

describe('ResumeUpload', () => {
  test('renders Upload Resume button', () => {
    render(
      <Provider store={store}>
        <ResumeUpload />
      </Provider>
    );
    expect(screen.getByRole('button', { name: /Upload Resume/i })).toBeInTheDocument();
  });
});
