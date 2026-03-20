function ResultCard({ data }) {
  return (
    <div className="result-card">
      <div className="section">
        <h3>📌 Summary</h3>
        <p>{data.summary}</p>
      </div>

      <div className="section">
        <h3>📝 Key Points</h3>
        <ul>
          {data.keyPoints.map((point, index) => (
            <li key={index}>  {point}</li>
          ))}
        </ul>
      </div>

      <div className="section">
        <h3>📊 Sentiment</h3>
        <span className={`sentiment ${data.sentiment}`}>
          {data.sentiment}
        </span>
      </div>
    </div>
  );
}

export default ResultCard;