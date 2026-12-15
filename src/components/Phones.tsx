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
              <b>Weekend plan</b>
              <span>Today · 6:12 PM</span>
            </div>
            <div className="hi">
              <b>Study questions</b>
              <span>Yesterday</span>
            </div>
            <div className="hi">
              <b>Recipe ideas</b>
              <span>Monday</span>
            </div>
            <div className="hi">
              <b>Trip to the coast</b>
              <span>Last week</span>
            </div>
            <div className="hi">
              <b>Book notes</b>
              <span>Last week</span>
            </div>
            <div className="hi">
              <b>Daily check-in</b>
              <span>2 weeks ago</span>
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
              <b>AI Assistant</b>
              <span>● Online</span>
            </div>
          </div>
          <div className="msgs">
            <div className="m ai">Hello! How can I help you today?</div>
            <div className="m me">Plan a calm evening.</div>
            <div className="m ai">Here’s a gentle plan: a short walk, some tea, and an early night.</div>
            <div className="chips2">
              <span>Walk at sunset</span>
              <span>Tea</span>
              <span>Sleep early</span>
            </div>
            <div className="m me" style={{ marginTop: 12 }}>
              Thank you!
            </div>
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
