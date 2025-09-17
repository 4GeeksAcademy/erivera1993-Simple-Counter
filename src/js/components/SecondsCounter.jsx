export default function SecondsCounter({ seconds = 0 }) {
  const digits = seconds.toString().padStart(6, "0").split("");
  return (
    <div className="counter-wrap">
      {/* 👇 This is where the icon goes */}
      <div className="icon">
        <i className="fa-solid fa-clock"></i>
      </div>

      {digits.map((d, i) => (
        <div key={i} className="digit">{d}</div>
      ))}
    </div>
  );
}
