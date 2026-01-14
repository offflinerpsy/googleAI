import React, { useState, useRef, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

// --- Types ---
interface QuizData {
  quiz_area?: string;
  quiz_plot_status?: string;
  quiz_comms?: string;
  quiz_floors?: string;
  quiz_start_timeline?: string;
  quiz_budget?: string;
  delivery_method: 'whatsapp' | 'telegram';
  delivery_contact?: string;
  contact_phone?: string;
  contact_name?: string;
  company_website?: string; // honeypot
}

// --- Icons ---
const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const TelegramIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.638z"/>
  </svg>
);

// --- Global Styles ---
const GlobalStyles = () => (
  <style>{`
    /* Custom Scrollbar for cleaner look */
    ::-webkit-scrollbar {
      width: 6px;
    }
    ::-webkit-scrollbar-track {
      background: rgba(255, 255, 255, 0.05);
    }
    ::-webkit-scrollbar-thumb {
      background: var(--accent-primary);
      border-radius: 3px;
    }

    .glass-card {
      background: var(--glass-bg);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid var(--glass-border);
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6);
      border-radius: 24px;
      padding: 32px;
      width: 100%;
      max-width: 700px;
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    @media (max-width: 640px) {
      .glass-card {
        padding: 24px 16px;
        border-radius: 20px;
        min-height: 85vh; /* Take more space on mobile */
      }
    }

    .title-gold {
      background: linear-gradient(135deg, #fff 20%, var(--accent-primary) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      font-weight: 800;
      letter-spacing: -0.02em;
    }

    /* Option Grid Systems */
    .grid-options {
      display: grid;
      gap: 12px;
      width: 100%;
    }
    
    .grid-2 { grid-template-columns: repeat(2, 1fr); }
    .grid-3 { grid-template-columns: repeat(3, 1fr); }
    .grid-4 { grid-template-columns: repeat(4, 1fr); }

    @media (max-width: 768px) {
      .md-grid-3 { grid-template-columns: repeat(2, 1fr) !important; }
      .md-grid-4 { grid-template-columns: repeat(2, 1fr) !important; }
    }
    
    @media (max-width: 480px) {
      .grid-2, .grid-3, .grid-4 { grid-template-columns: 1fr; }
      .mobile-grid-2 { grid-template-columns: repeat(2, 1fr); }
    }

    /* Option Button */
    .option-btn {
      position: relative;
      padding: 20px;
      text-align: center;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      color: var(--text-primary);
      font-family: 'Manrope', sans-serif;
      font-size: 1rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      gap: 8px;
    }

    .option-btn:hover {
      background: rgba(195, 154, 107, 0.1);
      border-color: var(--accent-primary);
      transform: translateY(-2px);
    }

    .option-btn.selected {
      background: rgba(195, 154, 107, 0.25);
      border-color: var(--accent-primary);
      box-shadow: 0 0 20px rgba(195, 154, 107, 0.2);
      transform: scale(1.02);
      color: #fff;
    }
    
    .option-btn.span-2 { grid-column: span 2; }
    .option-btn.span-3 { grid-column: span 3; }
    @media (max-width: 480px) {
       .option-btn.span-2, .option-btn.span-3 { grid-column: span 1; }
    }

    /* Inputs */
    .modern-input {
      width: 100%;
      padding: 18px 20px;
      background: rgba(0, 0, 0, 0.3);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 14px;
      color: #fff;
      font-size: 1rem;
      font-family: inherit;
      transition: all 0.3s ease;
      outline: none;
    }
    
    .modern-input:focus {
      border-color: var(--accent-primary);
      background: rgba(0, 0, 0, 0.5);
    }
    
    .modern-input::placeholder {
      color: rgba(255, 255, 255, 0.4);
    }
    
    .input-error {
      border-color: var(--error);
      animation: shake 0.4s ease-in-out;
    }

    /* Primary Button */
    .btn-primary {
      width: 100%;
      padding: 20px;
      background: linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%);
      border: none;
      border-radius: 16px;
      color: #0f1014;
      font-weight: 700;
      font-size: 1.1rem;
      cursor: pointer;
      transition: all 0.3s ease;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-top: 24px;
      position: relative;
      overflow: hidden;
    }
    
    .btn-primary:hover {
      filter: brightness(1.1);
      box-shadow: 0 10px 30px -5px rgba(195, 154, 107, 0.4);
    }

    .btn-primary:active { transform: scale(0.98); }

    /* Delivery Toggles */
    .delivery-toggle {
      display: flex;
      gap: 12px;
      margin-bottom: 24px;
    }
    
    .delivery-btn {
      flex: 1;
      padding: 16px;
      border-radius: 14px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      background: rgba(255, 255, 255, 0.05);
      color: rgba(255, 255, 255, 0.6);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: all 0.3s ease;
      font-weight: 600;
    }
    
    .delivery-btn.active {
      transform: scale(1.02);
    }
    
    .delivery-btn.active.whatsapp {
      background: rgba(37, 211, 102, 0.15);
      border-color: #25D366;
      color: #25D366;
    }
    
    .delivery-btn.active.telegram {
      background: rgba(0, 136, 204, 0.15);
      border-color: #0088cc;
      color: #0088cc;
    }

    /* Checkbox */
    .checkbox-wrapper {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      margin-top: 20px;
      font-size: 0.85rem;
      color: var(--text-secondary);
      cursor: pointer;
    }
    
    .custom-checkbox {
      width: 20px;
      height: 20px;
      min-width: 20px;
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }
    
    .checkbox-wrapper input:checked + .custom-checkbox {
      background: var(--accent-primary);
      border-color: var(--accent-primary);
      color: #0f1014;
    }

    /* Animations */
    .fade-in-slide {
      animation: fadeInSlide 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
    }
    
    @keyframes fadeInSlide {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    .shake { animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both; }
    @keyframes shake {
      10%, 90% { transform: translate3d(-1px, 0, 0); }
      20%, 80% { transform: translate3d(2px, 0, 0); }
      30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
      40%, 60% { transform: translate3d(4px, 0, 0); }
    }

    /* Progress Bar */
    .progress-track {
      height: 4px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 2px;
      margin-bottom: 32px;
      overflow: hidden;
    }
    .progress-fill {
      height: 100%;
      background: var(--accent-primary);
      transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: 0 0 10px var(--accent-primary);
    }
  `}</style>
);

