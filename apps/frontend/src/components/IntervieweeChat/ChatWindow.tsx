import React, { useState, useEffect } from 'react';
import { Card, Input, Button, List, Modal, Typography, Space } from 'antd';
import ResumeUpload from './ResumeUpload';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import {
  addInteraction,
  updateInteraction,
  setTimer,
  startInterview,
  nextQuestion,
  finishInterview,
  setCandidateField,
  resetSession,
} from '../../store/slices/sessionSlice';
import { addCandidate } from '../../store/slices/candidatesSlice';
import {
  generateQuestions,
  finalizeCandidate,
} from '../../services/api';
import QuestionTimer from './QuestionTimer';

const { Title, Text } = Typography;

export default function ChatWindow() {
  const s = useSelector((st: RootState) => st.session);
  const dispatch = useDispatch();
  const [msg, setMsg] = useState('');
  const [welcomeShown, setWelcomeShown] = useState(false);

  useEffect(() => {
    if (s.status === 'in-progress' && !welcomeShown && s.interactions.length > 0) {
      Modal.confirm({
        title: 'Welcome Back!',
        content: 'You had an unfinished interview. Would you like to continue?',
        okText: 'Resume',
        cancelText: 'Restart',
        onOk: () => setWelcomeShown(true),
        onCancel: () => {
          dispatch(resetSession());
          window.location.reload();
        },
      });
    }
  }, [s.status, welcomeShown, s.interactions.length, dispatch]);

  async function startFlow() {
    if (!s.candidate.name || !s.candidate.email || !s.candidate.phone) {
      Modal.info({ title: 'Missing fields', content: 'Fill Name, Email, Phone first' });
      return;
    }
    dispatch(startInterview());

    // ✅ fetch all 6 questions at once
    const res = await generateQuestions();
    res.questions.forEach((q: any) => {
      dispatch(addInteraction(q));
    });

    // set timer for first question
    if (res.questions[0]) {
      const level = res.questions[0].level;
      dispatch(setTimer(level === 'easy' ? 20 : level === 'medium' ? 60 : 120));
    }
  }

  async function submit(id: string, ans: string) {
    if (!ans.trim()) {
      Modal.warning({ title: 'Empty answer', content: 'Please type your answer.' });
      return;
    }

    dispatch(updateInteraction({ id, data: { answer: ans } }));
    setMsg('');

    if (s.currentQuestionIndex >= 5) {
      await finalize(); // ✅ after last question
    } else {
      dispatch(nextQuestion());
      const nextQ = s.interactions[s.currentQuestionIndex + 1];
      if (nextQ) {
        const level = nextQ.level;
        dispatch(setTimer(level === 'easy' ? 20 : level === 'medium' ? 60 : 120));
      }
    }
  }

  async function finalize() {
    const resp = await finalizeCandidate(s.candidate, s.interactions);

    // ✅ update interactions with scores/feedback
    if (resp.results && Array.isArray(resp.results)) {
      resp.results.forEach((r: any) => {
        dispatch(updateInteraction({ id: r.id, data: { score: r.score, feedback: r.feedback } }));
      });
    }

    dispatch(
      addCandidate({
        id: s.id,
        ...s.candidate,
        finalScore: resp.finalScore,
        summary: resp.summary,
        interactions: s.interactions,
      })
    );

    Modal.success({
      title: `Final score: ${resp.finalScore}`,
      content: resp.summary,
      onOk: () => {
        dispatch(resetSession());
      },
    });

    dispatch(finishInterview());
  }

  return (
    <Card className="shadow-md rounded-lg">
      <Title level={4}>Interviewee (Chat)</Title>
      <Space direction="vertical" style={{ width: '100%' }}>
        <ResumeUpload />
        <Input
          placeholder="Name"
          value={s.candidate.name}
          onChange={(e) =>
            dispatch(setCandidateField({ field: 'name', value: e.target.value }))
          }
        />
        <Input
          placeholder="Email"
          value={s.candidate.email}
          onChange={(e) =>
            dispatch(setCandidateField({ field: 'email', value: e.target.value }))
          }
        />
        <Input
          placeholder="Phone"
          value={s.candidate.phone}
          onChange={(e) =>
            dispatch(setCandidateField({ field: 'phone', value: e.target.value }))
          }
        />
        {s.status === 'not-started' && (
          <Button type="primary" block onClick={startFlow}>
            Start Interview
          </Button>
        )}
      </Space>

      {s.interactions.length > 0 && (
        <List
          style={{ marginTop: '1rem' }}
          dataSource={[s.interactions[s.currentQuestionIndex]]}
          rowKey="id"
          bordered
          renderItem={(i) =>
            i && (
              <List.Item key={i.id}>
                <div style={{ width: '100%' }}>
                  <Text strong>{i.question}</Text>
                  {!i.answer && s.status === 'in-progress' && (
                    <div style={{ marginTop: 8 }}>
                      <QuestionTimer
                        onTimeUp={() => {
                          submit(i.id, msg || 'Timed out');
                          setMsg('');
                        }}
                      />
                      <Input.TextArea
                        rows={3}
                        value={msg}
                        onChange={(e) => setMsg(e.target.value)}
                        placeholder="Type your answer here..."
                        style={{ marginTop: 8 }}
                      />
                      <Button
                        type="primary"
                        size="small"
                        onClick={() => submit(i.id, msg)}
                        style={{ marginTop: 8 }}
                      >
                        Submit Answer
                      </Button>
                    </div>
                  )}
                  {i.answer && (
                    <div style={{ marginTop: 8 }}>
                      <Text>Answer: {i.answer}</Text>
                      <br />
                      <Text type="secondary">Score: {i.score ?? '—'}</Text>
                      <br />
                      {i.feedback && (
                        <Text type="secondary">Feedback: {i.feedback}</Text>
                      )}
                    </div>
                  )}
                </div>
              </List.Item>
            )
          }
        />
      )}
    </Card>
  );
}
