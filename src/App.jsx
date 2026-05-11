import React, { useState, useEffect } from 'react';

// 테마 설정
const THEMES = {
  netflix: {
    primary: '#E50914',
    bg: '#0f0f0f',
    bgSecondary: '#1a1a1a',
    text: '#ffffff',
    textSecondary: '#b3b3b3',
    border: '#404040',
    name: 'Netflix'
  },
  dark: {
    primary: '#00D9FF',
    bg: '#0a0e27',
    bgSecondary: '#151a3a',
    text: '#ffffff',
    textSecondary: '#8892b0',
    border: '#2d3561',
    name: '어두운 사이버'
  },
  pastel: {
    primary: '#FF6B9D',
    bg: '#fef6f9',
    bgSecondary: '#fff0f5',
    text: '#2d2d2d',
    textSecondary: '#6b6b6b',
    border: '#e0d0d9',
    name: '파스텔'
  },
  ocean: {
    primary: '#00B4D8',
    bg: '#0a1929',
    bgSecondary: '#132F4C',
    text: '#ffffff',
    textSecondary: '#8BA3BB',
    border: '#1a3a52',
    name: '오션'
  }
};

export default function App() {
  // LocalStorage에서 데이터 불러오기
  const [memories, setMemories] = useState(() => {
    const saved = localStorage.getItem('memories');
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedCategory, setSelectedCategory] = useState('모두');
  const [hoveredId, setHoveredId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [currentTheme, setCurrentTheme] = useState(() => localStorage.getItem('theme') || 'netflix');
  const [selectedMemory, setSelectedMemory] = useState(null);
  const theme = THEMES[currentTheme];

  const [formData, setFormData] = useState({
    title: '',
    date: '',
    category: '일상',
    type: 'image',
    imageUrl: '',
    videoUrl: ''
  });

  const categories = ['모두', '특별한 순간', '여행', '일상'];

  // 메모리 저장 (LocalStorage)
  useEffect(() => {
    localStorage.setItem('memories', JSON.stringify(memories));
  }, [memories]);

  // 테마 저장
  useEffect(() => {
    localStorage.setItem('theme', currentTheme);
  }, [currentTheme]);

  const filteredMemories = selectedCategory === '모두' 
    ? memories 
    : memories.filter(m => m.category === selectedCategory);

  const handleAddMemory = (e) => {
    e.preventDefault();
    if (formData.title && formData.date && (formData.imageUrl || formData.videoUrl)) {
      const newMemory = {
        id: Date.now(),
        title: formData.title,
        date: formData.date,
        category: formData.category,
        type: formData.type,
        imageUrl: formData.imageUrl || formData.videoUrl
      };
      setMemories([newMemory, ...memories]);
      setFormData({
        title: '',
        date: '',
        category: '일상',
        type: 'image',
        imageUrl: '',
        videoUrl: ''
      });
      setShowAddForm(false);
    } else {
      alert('모든 필드를 입력해주세요!');
    }
  };

  const handleDeleteMemory = (id) => {
    setMemories(memories.filter(m => m.id !== id));
    setSelectedMemory(null);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData({...formData, imageUrl: event.target.result});
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={{
      backgroundColor: theme.bg,
      color: theme.text,
      minHeight: '100vh',
      padding: '1rem',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, sans-serif',
      transition: 'all 0.3s ease'
    }}>
      {/* 헤더 */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <h1 style={{
            fontSize: 'clamp(2rem, 8vw, 3rem)',
            fontWeight: 800,
            margin: '0 0 0.5rem 0',
            letterSpacing: '-0.02em'
          }}>우리의 추억</h1>
          <p style={{
            fontSize: '1rem',
            color: theme.textSecondary,
            margin: 0,
            fontWeight: 400
          }}>너와 함께한 모든 순간들</p>
        </div>

        {/* 테마 선택 */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          flexWrap: 'wrap'
        }}>
          {Object.entries(THEMES).map(([key, t]) => (
            <button
              key={key}
              onClick={() => setCurrentTheme(key)}
              title={t.name}
              style={{
                width: '40px',
                height: '40px',
                backgroundColor: t.primary,
                border: currentTheme === key ? `3px solid ${theme.text}` : `2px solid ${theme.border}`,
                borderRadius: '50%',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                transform: currentTheme === key ? 'scale(1.15)' : 'scale(1)',
                boxShadow: currentTheme === key ? `0 0 15px ${t.primary}80` : 'none'
              }}
            />
          ))}
        </div>
      </div>

      {/* 카테고리 필터 */}
      <div style={{
        display: 'flex',
        gap: '0.75rem',
        marginBottom: '2.5rem',
        flexWrap: 'wrap'
      }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: '0.5rem 1.25rem',
              backgroundColor: selectedCategory === cat ? theme.primary : 'transparent',
              color: selectedCategory === cat ? '#000' : theme.text,
              border: selectedCategory === cat ? 'none' : `1px solid ${theme.border}`,
              borderRadius: '2rem',
              fontSize: '0.95rem',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              transform: selectedCategory === cat ? 'scale(1.05)' : 'scale(1)'
            }}
            onMouseEnter={(e) => {
              if (selectedCategory !== cat) {
                e.target.style.borderColor = theme.textSecondary;
              }
            }}
            onMouseLeave={(e) => {
              if (selectedCategory !== cat) {
                e.target.style.borderColor = theme.border;
              }
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 갤러리 그리드 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        {filteredMemories.length > 0 ? (
          filteredMemories.map(memory => (
            <div
              key={memory.id}
              onMouseEnter={() => setHoveredId(memory.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setSelectedMemory(memory)}
              style={{
                position: 'relative',
                backgroundColor: theme.bgSecondary,
                borderRadius: '0.75rem',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                transform: hoveredId === memory.id ? 'scale(1.08)' : 'scale(1)',
                boxShadow: hoveredId === memory.id ? `0 12px 40px ${theme.primary}40` : `0 4px 15px rgba(0,0,0,0.3)`,
                zIndex: hoveredId === memory.id ? 10 : 1,
                height: '240px',
                border: `1px solid ${theme.border}`
              }}
            >
              {/* 실제 이미지 표시 */}
              <img
                src={memory.imageUrl}
                alt={memory.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />

              {/* 오버레이 */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 100%)',
                opacity: hoveredId === memory.id ? 1 : 0.6,
                transition: 'all 0.3s ease'
              }} />

              {/* 비디오 아이콘 */}
              {memory.type === 'video' && (
                <div style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  backgroundColor: `${theme.primary}dd`,
                  padding: '0.5rem 0.75rem',
                  borderRadius: '0.25rem',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: '#fff',
                  zIndex: 2
                }}>▶ 영상</div>
              )}

              {/* 메모리 정보 */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background: `linear-gradient(to bottom, transparent, ${theme.bg}dd)`,
                padding: '1.5rem 1rem 1rem',
                transition: 'all 0.3s ease'
              }}>
                <h3 style={{
                  margin: '0 0 0.5rem 0',
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: theme.text
                }}>{memory.title}</h3>
                <p style={{
                  margin: 0,
                  fontSize: '0.85rem',
                  color: theme.textSecondary,
                  marginBottom: '0.5rem'
                }}>{memory.date}</p>
                <div style={{
                  display: 'inline-block',
                  backgroundColor: theme.primary,
                  color: '#fff',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '2rem',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  letterSpacing: '0.05em'
                }}>
                  {memory.category}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div style={{
            gridColumn: '1 / -1',
            textAlign: 'center',
            padding: '3rem',
            color: theme.textSecondary
          }}>
            <p style={{ fontSize: '1.2rem' }}>아직 추억이 없어요. 첫 번째 추억을 추가해보세요! 📸</p>
          </div>
        )}
      </div>

      {/* 추가 버튼 */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '1rem',
        marginTop: '2rem',
        flexWrap: 'wrap'
      }}>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          style={{
            padding: '0.75rem 2rem',
            backgroundColor: theme.primary,
            color: '#fff',
            border: 'none',
            borderRadius: '0.5rem',
            fontSize: '1rem',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-3px)';
            e.target.style.boxShadow = `0 8px 20px ${theme.primary}60`;
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}
        >
          + {showAddForm ? '취소' : '새로운 추억 추가'}
        </button>
      </div>

      {/* 추가 폼 */}
      {showAddForm && (
        <div style={{
          marginTop: '2rem',
          padding: '2rem',
          backgroundColor: theme.bgSecondary,
          borderRadius: '0.75rem',
          border: `1px solid ${theme.border}`,
          maxWidth: '600px',
          margin: '2rem auto',
          animation: 'slideDown 0.3s ease'
        }}>
          <h3 style={{ marginBottom: '1.5rem', color: theme.primary }}>새 추억 추가</h3>
          <form onSubmit={handleAddMemory}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>제목 *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  backgroundColor: theme.bg,
                  border: `1px solid ${theme.border}`,
                  borderRadius: '0.5rem',
                  color: theme.text,
                  fontSize: '0.95rem',
                  transition: 'all 0.2s ease'
                }}
                placeholder="제목을 입력하세요"
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>날짜 *</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  backgroundColor: theme.bg,
                  border: `1px solid ${theme.border}`,
                  borderRadius: '0.5rem',
                  color: theme.text,
                  fontSize: '0.95rem'
                }}
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>카테고리</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  backgroundColor: theme.bg,
                  border: `1px solid ${theme.border}`,
                  borderRadius: '0.5rem',
                  color: theme.text,
                  fontSize: '0.95rem'
                }}
              >
                <option value="일상">일상</option>
                <option value="특별한 순간">특별한 순간</option>
                <option value="여행">여행</option>
              </select>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>타입</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  backgroundColor: theme.bg,
                  border: `1px solid ${theme.border}`,
                  borderRadius: '0.5rem',
                  color: theme.text,
                  fontSize: '0.95rem'
                }}
              >
                <option value="image">사진</option>
                <option value="video">영상</option>
              </select>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                {formData.type === 'image' ? '사진 업로드' : '영상 URL'} *
              </label>
              {formData.type === 'image' ? (
                <div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      backgroundColor: theme.bg,
                      border: `2px dashed ${theme.primary}`,
                      borderRadius: '0.5rem',
                      color: theme.text,
                      cursor: 'pointer'
                    }}
                  />
                  {formData.imageUrl && (
                    <img
                      src={formData.imageUrl}
                      alt="미리보기"
                      style={{
                        marginTop: '1rem',
                        maxWidth: '100%',
                        maxHeight: '150px',
                        borderRadius: '0.5rem'
                      }}
                    />
                  )}
                </div>
              ) : (
                <input
                  type="text"
                  value={formData.videoUrl}
                  onChange={(e) => setFormData({...formData, videoUrl: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    backgroundColor: theme.bg,
                    border: `1px solid ${theme.border}`,
                    borderRadius: '0.5rem',
                    color: theme.text,
                    fontSize: '0.95rem'
                  }}
                  placeholder="이미지 URL을 입력하세요"
                />
              )}
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '0.75rem',
                backgroundColor: theme.primary,
                color: '#fff',
                border: 'none',
                borderRadius: '0.5rem',
                fontSize: '1rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
              }}
            >
              추억 추가
            </button>
          </form>
        </div>
      )}

      {/* 상세 뷰 모달 */}
      {selectedMemory && (
        <div
          onClick={() => setSelectedMemory(null)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
            padding: '1rem'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: theme.bgSecondary,
              borderRadius: '1rem',
              overflow: 'hidden',
              maxWidth: '600px',
              width: '100%',
              border: `1px solid ${theme.border}`
            }}
          >
            <img
              src={selectedMemory.imageUrl}
              alt={selectedMemory.title}
              style={{
                width: '100%',
                height: '300px',
                objectFit: 'cover'
              }}
            />
            <div style={{ padding: '2rem' }}>
              <h2 style={{ margin: '0 0 1rem 0', color: theme.text }}>
                {selectedMemory.title}
              </h2>
              <p style={{ color: theme.textSecondary, marginBottom: '1rem' }}>
                {selectedMemory.date}
              </p>
              <div style={{ marginBottom: '1.5rem' }}>
                <span style={{
                  backgroundColor: theme.primary,
                  color: '#fff',
                  padding: '0.5rem 1rem',
                  borderRadius: '2rem',
                  fontSize: '0.9rem'
                }}>
                  {selectedMemory.category}
                </span>
              </div>
              <button
                onClick={() => handleDeleteMemory(selectedMemory.id)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  backgroundColor: '#ff4444',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '0.5rem',
                  fontSize: '1rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                삭제
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 통계 */}
      {memories.length > 0 && (
        <div style={{
          marginTop: '4rem',
          padding: '2rem',
          backgroundColor: theme.bgSecondary,
          borderRadius: '0.75rem',
          textAlign: 'center',
          borderLeft: `4px solid ${theme.primary}`,
          border: `1px solid ${theme.border}`
        }}>
          <p style={{ margin: '0 0 1rem 0', fontSize: '0.9rem', color: theme.textSecondary }}>
            총 추억의 순간
          </p>
          <p style={{
            margin: 0,
            fontSize: '2.5rem',
            fontWeight: 800,
            color: theme.primary
          }}>
            {memories.length}개
          </p>
          <p style={{
            margin: '1rem 0 0 0',
            fontSize: '0.85rem',
            color: theme.textSecondary
          }}>
            함께 만든 특별한 순간들
          </p>
        </div>
      )}

      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
