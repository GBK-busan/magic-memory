import "./SingleCard.css";

export default function SingleCard({ card, handleChoice, flipped, disabled }) {
  function handleClick() {
    if (!disabled) {
      // 카드 클릭이 비활성화(true) 되어있지 않을 때만
      handleChoice(card); //카드 뒷면 클릭 시 카드정보 출력
    }
  }
  return (
    <div className="card">
      <div className={flipped ? "flipped" : ""}>
        <img className="front" src={card.src} alt="card front"></img>
        <img
          onClick={handleClick}
          className="back"
          src="/img/cover.png"
          alt="card back"
        ></img>
      </div>
    </div>
  );
}