const App = () => {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<QuizData>({
    delivery_method: 'whatsapp'
  });
  const [showPlotSub, setShowPlotSub] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: boolean}>({});
  const [completed, setCompleted] = useState(false);

  // Constants
  const TOTAL_STEPS = 6;
  const progress = Math.min(((step + 1) / TOTAL_STEPS) * 100, 100);

  const nextStep = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setStep(s => s + 1);
      setIsAnimating(false);
      setShowPlotSub(false);
    }, 300);
  };

  const handleOptionSelect = (key: keyof QuizData, value: string) => {
    setData(prev => ({ ...prev, [key]: value }));
    
    // Specific logic for Step 2 (Plot)
    if (key === 'quiz_plot_status') {
      if (value === 'Да, участок есть') {
        // Delay sub-question reveal so user sees selection
        setTimeout(() => setShowPlotSub(true), 300);
      } else {
        nextStep();
      }
      return;
    }

    // Specific logic for Sub-question in Step 2
    if (key === 'quiz_comms') {
      nextStep();
      return;
    }

    nextStep();
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: any = {};
    
    if (!data.contact_phone || data.contact_phone.length < 5) {
      newErrors.phone = true;
    }
    if (!consent) {
      newErrors.consent = true;
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    if (data.company_website) return; // Honeypot catch

    console.log("Form Submitted:", data);
    setCompleted(true);
  };

  // --- Render Steps ---

  const renderStep1 = () => (
    <div className={`fade-in-slide ${isAnimating ? 'slide-out' : ''}`}>
      <h2 className="title-gold" style={{fontSize: '1.8rem', marginBottom: '12px'}}>
        Площадь дома
      </h2>
      <p style={{color: 'var(--text-secondary)', marginBottom: '24px'}}>
        Какой размер дома вы планируете?
      </p>
      
      <div className="grid-options grid-2 md-grid-3">
        {['До 60 м²', '60–90 м²', '90–120 м²', '120–160 м²', '160+ м²', 'Не знаю — помогите подобрать'].map((opt) => (
          <button 
            key={opt}
            className={`option-btn ${data.quiz_area === opt ? 'selected' : ''}`}
            onClick={() => handleOptionSelect('quiz_area', opt)}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className={`fade-in-slide ${isAnimating ? 'slide-out' : ''}`}>
      <h2 className="title-gold" style={{fontSize: '1.8rem', marginBottom: '12px'}}>
        {showPlotSub ? 'Коммуникации на участке' : 'Есть ли у вас участок?'}
      </h2>
      <p style={{color: 'var(--text-secondary)', marginBottom: '24px'}}>
        {showPlotSub ? 'Уточните статус инженерных сетей' : 'Это поможет нам учесть особенности ландшафта'}
      </p>

      {!showPlotSub ? (
        <div className="grid-options grid-1 md-grid-3">
          {[
            { label: 'Да, участок есть', val: 'Да, участок есть' },
            { label: 'В процессе выбора', val: 'В процессе выбора' },
            { label: 'Нет, нужна помощь', val: 'Нет' }
          ].map((opt) => (
            <button 
              key={opt.val}
              className={`option-btn ${data.quiz_plot_status === opt.val ? 'selected' : ''}`}
              onClick={() => handleOptionSelect('quiz_plot_status', opt.val)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      ) : (
        <div className="grid-options grid-1 md-grid-3 fade-in-slide">
          {['Уже заведены', 'Частично', 'Нет / не знаю'].map((opt) => (
            <button 
              key={opt}
              className={`option-btn ${data.quiz_comms === opt ? 'selected' : ''}`}
              onClick={() => handleOptionSelect('quiz_comms', opt)}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  const renderStep3 = () => (
    <div className={`fade-in-slide ${isAnimating ? 'slide-out' : ''}`}>
      <h2 className="title-gold" style={{fontSize: '1.8rem', marginBottom: '12px'}}>
        Этажность
      </h2>
      <p style={{color: 'var(--text-secondary)', marginBottom: '24px'}}>
        Сколько уровней планируется?
      </p>
      
      <div className="grid-options mobile-grid-2 grid-2 md-grid-4">
        {[
          { l: '1 этаж', v: '1 этаж' },
          { l: '1 + мансарда', v: '1 этаж + мансарда' },
          { l: '2 этажа', v: '2 этажа' },
          { l: 'Не знаю', v: 'Не знаю — посоветуйте' }
        ].map((opt) => (
          <button 
            key={opt.v}
            className={`option-btn ${data.quiz_floors === opt.v ? 'selected' : ''}`}
            onClick={() => handleOptionSelect('quiz_floors', opt.v)}
          >
            {opt.l}
          </button>
        ))}
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className={`fade-in-slide ${isAnimating ? 'slide-out' : ''}`}>
      <h2 className="title-gold" style={{fontSize: '1.8rem', marginBottom: '12px'}}>
        Когда планируете начать?
      </h2>
      <div className="grid-options grid-2 md-grid-3">
        {['Через 3–6 месяцев', 'Через 6–12 месяцев', 'Через год и более'].map((opt) => (
          <button 
            key={opt}
            className={`option-btn ${data.quiz_start_timeline === opt ? 'selected' : ''}`}
            onClick={() => handleOptionSelect('quiz_start_timeline', opt)}
          >
            {opt}
          </button>
        ))}
        <button 
          className={`option-btn span-2 md:col-span-3 ${data.quiz_start_timeline === 'Пока присматриваюсь' ? 'selected' : ''}`}
          onClick={() => handleOptionSelect('quiz_start_timeline', 'Пока присматриваюсь')}
        >
          Пока присматриваюсь
        </button>
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div className={`fade-in-slide ${isAnimating ? 'slide-out' : ''}`}>
      <h2 className="title-gold" style={{fontSize: '1.8rem', marginBottom: '12px'}}>
        Бюджет строительства
      </h2>
      <p style={{color: 'var(--text-secondary)', marginBottom: '24px'}}>
        Предварительная оценка для подбора материалов
      </p>
      <div className="grid-options grid-2">
        {['До 7 млн ₽', '7–15 млн ₽', '15–30 млн ₽', '30+ млн ₽'].map((opt) => (
          <button 
            key={opt}
            className={`option-btn ${data.quiz_budget === opt ? 'selected' : ''}`}
            onClick={() => handleOptionSelect('quiz_budget', opt)}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );

  const renderStep6 = () => (
    <div className={`fade-in-slide ${isAnimating ? 'slide-out' : ''}`}>
      <h2 className="title-gold" style={{fontSize: '1.8rem', marginBottom: '12px'}}>
        Куда отправить расчет?
      </h2>
      <p style={{color: 'var(--text-secondary)', marginBottom: '24px'}}>
        Мы подготовим смету и отправим ее в удобный мессенджер
      </p>

      <form onSubmit={handleContactSubmit}>
        <div className="delivery-toggle">
          <div 
            className={`delivery-btn whatsapp ${data.delivery_method === 'whatsapp' ? 'active' : ''}`}
            onClick={() => setData(prev => ({ ...prev, delivery_method: 'whatsapp' }))}
          >
            <WhatsAppIcon /> WhatsApp
          </div>
          <div 
            className={`delivery-btn telegram ${data.delivery_method === 'telegram' ? 'active' : ''}`}
            onClick={() => setData(prev => ({ ...prev, delivery_method: 'telegram' }))}
          >
            <TelegramIcon /> Telegram
          </div>
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
          <input 
            className={`modern-input ${errors.phone ? 'input-error' : ''}`}
            placeholder="Номер телефона *"
            type="tel"
            value={data.contact_phone || ''}
            onChange={(e) => {
              setData(prev => ({ ...prev, contact_phone: e.target.value }));
              setErrors(prev => ({...prev, phone: false}));
            }}
          />

          <input 
            className="modern-input"
            placeholder={data.delivery_method === 'whatsapp' ? "WhatsApp номер (если отличается)" : "Имя пользователя Telegram"}
            value={data.delivery_contact || ''}
            onChange={(e) => setData(prev => ({ ...prev, delivery_contact: e.target.value }))}
          />
          
          <input 
            className="modern-input"
            placeholder="Ваше имя"
            value={data.contact_name || ''}
            onChange={(e) => setData(prev => ({ ...prev, contact_name: e.target.value }))}
          />

          {/* Honeypot */}
          <input 
            type="text" 
            name="company_website" 
            style={{display: 'none'}} 
            value={data.company_website || ''}
            onChange={(e) => setData(prev => ({ ...prev, company_website: e.target.value }))}
          />
        </div>

        <label className="checkbox-wrapper">
          <input 
            type="checkbox" 
            style={{display: 'none'}} 
            checked={consent} 
            onChange={(e) => {
              setConsent(e.target.checked);
              setErrors(prev => ({...prev, consent: false}));
            }} 
          />
          <div className={`custom-checkbox ${errors.consent ? 'input-error' : ''}`}>
            {consent && <CheckIcon />}
          </div>
          <span>Я соглашаюсь на обработку персональных данных и принимаю политику конфиденциальности</span>
        </label>

        <button type="submit" className="btn-primary">
          Получить расчет
        </button>
      </form>
    </div>
  );

  const renderSuccess = () => (
    <div className="fade-in-slide" style={{textAlign: 'center', padding: '40px 0'}}>
      <div style={{
        width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(195, 154, 107, 0.2)', 
        color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '0 auto 24px'
      }}>
        <CheckIcon />
      </div>
      <h2 className="title-gold" style={{fontSize: '2rem', marginBottom: '16px'}}>
        Спасибо!
      </h2>
      <p style={{color: 'var(--text-secondary)', fontSize: '1.1rem'}}>
        Данные успешно отправлены.<br/>
        Мы свяжемся с вами в течение 15 минут.
      </p>
    </div>
  );

  return (
    <>
      <GlobalStyles />
      <div className="glass-card">
        {!completed && (
          <>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600}}>
               <span>ШАГ {step + 1}</span>
               <span>из {TOTAL_STEPS}</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{width: `${progress}%`}}></div>
            </div>
          </>
        )}

        {completed ? renderSuccess() : (
          <>
            {step === 0 && renderStep1()}
            {step === 1 && renderStep2()}
            {step === 2 && renderStep3()}
            {step === 3 && renderStep4()}
            {step === 4 && renderStep5()}
            {step === 5 && renderStep6()}
          </>
        )}
      </div>
    </>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);