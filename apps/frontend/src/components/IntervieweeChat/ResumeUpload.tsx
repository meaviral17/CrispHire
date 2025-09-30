import React from 'react';
import { Upload, Button, message, Modal, Typography } from 'antd';
import { UploadOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { uploadResume } from '../../services/api';
import { useDispatch } from 'react-redux';
import { setCandidateField } from '../../store/slices/sessionSlice';

const { Text } = Typography;

export default function ResumeUpload() {
  const dispatch = useDispatch();

  const props = {
    beforeUpload: (file: File) => {
      const ok =
        file.type === 'application/pdf' ||
        file.name.toLowerCase().endsWith('.pdf') ||
        file.name.toLowerCase().endsWith('.docx');

      if (!ok) {
        message.error('Only PDF or DOCX allowed');
        return Upload.LIST_IGNORE; // block upload
      }
      return true; // allow upload
    },
    customRequest: async (options: any) => {
      try {
        const res = await uploadResume(options.file);
        const { name, email, phone } = res;

        if (name) dispatch(setCandidateField({ field: 'name', value: name }));
        if (email) dispatch(setCandidateField({ field: 'email', value: email }));
        if (phone) dispatch(setCandidateField({ field: 'phone', value: phone }));

        if (!name || !email || !phone) {
          Modal.info({
            title: 'Missing Information',
            content:
              'Some fields could not be extracted. Please fill them manually before starting the interview.',
          });
        } else {
          message.success('Resume parsed successfully');
        }
      } catch (err: any) {
        console.error('Resume upload error:', err);
        message.error('Failed to parse resume. Please check your file.');
      }
    },
  };

  return (
    <div style={{ marginBottom: '1rem' }}>
      {/* Privacy Notice */}
      <div
        style={{
          marginBottom: '0.5rem',
          background: '#f6f9fc',
          padding: '8px 12px',
          borderRadius: 6,
          border: '1px solid #e0e0e0',
        }}
      >
        <InfoCircleOutlined style={{ marginRight: 6, color: '#1890ff' }} />
        <Text type="secondary" style={{ fontSize: 13 }}>
          Your resume is processed securely in memory and deleted immediately
          after extraction. Data is used only for this interview session.
        </Text>
      </div>

      <Upload {...props} maxCount={1} showUploadList={false}>
        <Button icon={<UploadOutlined />}>Upload Resume</Button>
      </Upload>
    </div>
  );
}
