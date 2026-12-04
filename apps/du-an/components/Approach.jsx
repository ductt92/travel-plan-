// The page's big scene (assets/scenes/dot-becomes-the-full-stop): a dot drops, the claim grows out of it
// word by word, and the dot ends as the sentence's own full stop; then the ground cuts to the inverse
// (the next section, #more, sits on it) and the line under the claim appears.
export default function Approach() {
  return (
    <section
      className="sc"
      id="approach"
      data-big-scene="dot-becomes-the-full-stop"
      data-big-scene-opts='{"cut": true, "hold": 1}'
      style={{ '--h': '1' }}
      aria-labelledby="dfs-h"
    >
      <div className="sc__stage">
        <p className="dfs__line" id="dfs-h">We stay until it runs.</p>
        <p className="dfs__sub">We learn the business first, test every part we ship and hand over the API docs.</p>
      </div>
    </section>
  );
}
