import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  ChevronRight, 
  Star, 
  Check, 
  Award, 
  Truck, 
  ShieldCheck, 
  TrendingUp, 
  ArrowRight, 
  ChevronDown, 
  Download, 
  Plus, 
  Trash2, 
  Edit,
  Mail,
  User,
  Coffee,
  Heart
} from 'lucide-react';

// 초기 상품 데이터
const INITIAL_PRODUCTS = [
  {
    id: 'p1',
    name: '제주 친환경 조생 감귤 10kg',
    price: 32000,
    category: '조생귤',
    description: '가장 정석적인 새콤달콤한 맛. 얇은 껍질 속에 꽉 찬 신선한 과즙을 느껴보세요.',
    brix: '12.8 Brix',
    acid: '0.75%',
    image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=600&q=80',
    tag: 'BEST',
    is_active: true
  },
  {
    id: 'p2',
    name: '프리미엄 명품 한라봉 10kg',
    price: 58000,
    category: '한라봉',
    description: '제주도의 황금빛 왕관. 두툼한 껍질 속 풍부한 향기와 달콤한 식감이 예술입니다.',
    brix: '14.2 Brix',
    acid: '0.80%',
    image: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=600&q=80',
    tag: '선물추천',
    is_active: true
  },
  {
    id: 'p3',
    name: '달콤한 과즙 뿜뿜 천혜향 10kg',
    price: 64000,
    category: '천혜향',
    description: '하늘이 내린 향기. 은은한 향과 함께 입안 가득 꿀맛처럼 쏟아지는 과즙의 향연.',
    brix: '13.5 Brix',
    acid: '0.78%',
    image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=600&q=80',
    tag: '임산부인기',
    is_active: true
  },
  {
    id: 'p4',
    name: '산지직송 싱싱 레드향 10kg',
    price: 69000,
    category: '레드향',
    description: '진한 붉은빛이 감도는 알갱이. 톡톡 터지는 식감과 압도적인 고당도를 자랑합니다.',
    brix: '14.8 Brix',
    acid: '0.70%',
    image: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=600&q=80',
    tag: '고당도',
    is_active: true
  }
];

