import React, { useState } from 'react';
import { ConfigProvider, Layout, Menu, Card, Button, Modal, message } from 'antd';
import zhTW from 'antd/locale/zh_TW';
import AccountApplicationForm from './AccountApplicationForm';
import ChangePasswordForm from './ChangePasswordForm';
import AccountReviewTable from './AccountReviewTable';

const { Header, Content } = Layout;

// 模擬帳號申請單資料
const mockApplications = [
  { username: 'user1', name: '王小明', role: '訪客', status: '待審核' },
  { username: 'vendor1', name: '台灣大車隊', role: '業者', status: '待審核' },
];

function Home() {
  return (
    <Card title="系統簡介" bordered={false} style={{ width: '100%' }}>
      <p>歡迎使用 Senior Taxi System 原型。請從上方選單選擇功能。</p>
    </Card>
  );
}

function Account() {
  const [modal, setModal] = useState({ open: false, type: '' });
  return (
    <Card title="帳號管理" bordered={false} style={{ width: '100%' }}>
      <Button type="primary" style={{ marginRight: 8 }} onClick={() => setModal({ open: true, type: 'user' })}>申請帳號</Button>
      <Button style={{ marginRight: 8 }} onClick={() => setModal({ open: true, type: 'vendor' })}>申請業者帳號</Button>
      <Button style={{ marginRight: 8 }} onClick={() => message.info('已匯出 PDF（模擬）')}>列印帳號申請單</Button>
      <Button style={{ marginRight: 8 }} onClick={() => message.info('已重新申請（模擬）')}>重新申請</Button>
      <div style={{ marginTop: 16 }}>
        <Button onClick={() => setModal({ open: true, type: 'changePwd' })}>變更密碼</Button>
      </div>
      <Modal
        open={modal.open && modal.type === 'user'}
        title="申請帳號"
        footer={null}
        onCancel={() => setModal({ open: false, type: '' })}
      >
        <AccountApplicationForm isVendor={false} />
      </Modal>
      <Modal
        open={modal.open && modal.type === 'vendor'}
        title="申請業者帳號"
        footer={null}
        onCancel={() => setModal({ open: false, type: '' })}
      >
        <AccountApplicationForm isVendor={true} />
      </Modal>
      <Modal
        open={modal.open && modal.type === 'changePwd'}
        title="變更密碼"
        footer={null}
        onCancel={() => setModal({ open: false, type: '' })}
      >
        <ChangePasswordForm />
      </Modal>
    </Card>
  );
}

function Admin() {
  return (
    <Card title="管理者功能" bordered={false} style={{ width: '100%' }}>
      <AccountReviewTable dataSource={mockApplications} title="帳號申請單審核" />
      <AccountReviewTable dataSource={[]} title="帳號異動申請單審核" />
      <AccountReviewTable dataSource={[]} title="帳號註銷申請單審核" />
    </Card>
  );
}

const tabKeyToComponent = {
  home: <Home />,
  account: <Account />,
  admin: <Admin />,
};

export default function App() {
  const [selectedKey, setSelectedKey] = useState('home');
  return (
    <ConfigProvider locale={zhTW}>
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{ padding: 0 }}>
          <Menu
            theme="dark"
            mode="horizontal"
            selectedKeys={[selectedKey]}
            onClick={e => setSelectedKey(e.key)}
            items={[
              { key: 'home', label: '首頁' },
              { key: 'account', label: '帳號管理' },
              { key: 'admin', label: '管理者' },
            ]}
          />
        </Header>
        <Content style={{ padding: 32, background: '#f5f5f5', width: '100vw', minHeight: 'calc(100vh - 64px)' }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <h1 style={{ fontWeight: 700, fontSize: 40, marginBottom: 32 }}>Senior Taxi System 原型</h1>
            {tabKeyToComponent[selectedKey]}
          </div>
        </Content>
      </Layout>
    </ConfigProvider>
  );
}
