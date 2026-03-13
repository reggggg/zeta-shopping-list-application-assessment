import { Flex, Switch, Typography } from 'antd'
import logo from '../../../assets/icons/zeta.png';

type TopBarProps = {
  darkMode: boolean
  onDarkModeChange: (checked: boolean) => void
}

function TopBar({ darkMode, onDarkModeChange }: TopBarProps) {
  return (
    <header className="top-bar">
      <Flex justify="space-between" align="center" className="content-width">
        <a href="/assets" className="brand-link" aria-label="Go to home">
          <img src={logo} alt="ZETA" className="brand-logo" />
        </a>
        <Flex align="center" gap={8}>
          <Typography.Text className="dark-mode-text">Dark Mode</Typography.Text>
          <Switch size="medium" checked={darkMode} onChange={onDarkModeChange} />
        </Flex>
      </Flex>
    </header>
  )
}

export default TopBar
