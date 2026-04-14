import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiArrowLeft, HiArrowRight, HiOutlineShieldCheck, HiOutlineDocumentText, HiOutlineUserGroup, HiTerminal, HiOutlineInformationCircle, HiX } from 'react-icons/hi';
import { chapters } from './data/content';

const Modal = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <motion.div 
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div 
        className="modal-content"
        initial={{ scale: 0.8, y: 50, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.8, y: 50, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-modal" onClick={onClose}>
          <HiX />
        </button>
        <h2>{item.title}</h2>
        <p>{item.longDescription || item.description}</p>
        
        {item.activities && (
          <div style={{ marginTop: '2rem' }}>
            <h4 style={{ color: 'var(--accent-primary)', marginBottom: '1rem', textTransform: 'uppercase' }}>Key Control Activities:</h4>
            <ul style={{ listStyleType: 'none' }}>
              {item.activities.map((act, i) => (
                <li key={i} style={{ marginBottom: '0.8rem', display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                  <HiOutlineShieldCheck size={20} color="var(--accent-primary)" />
                  <span style={{ fontSize: '1.1rem' }}>{act}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

const GridItem = ({ item, onOpenModal }) => (
  <motion.div 
    className="card"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    onClick={() => onOpenModal(item)}
  >
    <h3>{item.title}</h3>
    <p>{item.description}</p>
    <div className="deep-dive-btn">
      <HiOutlineInformationCircle /> Deep Dive
    </div>
  </motion.div>
);

const TabbedContent = ({ items, onOpenModal }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="tabs-container">
      <div className="tabs-header">
        {items.map((item, idx) => (
          <button 
            key={idx} 
            className={`tab-btn ${activeTab === idx ? 'active' : ''}`}
            onClick={() => setActiveTab(idx)}
          >
            {item.title}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div 
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="glass-panel"
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h3 style={{ color: 'var(--accent-primary)', marginBottom: '1rem' }}>{items[activeTab].title}</h3>
              <p style={{ marginBottom: '1.5rem', opacity: 0.9, color: 'var(--text-main)', fontSize: '1.1rem' }}>{items[activeTab].description}</p>
            </div>
            <button className="btn" style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }} onClick={() => onOpenModal(items[activeTab])}>
               Full Details
            </button>
          </div>
          <ul style={{ listStyleType: 'none' }}>
            {items[activeTab].activities.map((act, i) => (
              <li key={i} style={{ marginBottom: '0.8rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <HiOutlineShieldCheck style={{ color: 'var(--accent-primary)' }} />
                <span>{act}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const AuditTable = ({ headers, rows }) => (
  <div className="table-container">
    <table>
      <thead>
        <tr>
          {headers.map((h, idx) => <th key={idx}>{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, idx) => (
          <tr key={idx}>
            {row.map((cell, i) => <td key={i}>{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Slide = ({ chapter, section, onOpenModal }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="slide-content"
    >
      <div className="chapter-badge">Chapter {chapter.id}</div>
      <h1 style={{ fontSize: '3.5rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>{chapter.title}</h1>
      <h2 style={{ color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '2.5rem', fontSize: '1.5rem' }}>{section.title}</h2>

      {section.content && <p className="content-text">{section.content}</p>}

      {section.type === 'grid' && (
        <div className="grid-container">
          {section.items.map((item, idx) => <GridItem key={idx} item={item} onOpenModal={onOpenModal} />)}
        </div>
      )}

      {section.type === 'tabs' && <TabbedContent items={section.items} onOpenModal={onOpenModal} />}

      {section.type === 'table' && <AuditTable headers={section.headers} rows={section.rows} />}

      {section.items && !section.type && (
        <div style={{ marginTop: '1.5rem' }}>
          {section.items.map((item, idx) => (
            <motion.div 
              key={idx}
              className="card"
              style={{ marginBottom: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}
              whileHover={{ x: 10 }}
            >
              <HiOutlineDocumentText size={24} color="var(--accent-primary)" />
              <span>{item}</span>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

const Intro = () => (
  <motion.div 
    className="intro-screen"
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.9 }}
  >
    <h1>IT AUDIT REPORTING</h1>
    <p>Lessons from Information Systems Auditing</p>
    <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem' }}>
      <div className="glass-panel" style={{ padding: '1.5rem', flex: 1 }}>
        <HiTerminal size={40} color="var(--accent-primary)" />
        <h3 style={{ marginTop: '1rem', color: 'var(--text-main)' }}>Chapter 5.03</h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Change Management</p>
      </div>
      <div className="glass-panel" style={{ padding: '1.5rem', flex: 1 }}>
        <HiOutlineUserGroup size={40} color="var(--accent-primary)" />
        <h3 style={{ marginTop: '1rem', color: 'var(--text-main)' }}>Chapter 5.04</h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Access Administration</p>
      </div>
      <div className="glass-panel" style={{ padding: '1.5rem', flex: 1 }}>
        <HiOutlineShieldCheck size={40} color="var(--accent-primary)" />
        <h3 style={{ marginTop: '1rem', color: 'var(--text-main)' }}>Chapter 5.05</h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Security Management</p>
      </div>
    </div>
  </motion.div>
);

function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(-1);
  const [selectedItem, setSelectedItem] = useState(null);

  const allSlides = chapters.flatMap(ch => 
    ch.sections.map(sec => ({ ...sec, chapter: ch }))
  );

  const totalSlides = allSlides.length;

  const nextSlide = () => {
    if (currentSlideIndex < totalSlides - 1) setCurrentSlideIndex(currentSlideIndex + 1);
  };

  const prevSlide = () => {
    if (currentSlideIndex > -1) setCurrentSlideIndex(currentSlideIndex - 1);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedItem) {
        if (e.key === 'Escape') setSelectedItem(null);
        return;
      }
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex, selectedItem]);

  const progress = ((currentSlideIndex + 1) / totalSlides) * 100;

  return (
    <div className="app-container">
      <AnimatePresence mode="wait">
        {currentSlideIndex === -1 ? (
          <Intro key="intro" />
        ) : (
          <Slide 
            key={currentSlideIndex}
            chapter={allSlides[currentSlideIndex].chapter}
            section={allSlides[currentSlideIndex]}
            onOpenModal={setSelectedItem}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedItem && (
          <Modal item={selectedItem} onClose={() => setSelectedItem(null)} />
        )}
      </AnimatePresence>

      <div className="nav-bar">
        <button className="btn" onClick={prevSlide} disabled={currentSlideIndex === -1}>
          <HiArrowLeft /> Prev
        </button>

        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${currentSlideIndex === -1 ? 0 : progress}%` }}></div>
        </div>

        <button className="btn" onClick={nextSlide} disabled={currentSlideIndex === totalSlides - 1}>
          Next <HiArrowRight />
        </button>
      </div>
    </div>
  );
}

export default App;
