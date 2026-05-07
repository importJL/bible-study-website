import { useState } from 'react'
import { studyContent, tableOfContents, backgroundInfo } from './data/studyContent'
import TableOfContents from './components/TableOfContents'
import BackgroundSection from './components/BackgroundSection'
import PassageSection from './components/PassageSection'

function App() {
  const [activeSection, setActiveSection] = useState(tableOfContents[0].id)

  return (
    <div className="app">
      <header className="header">
        <h1>LOGOS Study: Matthew 22:23-45</h1>
        <p className="header-subtitle">A Bible Study on Jesus' Encounters with Religious Leaders</p>
      </header>

      <TableOfContents
        items={tableOfContents}
        activeSection={activeSection}
        onSectionClick={setActiveSection}
      />

      <main className="main-content">
        {activeSection === 'background' && (
          <BackgroundSection
            sadducees={backgroundInfo.sadducees}
            pharisees={backgroundInfo.pharisees}
          />
        )}

        {studyContent.map((section) => (
          <PassageSection
            key={section.id}
            section={section}
            isActive={activeSection === section.id}
          />
        ))}
      </main>

      <footer className="footer">
        <p>LOGOS Bible Study - Matthew 22:23-45</p>
      </footer>
    </div>
  )
}

export default App