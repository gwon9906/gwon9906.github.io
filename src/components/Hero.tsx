import { motion } from 'framer-motion';
import { ArrowRight, FileText, Github, Mail } from 'lucide-react';
import { useLanguage } from '../contexts/useLanguage';
import { trackEvent } from '../analytics';

const Hero = () => {
  const { t } = useLanguage();

  const evidence = [
    {
      label: t('산업 시계열 예측', 'Industrial Time-Series Forecasting'),
      value: 'MAPE 0.1835',
      detail: t(
        '실제 밸브 데이터에서 Encoder-LSTM과 Huber Loss를 적용해 정상 유량 예측 기준선을 검증했습니다.',
        'Validated a normal-flow forecasting baseline on real valve data using Encoder-LSTM and Huber Loss.'
      ),
    },
    {
      label: t('LPWAN 전송 검증', 'LPWAN Transmission Validation'),
      value: t('100회 기준 29 → 33', '29 → 33 per 100 transmissions'),
      detail: t(
        '손실이 잦은 LoRa 환경에서 payload를 줄여 전송 부담을 낮추는 접근을 필드 테스트로 검증했습니다.',
        'Validated through field tests that reducing payload can lower transmission burden in lossy LoRa environments.'
      ),
    },
    {
      label: t('구현 및 검증 환경', 'Implementation & Validation'),
      value: 'Python · Linux · Raspberry Pi',
      detail: t(
        '데이터 처리, 모델 구현, 장치 환경 실행, 로그 정리와 비교 실험까지 직접 연결해 수행했습니다.',
        'Handled the full workflow from data processing and model implementation to device-side execution, logging, and comparative experiments.'
      ),
    },
  ];

  const chips = [
    t('신호 처리 · 경량화', 'Signal Processing · Model Compression'),
    t('온디바이스 · 엣지 배포', 'On-Device · Edge Deployment'),
    t('실험 설계 · 검증 중심', 'Experiment Design · Validation Focus'),
  ];

  return (
    <section
      id="hero"
      className="border-b border-slate-200/80 bg-[radial-gradient(circle_at_top_left,_rgba(148,163,184,0.18),_transparent_35%),linear-gradient(180deg,_#f8fafc_0%,_#eef2f7_100%)] pt-28 sm:pt-32"
    >
      <div className="section-container py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(320px,0.95fr)] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="space-y-7"
          >
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                {t('EDGE · SIGNAL · ON-DEVICE ML', 'EDGE · SIGNAL · ON-DEVICE ML')}
              </p>
              <div className="space-y-3">
                <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                  {t('이해권', 'Haegwon Lee')}
                </h1>
                <h2 className="max-w-4xl text-2xl font-semibold leading-tight text-slate-800 sm:text-3xl lg:text-[2rem]">
                  {t(
                    '제약된 환경에서 신호 처리, 모델 경량화, 온디바이스 배포를 직접 구현해 온 ML 엔지니어',
                    'ML engineer implementing signal processing, model compression, and on-device deployment under constrained environments'
                  )}
                </h2>
              </div>
              <div className="max-w-3xl space-y-3 text-base leading-7 text-slate-600 sm:text-lg">
                <p>
                  {t(
                    'LoRa 신호 처리, 페이로드 경량화, 산업용 시계열 예측 프로젝트를 Raspberry Pi 등 실제 디바이스 환경에서 수행하며, 하드웨어 제약을 반영한 모델 설계·실험·검증 경험을 쌓았습니다.',
                    'Through LoRa signal processing, payload compression, and industrial time-series forecasting projects executed on real devices such as Raspberry Pi, I built experience in model design, experimentation, and validation under hardware constraints.'
                  )}
                </p>
                <p>
                  {t(
                    '설명하지 못하는 결과는 좋은 결과가 아니라고 생각합니다. 비교 기준, 실험 조건, 복원 가능성, 현장 적용성을 함께 검토하며 모든 수치의 근거를 남기는 방식으로 일합니다.',
                    'I believe results that cannot be explained are not good results. I work by examining comparison baselines, experiment conditions, recoverability, and practical applicability together, leaving evidence behind every metric.'
                  )}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm"
                >
                  {chip}
                </span>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {['MAPE 0.1835', t('Payload 32B → 20B', 'Payload 32B → 20B'), 'MSE 0.003676'].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-slate-200 bg-white/85 px-4 py-3 text-sm font-medium text-slate-700 shadow-sm"
                  >
                    {item}
                  </div>
                )
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#resume"
                onClick={() => trackEvent('click_hero_btn', { btn: 'portfolio_pdf' })}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
              >
                <FileText className="h-4 w-4" />
                {t('포트폴리오 PDF', 'Portfolio PDF')}
              </a>
              <a
                href="#projects"
                onClick={() => trackEvent('click_hero_btn', { btn: 'selected_projects' })}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
              >
                {t('핵심 프로젝트', 'Selected Projects')}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="flex flex-wrap gap-5 text-sm text-slate-600">
              <a
                href="https://github.com/gwon9906"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_hero_btn', { btn: 'github' })}
                className="inline-flex items-center gap-2 transition-colors hover:text-slate-950"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="mailto:gwon99065@naver.com"
                onClick={() => trackEvent('click_hero_btn', { btn: 'email' })}
                className="inline-flex items-center gap-2 transition-colors hover:text-slate-950"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
            </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.55 }}
            className="rounded-[28px] border border-slate-200 bg-white/88 p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.45)]"
          >
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  {t('핵심 근거', 'Evidence')}
                </p>
                <p className="mt-1 text-lg font-semibold text-slate-900">
                  {t('프로젝트 관점 요약', 'Project Snapshot')}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {t(
                    '제조 데이터, 현장 제약, 검증 기반 문제 해결 경험을 중심으로 정리했습니다.',
                    'Summarized around manufacturing data, operating constraints, and validation-driven problem solving.'
                  )}
                </p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                {t('핵심 3개', 'Top 3')}
              </span>
            </div>

            <div className="space-y-4">
              {evidence.map((item) => (
                <div key={item.label} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-sm font-medium text-slate-500">{item.label}</p>
                    <p className="text-sm font-semibold text-slate-900">{item.value}</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};

export default Hero;
