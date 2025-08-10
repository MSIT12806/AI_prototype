import React, { useState } from 'react';
import { Form, Input, Button, message } from 'antd';
import { validateAccountForm } from '../domain/account';
import { submitAccountApplication } from '../application/accountService';

export default function AccountApplicationForm({ isVendor = false }) {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    if (!validateAccountForm(values)) {
      message.error('請填寫所有必填欄位');
      return;
    }
    setLoading(true);
    const result = await submitAccountApplication(values);
    setLoading(false);
    if (result.success) {
      message.success('申請已送出！');
      form.resetFields();
    } else {
      message.error('申請失敗，請稍後再試');
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      style={{ maxWidth: 500 }}
    >
      <Form.Item label="帳號" name="username" rules={[{ required: true, message: '請輸入帳號' }]}> <Input /> </Form.Item>
      <Form.Item label="密碼" name="password" rules={[{ required: true, message: '請輸入密碼' }]}> <Input.Password /> </Form.Item>
      <Form.Item label="姓名" name="name" rules={[{ required: true, message: '請輸入姓名' }]}> <Input /> </Form.Item>
      <Form.Item label="職稱" name="title"> <Input /> </Form.Item>
      <Form.Item label="電子信箱" name="email" rules={[{ required: true, message: '請輸入電子信箱' }]}> <Input /> </Form.Item>
      {isVendor && (
        <>
          <Form.Item label="營業登記名稱" name="companyName" rules={[{ required: true, message: '請輸入營業登記名稱' }]}> <Input /> </Form.Item>
          <Form.Item label="統一編號" name="taxId"> <Input /> </Form.Item>
          <Form.Item label="營登地址" name="companyAddress"> <Input /> </Form.Item>
          <Form.Item label="通訊地址" name="contactAddress"> <Input /> </Form.Item>
          <Form.Item label="電話" name="phone"> <Input /> </Form.Item>
          <Form.Item label="負責人" name="owner"> <Input /> </Form.Item>
          <Form.Item label="會計" name="accountant"> <Input /> </Form.Item>
          <Form.Item label="出納" name="cashier"> <Input /> </Form.Item>
          <Form.Item label="戶名" name="accountName"> <Input /> </Form.Item>
          <Form.Item label="匯款銀行" name="bank"> <Input /> </Form.Item>
          <Form.Item label="匯款帳號" name="bankAccount"> <Input /> </Form.Item>
        </>
      )}
      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading} block>
          送出申請
        </Button>
      </Form.Item>
    </Form>
  );
}
