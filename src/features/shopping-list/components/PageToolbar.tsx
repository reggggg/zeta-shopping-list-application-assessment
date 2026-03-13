import { BarChartOutlined, ShoppingCartOutlined } from '@ant-design/icons'
import { Button, Flex, Typography } from 'antd'
import { useNavigate } from 'react-router-dom'

function PageToolbar() {
  const navigate = useNavigate()

  return (
    <Flex justify="space-between" align="center" className="content-width page-toolbar">
      <Flex align="center" gap={10}>
        <ShoppingCartOutlined className="toolbar-cart-icon" />
        <Typography.Title level={4} className="page-title">
          Shopping List Application
        </Typography.Title>
      </Flex>
      <Button icon={<BarChartOutlined className="toolbar-button-icon" />} onClick={() => navigate('/reports')}>
        View Report
      </Button>
    </Flex>
  )
}

export default PageToolbar
