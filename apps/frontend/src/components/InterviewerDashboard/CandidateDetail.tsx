import React from 'react';
import { Modal, List } from 'antd';

type Interaction = {
  id: string;
  question: string;
  answer?: string;
  score?: number;
  feedback?: string;
};

type Candidate = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  finalScore?: number;
  summary?: string;
  interactions: Interaction[];
};

export default function CandidateDetail({
  candidate,
  onClose,
}: {
  candidate: Candidate | null;
  onClose: () => void;
}) {
  return (
    <Modal open={!!candidate} onCancel={onClose} footer={null} width={600}>
      {candidate && (
        <>
          <h3>{candidate.name}</h3>
          <p>Email: {candidate.email}</p>
          <p>Phone: {candidate.phone || '—'}</p>
          <p>Final Score: {candidate.finalScore ?? '—'}</p>
          <p>{candidate.summary}</p>

          <List
            dataSource={candidate.interactions || []}
            renderItem={(i: Interaction, idx: number) => (
              <List.Item>
                <div>
                  <b>Q{idx + 1}:</b> {i.question}
                  <br />
                  A: {i.answer || '—'}
                  <br />
                  Score: {i.score ?? '—'}
                  <br />
                  Feedback: {i.feedback || '—'}
                </div>
              </List.Item>
            )}
          />
        </>
      )}
    </Modal>
  );
}
