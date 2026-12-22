type Audience = 'individual' | 'business';
type VoiceContent = {
  id: string;
  audience: Audience;
  label: string;
  title: string;
  text: string;
  evaluation: string;
};
type SampleVoice = VoiceContent & {
  status: 'sample';
  portrait: { src: string; alt: string; frame: readonly [width: number, x: number, y: number] };
};
// Actual feedback must be supplied and approved before it can be published.
// Stock portraits belong only to sample entries, never to real testimonials.
type PublishedVoice = VoiceContent & { status: 'published'; portrait?: never };
export type CustomerVoice = SampleVoice | PublishedVoice;


// Real customer feedback supplied and approved by the client, published anonymously.
// Stock portraits are not used for real feedback; cards show an anonymous icon.
const published = (voice: VoiceContent): PublishedVoice => ({ ...voice, status: 'published' });

export const customerVoices: readonly CustomerVoice[] = [
  published({
    id: 'business-1', audience: 'business', label: '製造業 / 経営者', evaluation: '技術力と開発経験',
    title: '複雑な課題にも、的確な解決策を。',
    text: '高い技術力と豊富な開発経験を兼ね備えており、複雑な課題に対しても的確な解決策を導き出せる、非常に優秀なエンジニアです。',
  }),
  published({
    id: 'individual-1', audience: 'individual', label: '個人事業主 / サロン運営', evaluation: '適応力と学習意欲',
    title: '新しい技術も、短期間で成果に。',
    text: '新しい技術や開発環境への適応力が非常に高く、未経験の領域でも自ら積極的に学び、短期間で成果につなげられる方です。',
  }),
  published({
    id: 'business-2', audience: 'business', label: '小売業 / 経営者', evaluation: '一貫した開発対応',
    title: '設計から運用まで、安心して任せられる。',
    text: '要件の理解から設計、実装、テスト、運用まで一貫して対応できるため、安心してプロジェクトを任せられるエンジニアです。',
  }),
  published({
    id: 'individual-2', audience: 'individual', label: '個人事業主 / コンサルタント', evaluation: '冷静で迅速な対応',
    title: '問題が起きたときこそ、頼りになる。',
    text: '技術的な問題が発生した際にも冷静に状況を分析し、迅速かつ的確に対応してくださる姿勢が非常に印象的でした。',
  }),
  published({
    id: 'business-3', audience: 'business', label: '不動産業 / 経営者', evaluation: '経験に裏付けられた判断力',
    title: '品質と効率を、どちらも大切に。',
    text: 'これまでの豊富な実務経験に裏付けられた判断力があり、常に品質と効率の両方を意識した開発を実現できる方です。',
  }),
  published({
    id: 'individual-3', audience: 'individual', label: 'フリーランス / デザイナー', evaluation: '要望の理解と仕上がり',
    title: '意図を汲み取り、期待を超える仕上がりへ。',
    text: 'こちらの意図や要望を正確に汲み取り、期待していた以上のクオリティで成果物を仕上げてくださる、信頼できるパートナーです。',
  }),
  published({
    id: 'business-4', audience: 'business', label: 'ITサービス / 経営者', evaluation: '業務を見渡す提案力',
    title: '業務全体を見渡した、最適な提案。',
    text: '技術的な知識だけでなく、業務全体を俯瞰して最適な進め方を提案できる点に、非常に高い専門性を感じました。',
  }),
  published({
    id: 'individual-4', audience: 'individual', label: '個人事業主 / 美容サービス', evaluation: '納期意識と責任感',
    title: '最後まで責任を持って、やり遂げてくれる。',
    text: '納期や優先順位をしっかり意識しながら、最後まで責任を持って業務に取り組んでくださる姿勢に大変感銘を受けました。',
  }),
  published({
    id: 'business-5', audience: 'business', label: '建設業 / 経営者', evaluation: '円滑なコミュニケーション',
    title: '分かりやすい説明で、安心して協力できる。',
    text: 'コミュニケーションが非常に円滑で、技術的な内容についても分かりやすく説明してくださるため、安心して協力できました。',
  }),
  published({
    id: 'individual-5', audience: 'individual', label: 'フリーランス / クリエイター', evaluation: '変更への柔軟な対応',
    title: '急な変更にも、柔軟に応えてくれる。',
    text: '予期せぬ仕様変更や急な依頼にも柔軟に対応できる能力があり、プロジェクトの進行に大きく貢献してくださいました。',
  }),
  published({
    id: 'business-6', audience: 'business', label: 'サービス業 / 経営者', evaluation: 'コード品質と保守性',
    title: '将来の拡張まで考えた、丁寧な開発。',
    text: 'コードの品質や保守性まで丁寧に考慮されており、目先の開発だけでなく、将来的な拡張性も見据えた仕事ができる方です。',
  }),
  published({
    id: 'individual-6', audience: 'individual', label: '個人事業主 / オンライン販売', evaluation: '主体性と行動力',
    title: '自ら課題を見つけ、改善まで動いてくれる。',
    text: '自ら課題を発見し、指示を待つことなく改善策を提案・実行してくださる主体性と行動力が非常に素晴らしいです。',
  }),
  published({
    id: 'business-7', audience: 'business', label: '教育サービス / 事業責任者', evaluation: '誠実さと信頼感',
    title: 'これからも、一緒に仕事をしたい。',
    text: '一緒に仕事をする中で、技術力の高さはもちろん、誠実な対応と責任感の強さを実感でき、ぜひ今後も一緒に仕事をしたいと思える方でした。',
  }),
  published({
    id: 'individual-7', audience: 'individual', label: '個人事業主 / 講師', evaluation: '幅広い対応力とチームへの貢献',
    title: 'チームの生産性と、プロジェクトの成功を支える。',
    text: '幅広い技術領域への対応力と優れた問題解決能力を持ち、チーム全体の生産性やプロジェクトの成功に大きく貢献できる人材だと確信しています。',
  }),
];
