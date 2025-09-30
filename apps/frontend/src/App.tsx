import React from 'react';
import { Tabs, Layout } from 'antd';
import ChatWindow from './components/IntervieweeChat/ChatWindow';
import Dashboard from './components/InterviewerDashboard/Dashboard';

const { Content } = Layout;

function App() {
  return (
    <Layout style={{ minHeight: '100vh', padding: '2rem' }}>
      <Content>
        <Tabs
          defaultActiveKey="1"
          items={[
            { label: 'Interviewee (Chat)', key: '1', children: <ChatWindow /> },
            { label: 'Interviewer (Dashboard)', key: '2', children: <Dashboard /> },
          ]}
        />
      </Content>
    </Layout>
  );
}

export default App;
