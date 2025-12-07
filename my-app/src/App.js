import { useState } from 'react';

function App() {
  const [feedback, setFeedback] = useState({
    good: 0,
    neutral: 0,
    bad: 0,
  });

  const handleLeaveFeedback = (option) => {
    setFeedback((prev) => ({
      ...prev,
      [option]: prev[option] + 1,
    }));
  };

  const countTotalFeedback = () => {
    return feedback.good + feedback.neutral + feedback.bad;
  };

  const countPositiveFeedbackPercentage = () => {
    const total = countTotalFeedback();
    if (total === 0) return 0;
    return Math.round((feedback.good / total) * 100);
  };

  const total = countTotalFeedback();
  const positivePercentage = countPositiveFeedbackPercentage();
  const options = Object.keys(feedback);

  return (
    <div
      style={{
        maxWidth: '400px',
        margin: '40px auto',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <Section title="Please leave feedback">
        <FeedbackOptions
          options={options}
          onLeaveFeedback={handleLeaveFeedback}
        />
      </Section>

      <Section title="Statistics">
        {total > 0 ? (
          <Statistics
            good={feedback.good}
            neutral={feedback.neutral}
            bad={feedback.bad}
            total={total}
            positivePercentage={positivePercentage}
          />
        ) : (
          <Notification message="There is no feedback" />
        )}
      </Section>
    </div>
  );
}

// Компонент секції з заголовком
function Section({ title, children }) {
  return (
    <section style={{ marginBottom: '40px' }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>{title}</h2>
      {children}
    </section>
  );
}

// Компонент кнопок вибору відгуку
function FeedbackOptions({ options, onLeaveFeedback }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onLeaveFeedback(option)}
          style={{
            padding: '12px 24px',
            fontSize: '16px',
            textTransform: 'capitalize',
            backgroundColor: '#f0f0f0',
            border: '2px solid #ccc',
            borderRadius: '8px',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = '#e0e0e0')}
          onMouseOut={(e) => (e.target.style.backgroundColor = '#f0f0f0')}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

// Компонент відображення статистики
function Statistics({ good, neutral, bad, total, positivePercentage }) {
  return (
    <ul
      style={{
        listStyle: 'none',
        padding: '20px',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      }}
    >
      <li style={statItemStyle}>Good: <span>{good}</span></li>
      <li style={statItemStyle}>Neutral: <span>{neutral}</span></li>
      <li style={statItemStyle}>Bad: <span>{bad}</span></li>
      <li style={statItemStyle}>Total: <span>{total}</span></li>
      <li style={statItemStyle}>
        Positive feedback: <span style={{ color: '#2e8b57', fontWeight: 'bold' }}>
          {positivePercentage}%
        </span>
      </li>
    </ul>
  );
}

// Стиль для елементів списку статистики
const statItemStyle = {
  fontSize: '18px',
  marginBottom: '12px',
  display: 'flex',
  justifyContent: 'space-between',
};

// Компонент повідомлення про відсутність відгуків
function Notification({ message }) {
  return (
    <p
      style={{
        textAlign: 'center',
        color: '#888',
        fontSize: '18px',
        fontStyle: 'italic',
      }}
    >
      {message}
    </p>
  );
}

export default App;