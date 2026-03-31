export const monthNames = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const monthMapping = {
  Jan: '01',
  Feb: '02',
  Mar: '03',
  Apr: '04',
  May: '05',
  Jun: '06',
  Jul: '07',
  Aug: '08',
  Sep: '09',
  Oct: '10',
  Nov: '11',
  Dec: '12',
};

export function getNextSevenDaysDetailed(dateString) {
  const year = parseInt(dateString.substring(0, 4));
  const month = parseInt(dateString.substring(4, 6)) - 1;
  const day = parseInt(dateString.substring(6, 8));

  const baseDate = new Date(year, month, day);

  const result = [];

  for (let i = 0; i < 7; i++) {
    const tempDate = new Date(baseDate);
    tempDate.setDate(baseDate.getDate() + i);

    result.push({
      date: tempDate.getDate(),
      month: monthNames[tempDate.getMonth()],
      day: dayNames[tempDate.getDay()],
      year: tempDate.getFullYear(),
      fullDate: tempDate,
    });
  }

  return result;
}

export function getCurrentDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const date = now.getDate();
  return `${year}${month.toString().padStart(2, '0')}${date.toString().padStart(2, '0')}`;
}
