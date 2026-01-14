import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="container">
      <h1>💌 응원해<br></br>드립니다</h1>

      {!submitted ? (
        <>
          <p className="desc">
            시험, 첫출근, 소개팅, 승급전…  
            지금 필요한 응원을 적어주세요.
          </p>

          <textarea
            placeholder="예: 내일 시험 봅니다. 응원해주세요."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button onClick={handleSubmit}>응원 요청하기</button>
        </>
      ) : (
        <div className="done">
          <h2>🙏 요청이 접수되었습니다</h2>
          <p>당신의 하루를 응원할게요.</p>
        </div>
      )}
    </div>
  );
}

export default App;
