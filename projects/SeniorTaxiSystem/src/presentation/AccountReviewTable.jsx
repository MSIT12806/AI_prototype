import React from 'react';
import { Table, Button } from 'antd';

const columns = [
  { title: '帳號', dataIndex: 'username', key: 'username' },
  { title: '姓名', dataIndex: 'name', key: 'name' },
  { title: '角色', dataIndex: 'role', key: 'role' },
  { title: '狀態', dataIndex: 'status', key: 'status' },
  { title: '操作', key: 'action', render: (_, record) => (
    <Button type="link">審核</Button>
  ) },
];

export default function AccountReviewTable({ dataSource, title }) {
  return (
    <Table
      columns={columns}
      dataSource={dataSource}
      title={() => title}
      rowKey="username"
      pagination={false}
      style={{ marginBottom: 24 }}
    />
  );
}
