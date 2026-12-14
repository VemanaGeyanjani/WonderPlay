
import { ArrowLeft, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

function ComingSoon({ title, emoji, description }) {
  return (
    <main className="coming-soon">
      <div className="coming-content">
        <span className="coming-emoji">{emoji}</span>

        <Sparkles size={25} />

        <h1>{title}</h1>

        <p>{description}</p>

        <span className="coming-label">
          Something magical is being created!
        </span>

        <Link to="/" className="primary-button">
          <ArrowLeft size={17} />
          Back to Home
        </Link>
      </div>
    </main>
  );
}

export default ComingSoon;
