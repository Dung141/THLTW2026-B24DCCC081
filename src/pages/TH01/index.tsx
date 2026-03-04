import React, { useState } from 'react';
import { Card, Tabs, Row, Col } from 'antd';
import Bai1 from './Bai1';
import Bai2 from './Bai2';

const TH01: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('bai1');

  return (
    <Row gutter={[20, 20]}>
      <Col xs={24}>
        <Card>
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
          >
            <Tabs.TabPane key="bai1" tab="Bài 1: Game Đoán Số">
              <Bai1 />
            </Tabs.TabPane>
            <Tabs.TabPane key="bai2" tab="Bài 2: Quản lí học tập">
              <Bai2 />
            </Tabs.TabPane>
          </Tabs>
        </Card>
      </Col>
    </Row>
  );
};

export default TH01;
