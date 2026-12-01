// 한국 표준시(KST) 기준 날짜·시간 문자열을 만드는 헬퍼 (toISOString은 UTC라 오전 9시 이전에 하루 전 날짜가 나옴)
const KST = 'Asia/Seoul';

// 'YYYY-MM-DD HH:mm:ss' (KST). PC 시간대 설정과 무관하게 항상 한국 시간
export const kstDateTime = (date: Date = new Date()): string =>
    date.toLocaleString('sv-SE', { timeZone: KST });

// 'YYYY-MM-DD' (KST)
export const todayKst = (): string => kstDateTime().slice(0, 10);

// 'YYYYMMDDHHmmss' (KST) — 파일명·배치번호용
export const nowKstStamp = (): string => kstDateTime().replace(/[-: ]/g, '');

// 저장된 시각(ISO 문자열)을 KST 'YYYY-MM-DD HH:mm'으로 표시. 해석할 수 없으면 원문 그대로
export const formatKstDateTime = (value: string): string => {
    const date = new Date(value);
    return isNaN(date.getTime()) ? value : kstDateTime(date).slice(0, 16);
};

// 'YYYY-MM-DD'에 월을 더하거나 뺀 날짜 (달력 계산만 하므로 시간대 영향 없음)
export const addMonthsToDate = (dateStr: string, months: number): string => {
    const [y, m, d] = dateStr.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1 + months, d)).toISOString().slice(0, 10);
};

// 'YYYY-MM-DD'가 속한 달의 말일
export const lastDayOfMonth = (dateStr: string): string => {
    const [y, m] = dateStr.split('-').map(Number);
    return new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10);
};
