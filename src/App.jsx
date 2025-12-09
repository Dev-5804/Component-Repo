import React from 'react'
import NeoGlassNeonNavbar from './components/navbar/NeoGlassNeonNavbar'

const App = () => {
  return (
    <div>
      <NeoGlassNeonNavbar
        links={[
          { name: 'Home', href: '/' },
          { name: 'About', href: '/about' },
          { name: 'Services', href: '/services' },
          { name: 'Contact', href: '/contact' },
        ]}
        logoText="NeoGlass"
        accentColor="cyan"
        darkMode={true}
      />
    </div>
  )
}

export default App
