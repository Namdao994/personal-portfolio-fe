import moment from 'moment';

export function calculateDuration(start: string, end: string): string {
  const startDate = moment(start, 'YYYY-MM-DD');
  const endDate = moment(end, 'YYYY-MM-DD');

  if (!startDate.isValid() || !endDate.isValid()) return '';

  const duration = moment.duration(endDate.diff(startDate));

  const months = duration.years() * 12 + duration.months(); // tổng số tháng
  const days = duration.days(); // phần ngày dư

  if (days > 0) {
    return `${months} months ${days} days`;
  } else {
    return `${months} months`;
  }
}
