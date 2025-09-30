import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { Table, Typography, Card, Modal, Input, Space, Button } from 'antd';
import { SearchOutlined, FilePdfOutlined } from '@ant-design/icons';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const { Title, Text } = Typography;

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

export default function Dashboard() {
  const candidates = useSelector((s: RootState) => s.candidates as Candidate[]);
  const [selected, setSelected] = useState<Candidate | null>(null);
  const [searchText, setSearchText] = useState('');

  // Filter candidates
  const filteredCandidates = candidates.filter((c) =>
    [c.name, c.email, c.summary]
      .join(' ')
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      sorter: (a: Candidate, b: Candidate) => a.name.localeCompare(b.name),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      sorter: (a: Candidate, b: Candidate) => a.email.localeCompare(b.email),
    },
    {
      title: 'Score',
      dataIndex: 'finalScore',
      key: 'score',
      sorter: (a: Candidate, b: Candidate) => (a.finalScore ?? 0) - (b.finalScore ?? 0),
    },
    {
      title: 'Summary',
      dataIndex: 'summary',
      key: 'summary',
      ellipsis: true,
    },
  ];

  // Export candidate report to PDF
  const exportPDF = (candidate: Candidate) => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Crisphire Interview Report', 14, 20);

    doc.setFontSize(12);
    doc.text(`Name: ${candidate.name}`, 14, 30);
    doc.text(`Email: ${candidate.email}`, 14, 38);
    doc.text(`Phone: ${candidate.phone || '—'}`, 14, 46);
    doc.text(`Final Score: ${candidate.finalScore ?? '—'}`, 14, 54);
    doc.text(`Summary: ${candidate.summary || '—'}`, 14, 62);

    // Add transcript as table
    const rows = (candidate.interactions || []).map((i, idx) => [
      `Q${idx + 1}`,
      i.question,
      i.answer || '—',
      i.score ?? '—',
      i.feedback || '—',
    ]);

    autoTable(doc, {
      startY: 70,
      head: [['#', 'Question', 'Answer', 'Score', 'Feedback']],
      body: rows,
      styles: { fontSize: 9, cellWidth: 'wrap' },
      headStyles: { fillColor: [41, 128, 185] },
    });

    doc.save(`${candidate.name || 'candidate'}_interview.pdf`);
  };

  return (
    <Card className="shadow-md rounded-lg">
      <Title level={4}>Interviewer (Dashboard)</Title>

      {/* Search */}
      <Space style={{ marginBottom: 16 }}>
        <Input
          placeholder="Search candidates..."
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          allowClear
          style={{ width: 300 }}
        />
        <Button onClick={() => setSearchText('')}>Reset</Button>
      </Space>

      {/* Table */}
      <Table<Candidate>
        dataSource={filteredCandidates}
        rowKey="id"
        columns={columns}
        pagination={{ pageSize: 5 }}
        onRow={(record) => ({
          onClick: () => setSelected(record),
        })}
      />

      {/* Modal */}
      <Modal
        open={!!selected}
        title={selected ? `Candidate: ${selected.name}` : ''}
        width={650}
        onCancel={() => setSelected(null)}
        footer={[
          <Button key="close" onClick={() => setSelected(null)}>
            Close
          </Button>,
          selected && (
            <Button
              key="pdf"
              type="primary"
              icon={<FilePdfOutlined />}
              onClick={() => exportPDF(selected)}
            >
              Export PDF
            </Button>
          ),
        ]}
        destroyOnClose
      >
        {selected && (
          <div>
            <Text>Email: {selected.email}</Text>
            <br />
            <Text>Phone: {selected.phone}</Text>
            <br />
            <Text>Score: {selected.finalScore}</Text>
            <br />
            <Text>Summary: {selected.summary}</Text>
            <br />
            <Title level={5} style={{ marginTop: '1rem' }}>
              Interview Transcript
            </Title>
            {selected.interactions.map((i, idx) => (
              <div key={idx} style={{ marginBottom: '1rem' }}>
                <Text strong>{i.question}</Text>
                <br />
                <Text>Answer: {i.answer}</Text>
                <br />
                <Text type="secondary">
                  Score: {i.score} | Feedback: {i.feedback}
                </Text>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </Card>
  );
}