// 초기 리뷰 데이터
const REVIEWS = [
  { id: 1, name: '김*희 (임산부)', text: '임신하고 새콤달콤한 귤이 너무 당겼는데 당산도 표기가 정확해서 믿고 샀어요! 하루 만에 한 박스 다 먹을 기세네요.', rating: 5, date: '2026-07-02' },
  { id: 2, name: '이*우 (선물 구매)', text: '부모님 댁에 보내드렸는데 귤이 너무 싱싱하고 포장도 세련된 카페 박스처럼 예뻐서 아주 만족하십니다.', rating: 5, date: '2026-07-01' },
  { id: 3, name: '박*민', text: '여태껏 오픈마켓에서 대충 시켜 먹던 귤이랑은 차원이 다릅니다. 이파리가 같이 배달 올 정도로 신선해요.', rating: 5, date: '2026-06-30' },
  { id: 4, name: '정*아', text: '세련된 제주 감귤 카페에서 직접 맛보고 사 먹던 그 꿀맛 그대로입니다. 진한 에스프레소 커피랑도 잘 어울려요.', rating: 5, date: '2026-06-29' },
  { id: 5, name: '최*준', text: '당산도 측정 그래프를 직접 보며 고르니까 실패가 없네요. 아이들이 안전하게 껍질째 만져도 마음이 놓입니다.', rating: 5, date: '2026-06-28' }
];

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [showPaymentSuccessModal, setShowPaymentSuccessModal] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1); // 1: 토스페이먼츠 위젯 화면, 2: 가상승인 완료
  const [activeFaq, setActiveFaq] = useState(null);

  // 로컬 정보 저장/로딩
  useEffect(() => {
    const savedCart = localStorage.getItem('jjin_cart');
    const savedOrders = localStorage.getItem('jjin_orders');
    const savedProducts = localStorage.getItem('jjin_products');
    
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
    if (savedProducts) setProducts(JSON.parse(savedProducts));
  }, []);

  const saveCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem('jjin_cart', JSON.stringify(newCart));
  };

  const saveOrders = (newOrders) => {
    setOrders(newOrders);
    localStorage.setItem('jjin_orders', JSON.stringify(newOrders));
  };

  // 장바구니 추가
  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      saveCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      saveCart([...cart, { ...product, quantity: 1 }]);
    }
    alert(`${product.name}이(가) 장바구니에 담겼습니다.`);
  };

  // 장바구니 수량 조정
  const updateCartQty = (productId, change) => {
    const newCart = cart.map(item => {
      if (item.id === productId) {
        const newQty = item.quantity + change;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }).filter(item => item.quantity > 0);
    saveCart(newCart);
  };

  // 장바구니 제거
  const removeFromCart = (productId) => {
    saveCart(cart.filter(item => item.id !== productId));
  };

  // 결제 진행 및 완료 시뮬레이션
  const handlePayment = () => {
    const orderTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const newOrder = {
      id: `O-${Date.now().toString().slice(-6)}`,
      date: new Date().toLocaleDateString('ko-KR'),
      items: [...cart],
      total: orderTotal,
      status: '배송 준비 중',
      customerName: '홍길동',
      address: '서울시 강남구 테헤란로 123-45'
    };

    const newOrders = [newOrder, ...orders];
    saveOrders(newOrders);
    saveCart([]); // 장바구니 비우기
    setShowCheckoutModal(false);
    setShowPaymentSuccessModal(true);
  };

  // 관리자 주문 상태 변경
  const updateOrderStatus = (orderId, newStatus) => {
    const newOrders = orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    saveOrders(newOrders);
  };

  // 배송 정보 CSV 다운로드 (기능 3)
  const downloadShippingCSV = () => {
    let csvContent = "\ufeff"; // UTF-8 BOM
    csvContent += "주문번호,주문일자,고객명,배송지주소,상품명 및 수량,총결제금액,배송상태\n";
    
    orders.forEach(order => {
      const itemsStr = order.items.map(item => `${item.name}(${item.quantity}개)`).join(' | ');
      csvContent += `"${order.id}","${order.date}","${order.customerName}","${order.address}","${itemsStr}",${order.total},"${order.status}"\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `찐농장_배송리스트_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen flex flex-col bg-jjin_nong_jang-background text-jjin_nong_jang-textMain font-sans">
      
      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-jjin_nong_jang-background/90 backdrop-blur-md border-b border-jjin_nong_jang-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div 
              className="flex items-center gap-2 cursor-pointer transition-transform active:scale-95" 
              onClick={() => setCurrentPage('home')}
            >
              <span className="text-3xl text-jjin_nong_jang-tangerine">🍊</span>
              <span className="text-2xl font-bold tracking-tight text-jjin_nong_jang-textMain font-sans">
                찐농장
              </span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8 font-medium">
              <button 
                onClick={() => setCurrentPage('about')}
                className={`transition-colors hover:text-jjin_nong_jang-tangerine ${currentPage === 'about' ? 'text-jjin_nong_jang-tangerine font-bold' : 'text-jjin_nong_jang-textSub'}`}
              >
                브랜드 소개
              </button>
              <button 
                onClick={() => setCurrentPage('products')}
                className={`transition-colors hover:text-jjin_nong_jang-tangerine ${currentPage === 'products' ? 'text-jjin_nong_jang-tangerine font-bold' : 'text-jjin_nong_jang-textSub'}`}
              >
                감귤 주문하기
              </button>
              <button 
                onClick={() => setCurrentPage('mypage')}
                className={`transition-colors hover:text-jjin_nong_jang-tangerine ${currentPage === 'mypage' ? 'text-jjin_nong_jang-tangerine font-bold' : 'text-jjin_nong_jang-textSub'}`}
              >
                마이페이지
              </button>
              <button 
                onClick={() => setCurrentPage('admin')}
                className={`px-3 py-1 rounded bg-jjin_nong_jang-surface text-xs font-semibold text-jjin_nong_jang-textSub hover:bg-jjin_nong_jang-tangerine hover:text-white transition-colors ${currentPage === 'admin' ? 'bg-jjin_nong_jang-tangerine text-white' : ''}`}
              >
                관리자 페이지
              </button>
            </nav>

            {/* Cart & Mobile Menu Trigger */}
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setCurrentPage('cart')}
                className="relative p-2 text-jjin_nong_jang-textMain hover:text-jjin_nong_jang-tangerine transition-colors active:scale-95"
                aria-label="장바구니"
              >
                <ShoppingBag size={24} />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-jjin_nong_jang-tangerine text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-mono font-bold">
                    {cart.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
              </button>

              <button 
                className="md:hidden p-2 text-jjin_nong_jang-textMain hover:text-jjin_nong_jang-tangerine transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="메뉴 열기"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-jjin_nong_jang-background border-b border-jjin_nong_jang-surface px-4 pt-2 pb-4 flex flex-col gap-3 font-medium animate-fadeIn">
            <button 
              onClick={() => { setCurrentPage('about'); setMobileMenuOpen(false); }}
              className="text-left py-2 hover:text-jjin_nong_jang-tangerine"
            >
              브랜드 소개
            </button>
            <button 
              onClick={() => { setCurrentPage('products'); setMobileMenuOpen(false); }}
              className="text-left py-2 hover:text-jjin_nong_jang-tangerine"
            >
              감귤 주문하기
            </button>
            <button 
              onClick={() => { setCurrentPage('mypage'); setMobileMenuOpen(false); }}
              className="text-left py-2 hover:text-jjin_nong_jang-tangerine"
            >
              마이페이지
            </button>
            <button 
              onClick={() => { setCurrentPage('admin'); setMobileMenuOpen(false); }}
              className="text-left py-2 text-xs text-jjin_nong_jang-textSub hover:text-jjin_nong_jang-tangerine"
            >
              관리자 대시보드
            </button>
          </div>
        )}
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-grow">
        {currentPage === 'home' && (
          <div className="animate-fadeIn">
            {/* HERO SECTION */}
            <section className="relative overflow-hidden py-20 lg:py-32 bg-gradient-to-br from-jjin_nong_jang-background via-jjin_nong_jang-surface/30 to-jjin_nong_jang-background">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="text-center lg:text-left space-y-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-jjin_nong_jang-tangerine/10 text-jjin_nong_jang-tangerine">
                    🍊 제주 산지 직접 배송 
                  </span>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-jjin_nong_jang-textMain leading-tight">
                    제주 감귤 카페의<br />
                    <span className="text-jjin_nong_jang-tangerine">상큼함</span>을 집에서 그대로.
                  </h1>
                  <p className="text-lg text-jjin_nong_jang-textSub max-w-xl mx-auto lg:mx-0">
                    수확 당일 당산도를 투명하게 정밀 측정하고, 한 이파리 한 이파리 검수하여 신선하고 안심할 수 있는 진짜 감귤을 찐농장이 약속합니다.
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                    <button 
                      onClick={() => setCurrentPage('products')}
                      className="px-8 py-4 bg-jjin_nong_jang-tangerine text-white font-bold rounded-lg shadow-md hover:-translate-y-1 hover:bg-[#d95d17] transition-all flex items-center justify-center gap-2 group"
                    >
                      지금 제주 감귤 주문하기
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button 
                      onClick={() => setCurrentPage('about')}
                      className="px-8 py-4 bg-white border border-jjin_nong_jang-surface text-jjin_nong_jang-textMain font-bold rounded-lg shadow-sm hover:bg-jjin_nong_jang-surface/50 transition-colors"
                    >
                      찐농장 스토리
                    </button>
                  </div>
                </div>
                {/* Hero Graphic / Image */}
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  <div className="absolute inset-0 bg-jjin_nong_jang-tangerine/10 rounded-3xl transform rotate-3 scale-95 filter blur-xl"></div>
                  <div className="relative bg-jjin_nong_jang-surface rounded-3xl p-4 shadow-xl border border-jjin_nong_jang-surface/60 transition-transform duration-500 hover:rotate-1">
                    <img 
                      src="https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=600&q=80" 
                      alt="신선한 제주 감귤" 
                      className="rounded-2xl w-full h-[350px] object-cover"
                    />
                    <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-jjin_nong_jang-surface flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-jjin_nong_jang-leaf/20 flex items-center justify-center text-jjin_nong_jang-leaf">
                        <TrendingUp size={24} />
                      </div>
                      <div>
                        <div className="text-xs text-jjin_nong_jang-textSub">오늘 아침 당도</div>
                        <div className="text-lg font-bold text-jjin_nong_jang-textMain">12.8 Brix ✨</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* THREE PROMISES (3대 약속 섹션) */}
            <section className="py-20 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
                  <h2 className="text-xs font-bold tracking-wider text-jjin_nong_jang-leaf uppercase">Our Philosophy</h2>
                  <p className="text-3xl sm:text-4xl font-extrabold text-jjin_nong_jang-textMain">
                    찐농장이 타협하지 않는 3가지 약속
                  </p>
                  <p className="text-jjin_nong_jang-textSub">
                    농부가 직접 기르고 선별하여 전국 어디든 갓 수확한 맛을 안전하게 배달합니다.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Promise 1 */}
                  <div className="bg-jjin_nong_jang-background border border-jjin_nong_jang-surface p-8 rounded-2xl space-y-4 hover:-translate-y-1 hover:shadow-md transition-all">
                    <div className="w-14 h-14 rounded-xl bg-jjin_nong_jang-tangerine/10 text-jjin_nong_jang-tangerine flex items-center justify-center font-mono font-bold text-2xl">
                      01
                    </div>
                    <h3 className="text-xl font-bold text-jjin_nong_jang-textMain">엄격한 당산도(Brix & pH) 관리</h3>
                    <p className="text-jjin_nong_jang-textSub text-sm leading-relaxed">
                      단순히 달기만 한 귤은 금방 물립니다. 달콤하면서도 상큼함이 완벽히 조화로운 황금 비율의 당산도(당도 12.5 Brix 이상, 산도 0.8% 내외)를 보장합니다.
                    </p>
                  </div>

                  {/* Promise 2 */}
                  <div className="bg-jjin_nong_jang-background border border-jjin_nong_jang-surface p-8 rounded-2xl space-y-4 hover:-translate-y-1 hover:shadow-md transition-all">
                    <div className="w-14 h-14 rounded-xl bg-jjin_nong_jang-leaf/10 text-jjin_nong_jang-leaf flex items-center justify-center font-mono font-bold text-2xl">
                      02
                    </div>
                    <h3 className="text-xl font-bold text-jjin_nong_jang-textMain">갓 수확한 새벽의 신선도</h3>
                    <p className="text-jjin_nong_jang-textSub text-sm leading-relaxed">
                      주문이 들어온 다음 날 이른 새벽, 이슬 맺힌 귤나무에서 귤을 수확합니다. 유통 마진 없이 바로 포장하여 산지에서 직송으로 날아갑니다.
                    </p>
                  </div>

                  {/* Promise 3 */}
                  <div className="bg-jjin_nong_jang-background border border-jjin_nong_jang-surface p-8 rounded-2xl space-y-4 hover:-translate-y-1 hover:shadow-md transition-all">
                    <div className="w-14 h-14 rounded-xl bg-jjin_nong_jang-tangerine/10 text-jjin_nong_jang-leaf flex items-center justify-center font-mono font-bold text-2xl">
                      03
                    </div>
                    <h3 className="text-xl font-bold text-jjin_nong_jang-textMain">아이와 임산부를 위한 안전성</h3>
                    <p className="text-jjin_nong_jang-textSub text-sm leading-relaxed">
                      강제 착색제, 왁스 코팅제를 절대 일절 사용하지 않습니다. 껍질을 까서 먹을 때 손에 묻는 것조차 안심할 수 있는 청정한 귤만을 키워냅니다.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* SUGAR/ACID SCALE GRAPH (당산도 측정 그래프 섹션 - 기능 1) */}
            <section className="py-20 bg-jjin_nong_jang-surface/40 border-y border-jjin_nong_jang-surface">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="space-y-6">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-jjin_nong_jang-leaf/20 text-jjin_nong_jang-leaf">
                      맛의 시각화 (기능 1)
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-jjin_nong_jang-textMain">
                      눈으로 먼저 맛보는<br />오늘 수확한 귤의 당산도
                    </h2>
                    <p className="text-jjin_nong_jang-textSub leading-relaxed">
                      온라인이라 직접 드셔보실 수 없기에, 매일 새벽 측정된 귤의 평균 당도(Brix)와 산도(pH) 수치를 그래프로 정직하게 시각화하여 업로드해 드립니다.
                    </p>
                    <div className="p-4 bg-white rounded-xl border border-jjin_nong_jang-surface text-xs text-jjin_nong_jang-textSub">
                      📌 찐농장의 귤은 새콤달콤한 맛의 균형이 가장 잘 이루어지는 최적 범위만을 수확 대상으로 선정합니다.
                    </div>
                  </div>

                  <div className="bg-white p-8 rounded-2xl border border-jjin_nong_jang-surface shadow-sm space-y-8">
                    <div className="flex items-center justify-between border-b pb-4">
                      <span className="font-bold text-lg text-jjin_nong_jang-textMain">측정 분석 지표 (오늘자 수치)</span>
                      <span className="text-xs text-jjin_nong_jang-textSub">최종 갱신: 오늘 오전 06시</span>
                    </div>

                    {/* Brix Scale */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-end">
                        <span className="font-bold text-sm">평균 당도 (Brix)</span>
                        <span className="text-lg font-bold text-jjin_nong_jang-tangerine">12.8 Brix</span>
                      </div>
                      <div className="relative w-full h-4 bg-gray-100 rounded-full overflow-hidden">
                        <div className="absolute left-0 top-0 h-full bg-jjin_nong_jang-tangerine rounded-full" style={{ width: '85%' }}></div>
                        <div className="absolute left-[70%] top-0 h-full w-0.5 bg-red-400" title="기준치 10.0 Brix"></div>
                      </div>
                      <div className="flex justify-between text-[10px] text-jjin_nong_jang-textSub">
                        <span>8 Brix (싱거움)</span>
                        <span className="font-bold text-jjin_nong_jang-leaf">12.5 Brix (찐농장 기준)</span>
                        <span>15 Brix (최상급)</span>
                      </div>
                    </div>

                    {/* Acid Scale */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-end">
                        <span className="font-bold text-sm">평균 산도 (pH/Acid)</span>
                        <span className="text-lg font-bold text-jjin_nong_jang-leaf">0.75% (적정)</span>
                      </div>
                      <div className="relative w-full h-4 bg-gray-100 rounded-full overflow-hidden">
                        <div className="absolute left-0 top-0 h-full bg-jjin_nong_jang-leaf rounded-full" style={{ width: '45%' }}></div>
                        <div className="absolute left-[40%] right-[60%] top-0 h-full bg-green-200 border-x border-jjin_nong_jang-leaf/30" title="최적산도"></div>
                      </div>
                      <div className="flex justify-between text-[10px] text-jjin_nong_jang-textSub">
                        <span>0.5% 이하 (신맛 없음)</span>
                        <span className="font-bold text-jjin_nong_jang-leaf">0.7% ~ 0.85% (맛있는 새콤함)</span>
                        <span>1.2% 이상 (매우 심)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* WHY TANGERINE? (왜 하필 귤인가?) */}
            <section className="py-20 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="order-2 lg:order-1 relative">
                  <div className="absolute -top-4 -left-4 w-72 h-72 bg-jjin_nong_jang-leaf/10 rounded-full filter blur-3xl"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=600&q=80" 
                    alt="포토제닉한 귤 카페" 
                    className="relative rounded-2xl w-full h-[400px] object-cover shadow-md"
                  />
                </div>
                <div className="order-1 lg:order-2 space-y-6">
                  <span className="text-sm font-bold text-jjin_nong_jang-tangerine">왜 귤이어야 할까요?</span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-jjin_nong_jang-textMain leading-tight">
                    바쁜 현대 사회에서<br />가장 완벽한 자연의 비타민 C
                  </h2>
                  <div className="space-y-4 text-jjin_nong_jang-textSub">
                    <p>
                      하루 한 갑의 종합비타민 영양제도 훌륭하지만, 자연에서 그대로 농축된 진짜 생과일의 영양소에는 미치지 못합니다.
                    </p>
                    <p className="font-semibold text-jjin_nong_jang-textMain">
                      칼이나 특별한 도구 없이, 오직 맨손 하나로 껍질만 쏙 까서 바로 먹을 수 있는 최고의 편리성을 가졌습니다.
                    </p>
                    <p>
                      특히 신선한 과일 수분이 급히 당기는 임산부와 수험생, 직장인들의 일상 한편에 귤은 가장 상큼하고 무해한 무설탕 에너지를 공급해 줍니다.
                    </p>
                  </div>
                  <div className="pt-2">
                    <button 
                      onClick={() => setCurrentPage('about')}
                      className="inline-flex items-center gap-1 text-jjin_nong_jang-tangerine font-bold hover:underline"
                    >
                      더 자세한 스토리 보러가기 <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* PRODUCT PREVIEW */}
            <section className="py-20 bg-jjin_nong_jang-background">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row justify-between items-end mb-12">
                  <div className="space-y-2">
                    <h2 className="text-xs font-bold tracking-wider text-jjin_nong_jang-leaf uppercase">Fresh Order</h2>
                    <p className="text-3xl font-extrabold text-jjin_nong_jang-textMain">제주 대표 감귤 10kg 에디션</p>
                  </div>
                  <button 
                    onClick={() => setCurrentPage('products')}
                    className="mt-4 sm:mt-0 inline-flex items-center gap-1 text-jjin_nong_jang-tangerine font-bold hover:underline"
                  >
                    전체 품종 보기 <ChevronRight size={18} />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {products.slice(0, 4).map(product => (
                    <div 
                      key={product.id} 
                      className="bg-white border border-jjin_nong_jang-surface rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all flex flex-col group"
                    >
                      {/* Image */}
                      <div className="relative overflow-hidden aspect-video bg-gray-100">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {product.tag && (
                          <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold text-white bg-jjin_nong_jang-tangerine rounded-full">
                            {product.tag}
                          </span>
                        )}
                      </div>
                      
                      {/* Info */}
                      <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                        <div>
                          <div className="flex justify-between items-center text-xs text-jjin_nong_jang-textSub mb-1">
                            <span>{product.category}</span>
                            <span className="font-mono text-jjin_nong_jang-leaf font-semibold">{product.brix}</span>
                          </div>
                          <h3 className="font-bold text-jjin_nong_jang-textMain group-hover:text-jjin_nong_jang-tangerine transition-colors">
                            {product.name}
                          </h3>
                          <p className="text-xs text-jjin_nong_jang-textSub mt-2 line-clamp-2">
                            {product.description}
                          </p>
                        </div>

                        <div className="space-y-3">
                          <div className="text-lg font-bold text-jjin_nong_jang-textMain font-mono">
                            {product.price.toLocaleString()}원
                          </div>
                          <div className="flex gap-2">
                            <button 
                              onClick={() => addToCart(product)}
                              className="flex-1 py-2 text-center text-xs font-bold border border-jjin_nong_jang-surface rounded bg-jjin_nong_jang-surface hover:bg-jjin_nong_jang-tangerine hover:text-white hover:border-jjin_nong_jang-tangerine transition-all"
                            >
                              장바구니
                            </button>
                            <button 
                              onClick={() => {
                                // 단품 즉시 구매
                                if (!cart.find(item => item.id === product.id)) {
                                  saveCart([...cart, { ...product, quantity: 1 }]);
                                }
                                setCurrentPage('cart');
                              }}
                              className="flex-1 py-2 text-center text-xs font-bold text-white bg-jjin_nong_jang-tangerine rounded hover:bg-[#d95d17] transition-all"
                            >
                              즉시구매
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* REVIEWS MARQUEE (무한 마퀴 후기 섹션) */}
            <section className="py-20 bg-white overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
                <div className="text-center space-y-2">
                  <h2 className="text-xs font-bold tracking-wider text-jjin_nong_jang-leaf uppercase">Real Reviews</h2>
                  <p className="text-3xl font-extrabold text-jjin_nong_jang-textMain">고객이 인정하는 찐농장의 신선도</p>
                </div>
              </div>

              {/* Marquee Wrapper */}
              <div className="relative w-full flex items-center justify-center">
                <div className="animate-marquee gap-6 py-4">
                  {/* First repeat */}
                  {REVIEWS.map(review => (
                    <div 
                      key={`r1-${review.id}`}
                      className="w-80 flex-shrink-0 bg-jjin_nong_jang-background border border-jjin_nong_jang-surface p-6 rounded-2xl space-y-4 hover:-translate-y-1 transition-transform duration-300"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-sm text-jjin_nong_jang-textMain">{review.name}</span>
                        <div className="flex gap-0.5 text-jjin_nong_jang-tangerine">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} size={14} fill="currentColor" />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-jjin_nong_jang-textSub leading-relaxed line-clamp-3">
                        "{review.text}"
                      </p>
                      <div className="text-[10px] text-jjin_nong_jang-textSub font-mono">{review.date}</div>
                    </div>
                  ))}
                  {/* Second repeat for infinite look */}
                  {REVIEWS.map(review => (
                    <div 
                      key={`r2-${review.id}`}
                      className="w-80 flex-shrink-0 bg-jjin_nong_jang-background border border-jjin_nong_jang-surface p-6 rounded-2xl space-y-4 hover:-translate-y-1 transition-transform duration-300"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-sm text-jjin_nong_jang-textMain">{review.name}</span>
                        <div className="flex gap-0.5 text-jjin_nong_jang-tangerine">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} size={14} fill="currentColor" />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-jjin_nong_jang-textSub leading-relaxed line-clamp-3">
                        "{review.text}"
                      </p>
                      <div className="text-[10px] text-jjin_nong_jang-textSub font-mono">{review.date}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* FAQ (아코디언 형태) */}
            <section className="py-20 bg-jjin_nong_jang-background">
              <div className="max-w-3xl mx-auto px-4 sm:px-6">
                <div className="text-center space-y-2 mb-12">
                  <h2 className="text-xs font-bold tracking-wider text-jjin_nong_jang-leaf uppercase">FAQ</h2>
                  <p className="text-3xl font-extrabold text-jjin_nong_jang-textMain">주문 전 자주 묻는 질문</p>
                </div>

                <div className="space-y-4">
                  {[
                    { q: '배송은 얼마나 걸리나요?', a: '신선한 품질 유지를 위해 주문 다음 날 새벽에 즉시 수확하여 배송합니다. 통상 발송 후 1~2일 내(제주 도서지역 제외 전국)로 댁에 안전하게 포장 배송됩니다.' },
                    { q: '정말 왁스코팅이나 착색제를 쓰지 않나요?', a: '네! 찐농장은 아이들과 임산부들이 안심하고 껍질째 까먹을 수 있도록 어떠한 화학 착색이나 강제 보존 왁스코팅 처리를 하지 않습니다. 귤 표면이 다소 거칠 수 있으나 이는 자연 그대로의 신선한 상태라는 증거입니다.' },
                    { q: '당산도 그래프가 무엇인가요?', a: '매일 아침 수확한 감귤 샘플의 당도(Brix)와 산성 비율을 측정해 메인 페이지에 업데이트하는 정보입니다. 당도는 12 Brix 이상, 신맛을 나타내는 산도는 0.7~0.85% 선을 유지하여 완벽한 새콤달콤함을 보여줍니다.' },
                    { q: '배송 중에 귤이 깨지거나 상하면 어떡하나요?', a: '생물 과일의 신선 포장에 극도로 조심하고 있으나, 택배사 사정에 따라 훼손될 수 있습니다. 훼손된 감귤의 사진을 찍어 고객센터로 연락 주시면 묻지도 따지지도 않고 바로 파손 수량만큼 환불 또는 전량 재발송 처리해 드립니다.' }
                  ].map((faq, index) => (
                    <div 
                      key={index} 
                      className="bg-white border border-jjin_nong_jang-surface rounded-xl overflow-hidden"
                    >
                      <button 
                        onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                        className="w-full px-6 py-5 flex justify-between items-center text-left font-bold text-sm sm:text-base text-jjin_nong_jang-textMain hover:bg-jjin_nong_jang-surface/20 transition-colors"
                      >
                        <span>Q. {faq.q}</span>
                        <ChevronDown 
                          size={18} 
                          className={`transform transition-transform duration-300 text-jjin_nong_jang-textSub ${activeFaq === index ? 'rotate-180 text-jjin_nong_jang-tangerine' : ''}`}
                        />
                      </button>
                      
                      {activeFaq === index && (
                        <div className="px-6 pb-5 text-xs sm:text-sm text-jjin_nong_jang-textSub border-t border-jjin_nong_jang-surface/60 pt-4 leading-relaxed animate-fadeIn">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* PRODUCTS LIST PAGE */}
        {currentPage === 'products' && (
          <section className="py-12 animate-fadeIn">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center space-y-4 mb-12">
                <h1 className="text-4xl font-extrabold tracking-tight text-jjin_nong_jang-textMain">찐농장 감귤 품종 에디션</h1>
                <p className="text-jjin_nong_jang-textSub max-w-xl mx-auto">
                  제주 맑은 바람과 햇살 속에 농부가 정성스레 키워낸 싱싱한 겨울 감귤 라인업을 소개합니다. (전 상품 무료배송)
                </p>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {products.map(product => (
                  <div 
                    key={product.id}
                    className="bg-white border border-jjin_nong_jang-surface rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col"
                  >
                    <div className="relative aspect-video bg-gray-100 overflow-hidden">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      {product.tag && (
                        <span className="absolute top-3 left-3 bg-jjin_nong_jang-tangerine text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                          {product.tag}
                        </span>
                      )}
                      <div className="absolute bottom-3 right-3 bg-black/75 text-white text-xs px-2.5 py-1 rounded font-mono">
                        당도: {product.brix}
                      </div>
                    </div>
                    <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                      <div>
                        <div className="text-xs text-jjin_nong_jang-leaf font-bold uppercase tracking-wider mb-1">
                          {product.category} (산도: {product.acid})
                        </div>
                        <h3 className="font-bold text-jjin_nong_jang-textMain text-lg">{product.name}</h3>
                        <p className="text-xs text-jjin_nong_jang-textSub mt-2 leading-relaxed">
                          {product.description}
                        </p>
                      </div>
                      <div className="space-y-3 pt-2">
                        <div className="text-xl font-bold text-jjin_nong_jang-textMain font-mono">
                          {product.price.toLocaleString()}원
                        </div>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => addToCart(product)}
                            className="flex-1 py-2 text-center text-xs font-bold border border-jjin_nong_jang-surface bg-jjin_nong_jang-surface rounded hover:bg-jjin_nong_jang-tangerine hover:text-white hover:border-jjin_nong_jang-tangerine transition-all"
                          >
                            장바구니 담기
                          </button>
                          <button 
                            onClick={() => {
                              if (!cart.find(item => item.id === product.id)) {
                                saveCart([...cart, { ...product, quantity: 1 }]);
                              }
                              setCurrentPage('cart');
                            }}
                            className="flex-1 py-2 text-center text-xs font-bold text-white bg-jjin_nong_jang-tangerine rounded hover:bg-[#d95d17] transition-all"
                          >
                            즉시구매
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* BRAND ABOUT PAGE */}
        {currentPage === 'about' && (
          <section className="py-16 animate-fadeIn">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-16">
              {/* Main Intro */}
              <div className="text-center space-y-6">
                <span className="text-jjin_nong_jang-tangerine text-3xl">🍊🌿☕</span>
                <h1 className="text-4xl font-extrabold text-jjin_nong_jang-textMain">제주도 감귤밭 속 세련된 카페를 옮겨왔습니다</h1>
                <p className="text-lg text-jjin_nong_jang-textSub leading-relaxed">
                  찐농장은 단순히 귤 상자를 발송하는 투박한 농장에 머물지 않습니다. 제주 여행 중 우연히 방문한 깊숙한 감귤밭 속 힙한 카페에서 마주했던 싱그러움, 그 특별한 경험과 상큼한 맛의 균형을 고스란히 담아 보내는 것을 모토로 합니다.
                </p>
              </div>

              {/* Story Grid */}
              <div className="bg-jjin_nong_jang-surface/60 rounded-3xl p-8 sm:p-12 border border-jjin_nong_jang-surface space-y-8">
                <h2 className="text-2xl font-bold text-jjin_nong_jang-textMain border-b border-jjin_nong_jang-textSub/20 pb-4">
                  왜 '찐농장' 일까요?
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-jjin_nong_jang-textSub leading-relaxed">
                  <div className="space-y-4">
                    <p className="font-semibold text-jjin_nong_jang-textMain">✓ 1. 농민의 직관과 과학의 측정 결합</p>
                    <p>
                      수십 년 귤을 키운 장인의 직관에 안주하지 않고, 굴절 당도측정기와 산도 분석기를 활용하여 최고 등급에 준하는 당산도 수치가 도출된 귤나무 구역만을 엄선 수확합니다.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <p className="font-semibold text-jjin_nong_jang-textMain">✓ 2. 세련된 패키징의 선물 경험</p>
                    <p>
                      누가 받아도 기분 좋을 세련된 크라프트지 카페 박스 패키지와 귤 이파리가 담긴 데코 포장으로, 주는 사람도 받는 사람도 제주의 따뜻함을 그대로 전할 수 있습니다.
                    </p>
                  </div>
                </div>
              </div>

              {/* Farm Image */}
              <div className="relative rounded-3xl overflow-hidden aspect-video shadow-md">
                <img 
                  src="https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=800&q=80" 
                  alt="찐농장 귤 수확" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </section>
        )}

        {/* CART PAGE */}
        {currentPage === 'cart' && (
          <section className="py-12 animate-fadeIn">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <h1 className="text-3xl font-extrabold text-jjin_nong_jang-textMain mb-8 flex items-center gap-2">
                <ShoppingBag /> 장바구니 목록
              </h1>

              {cart.length === 0 ? (
                <div className="bg-white border border-jjin_nong_jang-surface p-16 rounded-3xl text-center space-y-6">
                  <span className="text-5xl">🛒</span>
                  <p className="text-jjin_nong_jang-textSub font-medium">장바구니에 담긴 상품이 없습니다.</p>
                  <button 
                    onClick={() => setCurrentPage('products')}
                    className="px-6 py-3 bg-jjin_nong_jang-tangerine text-white font-bold rounded-lg hover:bg-[#d95d17] transition-all"
                  >
                    맛있는 감귤 보러가기
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Cart Items */}
                  <div className="lg:col-span-2 space-y-4">
                    {cart.map(item => (
                      <div 
                        key={item.id}
                        className="bg-white border border-jjin_nong_jang-surface p-4 rounded-xl flex gap-4 items-center justify-between"
                      >
                        <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover bg-gray-100" />
                        <div className="flex-grow min-w-0">
                          <h4 className="font-bold text-sm text-jjin_nong_jang-textMain truncate">{item.name}</h4>
                          <span className="text-xs text-jjin_nong_jang-textSub font-mono">
                            {item.price.toLocaleString()}원
                          </span>
                        </div>
                        {/* Qty actions */}
                        <div className="flex items-center border rounded border-jjin_nong_jang-surface">
                          <button 
                            onClick={() => updateCartQty(item.id, -1)}
                            className="px-2 py-1 text-xs hover:bg-gray-100 font-bold"
                          >
                            -
                          </button>
                          <span className="px-3 text-xs font-mono font-bold">{item.quantity}</span>
                          <button 
                            onClick={() => updateCartQty(item.id, 1)}
                            className="px-2 py-1 text-xs hover:bg-gray-100 font-bold"
                          >
                            +
                          </button>
                        </div>
                        {/* Remove */}
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-2"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Summary Box */}
                  <div className="bg-white border border-jjin_nong_jang-surface p-6 rounded-2xl space-y-6 h-fit">
                    <h3 className="font-bold text-lg text-jjin_nong_jang-textMain">결제 예정 금액</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between text-jjin_nong_jang-textSub">
                        <span>상품 합계</span>
                        <span className="font-mono">
                          {cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toLocaleString()}원
                        </span>
                      </div>
                      <div className="flex justify-between text-jjin_nong_jang-textSub">
                        <span>배송비</span>
                        <span className="text-jjin_nong_jang-leaf font-bold">무료배송 🚚</span>
                      </div>
                      <hr className="border-dashed" />
                      <div className="flex justify-between text-lg font-bold text-jjin_nong_jang-textMain">
                        <span>최종 결제 금액</span>
                        <span className="font-mono text-jjin_nong_jang-tangerine">
                          {cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toLocaleString()}원
                        </span>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => {
                        setCheckoutStep(1);
                        setShowCheckoutModal(true);
                      }}
                      className="w-full py-4 bg-jjin_nong_jang-tangerine text-white font-bold rounded-lg shadow hover:bg-[#d95d17] transition-colors"
                    >
                      토스페이 결제하기 (시뮬레이션)
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* MY PAGE */}
        {currentPage === 'mypage' && (
          <section className="py-12 animate-fadeIn">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <div className="bg-white border border-jjin_nong_jang-surface p-8 rounded-3xl space-y-8">
                {/* User info */}
                <div className="flex items-center gap-4 pb-6 border-b">
                  <div className="w-16 h-16 rounded-full bg-jjin_nong_jang-tangerine/10 text-jjin_nong_jang-tangerine flex items-center justify-center">
                    <User size={32} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-jjin_nong_jang-textMain">홍길동 님</h2>
                    <p className="text-xs text-jjin_nong_jang-textSub">가입 등급: 일반 회원 (무료 배송 대상)</p>
                  </div>
                </div>

                {/* Orders list */}
                <div className="space-y-6">
                  <h3 className="font-bold text-lg text-jjin_nong_jang-textMain flex items-center gap-2">
                    <Truck /> 나의 주문 및 배송 현황
                  </h3>

                  {orders.length === 0 ? (
                    <p className="text-xs text-jjin_nong_jang-textSub text-center py-10 bg-jjin_nong_jang-background rounded-xl">
                      최근 주문하신 내역이 존재하지 않습니다.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {orders.map(order => (
                        <div 
                          key={order.id}
                          className="border border-jjin_nong_jang-surface p-5 rounded-xl space-y-4 bg-jjin_nong_jang-background/40"
                        >
                          <div className="flex justify-between items-center border-b pb-3 text-xs sm:text-sm">
                            <div>
                              <span className="font-bold text-jjin_nong_jang-textMain">주문번호: {order.id}</span>
                              <span className="text-jjin_nong_jang-textSub ml-3">| {order.date}</span>
                            </div>
                            <span className="font-bold px-3 py-1 rounded bg-jjin_nong_jang-tangerine/15 text-jjin_nong_jang-tangerine text-xs">
                              {order.status}
                            </span>
                          </div>

                          {/* Items */}
                          <div className="space-y-2">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="flex justify-between text-xs sm:text-sm">
                                <span className="text-jjin_nong_jang-textMain">{item.name} ({item.quantity}개)</span>
                                <span className="font-mono text-jjin_nong_jang-textSub">{(item.price * item.quantity).toLocaleString()}원</span>
                              </div>
                            ))}
                          </div>
                          
                          <div className="flex justify-between items-center pt-3 border-t text-sm font-bold text-jjin_nong_jang-textMain">
                            <span>총 구매액</span>
                            <span className="font-mono text-jjin_nong_jang-tangerine">{order.total.toLocaleString()}원</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ADMIN MANAGEMENT PAGE */}
        {currentPage === 'admin' && (
          <section className="py-12 animate-fadeIn">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-white border border-jjin_nong_jang-surface p-6 sm:p-8 rounded-3xl space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b pb-6 gap-4">
                  <div>
                    <h1 className="text-3xl font-extrabold text-jjin_nong_jang-textMain">찐농장 관리자 대시보드</h1>
                    <p className="text-xs text-jjin_nong_jang-textSub mt-1">상품 정보 업데이트 및 배송 관리 관제탑</p>
                  </div>
                  {orders.length > 0 && (
                    <button 
                      onClick={downloadShippingCSV}
                      className="px-4 py-2 text-xs bg-jjin_nong_jang-leaf text-white font-bold rounded hover:bg-green-700 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Download size={14} /> 배송정보 CSV 다운로드 (기능 3)
                    </button>
                  )}
                </div>

                {/* Layout Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Order tracking */}
                  <div className="lg:col-span-2 space-y-6">
                    <h3 className="font-bold text-lg text-jjin_nong_jang-textMain flex items-center gap-2">
                      📋 들어온 주문 배송 관리
                    </h3>
                    
                    {orders.length === 0 ? (
                      <p className="text-sm text-jjin_nong_jang-textSub text-center py-12 bg-jjin_nong_jang-background rounded-xl border border-dashed">
                        아직 결제 완료된 주문 내역이 없습니다. (장바구니에서 시뮬레이션 결제를 완료해 보세요)
                      </p>
                    ) : (
                      <div className="overflow-x-auto border rounded-xl">
                        <table className="min-w-full divide-y divide-jjin_nong_jang-surface">
                          <thead className="bg-jjin_nong_jang-background">
                            <tr className="text-xs text-left font-bold text-jjin_nong_jang-textSub">
                              <th className="px-4 py-3">주문번호</th>
                              <th className="px-4 py-3">고객/주소</th>
                              <th className="px-4 py-3">상품 및 수량</th>
                              <th className="px-4 py-3">금액</th>
                              <th className="px-4 py-3">배송 처리</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-jjin_nong_jang-surface text-xs text-jjin_nong_jang-textMain">
                            {orders.map(order => (
                              <tr key={order.id} className="hover:bg-jjin_nong_jang-background/30">
                                <td className="px-4 py-4 font-mono font-bold">{order.id}</td>
                                <td className="px-4 py-4">
                                  <div className="font-bold">{order.customerName}</div>
                                  <div className="text-[10px] text-jjin_nong_jang-textSub max-w-[150px] truncate" title={order.address}>
                                    {order.address}
                                  </div>
                                </td>
                                <td className="px-4 py-4">
                                  {order.items.map((item, idx) => (
                                    <div key={idx}>{item.name} x {item.quantity}</div>
                                  ))}
                                </td>
                                <td className="px-4 py-4 font-mono font-bold text-jjin_nong_jang-tangerine">
                                  {order.total.toLocaleString()}원
                                </td>
                                <td className="px-4 py-4">
                                  <select 
                                    value={order.status}
                                    onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                    className="p-1 border border-jjin_nong_jang-surface bg-white rounded text-xs text-jjin_nong_jang-textMain font-bold"
                                  >
                                    <option value="배송 준비 중">배송 준비 중</option>
                                    <option value="배송 중">배송 중</option>
                                    <option value="배송 완료">배송 완료</option>
                                  </select>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  {/* Add Product or stats */}
                  <div className="bg-jjin_nong_jang-background border border-jjin_nong_jang-surface p-6 rounded-2xl space-y-6 h-fit">
                    <h3 className="font-bold text-lg text-jjin_nong_jang-textMain">📊 찐농장 현황판</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white p-4 rounded-xl border border-jjin_nong_jang-surface text-center">
                        <div className="text-[10px] text-jjin_nong_jang-textSub">총 주문량</div>
                        <div className="text-xl font-bold font-mono text-jjin_nong_jang-tangerine mt-1">
                          {orders.length}건
                        </div>
                      </div>
                      <div className="bg-white p-4 rounded-xl border border-jjin_nong_jang-surface text-center">
                        <div className="text-[10px] text-jjin_nong_jang-textSub">등록 상품 수</div>
                        <div className="text-xl font-bold font-mono text-jjin_nong_jang-leaf mt-1">
                          {products.length}종
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-dashed space-y-2">
                      <h4 className="font-bold text-xs text-jjin_nong_jang-textMain">💡 배송관리 팁</h4>
                      <p className="text-[11px] text-jjin_nong_jang-textSub leading-relaxed">
                        주문이 들어오면 상단의 <strong>[배송정보 CSV 다운로드]</strong>를 클릭해 엑셀로 한 번에 다운받은 뒤 송장 프린터기에 업로드해 관리할 수 있습니다.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* FOOTER */}
      <footer className="bg-jjin_nong_jang-surface border-t border-jjin_nong_jang-textSub/15 py-12 text-xs sm:text-sm text-jjin_nong_jang-textSub">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-6 border-b border-jjin_nong_jang-textSub/10 pb-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-jjin_nong_jang-textMain font-bold">
                <span>🍊</span>
                <span className="text-lg">찐농장 (jjin_nong_jang)</span>
              </div>
              <p className="text-xs max-w-sm leading-relaxed">
                제주 감귤 카페의 싱그러움과 투명한 당산도를 정직하게 배달하는 산지 직송 프리미엄 쇼핑몰입니다.
              </p>
            </div>
            
            {/* Links */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 font-semibold text-jjin_nong_jang-textMain">
              <a href="#/" className="hover:text-jjin_nong_jang-tangerine transition-colors">이용약관</a>
              <a href="#/" className="hover:text-jjin_nong_jang-tangerine transition-colors">개인정보처리방침</a>
              <a href="#/" className="hover:text-jjin_nong_jang-tangerine transition-colors">환불 및 반품정책</a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 leading-loose text-xs">
            <div>
              <p>상호: 찐농장 | 대표자: 홍길농(임시) | 이메일: support@jjinnongjang.com</p>
              <p>사업자등록번호: 000-00-00000(임시) | 통신판매업신고: 제0000-제주서귀포-0000호(임시)</p>
              <p>주소: 제주특별자치도 서귀포시 귤림로 77-7</p>
            </div>
            <div className="bg-jjin_nong_jang-background/40 p-4 rounded-lg border border-jjin_nong_jang-textSub/5">
              <p className="font-bold text-jjin_nong_jang-textMain mb-1">📢 환불 및 반품 정책 규정</p>
              <p className="text-[11px] leading-relaxed">
                생물 과일 특성상 단순 변심 환불은 어려우나, 배송 중 훼손/파손되거나 변질된 귤이 발견되면 사진 확인 후 즉시 재발송 또는 100% 신속 환불해 드립니다.
              </p>
            </div>
          </div>

          <div className="text-center text-[10px] text-jjin_nong_jang-textSub/60 pt-4 border-t border-jjin_nong_jang-textSub/5">
            © 2026 찐농장. All rights reserved.
          </div>
        </div>
      </footer>

      {/* CHECKOUT SIMULATION MODAL (토스페이먼츠 시뮬레이션) */}
      {showCheckoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-scaleIn border border-gray-100">
            {/* Header */}
            <div className="bg-[#f2f4f6] p-6 flex justify-between items-center border-b">
              <div className="flex items-center gap-1.5">
                <span className="text-[#3182f6] font-extrabold text-xl tracking-tight">toss</span>
                <span className="text-gray-800 text-sm font-semibold">payments 결제위젯</span>
              </div>
              <button 
                onClick={() => setShowCheckoutModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              <div className="text-center space-y-2">
                <div className="text-xs text-gray-500">결제할 매장: 찐농장</div>
                <div className="text-2xl font-extrabold text-gray-900 font-mono">
                  {cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toLocaleString()}원
                </div>
              </div>

              {/* Toss Widget Mock */}
              <div className="border border-gray-200 rounded-xl p-4 bg-gray-50 space-y-3">
                <div className="text-xs font-bold text-gray-700">결제 수단 선택</div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-3 bg-white border border-[#3182f6] text-[#3182f6] font-bold rounded-lg text-center cursor-pointer">
                    💳 신용카드 (가상결제)
                  </div>
                  <div className="p-3 bg-white border border-gray-200 text-gray-600 rounded-lg text-center opacity-60">
                    🏦 계좌이체
                  </div>
                  <div className="p-3 bg-white border border-gray-200 text-gray-600 rounded-lg text-center opacity-60">
                    📱 토스페이
                  </div>
                  <div className="p-3 bg-white border border-gray-200 text-gray-600 rounded-lg text-center opacity-60">
                    ✉️ 휴대폰결제
                  </div>
                </div>
              </div>

              <div className="text-[10px] text-gray-400 leading-relaxed bg-gray-50 p-3 rounded-lg">
                ⚠️ [안내] 실제 결제가 승인되지 않는 <strong>테스트 모드(Test Client Key)</strong> 결제 연동창 시뮬레이션입니다. 결제하기 클릭 시 자동으로 보안 서버 검증 API 승인(`/v1/payments/confirm`)이 완료된 가상 주문이 등록됩니다.
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-gray-50 border-t flex gap-2">
              <button 
                onClick={() => setShowCheckoutModal(false)}
                className="flex-1 py-3 text-xs font-bold text-gray-500 bg-white border rounded-lg hover:bg-gray-100 transition-colors"
              >
                취소
              </button>
              <button 
                onClick={handlePayment}
                className="flex-1 py-3 text-xs font-bold text-white bg-[#3182f6] rounded-lg hover:bg-[#1b64d0] transition-colors"
              >
                결제하기
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PAYMENT SUCCESS MODAL (결제 완료 및 이메일 영수증 안내) */}
      {showPaymentSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 text-center space-y-6 animate-scaleIn">
            <div className="w-16 h-16 bg-jjin_nong_jang-leaf/10 text-jjin_nong_jang-leaf rounded-full flex items-center justify-center mx-auto text-3xl">
              🎉
            </div>
            
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-jjin_nong_jang-textMain">주문이 완료되었습니다!</h3>
              <p className="text-xs text-jjin_nong_jang-textSub leading-relaxed">
                찐농장의 신선한 감귤을 주문해 주셔서 감사합니다.<br />
                당산도가 고루 선별된 귤로 정성껏 준비하겠습니다.
              </p>
            </div>

            <div className="bg-jjin_nong_jang-background/60 p-4 rounded-xl border border-jjin_nong_jang-surface text-left text-xs space-y-2">
              <div className="flex items-center gap-1.5 text-jjin_nong_jang-leaf font-bold">
                <Check size={14} /> 영수증 메일 자동 발송 완료
              </div>
              <p className="text-[10px] text-jjin_nong_jang-textSub">
                홍길동 님의 가입 메일 주소로 상세 주문서 및 결제 금액 영수증 사본이 자동 발송되었습니다.
              </p>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={() => {
                  setShowPaymentSuccessModal(false);
                  setCurrentPage('mypage');
                }}
                className="flex-1 py-3 bg-jjin_nong_jang-tangerine text-white text-xs font-bold rounded-lg hover:bg-[#d95d17] transition-colors"
              >
                주문 내역 보기
              </button>
              <button 
                onClick={() => {
                  setShowPaymentSuccessModal(false);
                  setCurrentPage('home');
                }}
                className="flex-1 py-3 bg-jjin_nong_jang-surface text-jjin_nong_jang-textMain text-xs font-bold rounded-lg hover:bg-jjin_nong_jang-surface/60 transition-colors"
              >
                홈으로 가기
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
