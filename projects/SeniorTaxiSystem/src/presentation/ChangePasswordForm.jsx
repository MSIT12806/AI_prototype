import React, { useState } from 'react';
import { Form, Input, Button, message } from 'antd';

export default function ChangePasswordForm() {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const onFinish = (values) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('密碼已變更！');
      form.resetFields();
    }, 1000);
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      style={{ maxWidth: 400 }}
    >
      <Form.Item label="舊密碼" name="oldPassword" rules={[{ required: true, message: '請輸入舊密碼' }]}> <Input.Password /> </Form.Item>
      <Form.Item label="新密碼" name="newPassword" rules={[{ required: true, message: '請輸入新密碼' }]}> <Input.Password /> </Form.Item>
      <Form.Item label="確認新密碼" name="confirmPassword" dependencies={["newPassword"]} rules={[
        { required: true, message: '請再次輸入新密碼' },
        ({ getFieldValue }) => ({
          validator(_, value) {
            if (!value || getFieldValue('newPassword') === value) {
              return Promise.resolve();
            }
            return Promise.reject(new Error('兩次輸入的新密碼不一致！'));
          },
        }),
      ]}>
        <Input.Password />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading} block>
          變更密碼
        </Button>
      </Form.Item>
    </Form>
  );
}
