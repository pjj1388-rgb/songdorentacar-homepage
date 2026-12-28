export default function ReviewSection() {
  const reviews = [
    {
      name: "김○○ 고객님",
      text: "갑작스러운 사고였는데 차량을 정말 빠르게 준비해주셔서 너무 감사했습니다.",
    },
    {
      name: "이○○ 고객님",
      text: "차량 상태가 정말 깨끗했고 직원분들도 친절했습니다. 다음에도 이용하겠습니다.",
    },
    {
      name: "박○○ 고객님",
      text: "보험사와 사고처리까지 친절하게 안내해주셔서 편하게 이용했습니다.",
    },
  ];

  return (
    <section
      id="review"
      className="bg-slate-50 py-20"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="text-sm tracking-wide text-emerald-500">
            CUSTOMER REVIEW
          </span>

          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
            고객 후기
          </h2>

          <p className="mt-4 text-slate-600">
            실제 고객님들의 만족 후기입니다.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="rounded-xl border border-slate-200 bg-white p-8 backdrop-blur-xl transition-all duration-300 hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-600/10"
            >
              <div className="text-2xl text-emerald-500">
                ★★★★★
              </div>

              <p className="mt-6 leading-8 text-slate-600">
                "{review.text}"
              </p>

              <div className="mt-8 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 font-bold text-black">
                  {review.name.substring(0, 1)}
                </div>

                <div>
                  <div className="font-semibold text-slate-900">
                    {review.name}
                  </div>

                  <div className="text-sm text-slate-500">
                    네이버 리뷰
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}