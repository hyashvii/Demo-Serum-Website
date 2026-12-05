// A product cut-out with float, glass shine sweep and a soft mirror reflection.
// Size it by giving the parent a height and aspect-ratio (491/1268).
export default function HeroBottle({ src, alt = '', reflect = true }) {
  return (
    <div className="hb">
      <div className="hb-float">
        <div className="hb-spin">
          <div className="hb-face">
            <img className="hb-img" src={src} alt={alt} draggable="false" />
            <span className="hb-shine" style={{ '--m': `url(${src})` }} aria-hidden="true" />
          </div>
        </div>
        {reflect && <img className="hb-refl" src={src} alt="" aria-hidden="true" draggable="false" />}
      </div>
    </div>
  );
}
