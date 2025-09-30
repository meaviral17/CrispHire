import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { tickTimer } from '../../store/slices/sessionSlice';

export default function QuestionTimer({
  onTimeUp,
}: {
  onTimeUp: (rem: number) => void;
}) {
  const dispatch = useDispatch();
  const seconds = useSelector((s: RootState) => s.session.currentTimer);

  useEffect(() => {
    const t = setInterval(() => {
      dispatch(tickTimer());
    }, 1000);
    return () => clearInterval(t);
  }, [dispatch]);

  useEffect(() => {
    if (seconds <= 0) {
      onTimeUp(0);
    }
  }, [seconds, onTimeUp]);

  return (
    <div
      style={{
        fontWeight: 'bold',
        color: seconds <= 5 ? 'red' : 'inherit',
        marginTop: 4,
      }}
    >
      Time left: {seconds}s
    </div>
  );
}
