interface TocItem {
  id: string;
  label: string;
  verses: string;
}

interface TableOfContentsProps {
  items: TocItem[];
  activeSection: string;
  onSectionClick: (id: string) => void;
}

function TableOfContents({ items, activeSection, onSectionClick }: TableOfContentsProps) {
  return (
    <nav className="table-of-contents">
      <div className="toc-nav">
        {items.map((item) => (
          <button
            key={item.id}
            className={`toc-button ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => onSectionClick(item.id)}
          >
            {item.label}
            <span className="verse-ref">{item.verses}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

export default TableOfContents;