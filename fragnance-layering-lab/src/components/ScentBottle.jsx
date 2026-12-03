export default function ScentBottle({ fragrance, detail = false }) {
  const { name, family, concentration } = fragrance;

  return (
    <div
      className={detail ? "scent-art scent-art--detail" : "scent-art"}
      data-family={family}
      data-concentration={concentration}
      aria-hidden="true"
    >
      <div className="scent-bottle">
        {name && <span className="scent-bottle__label">{name}</span>}
      </div>
    </div>
  );
}
