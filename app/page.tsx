import OrderForm from "@/components/OrderForm";
import Footer from "@/components/Footer";

const PRICE_BASE = Number(process.env.PRICE_BASE ?? 19900);
const PRICE_PER_SIBLING = Number(process.env.PRICE_PER_SIBLING ?? 5000);

const steps = [
  { title: "아이 이야기 적기", body: "이름, 올해 잘한 일, 소원을 적어 주세요. 2분이면 충분해요." },
  { title: "이름 미리 듣기", body: "결제 전에 산타가 아이 이름을 부르는 목소리를 무료로 들어 보세요." },
  { title: "메일로 영상 받기", body: "결제하면 산타 영상이 자동으로 만들어지고, 보통 10분 안에 메일로 도착해요." },
];

const features = [
  { icon: "🗣️", title: "자연스러운 한국어 산타", body: "번역 말투가 아니에요. 민준아, 하나야처럼 받침까지 맞춰 이름을 불러 줘요." },
  { icon: "🎧", title: "결제 전 무료 미리듣기", body: "어떤 목소리인지 듣고 나서 결정하세요. 마음에 들 때만 결제하면 돼요." },
  { icon: "👧👦", title: "형제·자매 한 영상에", body: "최대 세 명까지 한 편의 영상에서 한 명씩 이름을 불러 칭찬해 줘요." },
  { icon: "💌", title: "꾸중 대신 응원", body: "고쳤으면 하는 습관도 산타가 따뜻한 응원으로 바꿔서 말해 줘요." },
];

const faqs = [
  { q: "영상은 얼마나 걸려요?", a: "결제 후 보통 5~15분 안에 완성돼 메일로 보내 드려요. 주문이 몰리면 조금 더 걸릴 수 있어요. 진행 상황은 결제 후 화면에서 바로 볼 수 있어요." },
  { q: "선물을 약속하나요?", a: "아니요. 산타는 소원을 \u201c잘 기억해 둘게\u201d라고만 말해요. 부모님이 준비하지 못한 선물을 약속하지 않도록 만들었어요." },
  { q: "영상 길이는요?", a: "한 명 기준 40~50초 정도예요. 아이가 집중해서 끝까지 볼 수 있는 길이예요." },
  { q: "환불되나요?", a: "영상 제작이 시작되기 전이라면 전액 환불해 드려요. 제작이 끝난 뒤에는 맞춤 제작 상품이라 환불이 어렵지만, 이름을 잘못 부르는 등 문제가 있으면 무료로 다시 만들어 드려요." },
  { q: "입력한 정보는 어떻게 되나요?", a: "영상 제작에만 쓰고, 90일 뒤 자동으로 삭제돼요. 마케팅에 쓰지 않아요." },
];

export default function Home() {
  const santaImage = process.env.SANTA_IMAGE_URL;
  return (
    <>
      <header className="hero">
        <div className="snow" aria-hidden />
        <div className="container">
          <nav className="nav">
            <a href="/" className="brand serif">🎅 산타의 영상 편지</a>
            <a href="#order" className="cta-small">주문하기</a>
          </nav>

          <div className="hero-grid">
            <div>
              <span className="eyebrow">크리스마스 이브까지 메일로 받아요</span>
              <h1 className="serif">
                산타 할아버지가
                <br />
                우리 아이 이름을 불러요
              </h1>
              <p className="lead">
                올해 처음 자전거를 탄 일, 동생에게 양보한 일까지. 아이가 해낸 일을 산타가 직접 칭찬해 주는 단 하나뿐인 영상 편지예요.
              </p>
              <div className="hero-actions">
                <a href="#order" className="btn">우리 아이 영상 만들기</a>
                <span className="hero-note">{PRICE_BASE.toLocaleString("ko-KR")}원 · 결제 전 무료 미리듣기</span>
              </div>
            </div>

            <div className="santa-frame">
              {santaImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={santaImage} alt="산타 할아버지" />
              ) : (
                <div className="santa-placeholder">
                  <div className="big">🎅</div>
                  <p>산타 캐릭터 이미지가 들어갈 자리</p>
                </div>
              )}
              <div className="caption-bubble">“호호호! 민준아, 올해 혼자 자전거 타는 거 할아버지가 다 봤단다!”</div>
            </div>
          </div>
        </div>
      </header>

      <section>
        <div className="container">
          <h2 className="section-title serif">이렇게 만들어져요</h2>
          <p className="section-sub">주문서만 적으면 나머지는 자동이에요.</p>
          <div className="steps">
            {steps.map((s, i) => (
              <div className="step" key={s.title}>
                <div className="num">{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title serif">그냥 산타 영상과 다른 점</h2>
          <p className="section-sub">한국 아이들을 위해 처음부터 한국어로 만들었어요.</p>
          <div className="features">
            {features.map((f) => (
              <div className="feature" key={f.title}>
                <div className="icon" aria-hidden>{f.icon}</div>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="order" className="order-section">
        <div className="narrow">
          <h2 className="section-title serif">산타에게 아이 이야기를 들려주세요</h2>
          <p className="section-sub">적어 주신 내용으로 산타가 아이에게 직접 이야기해요.</p>
          <OrderForm priceBase={PRICE_BASE} pricePerSibling={PRICE_PER_SIBLING} />
        </div>
      </section>

      <section>
        <div className="narrow">
          <h2 className="section-title serif">자주 묻는 질문</h2>
          <div style={{ marginTop: 28 }}>
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
