export function ChatStage() {
  return (
    <div className="pstage">
      <div className="ph" style={{ left: 60, top: 56, transform: "rotate(-4deg) scale(.9)", opacity: 0.96 }}>
        <div className="sc lav">
          <div className="isl" />
          <div className="st">
            <span>9:41</span>
            <span>●●●</span>
          </div>
          <div className="hist">
            <h5>Chats</h5>
            <div className="hi">
              <b>Lab result photo</b>
              <span>Today · 6:12 PM</span>
            </div>
            <div className="hi">
              <b>Chest X-ray</b>
              <span>Yesterday</span>
            </div>
            <div className="hi">
              <b>Blood test</b>
              <span>Monday</span>
            </div>
          </div>
        </div>
      </div>
      <div className="ph" style={{ left: 250, top: 40 }}>
        <div className="sc light">
          <div className="isl" />
          <div className="st">
            <span>9:41</span>
            <span>●●●</span>
          </div>
          <div className="chat-h">
            <div className="av">AI</div>
            <div>
              <b>Medical Assistant</b>
              <span>● Online</span>
            </div>
          </div>
          <div className="msgs med">
            <div className="m me attach">
              <span className="thumbs" aria-hidden="true">
                <span className="sheet" />
                <span className="xray" />
              </span>
              Lab result and chest X-ray
            </div>
            <div className="m ai">
              The lab result sits in a usual range, and the chest X-ray looks clear. This is not a substitute for a
              doctor.
            </div>
            <div className="m me">Can you explain this in more detail?</div>
            <div className="m ai">The blood values look typical, and the scan shows no obvious spot. A doctor should still review it with you.</div>
          </div>
          <div className="cbar">
            Message…
            <i />
          </div>
        </div>
      </div>
      <div className="cap">Illustration · not the real app</div>
    </div>
  );
}

export function StoreStage() {
  return (
    <div className="pstage">
      <div className="ph" style={{ left: 40, top: 56, transform: "rotate(-4deg) scale(.9)", opacity: 0.96 }}>
        <div className="sc lav">
          <div className="isl" />
          <div className="st">
            <span>9:41</span>
            <span>●●●</span>
          </div>
          <div className="pd">
            <div className="big" style={{ background: "linear-gradient(160deg,#e9c6cf,#b98aa0)" }} />
            <h5>Wool Coat</h5>
            <div className="price">120</div>
            <p>Soft wool blend, relaxed fit. A calm everyday layer.</p>
            <div className="sizes">
              <span>S</span>
              <span className="on">M</span>
              <span>L</span>
              <span>XL</span>
            </div>
            <div className="addb">Add to bag</div>
          </div>
        </div>
      </div>
      <div className="ph" style={{ left: 232, top: 40 }}>
        <div className="sc light">
          <div className="isl" />
          <div className="st">
            <span>9:41</span>
            <span>●●●</span>
          </div>
          <div className="sh-h">
            <b>Collection</b>
            <span className="bg2">🛍</span>
          </div>
          <div className="search">Search</div>
          <div className="cats">
            <span className="on">New</span>
            <span>Coats</span>
            <span>Dresses</span>
          </div>
          <div className="prods">
            <Product name="Blush" price="120" background="linear-gradient(160deg,#d9a7b4,#7d5a70)" />
            <Product name="Pearl" price="86" background="linear-gradient(160deg,#fbf6f4,#cfc3ca)" />
            <Product name="Lilac" price="94" background="linear-gradient(160deg,#c9b4c9,#5e4b66)" />
            <Product name="Sand" price="110" background="linear-gradient(160deg,#e8d3b8,#9c7f66)" />
          </div>
        </div>
      </div>
      <div className="cap">Illustration · not the real app</div>
    </div>
  );
}

function Product({ name, price, background }: { name: string; price: string; background: string }) {
  return (
    <div className="pr">
      <div className="img" style={{ background }}>
        <span className="hrt" />
      </div>
      <b>{name}</b>
      <span>{price}</span>
    </div>
  );
}
